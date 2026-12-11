"use client";

import { useState } from "react";
import { CheckCircle2, Circle, PlayCircle } from "lucide-react";
import ProgressBar from "@/design-system/atoms/ProgressBar";
import CampoBusca, { normalizarBusca } from "@/design-system/molecules/CampoBusca";
import type { AlunoCursoRelatorio } from "@/lib/relatorios";

const STATUS_ESTILO = {
  concluído: "bg-success-container text-success",
  "em andamento": "bg-warning-container text-warning",
  "não iniciado": "bg-surface-container-high text-on-surface-variant",
};

const STATUS_ICONE = {
  concluído: CheckCircle2,
  "em andamento": PlayCircle,
  "não iniciado": Circle,
};

export default function TabelaAlunosCurso({ alunos }: { alunos: AlunoCursoRelatorio[] }) {
  const [busca, setBusca] = useState("");
  const termo = normalizarBusca(busca);
  const ordenados = [...alunos].sort((a, b) => a.nome.localeCompare(b.nome));
  const filtrados = termo
    ? ordenados.filter((a) => normalizarBusca(`${a.nome} ${a.email}`).includes(termo))
    : ordenados;

  return (
    <div>
      <CampoBusca value={busca} onChange={setBusca} className="mb-3 max-w-md" />
      <div className="bg-surface rounded-card-lg shadow-soft overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant">
              <th className="px-6 py-3">Nome</th>
              <th className="px-6 py-3">Turma</th>
              <th className="px-6 py-3">Progresso</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Concluído em</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map((a) => {
              const Icone = STATUS_ICONE[a.status];
              return (
                <tr key={a.id} className="border-b border-outline-variant last:border-0">
                  <td className="px-6 py-3">
                    <p className="text-on-surface font-medium">{a.nome}</p>
                    <p className="text-xs text-on-surface-variant">{a.email}</p>
                  </td>
                  <td className="px-6 py-3 text-on-surface-variant">{a.turma ?? "—"}</td>
                  <td className="px-6 py-3 w-40">
                    <ProgressBar value={a.percentual} />
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-pill px-3 py-1 text-xs font-bold uppercase tracking-widest ${STATUS_ESTILO[a.status]}`}
                    >
                      <Icone size={12} /> {a.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-on-surface-variant">
                    {a.concluidoEm ? new Date(a.concluidoEm).toLocaleDateString("pt-BR") : "—"}
                  </td>
                </tr>
              );
            })}
            {filtrados.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-on-surface-variant">
                  {termo ? "Nenhum aluno encontrado para essa busca." : "Nenhum aluno com acesso a este curso."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
