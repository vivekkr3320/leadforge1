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
import { Play } from "lucide-react"

export default function EnrichmentPage() {
  const jobs = [
    { id: "JOB-4025", type: "Email Verification", status: "PROCESSING", progress: 45, total: 1000 },
    { id: "JOB-4024", type: "LinkedIn Enrichment", status: "COMPLETED", progress: 100, total: 500 },
    { id: "JOB-4023", type: "Company Metadata", status: "FAILED", progress: 12, total: 250 },
    { id: "JOB-4022", type: "Email Discovery", status: "COMPLETED", progress: 100, total: 8000 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Enrichment Jobs</h1>
          <p className="text-muted-foreground">Monitor background enrichment and verification tasks.</p>
        </div>
        <Button className="gap-2">
          <Play className="h-4 w-4" /> Start New Job
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[300px]">Progress</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.map((job) => (
              <TableRow key={job.id}>
                <TableCell className="font-medium">{job.id}</TableCell>
                <TableCell>{job.type}</TableCell>
                <TableCell>
                  {job.status === "COMPLETED" && <Badge className="bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 border-emerald-200">Completed</Badge>}
                  {job.status === "PROCESSING" && <Badge className="bg-blue-500/15 text-blue-600 hover:bg-blue-500/25 border-blue-200 animate-pulse">Processing</Badge>}
                  {job.status === "FAILED" && <Badge variant="destructive">Failed</Badge>}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-full bg-muted rounded-full h-2.5">
                      <div className={"h-2.5 rounded-full " + (job.status === 'FAILED' ? 'bg-destructive' : 'bg-primary')} style={{ width: job.progress + "%" }}></div>
                    </div>
                    <span className="text-xs text-muted-foreground min-w-[60px] text-right">
                      {Math.floor((job.progress / 100) * job.total)} / {job.total}
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
