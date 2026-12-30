/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useApi } from "@/hooks/useApi";
import { LoginForm } from "@/components/admin/LoginForm";
import { ErrorNote, Loading } from "@/components/admin/ui";

export default function LoginPage() {
  const { data, error } = useApi("/api/auth/me");
  useEffect(() => {
    document.title = "Sign in — BPOH Admin";
  }, []);

  if (error) return <div className="mx-auto max-w-lg space-y-3 p-8"><ErrorNote>{error}</ErrorNote><button type="button" className="btn-admin" onClick={() => window.location.reload()}>Try again</button></div>;
  if (!data) return <Loading />;
  if (data.admin) return <Navigate to="/admin" replace />;
  return <LoginForm dbReady={data.dbReady} />;
}
