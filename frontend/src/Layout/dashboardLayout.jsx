import { useState } from "react";
import Header from "../pages/Header/Header";
import Sidebar from "../components/SideBar";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-gradient-to-b from-[#132737] to-[#081e2d] min-h-screen overflow-x-hidden">
      <Header
        fixed={true}
        isSidebarOpen={sidebarOpen}
        onMenuClick={() => setSidebarOpen(prev => !prev)}
      />

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main
        className="flex-1 py-5 pt-20"
        style={{ minHeight: "calc(100vh - 80px)" }}
      >
        <Outlet />
      </main>
    </div>
  );
}
