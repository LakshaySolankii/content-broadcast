"use client";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardLayout } from "@/layouts/dashboard-layout";
import { ROLES } from "@/utils/constants";

export default function TeacherLayout({ children }) {
  return (
    <ProtectedRoute allowedRoles={[ROLES.TEACHER]}>
      <DashboardLayout>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}
