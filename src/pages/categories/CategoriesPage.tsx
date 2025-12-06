import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { api } from "../../services/api";
import { useAuth } from "../../hooks/useAuth";
import Modal from "../../components/ui/Modal";

interface Category {
  _id: string;
  name: string;
}

export default function CategoriesPage() {
  const { user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/categories");
      setCategories(Array.isArray(data.categories) ? data.categories : []);
    } catch (error) {
      console.error(error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      await api.post("/categories", { name });
      setName("");
      setOpenModal(false);
      fetchCategories();
    } catch (error) {
      console.error(error);
      setErrorMsg("No se pudo crear la categoría");
    } finally {
      setSubmitting(false);
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm("¿Eliminar categoría?")) return;
    try {
      await api.delete(`/categories/${id}`);
      fetchCategories();
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="text-slate-100">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-sky-400">Categorías</h1>

        {user?.role === "ADMIN" && (
          <button
            onClick={() => setOpenModal(true)}
            className="bg-sky-600 hover:bg-sky-500 px-4 py-2 rounded-lg flex gap-2 items-center"
          >
            <Plus size={18} /> Nueva categoría
          </button>
        )}
      </div>

      {loading && <p className="text-slate-400 animate-pulse">Cargando categorías...</p>}

      {!loading && categories.length === 0 && (
        <p className="text-slate-500">No hay categorías aún 🚀</p>
      )}

      {!loading && categories.length > 0 && (
        <table className="w-full border-separate border-spacing-y-3 text-left">
          <thead className="text-slate-400 text-sm">
            <tr>
              <th className="px-3 py-2">Nombre</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c._id} className="bg-slate-900/60 border border-slate-800">
                <td className="px-3 py-3 font-medium">{c.name}</td>
                {user?.role === "ADMIN" && (
                  <td className="px-3 py-3 text-right">
                    <button
                      onClick={() => deleteCategory(c._id)}
                      className="text-rose-500 hover:text-rose-400 flex items-center gap-1 text-sm"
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

      <Modal open={openModal} onClose={() => !submitting && setOpenModal(false)} title="Nueva Categoría">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-slate-400">Nombre *</label>
            <input
              required
              className="input"
              placeholder="Ej: Servicios TI"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          {errorMsg && <p className="text-sm text-red-500">{errorMsg}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-sky-600 hover:bg-sky-500 py-2 rounded-md"
          >
            {submitting ? "Guardando..." : "Guardar"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
