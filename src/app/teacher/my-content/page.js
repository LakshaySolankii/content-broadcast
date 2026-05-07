"use client";

import { useCallback } from "react";
import { useAuth } from "@/context/auth-context";
import { useFetch } from "@/hooks/use-fetch";
import { mockApi } from "@/services/mock-api";
import { StatusBadge } from "@/components/common/status-badge";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { TableSkeleton } from "@/components/common/loading-skeletons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FileText } from "lucide-react";
import { format } from "date-fns";

export default function MyContentPage() {
  const { user } = useAuth();

  const fetchContent = useCallback(
    () => mockApi.getMyContent(user?.id),
    [user?.id]
  );

  const { data, loading, error, refetch } = useFetch(fetchContent, {
    immediate: true,
    deps: [user?.id],
  });

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">My Content</h2>
          <p className="text-muted-foreground">All your submitted content</p>
        </div>
        <TableSkeleton rows={5} cols={5} />
      </div>
    );
  }

  if (error) return <ErrorState message={error} onRetry={refetch} />;

  const content = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">My Content</h2>
        <p className="text-muted-foreground">
          All your submitted content ({content.length} items)
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          {content.length === 0 ? (
            <EmptyState
              title="No content yet"
              description="You haven't uploaded any content. Start by uploading your first piece of content."
              icon={FileText}
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {content.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell>{item.subject}</TableCell>
                      <TableCell>
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {format(new Date(item.createdAt), "MMM d, yyyy")}
                      </TableCell>
                      <TableCell>
                        {item.rejectionReason && (
                          <span className="text-xs text-destructive">
                            Reason: {item.rejectionReason}
                          </span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
