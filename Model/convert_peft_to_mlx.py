import json
import os
from safetensors import safe_open
from safetensors.torch import save_file

ADAPTER_DIR = "./emotion-llama-lora"
PEFT_WEIGHTS = os.path.join(ADAPTER_DIR, "adapter_model.safetensors")
MLX_WEIGHTS = os.path.join(ADAPTER_DIR, "adapters.safetensors")
PEFT_CONFIG = os.path.join(ADAPTER_DIR, "adapter_config.json")

print("Reading PEFT adapter config...")
with open(PEFT_CONFIG, "r") as f:
    peft_config = json.load(f)

mlx_config = {
    "lora_parameters": {
        "rank": peft_config.get("r", 8),
        "alpha": peft_config.get("lora_alpha", 16),
        "dropout": peft_config.get("lora_dropout", 0.05),
        "scale": peft_config.get("lora_alpha", 16) / peft_config.get("r", 8),
        "keys": peft_config.get("target_modules", [])
    },
    # Llama 3 8B has 32 layers
    "num_layers": 32,
    "fine_tune_type": "lora"
}

print(f"Writing MLX adapter config... (scale: {mlx_config['lora_parameters']['scale']})")
with open(PEFT_CONFIG, "w") as f:
    json.dump(mlx_config, f, indent=2)

print("Converting PEFT safetensors keys to MLX format...")
tensors = {}
with safe_open(PEFT_WEIGHTS, framework="pt", device="cpu") as f:
    for key in f.keys():
        tensor = f.get_tensor(key)
        
        # PEFT key:   base_model.model.model.layers.0.self_attn.q_proj.lora_A.weight
        # MLX key:    model.layers.0.self_attn.q_proj.lora_a.weight
        new_key = key
        # Strip PyTorch/PEFT base model prefixes
        if new_key.startswith("base_model.model."):
            new_key = new_key[len("base_model.model."):]
        
        # Lowercase Lora suffixes
        new_key = new_key.replace("lora_A", "lora_a")
        new_key = new_key.replace("lora_B", "lora_b")
        new_key = new_key.replace("default", "") # Sometimes present in huggingface adapters
        
        tensors[new_key] = tensor

print(f"Saving converted weights to {MLX_WEIGHTS}...")
save_file(tensors, MLX_WEIGHTS)
print("Conversion complete! You can now load the adapter with mlx_lm.")
