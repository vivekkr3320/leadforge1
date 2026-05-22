import Link from "next/link"
import { Button, buttonVariants } from "@/components/ui/button"
import { ArrowRight, Database, Zap, Code, ShieldCheck, CheckCircle2 } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 lg:py-40 bg-gradient-to-b from-muted/50 to-background flex flex-col items-center text-center px-4">
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm bg-background/95 backdrop-blur shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
            LeadForge API v2 is now live
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            Lead infrastructure for modern outbound teams.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            The API-first B2B lead platform for generating, enriching, verifying, and exporting high-quality leads at scale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/dashboard" className={buttonVariants({ size: "lg", className: "rounded-full px-8 text-base h-12" })}>
              Start Building <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="#api" className={buttonVariants({ size: "lg", variant: "outline", className: "rounded-full px-8 text-base h-12" })}>
              Read the Docs
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-24 bg-background px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Everything you need to scale outbound</h2>
            <p className="text-muted-foreground text-lg">
              We provide the underlying data infrastructure so you can focus on closing deals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Database className="h-6 w-6" />}
              title="Global Lead Search"
              description="Access millions of verified B2B contacts. Filter by technology, revenue, funding, and 50+ other data points."
            />
            <FeatureCard 
              icon={<Zap className="h-6 w-6" />}
              title="Real-time Enrichment"
              description="Turn domains into full company profiles. Turn social links into verified emails and phone numbers instantly."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-6 w-6" />}
              title="Enterprise Verification"
              description="99% delivery rate guarantee with our multi-step SMTP and catch-all detection system."
            />
          </div>
        </div>
      </section>

      {/* API Section */}
      <section id="api" className="w-full py-24 bg-zinc-950 text-zinc-50 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full border border-zinc-800 px-3 py-1 text-sm bg-zinc-900">
              <Code className="h-4 w-4 mr-2 text-zinc-400" />
              Developer First
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Integrate in minutes, not months.</h2>
            <p className="text-zinc-400 text-lg">
              Our REST API is designed for scale. Webhooks, comprehensive rate limits, and typed SDKs for every major language.
            </p>
            <ul className="space-y-3 pt-4">
              <li className="flex items-center gap-3 text-zinc-300">
                <CheckCircle2 className="h-5 w-5 text-primary" /> Typescript SDK included
              </li>
              <li className="flex items-center gap-3 text-zinc-300">
                <CheckCircle2 className="h-5 w-5 text-primary" /> Idempotent requests
              </li>
              <li className="flex items-center gap-3 text-zinc-300">
                <CheckCircle2 className="h-5 w-5 text-primary" /> Webhook delivery guarantees
              </li>
            </ul>
          </div>
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 overflow-hidden">
            <pre className="text-sm text-zinc-300 overflow-x-auto">
              <code>{`// Enrich a company by domain
const response = await leadforge.enrichment.company({
  domain: "acmecorp.com"
});

console.log(response.data);
/*
{
  "name": "Acme Corp",
  "employeeCount": 1250,
  "revenue": "$100M - $250M",
  "techStack": ["Next.js", "Salesforce", "Stripe"],
  ...
}
*/`}</code>
            </pre>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="w-full py-32 bg-muted/30 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl font-bold tracking-tight">Ready to build your lead engine?</h2>
          <p className="text-xl text-muted-foreground">
            Join hundreds of forward-thinking teams using LeadForge to power their outbound operations.
          </p>
          <Link href="/login" className={buttonVariants({ size: "lg", className: "rounded-full px-10 text-lg h-14 mt-4" })}>
            Create your free account
          </Link>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex flex-col space-y-4 p-6 bg-card border rounded-2xl shadow-sm hover:shadow-md transition-shadow">
      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
        {icon}
      </div>
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  )
}
