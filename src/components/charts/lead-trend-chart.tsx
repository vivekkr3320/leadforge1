"use client"

import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis,
  CartesianGrid
} from "recharts"

const data = [
  { name: "Jan", leads: 4000, verified: 2400 },
  { name: "Feb", leads: 5000, verified: 3398 },
  { name: "Mar", leads: 6000, verified: 4800 },
  { name: "Apr", leads: 5780, verified: 3908 },
  { name: "May", leads: 8900, verified: 6800 },
  { name: "Jun", leads: 11900, verified: 9800 },
  { name: "Jul", leads: 14231, verified: 12482 },
]

export function LeadTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
        <XAxis 
          dataKey="name" 
          stroke="var(--color-muted-foreground)" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false} 
        />
        <YAxis 
          stroke="var(--color-muted-foreground)" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false} 
          tickFormatter={(value) => String(value)} 
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: "var(--color-background)", 
            borderColor: "var(--color-border)",
            borderRadius: "8px",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
          }}
          itemStyle={{ color: "var(--color-foreground)" }}
        />
        <Area 
          type="monotone" 
          dataKey="leads" 
          stroke="var(--color-primary)" 
          strokeWidth={2}
          fillOpacity={1} 
          fill="url(#colorLeads)" 
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
