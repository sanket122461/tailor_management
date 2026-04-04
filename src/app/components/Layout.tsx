import { Outlet, Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Users,
  Ruler,
  ShoppingBag,
  Receipt,
  Package,
  BarChart3,
  Scissors
} from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/customers", icon: Users, label: "Customers" },
    { path: "/orders", icon: ShoppingBag, label: "Orders" },
    { path: "/billing", icon: Receipt, label: "Billing" },
    { path: "/inventory", icon: Package, label: "Inventory" },
    { path: "/reports", icon: BarChart3, label: "Reports" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-indigo-600 to-indigo-800 text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-indigo-500">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg">
              <Scissors className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="font-bold text-xl">TailorPro</h1>
              <p className="text-xs text-indigo-200">Management System</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  active
                    ? "bg-white text-indigo-600 shadow-lg"
                    : "text-indigo-100 hover:bg-indigo-700"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-indigo-500">
          <div className="bg-indigo-700 rounded-lg p-3">
            <p className="text-sm font-medium">Need Help?</p>
            <p className="text-xs text-indigo-200 mt-1">Contact Support</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
