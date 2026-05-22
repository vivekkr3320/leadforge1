"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Filter, Download, Plus, Zap, ShieldCheck } from "lucide-react"

const MOCK_LEADS = [
  { id: "1", name: "Sarah Jenkins", role: "VP of Engineering", company: "TechFlow", email: "sarah@techflow.io", verified: true, score: 98, size: "1k-5k" },
  { id: "2", name: "David Chen", role: "CTO", company: "BuildKite", email: "david.c@buildkite.com", verified: true, score: 95, size: "50-200" },
  { id: "3", name: "Amanda Rossi", role: "Head of Growth", company: "Vercel", email: "amanda.r@vercel.com", verified: false, score: 60, size: "500-1k" },
  { id: "4", name: "Michael Chang", role: "Director of Sales", company: "Stripe", email: "m.chang@stripe.com", verified: true, score: 99, size: "5k-10k" },
  { id: "5", name: "Elena Rodriguez", role: "Founder", company: "DataStack", email: "elena@datastack.ai", verified: false, score: 45, size: "1-10" },
  { id: "6", name: "James Wilson", role: "SVP Marketing", company: "Adobe", email: "jwilson@adobe.com", verified: true, score: 92, size: "10k+" },
]

export function LeadsDataTable() {
  const [selected, setSelected] = useState<string[]>([])

  const toggleSelectAll = () => {
    if (selected.length === MOCK_LEADS.length) setSelected([])
    else setSelected(MOCK_LEADS.map(l => l.id))
  }

  const toggleSelect = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search leads..."
              className="pl-8 w-[300px]"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" /> Filters
          </Button>
        </div>
        <div className="flex items-center gap-2">
          {selected.length > 0 && (
            <>
              <Button variant="secondary" size="sm" className="gap-2">
                <Zap className="h-4 w-4" /> Enrich ({selected.length})
              </Button>
              <Button variant="secondary" size="sm" className="gap-2">
                <ShieldCheck className="h-4 w-4" /> Verify ({selected.length})
              </Button>
            </>
          )}
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" /> Export
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" /> Save to List
          </Button>
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox 
                  checked={selected.length === MOCK_LEADS.length && MOCK_LEADS.length > 0} 
                  onCheckedChange={toggleSelectAll} 
                />
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_LEADS.map((lead) => (
              <TableRow key={lead.id} data-state={selected.includes(lead.id) && "selected"}>
                <TableCell>
                  <Checkbox 
                    checked={selected.includes(lead.id)} 
                    onCheckedChange={() => toggleSelect(lead.id)} 
                  />
                </TableCell>
                <TableCell className="font-medium">{lead.name}</TableCell>
                <TableCell>{lead.role}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="size-5 bg-muted rounded flex items-center justify-center text-[10px] font-bold">
                      {lead.company[0]}
                    </div>
                    {lead.company}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{lead.email}</TableCell>
                <TableCell>
                  {lead.verified ? (
                    <Badge variant="default" className="bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 border-emerald-200">Verified</Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-amber-500/15 text-amber-600 hover:bg-amber-500/25 border-amber-200">Risky</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <span className={"text-sm " + (lead.score > 90 ? 'text-emerald-600' : 'text-muted-foreground')}>
                    {lead.score}%
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div>
          {selected.length} of {MOCK_LEADS.length} row(s) selected.
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>
    </div>
  )
}
