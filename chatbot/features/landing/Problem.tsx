export default function Problem() {
  return (
    <section className="py-28 bg-muted/40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">
            Why Most “Empathetic” AI Systems Fail
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 text-center">
          <div>
            <h3 className="font-semibold text-lg">Surface-Level Emotion Tags</h3>
            <p className="mt-4 text-muted-foreground">
              Basic sentiment polarity replaces true emotional regulation.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg">No Temporal Awareness</h3>
            <p className="mt-4 text-muted-foreground">
              Responses ignore mood shifts across multi-day interactions.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Generic Response Injection</h3>
            <p className="mt-4 text-muted-foreground">
              Empathy becomes templated reassurance without structured policy control.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
