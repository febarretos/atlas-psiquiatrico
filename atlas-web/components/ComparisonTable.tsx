import Link from "next/link";
import { resumoGestacao } from "../lib/gestacao";
import { Medicamento } from "../data/types";
import {
  corCargaAnticolinergica,
  corLactacao,
  rotuloLactacao,
} from "../lib/populacoesEspeciais";
import Badge from "./Badge";
import Rating from "./Rating";

interface Props {
  medicamentos: Medicamento[];
  foco?: string;
}

export default function ComparisonTable({
  medicamentos, foco="Tudo",
}: Props) {
  const linhas = [
    {
      titulo: "Classe",
      render: (m: Medicamento) => m.classe,
    },
    {
      titulo: "Subclasse",
      render: (m: Medicamento) => m.subclasse ?? "-",
    },
    {
      titulo: "Posologias",
      render: (m: Medicamento) => (
        <div className="space-y-2">
          {m.posologias.map((p) => (
            <div key={p.indicacao}>
              <div className="font-medium">
                {p.indicacao}
              </div>

              <div className="text-sm text-ink-2">
                {p.doseInicial} → {p.doseUsual} (máx. {p.doseMaxima})
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      titulo: "Meia-vida",
      render: (m: Medicamento) => m.meiaVida ?? "-",
    },
    {
      titulo: "Ganho de peso",
      render: (m: Medicamento) => (
        <Rating value={m.ganhoPeso} />
      ),
    },
    {
      titulo: "Sedação",
      render: (m: Medicamento) => (
        <Rating value={m.sedacao} />
      ),
    },
    {
      titulo: "Disfunção sexual",
      render: (m: Medicamento) => (
        <Rating value={m.sexual} />
      ),
    },
    {
      titulo: "QT",
      render: (m: Medicamento) => (
        <Rating value={m.qt} />
      ),
    },
    {
      titulo: "Sintomas extrapiramidais",
      render: (m: Medicamento) =>
        m.sintomasExtrapiramidais ? (
          <Rating value={m.sintomasExtrapiramidais} />
        ) : (
          <span className="text-ink-4">—</span>
        ),
    },
    {
      titulo: "Hiperprolactinemia",
      render: (m: Medicamento) =>
        m.hiperprolactinemia ? (
          <Rating value={m.hiperprolactinemia} />
        ) : (
          <span className="text-ink-4">—</span>
        ),
    },
    {
      titulo: "Risco metabólico",
      render: (m: Medicamento) =>
        m.riscoMetabolico ? (
          <Rating value={m.riscoMetabolico} />
        ) : (
          <span className="text-ink-4">—</span>
        ),
    },
    {
      titulo: "Hipotensão ortostática",
      render: (m: Medicamento) =>
        m.hipotensaoOrtostatica ? (
          <Rating value={m.hipotensaoOrtostatica} />
        ) : (
          <span className="text-ink-4">—</span>
        ),
    },
    {
      titulo: "Risco convulsivo",
      render: (m: Medicamento) =>
        m.riscoConvulsivo ? (
          <Rating value={m.riscoConvulsivo} />
        ) : (
          <span className="text-ink-4">—</span>
        ),
    },
    {
      titulo: "Sintomas de descontinuação",
      render: (m: Medicamento) =>
        m.sintomasDescontinuacao ? (
          <Rating value={m.sintomasDescontinuacao} />
        ) : (
          <span className="text-ink-4">—</span>
        ),
    },
    {
      titulo: "Atividade serotoninérgica",
      render: (m: Medicamento) =>
        m.serotoninergico === undefined ? (
          <span className="text-ink-4">—</span>
        ) : (
          <Badge color={m.serotoninergico ? "yellow" : "gray"}>
            {m.serotoninergico ? "Serotoninérgico" : "Não serotoninérgico"}
          </Badge>
        ),
    },
    {
      titulo: "Carga anticolinérgica",
      render: (m: Medicamento) =>
        m.cargaAnticolinergica ? (
          <Badge color={corCargaAnticolinergica[m.cargaAnticolinergica]}>
            {m.cargaAnticolinergica}
          </Badge>
        ) : (
          <span className="text-ink-4">—</span>
        ),
    },
    {
      titulo: "Gravidez",
      render: (m: Medicamento) =>
        <Link href={"/gestacao?farmaco="+encodeURIComponent(m.nome)} className="text-sm text-accent underline">{resumoGestacao(m.nome) ?? "Consultar guia"}</Link>,
    },
    {
      titulo: "Lactação",
      render: (m: Medicamento) =>
        m.lactacaoCategoria ? (
          <Badge color={corLactacao[m.lactacaoCategoria]}>
            {rotuloLactacao[m.lactacaoCategoria]}
          </Badge>
        ) : (
          <span className="text-ink-4">—</span>
        ),
    },
    {
      titulo: "Insuficiência renal",
      render: (m: Medicamento) =>
        m.ajusteRenalNecessario === undefined ? (
          <span className="text-ink-4">—</span>
        ) : (
          <Badge color={m.ajusteRenalNecessario ? "yellow" : "green"}>
            {m.ajusteRenalNecessario ? "Requer ajuste/cautela" : "Sem ajuste necessário"}
          </Badge>
        ),
    },
    {titulo:"Indicações da ficha",render:(m:Medicamento)=>m.indicacoes.join(" · ")||"—"},
    {titulo:"Metabolização",render:(m:Medicamento)=>m.metabolizacao||"—"},
    {titulo:"Função renal",render:(m:Medicamento)=>m.renal||"—"},
    {titulo:"Função hepática",render:(m:Medicamento)=>m.hepatica||"—"},
    {titulo:"Contraindicações",render:(m:Medicamento)=>m.contraIndicacoes?.join(" · ")||"—"},
    {titulo:"Fontes da ficha",render:(m:Medicamento)=>m.referencias?.length?
      <ul className="space-y-2 text-sm">{m.referencias.map((r,i)=><li key={i}>{r}</li>)}</ul>:"Sem referências cadastradas"},
  ];
  const clinica=["Classe","Subclasse","Posologias","Meia-vida","Indicações da ficha","Metabolização","Contraindicações"];
  const especiais=["Gravidez","Lactação","Insuficiência renal","Função renal","Função hepática"];
  const visiveis=linhas.filter(({titulo:t})=>foco==="Tudo"||t==="Fontes da ficha"||
    (foco==="Uso clínico"?clinica.includes(t):foco==="Populações especiais"?especiais.includes(t):!clinica.includes(t)&&!especiais.includes(t)));

  return (
    <div className="max-h-[70dvh] overflow-auto rounded-xl border border-rule bg-panel">
      <table className="min-w-full border-collapse">
        <thead className="sticky top-0 z-20 bg-panel">
          <tr className="border-b border-rule">
            <th scope="col" className="sticky left-0 z-10 bg-panel px-2 py-4 text-left text-sm font-semibold text-ink-2">
              Característica
            </th>

            {medicamentos.map((m) => (
              <th
                key={m.id}
                scope="col" className="min-w-52 bg-panel px-4 py-4 text-left text-lg font-bold text-ink"
              >
                <Link className="text-accent hover:underline" href={"/medicamentos/"+encodeURIComponent(m.nome)}>{m.nome}</Link>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {visiveis.map((linha) => (
            <tr
              key={linha.titulo}
              className="border-t border-rule"
            >
              <th scope="row" className="sticky left-0 w-32 min-w-28 break-words bg-paper px-2 py-4 text-left text-sm font-medium text-ink-2">
                {linha.titulo}
              </th>

              {medicamentos.map((m) => (
                <td
                  key={`${m.id}-${linha.titulo}`}
                  className="max-w-96 break-words px-4 py-4 align-top text-ink"
                >
                  {linha.render(m)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}