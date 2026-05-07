"use client";

import { FileX } from "lucide-react";

export function EmptyState({ title = "No data found", description = "There's nothing to show here yet.", icon: Icon = FileX }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Icon className="h-12 w-12 text-muted-foreground/50 mb-4" />
      <h3 className="text-lg font-medium text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1 max-w-sm">{description}</p>
    </div>
  );
}
