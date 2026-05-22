import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function ExportsPage() {
  const exports = [
    { id: "EXP-1092", name: "Q3 Target Accounts", format: "CSV", status: "READY", date: "2 hours ago", size: "12MB" },
    { id: "EXP-1091", name: "Series A Startups", format: "XLSX", status: "READY", date: "1 day ago", size: "4MB" },
    { id: "EXP-1090", name: "All Verified NY Leads", format: "JSON", status: "PROCESSING", date: "Just now", size: "-" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Exports</h1>
          <p className="text-muted-foreground">Download your lead lists and data.</p>
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Export Name</TableHead>
              <TableHead>Format</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {exports.map((exp) => (
              <TableRow key={exp.id}>
                <TableCell className="font-medium">{exp.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{exp.format}</Badge>
                </TableCell>
                <TableCell>
                  {exp.status === "READY" ? (
                    <Badge className="bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 border-emerald-200">Ready</Badge>
                  ) : (
                    <Badge className="bg-blue-500/15 text-blue-600 hover:bg-blue-500/25 border-blue-200 animate-pulse">Processing</Badge>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground">{exp.date}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" disabled={exp.status !== "READY"}>
                    <Download className="h-4 w-4 mr-2" /> Download ({exp.size})
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
