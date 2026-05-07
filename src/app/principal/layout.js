"use client";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardLayout } from "@/layouts/dashboard-layout";
import { ROLES } from "@/utils/constants";

export default function PrincipalLayout({ children }) {
  return (
    <ProtectedRoute allowedRoles={[ROLES.PRINCIPAL]}>
      <DashboardLayout>{children}</DashboardLayout>
    </ProtectedRoute>
  );
}
