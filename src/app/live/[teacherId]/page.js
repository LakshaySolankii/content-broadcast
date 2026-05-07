"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "next/navigation";
import { mockApi } from "@/services/mock-api";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Monitor, Radio } from "lucide-react";

const POLL_INTERVAL = 30000; // 30 seconds

export default function LivePage() {
  const params = useParams();
  const teacherId = params.teacherId;
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);
  const hasFetched = useRef(false);

  const fetchLiveContent = useCallback(async () => {
    try {
      const result = await mockApi.getLiveContent(teacherId);
      setContent(result.data || []);
      setError(null);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load content");
    } finally {
      setLoading(false);
    }
  }, [teacherId]);

  // Initial fetch + polling
  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchLiveContent();
    }
    const pollInterval = setInterval(fetchLiveContent, POLL_INTERVAL);
    return () => clearInterval(pollInterval);
  }, [fetchLiveContent]);

  // Auto-rotation between content items
  useEffect(() => {
    if (content.length <= 1) return;

    const duration = (content[currentIndex]?.rotationDuration || 30) * 1000;
    intervalRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % content.length);
    }, duration);

    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [currentIndex, content]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="mt-3 text-sm text-muted-foreground">Loading live content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <ErrorState message={error} onRetry={fetchLiveContent} />
      </div>
    );
  }

  if (content.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <EmptyState
          title="No content available"
          description="There is no active content being broadcast at this time. Please check back later."
          icon={Monitor}
        />
      </div>
    );
  }

  const currentContent = content[currentIndex];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Radio className="h-4 w-4 text-red-500 animate-pulse" />
          <span className="text-sm font-medium text-red-600">LIVE</span>
        </div>
        <Badge variant="outline">
          {currentIndex + 1} / {content.length}
        </Badge>
      </div>

      {/* Content Display */}
      <div className="max-w-4xl mx-auto">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            {/* Image area */}
            <div className="bg-muted/30 flex items-center justify-center min-h-[400px] p-8">
              <div className="text-center">
                <Monitor className="h-16 w-16 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">Content Display Area</p>
                <p className="text-xs text-muted-foreground">{currentContent.fileName}</p>
              </div>
            </div>

            {/* Info */}
            <div className="p-6 space-y-2">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold">{currentContent.title}</h2>
                <Badge>{currentContent.subject}</Badge>
              </div>
              {currentContent.description && (
                <p className="text-muted-foreground">{currentContent.description}</p>
              )}
              <p className="text-xs text-muted-foreground">
                By {currentContent.teacherName}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Content indicators */}
        {content.length > 1 && (
          <div className="flex justify-center gap-2 mt-4">
            {content.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex
                    ? "w-6 bg-primary"
                    : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
