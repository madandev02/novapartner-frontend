import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { Link } from "react-router-dom";

export default function Login() {
  const { login, loading } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(form.email, form.password);
    window.location.href = "/dashboard"; // redirect after login
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 p-8 rounded-xl w-full max-w-md border border-slate-800"
      >
        <h1 className="text-3xl font-bold text-center text-sky-400 mb-6">
          NovaPartner
        </h1>

        <div className="space-y-4">
          <input
            type="email"
            required
            placeholder="correo@empresa.com"
            className="input"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            required
            placeholder="Contraseña"
            className="input"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-sky-600 hover:bg-sky-500 transition rounded-md font-bold"
          >
            {loading ? "Iniciando..." : "Ingresar"}
          </button>
        </div>

        <Link
          to="/"
          className="block text-center mt-4 text-slate-400 hover:text-sky-400 text-sm"
        >
          ← Volver
        </Link>
      </form>
    </div>
  );
}
