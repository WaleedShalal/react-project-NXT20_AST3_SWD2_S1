import React from "react";
import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <h2>AuthLayout</h2>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
