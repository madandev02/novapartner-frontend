import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/dashboard";
import { FileText, CheckCircle, AlertTriangle, XCircle, BarChart3 } from "lucide-react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";

interface DashboardStats {
  totalContracts: number;
  activeContracts: number;
  expiringSoon: number;
  expiredContracts: number;
  expiringList?: { title: string; provider: string; endDate: string }[];
}

export default function DashboardHome() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then(setStats)
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return <p className="text-slate-400 animate-pulse">Cargando estadísticas...</p>;

  const cards = [
    {
      title: "Contratos",
      value: stats?.totalContracts ?? 0,
      color: "sky",
      icon: <FileText size={26} />,
    },
    {
      title: "Activos",
      value: stats?.activeContracts ?? 0,
      color: "emerald",
      icon: <CheckCircle size={26} />,
    },
    {
      title: "Por vencer",
      value: stats?.expiringSoon ?? 0,
      color: "amber",
      icon: <AlertTriangle size={26} />,
    },
    {
      title: "Expirados",
      value: stats?.expiredContracts ?? 0,
      color: "rose",
      icon: <XCircle size={26} />,
    },
  ];

  const chartData = [
    { name: "Activos", value: stats?.activeContracts ?? 0 },
    { name: "Por vencer", value: stats?.expiringSoon ?? 0 },
    { name: "Expirados", value: stats?.expiredContracts ?? 0 },
  ];

  return (
    <div className="text-slate-100">

      {/* HEADER */}
      <header className="flex items-center gap-3 mb-10">
        <BarChart3 size={26} className="text-sky-400" />
        <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
      </header>

      {/* CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map(card => (
          <StatCard key={card.title} {...card} />
        ))}
      </section>

      {/* BOTTOM CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">

        {/* CHART */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-md">
          <h3 className="text-lg font-bold mb-4 text-sky-400">
            Estado de contratos
          </h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="value" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ALERT PANEL */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-md">
          <h3 className="text-lg font-bold mb-4 text-amber-400">
            Contratos próximos a vencer
          </h3>

          {stats?.expiringSoon === 0 ? (
            <p className="text-slate-400 text-sm">
              Todo controlado 😎 No hay contratos por vencer.
            </p>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="pb-2 text-left">Contrato</th>
                  <th className="pb-2 text-left">Proveedor</th>
                  <th className="pb-2 text-left">Vence</th>
                </tr>
              </thead>
              <tbody>
                {stats?.expiringList?.map((c, i) => (
                  <tr key={i} className="border-t border-slate-800">
                    <td className="py-2">{c.title}</td>
                    <td className="py-2">{c.provider}</td>
                    <td className="py-2">{new Date(c.endDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  color,
  icon,
}: {
  title: string;
  value: number;
  color: string;
  icon: JSX.Element;
}) {
  const colorMap: Record<string, string> = {
    sky: "text-sky-500",
    emerald: "text-emerald-500",
    amber: "text-amber-400",
    rose: "text-rose-500",
  };

  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-md flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-slate-400 text-sm">{title}</p>
        <span className={`${colorMap[color]}`}>{icon}</span>
      </div>
      <p className="text-4xl font-extrabold">{value}</p>
    </div>
  );
}
