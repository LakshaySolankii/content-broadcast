"use client";

import { useState, useCallback, useMemo } from "react";
import { useFetch } from "@/hooks/use-fetch";
import { mockApi } from "@/services/mock-api";
import { CONTENT_STATUS } from "@/utils/constants";
import { StatusBadge } from "@/components/common/status-badge";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { TableSkeleton } from "@/components/common/loading-skeletons";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import { format } from "date-fns";

const statusFilters = [
  { value: "", label: "All" },
  { value: CONTENT_STATUS.PENDING, label: "Pending" },
  { value: CONTENT_STATUS.APPROVED, label: "Approved" },
  { value: CONTENT_STATUS.REJECTED, label: "Rejected" },
];

export default function AllContentPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const fetchContent = useCallback(() => mockApi.getAllContent(), []);

  const { data, loading, error, refetch } = useFetch(fetchContent, {
    immediate: true,
    deps: [],
  });

  const filteredContent = useMemo(() => {
    let content = data?.data || [];

    if (statusFilter) {
      content = content.filter((c) => c.status === statusFilter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      content = content.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subject.toLowerCase().includes(q) ||
          c.teacherName.toLowerCase().includes(q)
      );
    }

    return content;
  }, [data, statusFilter, search]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">All Content</h2>
          <p className="text-muted-foreground">Browse all content submissions</p>
        </div>
        <TableSkeleton rows={6} cols={5} />
      </div>
    );
  }

  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">All Content</h2>
        <p className="text-muted-foreground">
          Browse and filter all content submissions
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by title, subject, or teacher..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          {statusFilters.map((filter) => (
            <Button
              key={filter.value}
              variant={statusFilter === filter.value ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(filter.value)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Results */}
      <Card>
        <CardContent className="p-0">
          {filteredContent.length === 0 ? (
            <EmptyState
              title="No content found"
              description={
                search || statusFilter
                  ? "Try adjusting your search or filter criteria"
                  : "No content has been submitted yet"
              }
              icon={Filter}
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Teacher</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContent.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell>{item.subject}</TableCell>
                      <TableCell>{item.teacherName}</TableCell>
                      <TableCell>
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {format(new Date(item.createdAt), "MMM d, yyyy")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">
        Showing {filteredContent.length} of {data?.data?.length || 0} items
      </p>
    </div>
  );
}
