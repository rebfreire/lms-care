"use client";

import { Search, X } from "lucide-react";

interface CampoBuscaProps {
  value: string;
  onChange: (valor: string) => void;
  placeholder?: string;
  className?: string;
}

/** Normaliza texto pra busca: sem acento, minúsculo (pega nomes em NFD também). */
export function normalizarBusca(texto: string): string {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export default function CampoBusca({
  value,
  onChange,
  placeholder = "Buscar por nome ou e-mail",
  className = "",
}: CampoBuscaProps) {
  return (
    <div className={`relative ${className}`}>
      <Search
        size={16}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-pill border border-outline-variant bg-surface pl-11 pr-10 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Limpar busca"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
