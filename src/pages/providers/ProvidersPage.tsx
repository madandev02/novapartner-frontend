import { useEffect, useState } from "react";
import { api } from "../../services/api";
import { Plus, Trash2 } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Modal from "../../components/ui/Modal";

interface Category {
  _id: string;
  name: string;
}

interface Provider {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  category?: Category;
}

export default function ProvidersPage() {
  const { user } = useAuth();

  const [providers, setProviders] = useState<Provider[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    categoryId: "",
  });

  const fetchProviders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/providers");
      setProviders(Array.isArray(data.providers) ? data.providers : []);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await api.get("/categories");
      setCategories(Array.isArray(data.categories) ? data.categories : []);
    } catch (e) {
      console.error(e);
      setCategories([]);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  useEffect(() => {
    if (open) fetchCategories();
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/providers", {
      name: form.name,
      email: form.email || undefined,
      phone: form.phone || undefined,
      category: form.categoryId,
    });

    setOpen(false);
    setForm({ name: "", email: "", phone: "", categoryId: "" });
    fetchProviders();
  };

  const deleteProvider = async (id: string) => {
    if (!confirm("¿Eliminar proveedor?")) return;
    await api.delete(`/providers/${id}`);
    fetchProviders();
  };

  return (
    <div className="text-slate-100">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-sky-400">Proveedores</h1>

        {user?.role === "ADMIN" && (
          <button
            onClick={() => setOpen(true)}
            className="bg-sky-600 hover:bg-sky-500 px-4 py-2 rounded-lg flex gap-2 items-center transition"
          >
            <Plus size={18} /> Nuevo proveedor
          </button>
        )}
      </div>

      {loading && <p className="text-slate-400 animate-pulse">Cargando proveedores...</p>}
      {!loading && providers.length === 0 && <p className="text-slate-500">No hay proveedores aún 🚀</p>}

      {!loading && providers.length > 0 && (
        <table className="w-full border-separate border-spacing-y-3 text-left">
          <thead>
            <tr className="text-slate-400 text-sm">
              <th className="px-3 py-2">Nombre</th>
              <th className="px-3 py-2">Correo</th>
              <th className="px-3 py-2">Teléfono</th>
              <th className="px-3 py-2">Categoría</th>
              {user?.role === "ADMIN" && <th className="px-3 py-2 text-right">Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {providers.map((p) => (
              <tr
                key={p._id}
                className="bg-slate-900/60 border border-slate-800 rounded-lg"
              >
                <td className="px-3 py-3 font-medium">{p.name}</td>
                <td className="px-3 py-3">{p.email ?? "-"}</td>
                <td className="px-3 py-3">{p.phone ?? "-"}</td>
                <td className="px-3 py-3">{p.category?.name ?? "-"}</td>

                {user?.role === "ADMIN" && (
                  <td className="px-3 py-3 text-right">
                    <button
                      onClick={() => deleteProvider(p._id)}
                      className="text-rose-500 hover:text-rose-400 transition flex gap-1 ml-auto"
                    >
                      <Trash2 size={16} /> Eliminar
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Nuevo proveedor">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            className="input"
            placeholder="Nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input"
            placeholder="Correo"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="input"
            placeholder="Teléfono"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          {categories.length > 0 ? (
            <select
              required
              className="input"
              value={form.categoryId}
              onChange={(e) =>
                setForm({ ...form, categoryId: e.target.value })
              }
            >
              <option value="">Selecciona categoría</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-amber-400 text-sm">Debes crear una categoría antes</p>
          )}

          <button className="w-full bg-sky-600 hover:bg-sky-500 py-2 rounded-md font-medium">
            Guardar
          </button>
        </form>
      </Modal>
    </div>
  );
}
