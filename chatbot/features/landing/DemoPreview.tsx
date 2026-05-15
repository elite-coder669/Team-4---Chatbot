export default function DemoPreview() {
  return (
    <section id="demo" className="py-32 bg-muted/40">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="text-4xl font-bold">
          See It In Action
        </h2>

        <div className="mt-16 rounded-2xl border bg-background p-8 text-left shadow-sm">
          <div className="space-y-4 text-sm">
            <div className="bg-muted p-4 rounded-xl">
              User: I feel overwhelmed with everything lately.
            </div>
            <div className="bg-primary/10 p-4 rounded-xl">
              SentientAI: That sounds really heavy. Do you want to talk about what’s been weighing on you?
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
