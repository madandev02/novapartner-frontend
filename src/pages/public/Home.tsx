import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col">
      {/* NAVBAR */}
      <header className="sticky top-0 bg-slate-950/80 backdrop-blur-sm flex justify-between items-center px-8 py-4 border-b border-slate-800 z-50">
        <h1 className="text-2xl font-bold text-sky-400 tracking-tight">
          NovaPartner
        </h1>
        <nav className="space-x-8 text-sm font-medium">
          <a href="#features" className="hover:text-sky-400">Funcionalidades</a>
          <a href="#solution" className="hover:text-sky-400">Solución</a>
          <a href="#target" className="hover:text-sky-400">Clientes</a>

          <Link
            to="/login"
            className="px-4 py-2 bg-sky-600 hover:bg-sky-500 rounded-md transition"
          >
            Ingresar
          </Link>
        </nav>
      </header>

      {/* HERO */}
      <section className="flex flex-col items-center text-center pt-32 pb-20 px-6">
        <h2 className="text-6xl font-black mb-6 leading-tight">
          La forma más segura<br />de gestionar proveedores 🏢
        </h2>

        <p className="text-lg text-slate-300 max-w-2xl">
          NovaPartner es una plataforma inteligente para administrar proveedores y contratos,
          automatizar alertas y garantizar el cumplimiento con seguridad nivel empresarial.
        </p>

        <div className="mt-10 flex gap-4">
          <Link
            to="/login"
            className="px-8 py-3 text-lg font-medium bg-sky-600 hover:bg-sky-500 rounded-lg"
          >
            Ingresar ahora
          </Link>
          <a
            href="#features"
            className="px-8 py-3 text-lg font-medium border border-sky-600 hover:bg-sky-600/20 rounded-lg transition"
          >
            Ver más
          </a>
        </div>

        <p className="text-slate-500 text-sm mt-4">
          *Solo usuarios autorizados
        </p>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-slate-900 py-24 border-y border-slate-800">
        <h3 className="text-3xl font-bold text-center text-sky-400 mb-12">
          Qué puedes hacer con NovaPartner
        </h3>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-6 bg-slate-800/30 rounded-xl border border-slate-700 hover:border-sky-600 transition">
            <h4 className="font-semibold text-lg text-sky-400">Dashboard Ejecutivo</h4>
            <p className="text-slate-400 text-sm mt-2">
              KPIs de contratos, proveedores, costos y alertas de expiración.
            </p>
          </div>

          <div className="p-6 bg-slate-800/30 rounded-xl border border-slate-700 hover:border-sky-600 transition">
            <h4 className="font-semibold text-lg text-sky-400">Gestión Total</h4>
            <p className="text-slate-400 text-sm mt-2">
              CRUD de proveedores, categorías y contratos con filtros y búsqueda avanzada.
            </p>
          </div>

          <div className="p-6 bg-slate-800/30 rounded-xl border border-slate-700 hover:border-sky-600 transition">
            <h4 className="font-semibold text-lg text-sky-400">Seguridad Pro</h4>
            <p className="text-slate-400 text-sm mt-2">
              Roles, sesiones seguras, logs de acceso y cumplimiento normativo.
            </p>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="solution" className="py-24 max-w-5xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold text-sky-400">Automatiza. Controla. Optimiza.</h3>
        <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg">
          Olvídate de hojas de cálculo y correos perdidos. NovaPartner centraliza la gestión y
          automatiza alertas críticas para evitar riesgos legales y financieros.
        </p>
      </section>

      {/* TARGET */}
      <section
        id="target"
        className="bg-slate-900 py-24 border-t border-slate-800 text-center"
      >
        <h3 className="text-3xl font-bold text-sky-400">
          Diseñado para equipos exigentes
        </h3>
        <p className="max-w-2xl mx-auto text-slate-400 mt-4">
          Ideal para áreas de administración, compras, TI, y control de proveedores en empresas
          que buscan orden, transparencia y seguridad.
        </p>
      </section>

      {/* CTA FINAL */}
      <section className="text-center py-20">
        <h4 className="text-2xl font-semibold text-slate-200 mb-4">
          ¿Listo para gestionar proveedores con excelencia?
        </h4>
        <Link
          to="/login"
          className="px-8 py-3 rounded-lg text-lg bg-sky-600 hover:bg-sky-500"
        >
          Iniciar sesión
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-slate-600 text-xs border-t border-slate-900">
        © {new Date().getFullYear()} NovaPartner — Gestión profesional de proveedores y contratos
      </footer>
    </div>
  );
}
