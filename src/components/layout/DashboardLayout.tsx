import { Outlet, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import {
  LayoutGrid,
  FileText,
  Users2,
  FolderCog,
  LogOut,
  Shield
} from "lucide-react";

export default function DashboardLayout() {
  const { user, logout } = useAuth();

  const menuItems = [
    { to: "/dashboard", label: "Dashboard", icon: <LayoutGrid size={18} /> },
    { to: "/dashboard/providers", label: "Proveedores", icon: <Users2 size={18} /> },
    { to: "/dashboard/contracts", label: "Contratos", icon: <FileText size={18} /> },
    { to: "/dashboard/categories", label: "Categorías", icon: <FolderCog size={18} /> },
  ];

  const handleLogout = () => {
    const ok = confirm("¿Cerrar sesión?");
    if (!ok) return;
    logout();
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">

      {/* SIDEBAR */}
      <aside className="hidden md:flex w-64 bg-slate-900 border-r border-slate-800 p-6 flex-col">
        <div className="flex items-center gap-2 mb-10">
          <Shield className="text-sky-400" size={26} />
          <h2 className="text-xl font-extrabold tracking-tight text-sky-400">
            NovaPartner
          </h2>
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          {menuItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                  isActive
                    ? "bg-sky-600 text-white shadow-lg shadow-sky-500/20"
                    : "hover:bg-slate-800 text-slate-300"
                }`
              }
            >
              {icon} {label}
            </NavLink>
          ))}
        </nav>

        {/* FOOTER USER */}
        <div className="pt-6 border-t border-slate-800 text-xs">
          <p className="text-slate-400 mb-1 truncate">
            👤 {user?.name ?? "Usuario"}
          </p>
          <p className="text-slate-500 mb-3 uppercase text-[10px] tracking-wide">
            {user?.role ?? "ROLE"}
          </p>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-rose-500 hover:text-rose-400 transition text-sm"
          >
            <LogOut size={16} /> Cerrar sesión
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-sm border-b border-slate-800 px-6 py-4 flex justify-between items-center">
          <div>
            <p className="text-xs text-slate-500">Bienvenido 👋</p>
            <p className="font-semibold text-slate-100">
              {user?.name}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-500">
              {new Date().toLocaleDateString("es-CL", {
                weekday: "long",
              })}
            </p>
            <p className="font-medium text-sky-400">
              {new Date().toLocaleDateString("es-CL", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </header>

        {/* CONTENT ROUTES */}
        <div className="p-6 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
