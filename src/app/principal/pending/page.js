"use client";

import { useState, useCallback } from "react";
import { useFetch } from "@/hooks/use-fetch";
import { mockApi } from "@/services/mock-api";
import { StatusBadge } from "@/components/common/status-badge";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { TableSkeleton } from "@/components/common/loading-skeletons";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle, XCircle, Clock, Loader2, Eye } from "lucide-react";
import { format } from "date-fns";
import toast from "react-hot-toast";

export default function PendingApprovalsPage() {
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [selectedContent, setSelectedContent] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectError, setRejectError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const fetchPending = useCallback(() => mockApi.getPendingContent(), []);

  const { data, loading, error, refetch } = useFetch(fetchPending, {
    immediate: true,
    deps: [],
  });

  const handleApprove = async (content) => {
    setActionLoading(content.id);
    try {
      await mockApi.approveContent(content.id);
      toast.success(`"${content.title}" has been approved`);
      refetch();
    } catch (err) {
      toast.error("Failed to approve content");
    } finally {
      setActionLoading(null);
    }
  };

  const openRejectModal = (content) => {
    setSelectedContent(content);
    setRejectReason("");
    setRejectError("");
    setRejectModalOpen(true);
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      setRejectError("Rejection reason is required");
      return;
    }
    if (rejectReason.trim().length < 10) {
      setRejectError("Please provide a more detailed reason (min 10 characters)");
      return;
    }

    setActionLoading(selectedContent.id);
    try {
      await mockApi.rejectContent(selectedContent.id, rejectReason.trim());
      toast.success(`"${selectedContent.title}" has been rejected`);
      setRejectModalOpen(false);
      refetch();
    } catch (err) {
      toast.error("Failed to reject content");
    } finally {
      setActionLoading(null);
    }
  };

  const openPreview = (content) => {
    setSelectedContent(content);
    setPreviewModalOpen(true);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Pending Approvals</h2>
          <p className="text-muted-foreground">Review and approve content submissions</p>
        </div>
        <TableSkeleton rows={4} cols={5} />
      </div>
    );
  }

  if (error) return <ErrorState message={error} onRetry={refetch} />;

  const pendingContent = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Pending Approvals</h2>
        <p className="text-muted-foreground">
          {pendingContent.length} item{pendingContent.length !== 1 ? "s" : ""} awaiting review
        </p>
      </div>

      {pendingContent.length === 0 ? (
        <EmptyState
          title="All caught up!"
          description="There are no pending content submissions to review."
          icon={CheckCircle}
        />
      ) : (
        <div className="grid gap-4">
          {pendingContent.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold truncate">{item.title}</h3>
                      <StatusBadge status={item.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {item.subject} - by {item.teacherName}
                    </p>
                    {item.description && (
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">
                      Submitted: {format(new Date(item.createdAt), "MMM d, yyyy 'at' h:mm a")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openPreview(item)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Preview
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleApprove(item)}
                      disabled={actionLoading === item.id}
                    >
                      {actionLoading === item.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </>
                      )}
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => openRejectModal(item)}
                      disabled={actionLoading === item.id}
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Reject Reason Modal */}
      <Dialog open={rejectModalOpen} onOpenChange={setRejectModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Content</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting &quot;{selectedContent?.title}&quot;.
              This will be visible to the teacher.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="reject-reason">Reason *</Label>
            <Textarea
              id="reject-reason"
              placeholder="Enter the reason for rejection..."
              value={rejectReason}
              onChange={(e) => {
                setRejectReason(e.target.value);
                setRejectError("");
              }}
              rows={4}
            />
            {rejectError && (
              <p className="text-xs text-destructive">{rejectError}</p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={actionLoading === selectedContent?.id}
            >
              {actionLoading === selectedContent?.id ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Modal */}
      <Dialog open={previewModalOpen} onOpenChange={setPreviewModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedContent?.title}</DialogTitle>
            <DialogDescription>
              {selectedContent?.subject} - {selectedContent?.teacherName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            {selectedContent?.description && (
              <p className="text-sm">{selectedContent.description}</p>
            )}
            <div className="rounded-lg border bg-muted/30 p-4 flex items-center justify-center min-h-[200px]">
              <div className="text-center text-muted-foreground">
                <Clock className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">File Preview</p>
                <p className="text-xs">{selectedContent?.fileName}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Start:</span>{" "}
                {selectedContent?.startTime &&
                  format(new Date(selectedContent.startTime), "MMM d, yyyy h:mm a")}
              </div>
              <div>
                <span className="text-muted-foreground">End:</span>{" "}
                {selectedContent?.endTime &&
                  format(new Date(selectedContent.endTime), "MMM d, yyyy h:mm a")}
              </div>
              <div>
                <span className="text-muted-foreground">Rotation:</span>{" "}
                {selectedContent?.rotationDuration}s
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
