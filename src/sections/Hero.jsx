import { Button } from '@/components/Button'
import { AnimatedBorderButton } from '@/components/AnimatedBorderButton'
import { ArrowDownRight, Download } from 'lucide-react'

export function Hero() {
  return <section id="home" className="relative isolate overflow-hidden">
    <img alt="" src="/previews/backdrop.jpg" className="absolute inset-0 w-full h-full object-cover opacity-15 -z-10 scale-110 hero-drift"/>
    <div className="wrap grid md:grid-cols-[1.65fr_1fr] items-center gap-9 py-12 lg:py-20">
      <div className="animate-fade-in">
        <p className="eyebrow">IT Officer · StB Giga Factory, Inc.</p>
        <h1 className="font-bold tracking-tight leading-tight text-[clamp(2.1rem,4.6vw,3.7rem)]">
          Marco Polo G. Sanchez
        </h1>
        <p className="mt-3 text-2xl lg:text-4xl leading-tight text-secondary-foreground max-w-xl">
          IT Management & Digital Transformation Professional
        </p>
        <p className="text-muted-foreground text-lg max-w-xl mt-6">
          I run IT operations for a manufacturing facility. I keep the factory connected and lead the Odoo ERP rollout across five departments.
        </p>
        <div className="flex gap-4 flex-wrap items-center mt-8 max-sm:flex-col max-sm:items-stretch max-sm:text-center max-sm:[&>a]:justify-center">
          <Button href="#projects">View Projects <ArrowDownRight size={18}/></Button>
          <AnimatedBorderButton href="/docs/Sanchez_Marcopolo-CV.pdf" download>
            <Download size={18}/> Download Resume
          </AnimatedBorderButton>
          <a className="underline underline-offset-4 p-2" href="#contact">Contact</a>
        </div>
      </div>
      <div className="glass glow-border p-2 rounded-3xl max-w-sm mx-auto max-md:w-56">
        <img src="/profile.jpg" alt="Illustrated portrait of Marco Polo G. Sanchez" fetchPriority="high"
          className="w-full aspect-4/5 object-cover rounded-2xl"/>
      </div>
    </div>
  </section>
}
