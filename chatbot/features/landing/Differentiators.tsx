export default function Differentiators() {
  return (
    <section className="py-32">
      <div className="mx-auto max-w-6xl px-6 space-y-24">

        <div>
          <h2 className="text-4xl font-bold mb-6">
            Emotion-Specific Regulation Strategy
          </h2>
          <p className="text-muted-foreground max-w-3xl">
            Each detected emotion is mapped to a distinct response objective
            (anger → calming, sadness → supportive, anxiety → stabilizing).
            No binary positive/negative mapping.
          </p>
        </div>

        <div>
          <h2 className="text-4xl font-bold mb-6">
            7-Day Contextual Emotional Memory
          </h2>
          <p className="text-muted-foreground max-w-3xl">
            Rolling window retrieval and summarization enables consistent,
            privacy-bounded emotional continuity across conversations.
          </p>
        </div>

        <div>
          <h2 className="text-4xl font-bold mb-6">
            Controlled Prompt Conditioning
          </h2>
          <p className="text-muted-foreground max-w-3xl">
            System = Role + Emotion Token + Response Goal + Memory Summary + Message.
            Deterministic structure ensures stability and behavioral alignment.
          </p>
        </div>

      </div>
    </section>
  )
}
