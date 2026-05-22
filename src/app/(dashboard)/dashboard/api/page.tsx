import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Copy, Code, Key } from "lucide-react"

export default function ApiPlatformPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Platform</h1>
          <p className="text-muted-foreground">Manage your API keys and integrate LeadForge into your systems.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Key className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">API Keys</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Your secret API keys are used to authenticate requests to our API. Do not share them.
            </p>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground uppercase">Production Key</label>
              <div className="flex gap-2">
                <Input readOnly value="lf_live_9a8b7c6d5e4f3g2h1i0j" type="password" />
                <Button variant="outline" size="icon">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Button variant="secondary" className="w-full">Roll Key</Button>
          </div>

          <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 space-y-4">
             <div className="flex items-center gap-2">
              <Code className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Usage</h3>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>API Calls this month</span>
                <span className="font-medium">124,592 / 500,000</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "25%" }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-zinc-950 text-zinc-50 shadow-sm p-6 space-y-4 h-full flex flex-col">
          <h3 className="font-semibold text-lg">Quick Start</h3>
          <p className="text-sm text-zinc-400">
            Make your first request to search for leads.
          </p>
          <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800 flex-1 overflow-auto">
            <pre className="text-xs text-zinc-300">
              <code>{`curl -X POST https://api.leadforge.com/v2/leads/search \\
  -H "Authorization: Bearer lf_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "jobTitle": "Engineering Manager",
    "industry": "Software",
    "verifiedOnly": true,
    "limit": 10
  }'`}</code>
            </pre>
          </div>
          <Button className="w-full bg-zinc-800 text-zinc-50 hover:bg-zinc-700">View Full Documentation</Button>
        </div>
      </div>
    </div>
  )
}
