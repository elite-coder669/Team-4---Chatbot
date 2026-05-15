import gc
import time
import threading
import torch
from huggingface_hub import login
from transformers import pipeline as hf_pipeline, AutoModelForCausalLM, AutoTokenizer
from mlx_lm import load as load_mlx
from .config import MODEL_PATH, ADAPTER_PATH, BITNET_MODEL_ID, IDLE_TTL_MINUTES, HF_TOKEN

class ModelManager:
    _instance = None
    _lock = threading.Lock()
    
    def __new__(cls):
        with cls._lock:
            if cls._instance is None:
                cls._instance = super(ModelManager, cls).__new__(cls)
                cls._instance._init()
            return cls._instance

    def _init(self):
        # Authenticate with HuggingFace once at startup (needed for gated Llama-3.1)
        if HF_TOKEN:
            login(token=HF_TOKEN)
            print("[ModelManager] Authenticated with HuggingFace.")
        else:
            print("[ModelManager] WARNING: No HUGGINGFACE_TOKEN set. Llama-3.1 may fail to load.")

        # Model objects
        self.mistral_model = None
        self.mistral_tokenizer = None
        
        self.emotion_clf = None
        
        self.bitnet_model = None
        self.bitnet_tokenizer = None

        # Last used timestamps tracking
        self.last_used_mistral = 0
        self.last_used_emotion = 0
        self.last_used_bitnet = 0

        self.device = "mps" if torch.backends.mps.is_available() else "cpu"
        
        # Start the background GC thread
        self.daemon_running = True
        self.gc_thread = threading.Thread(target=self._idle_checker, daemon=True)
        self.gc_thread.start()

    def get_mistral(self):
        with self._lock:
            self.last_used_mistral = time.time()
            if self.mistral_model is None or self.mistral_tokenizer is None:
                print(f"[ModelManager] Lazy-loading Llama-3.1-8B-Instruct + LoRA ({ADAPTER_PATH})...")
                self.mistral_model, self.mistral_tokenizer = load_mlx(
                    MODEL_PATH,
                    adapter_path=ADAPTER_PATH,
                )
                print("[ModelManager] Llama-3.1 + adapter loaded.")
            return self.mistral_model, self.mistral_tokenizer


    def get_emotion_clf(self):
        with self._lock:
            self.last_used_emotion = time.time()
            if self.emotion_clf is None:
                print(f"[ModelManager] Lazy-loading SamLowe classifier on {self.device}...")
                self.emotion_clf = hf_pipeline(
                    "text-classification",
                    model="SamLowe/roberta-base-go_emotions",
                    top_k=None,
                    device=self.device,
                    truncation=True,
                    max_length=512,
                )
                print("[ModelManager] SamLowe classifier loaded.")
            return self.emotion_clf

    def get_summarizer(self):
        with self._lock:
            # We now route the summarizer directly to Llama-3.1!
            # BitNet is notoriously buggy on Apple Silicon MPS due to 1.58 ternary quantization mismatches
            # Llama-3.1 handles it 100x better and uses no extra VRAM since it's already loaded.
            return self.get_mistral()

    def status(self):
        return {
            "mistral_loaded": self.mistral_model is not None,
            "emotion_loaded": self.emotion_clf is not None,
            "bitnet_loaded": self.bitnet_model is not None,
        }

    def release_all(self):
        with self._lock:
            print("[ModelManager] Releasing ALL models to free memory.")
            self.mistral_model = None
            self.mistral_tokenizer = None
            self.emotion_clf = None
            self.bitnet_model = None
            self.bitnet_tokenizer = None
            
            # Aggressive GC
            gc.collect()
            if torch.backends.mps.is_available():
                torch.mps.empty_cache()

    def _idle_checker(self):
        while self.daemon_running:
            time.sleep(60) # Check every 60 seconds
            now = time.time()
            ttl_seconds = IDLE_TTL_MINUTES * 60
            
            with self._lock:
                did_unload = False
                
                # Check Mistral
                if self.mistral_model is not None and (now - self.last_used_mistral) > ttl_seconds:
                    print(f"[ModelManager] Mistral idle for > {IDLE_TTL_MINUTES}m. Unloading.")
                    self.mistral_model = None
                    self.mistral_tokenizer = None
                    did_unload = True
                
                # Check Emotion
                if self.emotion_clf is not None and (now - self.last_used_emotion) > ttl_seconds:
                    print(f"[ModelManager] SamLowe idle for > {IDLE_TTL_MINUTES}m. Unloading.")
                    self.emotion_clf = None
                    did_unload = True

                # Check BitNet
                if self.bitnet_model is not None and (now - self.last_used_bitnet) > ttl_seconds:
                    print(f"[ModelManager] BitNet idle for > {IDLE_TTL_MINUTES}m. Unloading.")
                    self.bitnet_model = None
                    self.bitnet_tokenizer = None
                    did_unload = True

                if did_unload:
                    gc.collect()
                    if torch.backends.mps.is_available():
                        torch.mps.empty_cache()

model_manager = ModelManager()
