import { LeadsDataTable } from "@/components/leads/data-table"

export default function LeadsPage() {
  return (
    <div className="space-y-6 h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Lead Search</h1>
        <p className="text-muted-foreground">Find and filter through millions of verified B2B contacts.</p>
      </div>

      <div className="flex-1">
        <LeadsDataTable />
      </div>
    </div>
  )
}
