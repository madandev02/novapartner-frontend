import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { useAuth } from "../../hooks/useAuth";
import Modal from "../../components/ui/Modal";
import { Plus, Trash2 } from "lucide-react";

type ContractStatus = "ACTIVE" | "EXPIRED" | "EXPIRING_SOON";

interface Provider { _id: string; name: string; }
interface Category { _id: string; name: string; }

interface Contract {
  _id: string;
  title: string;
  provider: Provider;
  category: Category;
  endDate: string;
  cost: number;
  status: ContractStatus;
}

interface ContractForm {
  title: string;
  providerId: string;
  categoryId: string;
  startDate: string;
  endDate: string;
  cost: string;
}

export default function ContractsPage() {
  const { user } = useAuth();

  const [contracts, setContracts] = useState<Contract[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [form, setForm] = useState<ContractForm>({
    title: "",
    providerId: "",
    categoryId: "",
    startDate: "",
    endDate: "",
    cost: "",
  });

  // 🎨 Funciones de UI
  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("es-CL");

  const formatMoney = (value: number) =>
    new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0,
    }).format(value);

  const getStatusLabel = (status: ContractStatus) => {
    switch (status) {
      case "ACTIVE": return "Activo";
      case "EXPIRING_SOON": return "Por vencer";
      case "EXPIRED": return "Vencido";
      default: return status;
    }
  };

  const getStatusBadgeClasses = (status: ContractStatus) => {
    switch (status) {
      case "ACTIVE":
        return "bg-emerald-600/20 text-emerald-300 border border-emerald-500/40";
      case "EXPIRING_SOON":
        return "bg-amber-500/20 text-amber-400 border border-amber-500/40";
      case "EXPIRED":
        return "bg-rose-600/20 text-rose-400 border border-rose-500/40";
      default:
        return "bg-slate-700 text-slate-300";
    }
  };

  // 🧩 API Calls
  const fetchContracts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/contracts");
      setContracts(data.contracts ?? []);
    } finally {
      setLoading(false);
    }
  };

  const fetchMeta = async () => {
    const [provRes, catRes] = await Promise.all([
      api.get("/providers"),
      api.get("/categories"),
    ]);

    setProviders(provRes.data.providers ?? []);
    setCategories(catRes.data.categories ?? []);
  };

  useEffect(() => { fetchContracts(); }, []);
  useEffect(() => { if (openModal) fetchMeta(); }, [openModal]);

  const resetForm = () => {
    setForm({
      title: "",
      providerId: "",
      categoryId: "",
      startDate: "",
      endDate: "",
      cost: "",
    });
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      await api.post("/contracts", {
        title: form.title,
        provider: form.providerId,
        category: form.categoryId,
        startDate: form.startDate,
        endDate: form.endDate,
        cost: form.cost,
      });

      setOpenModal(false);
      resetForm();
      fetchContracts();
    } catch (err: any) {
      setErrorMsg(
        err?.response?.data?.errors?.[0]?.message ??
        err?.response?.data?.message ??
        "No se pudo crear el contrato"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const deleteContract = async (id: string) => {
    if (!confirm("¿Eliminar contrato?")) return;
    await api.delete(`/contracts/${id}`);
    fetchContracts();
  };


  return (
    <div className="text-slate-100">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-sky-400">Contratos</h1>
        {user?.role === "ADMIN" && (
          <button
            onClick={() => setOpenModal(true)}
            className="flex items-center gap-2 bg-sky-600 hover:bg-sky-500 px-4 py-2 rounded-lg text-sm"
          >
            <Plus size={18} /> Nuevo contrato
          </button>
        )}
      </div>

      {/* EMPTY STATE */}
      {!loading && contracts.length === 0 && (
        <p className="text-slate-500">
          No hay contratos aún. ¡Crea el primero! 📄
        </p>
      )}

      {/* TABLE */}
      {!loading && contracts.length > 0 && (
        <table className="w-full text-left text-sm border-separate border-spacing-y-2">
          <thead>
            <tr className="text-slate-400">
              <th className="px-3 py-2">Título</th>
              <th className="px-3 py-2">Proveedor</th>
              <th className="px-3 py-2">Categoría</th>
              <th className="px-3 py-2">Fin</th>
              <th className="px-3 py-2 text-right">Costo</th>
              <th className="px-3 py-2">Estado</th>
              {user?.role === "ADMIN" && <th className="px-3 py-2 text-right"></th>}
            </tr>
          </thead>
          <tbody>
            {contracts.map((c) => (
              <tr key={c._id} className="bg-slate-900/60 border border-slate-800 rounded-lg">
                <td className="px-3 py-3">{c.title}</td>
                <td className="px-3 py-3">{c.provider?.name}</td>
                <td className="px-3 py-3">{c.category?.name}</td>
                <td className="px-3 py-3">{formatDate(c.endDate)}</td>
                <td className="px-3 py-3 text-right">{formatMoney(c.cost)}</td>
                <td className="px-3 py-3">
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeClasses(c.status)}`}>
                    {getStatusLabel(c.status)}
                  </span>
                </td>
                {user?.role === "ADMIN" && (
                  <td className="px-3 py-3 text-right">
                    <button
                      onClick={() => deleteContract(c._id)}
                      className="text-rose-500 hover:text-rose-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* MODAL */}
      <Modal
        open={openModal}
        onClose={() => { if (!submitting) { setOpenModal(false); resetForm(); }}}
        title="Nuevo Contrato"
      >
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            required className="input"
            placeholder="Ej: Mantención redes 2025"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <select required className="input"
            value={form.providerId}
            onChange={(e) => setForm({ ...form, providerId: e.target.value })}
          >
            <option value="">Selecciona proveedor</option>
            {providers.map((p) => (
              <option key={p._id} value={p._id}>{p.name}</option>
            ))}
          </select>

          <select required className="input"
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
          >
            <option value="">Selecciona categoría</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-4">
            <input type="date" required className="input"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
            <input type="date" required className="input"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            />
          </div>

          <input type="number" min={0} required className="input"
            placeholder="Costo"
            value={form.cost}
            onChange={(e) => setForm({ ...form, cost: e.target.value })}
          />

          {errorMsg && (
            <p className="text-sm text-rose-400">{errorMsg}</p>
          )}

          <button disabled={submitting}
            className="w-full bg-sky-600 hover:bg-sky-500 py-2 rounded-md disabled:opacity-50"
          >
            {submitting ? "Guardando..." : "Guardar contrato"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
