import { Button } from "@/components/ui/button"

export default function CTA() {
  return (
    <section className="py-32 text-center">
      <h2 className="text-4xl font-bold">
        Emotion Is Not a Sentiment Label.
      </h2>

      <p className="mt-6 text-muted-foreground">
        It is a regulated cognitive state.  
        EMO-REG treats it accordingly.
      </p>

      <div className="mt-10">
        <Button size="lg" className="px-10">
          Launch EMO-REG
        </Button>
      </div>
    </section>
  )
}
