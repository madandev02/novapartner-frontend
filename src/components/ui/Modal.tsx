import type { ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title: string;
}

export default function Modal({ open, onClose, children, title }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-900 w-full max-w-lg rounded-xl border border-slate-800 p-6 shadow-xl">
        <h3 className="text-xl font-bold mb-4 text-sky-400">{title}</h3>

        {children}

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-2 bg-slate-800 hover:bg-slate-700 transition rounded-lg text-sm"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
