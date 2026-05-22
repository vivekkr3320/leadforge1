import { Button } from "@/components/ui/button"
import { CheckCircle2, CreditCard } from "lucide-react"

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Billing & Credits</h1>
          <p className="text-muted-foreground">Manage your subscription and credit usage.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 space-y-4 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-lg">Current Plan: Growth</h3>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Monthly Credits Used</span>
              <span className="font-medium">2,450 / 10,000</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div className="bg-primary h-3 rounded-full" style={{ width: "24.5%" }}></div>
            </div>
            <p className="text-xs text-muted-foreground pt-1">
              Renews on Jun 22, 2026. <span className="text-primary hover:underline cursor-pointer">Buy add-on credits</span>
            </p>
          </div>

          <div className="pt-6 border-t mt-6 flex justify-between items-center">
            <div>
              <p className="font-medium">Payment Method</p>
              <p className="text-sm text-muted-foreground">Visa ending in 4242</p>
            </div>
            <Button variant="outline">Update</Button>
          </div>
        </div>

        <div className="rounded-xl border bg-primary text-primary-foreground shadow-sm p-6 space-y-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-xl mb-2">Upgrade to Scale</h3>
            <p className="text-primary-foreground/80 text-sm">
              Get unlimited team members, dedicated infrastructure, and priority support.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/90">
               <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> 100,000 credits/mo</li>
               <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Custom rate limits</li>
               <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Slack support channel</li>
            </ul>
          </div>
          <Button className="w-full bg-white text-primary hover:bg-white/90">Upgrade Now</Button>
        </div>
      </div>
    </div>
  )
}
