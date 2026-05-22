import React from "react";
import { Button } from "@/components/ui/button";

const filters = ["Industry", "Employee Size", "Revenue", "Technologies", "More Filters"];

export default function SearchFilters() {
  const [active, setActive] = React.useState<string[]>([]);

  const toggle = (filter: string) => {
    setActive((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((f) => (
        <Button
          key={f}
          variant="outline"
          size="sm"
          className={`rounded-full border-muted ${active.includes(f) ? "bg-purple-100 text-purple-800" : ""}`}
          onClick={() => toggle(f)}
        >
          {f}
        </Button>
      ))}
    </div>
  );
}
