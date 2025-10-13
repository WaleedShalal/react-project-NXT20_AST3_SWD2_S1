import { Outlet } from "react-router";

import TheFooter from "../../components/TheFooter/TheFooter";
import TheHeader from "../../components/TheHeader/TheHeader";

import "./MainLayout.css";
export default function MainLayout() {
  return (
    <div className="main-layout">
      <TheHeader />
      <main>
        <Outlet />
      </main>
      <TheFooter />
    </div>
  );
}
