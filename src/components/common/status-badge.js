"use client";

import { Badge } from "@/components/ui/badge";
import { CONTENT_STATUS } from "@/utils/constants";
import { cn } from "@/lib/utils";

const statusConfig = {
  [CONTENT_STATUS.PENDING]: {
    label: "Pending",
    className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
  },
  [CONTENT_STATUS.APPROVED]: {
    label: "Approved",
    className: "bg-green-100 text-green-800 hover:bg-green-100",
  },
  [CONTENT_STATUS.REJECTED]: {
    label: "Rejected",
    className: "bg-red-100 text-red-800 hover:bg-red-100",
  },
};

export function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig[CONTENT_STATUS.PENDING];
  return (
    <Badge variant="secondary" className={cn("font-medium", config.className)}>
      {config.label}
    </Badge>
  );
}
