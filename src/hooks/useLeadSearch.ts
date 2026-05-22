"use client";
import { useState } from "react";
import { Lead } from "@/types/lead";
import { generateDemoLeads } from "@/lib/generateDemoLeads";

/**
 * Custom hook to handle lead search logic.
 * Simulates an async API call with a timeout.
 */
export function useLeadSearch() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Lead[]>([]);
  const [error, setError] = useState<string | null>(null);

  const search = async (params: { businessType?: string; location?: string; filters?: Record<string, string> }) => {
    setLoading(true);
    setError(null);
    try {
      // Simulate network latency
      await new Promise((resolve) => setTimeout(resolve, 1200));
      // Simple filtering on mock data
      const { businessType, location } = params;
      const filtered = generateDemoLeads(businessType ?? "", location ?? "");
      setResults(filtered);
    } catch (e) {
      setError("Failed to fetch leads");
    } finally {
      setLoading(false);
    }
  };

  return { loading, results, error, search };
}
