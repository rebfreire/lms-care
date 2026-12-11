import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import Breadcrumb from "@/design-system/molecules/Breadcrumb";
import PageHeader from "@/design-system/organisms/PageHeader";
import { getRelatorioCursoDetalhado, getNomeCurso } from "@/lib/relatorios";
import TabelaAlunosCurso from "./TabelaAlunosCurso";

export default async function RelatorioCursoPage({ params }: { params: Promise<{ cursoId: string }> }) {
  const { cursoId } = await params;
  const nomeCurso = await getNomeCurso(cursoId);
  if (!nomeCurso) notFound();

  const alunos = await getRelatorioCursoDetalhado(cursoId);
  const concluidos = alunos.filter((a) => a.status === "concluído").length;

  return (
    <div>
      <Breadcrumb className="mb-4" items={[{ label: "Relatórios", href: "/admin/relatorios" }, { label: nomeCurso }]} />

      <PageHeader
        title={nomeCurso}
        description={`${concluidos} de ${alunos.length} concluíram este curso — lista completa pra auditoria/conferência.`}
        actions={
          <a href={`/admin/relatorios/cursos/${cursoId}/export`}>
            <span className="inline-flex items-center gap-2 rounded-pill bg-primary text-on-primary px-5 py-2.5 text-sm font-semibold hover:opacity-90 cursor-pointer">
              <Download size={16} /> Exportar CSV
            </span>
          </a>
        }
      />

      <TabelaAlunosCurso alunos={alunos} />
    </div>
  );
}
