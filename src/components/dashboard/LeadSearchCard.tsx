"use client";
import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLeadSearch } from "@/hooks/useLeadSearch";
import SearchFilters from "@/components/dashboard/SearchFilters";
import LeadResultsTable from "@/components/dashboard/LeadResultsTable";

export default function LeadSearchCard() {
  const { loading, results, error, search } = useLeadSearch();
  const [businessType, setBusinessType] = React.useState("");
  const [location, setLocation] = React.useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    search({ businessType, location });
  };

  return (
    <div className="rounded-2xl border border-purple-200 bg-white shadow-sm p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center space-x-2">
        <Search className="h-6 w-6 text-purple-600" />
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Lead Search</h2>
          <p className="text-sm text-gray-500">Find and filter high-quality leads for your business</p>
        </div>
      </div>

      {/* Search Form */}
      <form className="flex flex-col sm:flex-row gap-4" onSubmit={handleSearch}>
        <Input
          placeholder="Marketing Agency"
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          className="rounded-xl bg-gray-50 focus:bg-white"
        />
        <Input
          placeholder="Panaji"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="rounded-xl bg-gray-50 focus:bg-white"
        />
        <Button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 text-white hover:from-purple-500 hover:to-purple-400 transition-shadow shadow-md hover:shadow-lg"
        >
          {loading ? "Searching..." : "Search Leads"}
        </Button>
      </form>

      {/* Filter Chips */}
      <SearchFilters />

      {/* Results */}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {loading && (
        <div className="flex space-x-2">
          <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
        </div>
      )}
      {!loading && results.length > 0 && <LeadResultsTable data={results} />}
    </div>
  );
}
