import { Outlet } from "react-router-dom";
import Sidebar from "../component/Sidebar"; // juga 'component'
import { useState } from "react";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="flex-1 p-4">
        <Outlet />
      </div>
    </div>
  );
}
