export default function Architecture() {
  return (
    <section id="architecture" className="py-32 bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">
          Modular System Architecture
        </h2>

        <div className="grid md:grid-cols-2 gap-12 text-left">
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Emotion Intelligence Module
            </h3>
            <p className="text-muted-foreground">
              Detect → Map → Assign Response Goal → Coordinate Flow
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">
              Memory & Context Module
            </h3>
            <p className="text-muted-foreground">
              7-Day retrieval → Summarization → Token-efficient compression
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">
              LLM + LoRA Adaptation
            </h3>
            <p className="text-muted-foreground">
              Fine-tuned Mistral-7B with low-learning-rate LoRA refinement.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">
              Safety & Post-Processing
            </h3>
            <p className="text-muted-foreground">
              Harm filtering, metadata logging, policy enforcement.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
