import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Folder, MoreHorizontal } from "lucide-react"

export default function ListsPage() {
  const lists = [
    { id: 1, name: "Q3 Target Accounts", count: 1250, updated: "2 hours ago" },
    { id: 2, name: "Series A Startups - NY", count: 450, updated: "1 day ago" },
    { id: 3, name: "Fintech CTOs", count: 89, updated: "3 days ago" },
    { id: 4, name: "Cold Email Campaign A", count: 5000, updated: "1 week ago" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Lists</h1>
          <p className="text-muted-foreground">Manage and organize your saved leads.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Create List
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search lists..." className="pl-8" />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {lists.map((list) => (
          <div key={list.id} className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <Folder className="h-5 w-5" />
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
              <h3 className="font-semibold tracking-tight text-lg mt-4">{list.name}</h3>
            </div>
            <div className="mt-6 flex items-center justify-between text-sm text-muted-foreground">
              <span>{list.count.toLocaleString()} leads</span>
              <span>Updated {list.updated}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
