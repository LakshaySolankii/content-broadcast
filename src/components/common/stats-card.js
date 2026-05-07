"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatsCard({ title, value, icon: Icon, className, variant = "default" }) {
  const variants = {
    default: "text-foreground",
    pending: "text-yellow-600",
    approved: "text-green-600",
    rejected: "text-red-600",
  };

  return (
    <Card className={cn("transition-shadow hover:shadow-md", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {Icon && <Icon className={cn("h-4 w-4", variants[variant])} />}
      </CardHeader>
      <CardContent>
        <div className={cn("text-2xl font-bold", variants[variant])}>
          {value}
        </div>
      </CardContent>
    </Card>
  );
}
