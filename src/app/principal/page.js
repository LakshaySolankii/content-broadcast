"use client";

import { useCallback } from "react";
import { useFetch } from "@/hooks/use-fetch";
import { mockApi } from "@/services/mock-api";
import { StatsCard } from "@/components/common/stats-card";
import { CardsSkeleton } from "@/components/common/loading-skeletons";
import { ErrorState } from "@/components/common/error-state";
import { FileText, Clock, CheckCircle, XCircle } from "lucide-react";

export default function PrincipalDashboard() {
  const fetchStats = useCallback(() => mockApi.getPrincipalStats(), []);

  const { data: stats, loading, error, refetch } = useFetch(fetchStats, {
    immediate: true,
    deps: [],
  });

  if (loading) return <CardsSkeleton />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Principal Dashboard</h2>
        <p className="text-muted-foreground">
          Overview of all content across the institution
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Content"
          value={stats?.total ?? 0}
          icon={FileText}
          variant="default"
        />
        <StatsCard
          title="Pending Review"
          value={stats?.pending ?? 0}
          icon={Clock}
          variant="pending"
        />
        <StatsCard
          title="Approved"
          value={stats?.approved ?? 0}
          icon={CheckCircle}
          variant="approved"
        />
        <StatsCard
          title="Rejected"
          value={stats?.rejected ?? 0}
          icon={XCircle}
          variant="rejected"
        />
      </div>
    </div>
  );
}
