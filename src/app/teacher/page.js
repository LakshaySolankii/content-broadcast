"use client";

import { useCallback } from "react";
import { useAuth } from "@/context/auth-context";
import { useFetch } from "@/hooks/use-fetch";
import { mockApi } from "@/services/mock-api";
import { StatsCard } from "@/components/common/stats-card";
import { CardsSkeleton } from "@/components/common/loading-skeletons";
import { ErrorState } from "@/components/common/error-state";
import { FileText, Clock, CheckCircle, XCircle } from "lucide-react";

export default function TeacherDashboard() {
  const { user } = useAuth();

  const fetchStats = useCallback(
    () => mockApi.getTeacherStats(user?.id),
    [user?.id]
  );

  const { data: stats, loading, error, refetch } = useFetch(fetchStats, {
    immediate: true,
    deps: [user?.id],
  });

  if (loading) return <CardsSkeleton />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Teacher Dashboard</h2>
        <p className="text-muted-foreground">
          Overview of your content submissions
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
          title="Pending"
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
