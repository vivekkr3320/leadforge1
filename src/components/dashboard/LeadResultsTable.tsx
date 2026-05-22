"use client";
import React from "react";
import { ColumnDef, useReactTable, getCoreRowModel, flexRender } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Check, X, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

type Lead = {
  id: string;
  company: string;
  name: string;
  email: string;
  verified: boolean;
  size: string;
  linkedin: string;
};

interface LeadResultsTableProps {
  data: Lead[];
}

export default function LeadResultsTable({ data }: LeadResultsTableProps) {
  const columns = React.useMemo<ColumnDef<Lead, any>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllRowsSelected()}
            onCheckedChange={(value) => table.toggleAllRowsSelected(!!value)}
            className="mr-2"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            className="mr-2"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "company",
        header: "Company",
      },
      {
        accessorKey: "name",
        header: "Contact",
      },
      {
        accessorKey: "email",
        header: "Email",
      },
      {
        accessorKey: "verified",
        header: "Verified",
        cell: ({ getValue }) =>
          getValue() ? (
            <Check className="h-4 w-4 text-emerald-600" />
          ) : (
            <X className="h-4 w-4 text-muted-foreground" />
          ),
      },
      {
        accessorKey: "size",
        header: "Company Size",
      },
      {
        accessorKey: "linkedin",
        header: "LinkedIn",
        cell: ({ getValue }) => (
          <a href={getValue() as string} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            <ArrowUpRight className="h-4 w-4 inline" />
          </a>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: () => (
          <Button variant="outline" size="sm">
            Export
          </Button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-4 overflow-x-auto">
      <table className="min-w-full table-auto">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="px-3 py-2 text-left text-sm font-medium text-gray-600">
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-t last:border-b">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-3 py-2 text-sm text-gray-800">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
