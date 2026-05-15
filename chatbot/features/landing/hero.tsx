import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative py-32 text-center">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />

      <div className="mx-auto max-w-5xl px-6">
        <div className="inline-flex items-center rounded-full border px-4 py-1 text-sm text-muted-foreground mb-8">
          Emotion-Regulated Conversational System
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-tight">
          Structured Emotional Intelligence
          <span className="block bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            Not Just Sentiment Detection
          </span>
        </h1>

        <p className="mt-8 text-lg text-muted-foreground max-w-3xl mx-auto">
          EMO-REG integrates emotion-to-goal regulation, 7-day contextual memory,
          and controlled prompt conditioning to generate psychologically aligned,
          context-aware responses.
        </p>

        <div className="mt-12 flex justify-center gap-6">
          <Button size="lg" className="px-8">
            Explore System
          </Button>
          <Button variant="outline" size="lg">
            View Architecture
          </Button>
        </div>
      </div>
    </section>
  )
}
