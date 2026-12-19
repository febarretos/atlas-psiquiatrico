import { externos } from "./externos";
import { medicamentos } from "../data/medicamentos";
import { diagnosticos } from "../data/diagnosticos";
import { escalas } from "../data/escalas";
import { emergencias } from "../data/emergencias";
import { fluxogramas } from "../data/fluxogramas";
import { dominiosPsicopatologicos } from "../data/psicopatologia";
import { casosClinicos } from "../data/casos-clinicos";
import { casosSimuladorEmergencia } from "../data/simulador-emergencia";
import { normalizarBusca } from "./normalizarBusca";

export interface ItemBusca {
  tipo: string;
  nome: string;
  sub: string;
  href: string;
  aliases?: string[];
}

let indiceCache: ItemBusca[] | null = null;

export function getIndiceBusca(): ItemBusca[] {
  if (indiceCache) return indiceCache;

  indiceCache = [
    ...medicamentos.map((m) => ({
      tipo: "Medicamento",
      nome: m.nome,
      aliases: m.nomeComercial,
      sub: m.nomeComercial?.length ? `${m.classe} · ${m.nomeComercial.join(", ")}` : m.classe,
      href: `/medicamentos/${encodeURIComponent(m.nome)}`,
    })),
    ...diagnosticos.map((d) => ({
      tipo: "Diagnóstico",
      nome: d.nome,
      aliases: [d.id, ...(sinonimos[d.id] ?? []), ...([d.cid10,d.cid11].join(" ").match(/\b[A-Z0-9]{3,4}(?:\.\w+)?\b/g) ?? [])],
      sub: d.categoria,
      href: `/diagnosticos/${d.id}`,
    })),
    ...externos.map(m=>({tipo:"Interações",nome:m.nome,aliases:m.nomeComercial,sub:"Somente na calculadora",href:"/interacoes?farmaco="+encodeURIComponent(m.nome)})),
    {tipo:"Ferramenta",nome:"Comparador farmacológico",sub:"Até quatro medicamentos",aliases:["comparar"],href:"/comparar"},
    {tipo:"Ferramenta",nome:"Consultório virtual",sub:"Entrevista simulada",href:"/consultorio-virtual"},
    { tipo: "Ferramenta", nome: "Psicofármacos na gestação", sub: "Psiquiatria perinatal", aliases: ["gestação", "gravidez", "gestante", "perinatal"], href: "/gestacao" },
    { tipo: "Ferramenta", nome: "Interações medicamentosas", sub: "Revisar combinações", aliases: ["interação", "interacoes", "polifarmácia"], href: "/interacoes" },
    ...escalas.map((e) => ({
      tipo: "Escala",
      nome: `${e.nome} (${e.sigla})`,
      sub: e.categoria,
      aliases: [e.id, e.sigla],
      href: `/escalas/${e.id}`,
    })),
    ...emergencias.map((e) => ({
      tipo: "Emergência",
      nome: e.nome,
      sub: e.categoria,
      href: `/emergencias/${e.id}`,
    })),
    ...fluxogramas.map((f) => ({
      tipo: "Fluxograma",
      nome: f.titulo,
      sub: f.categoria,
      href: `/fluxogramas/${f.id}`,
    })),
    ...dominiosPsicopatologicos.map((d) => ({
      tipo: "Psicopatologia",
      nome: d.nome,
      sub: `${d.achados.length} achado(s)`,
      href: `/psicopatologia/${d.id}`,
    })),
    ...dominiosPsicopatologicos.flatMap((d) =>
      d.achados.map((a) => ({
        tipo: "Achado psicopatológico",
        nome: a.nome,
        sub: d.nome,
        href: `/psicopatologia/${d.id}`,
      }))
    ),
    ...casosClinicos.map((c) => ({
      tipo: "Caso clínico",
      nome: c.titulo,
      sub: c.categoria,
      href: `/casos-clinicos/${c.id}`,
    })),
    ...casosSimuladorEmergencia.map((c) => ({
      tipo: "Simulador de Emergência",
      nome: c.nomeAnedotico,
      sub: "Caso interativo",
      href: `/simulador-emergencia/${c.id}`,
    })),
    {
      tipo: "Ferramenta",
      nome: "Entrevista Estruturada",
      sub: "Checklist de critérios diagnósticos",
      href: "/entrevista-estruturada",
    },
  ];

  return indiceCache;
}

export function buscarNoIndice(termo: string, limite = 8): ItemBusca[] {
  const indice = getIndiceBusca();
  const consulta = normalizarBusca(termo.trim());

  if (!consulta) return indice.slice(0, Math.min(6,limite));

  const q = limpar(consulta);
  if (!q) return [];
  const clinicos = atalhosClinicos(q);
  if (clinicos.length) return clinicos.slice(0,limite);
  const unido = q.replaceAll(" ", "");
  const resultados = indice.map(item => {
    const nome = limpar(item.nome);
    const termos = [nome, ...(item.aliases ?? []).map(limpar)].filter(Boolean);
    const tokens = termos.flatMap(t => t.split(" "));
    let pontos = 0;
    if (nome === q) pontos = 110;
    else if (termos.some(t => t.replaceAll(" ", "") === unido)) pontos = 100;
    else if (tokens.includes(q)) pontos = 85;
    else if (termos.some(t => t.startsWith(q))) pontos = 80;
    else if (tokens.some(t => t.startsWith(q))) pontos = 70;
    else if (unido.length >= 4 && termos.some(t => t.replaceAll(" ", "").includes(unido))) pontos = 60;
    else if (q.includes(" ") && q.split(" ").every(p => tokens.some(t => t.startsWith(p)))) pontos = 55;
    else if (unido.length >= 4 && limpar(item.sub + " " + item.tipo).includes(q)) pontos = 40;
    else if (q.length >= 6 && tokens.some(t => proximo(q,t))) pontos = 20;
    return { item, pontos };
  });
  return resultados.filter(r => r.pontos > 0).sort((a,b) => b.pontos - a.pontos)
    .slice(0, limite).map(r => r.item);
}

const sinonimos: Record<string, string[]> = {
  "depressao-maior": ["tdm", "depressão", "depressão unipolar"],
  "bipolar-tipo-1": ["tab", "tab 1", "tab i", "bipolar", "transtorno bipolar"],
  "bipolar-tipo-2": ["tab", "tab 2", "tab ii", "bipolar", "transtorno bipolar"],
  "personalidade-borderline": ["tpb", "border", "borderline", "bpd"],
  "personalidade-obsessivo-compulsiva": ["tpoc"],
  "fobia-social": ["tas", "ansiedade social"],
  "transtorno-disforico-pre-menstrual": ["tdpm"],
  "transtorno-uso-alcool": ["tua", "alcoolismo"],
  "transtorno-neurocognitivo-maior": ["demência"],
  tea: ["autismo", "asd"], tdah: ["adhd"], tept: ["ptsd"], toc: ["ocd"], tag: ["gad"],
  panico: ["transtorno de pânico"],
};

function limpar(valor: string) {
  return normalizarBusca(valor).replace(/[^a-z0-9]+/g, " ").trim();
}

// Uma troca, omissão, inserção ou inversão de letras adjacentes.
function proximo(a: string,b: string): boolean {
  if (Math.abs(a.length-b.length)>1) return false;
  if (a.length < b.length) return proximo(b,a);
  let i = 0;
  while (i < b.length && a[i] === b[i]) i++;
  if (a.length > b.length) return a.slice(i+1) === b.slice(i);
  return a.slice(i+1) === b.slice(i+1) ||
    (a[i] === b[i+1] && a[i+1] === b[i] && a.slice(i+2) === b.slice(i+2));
}



// Só nomes completos entram na seleção. Não sugerir que um par incompleto foi avaliado.
function atalhosClinicos(q:string): ItemBusca[] {
  if (!q.includes(" ")) return [];
  const gravidez = /\b(gestacao|gestante|gravidez|gravida)\b/.test(q);
  const interacao = /\b(interacao|interacoes|interage)\b/.test(q);
  const termos = [...medicamentos,...externos].flatMap(m=>[m.nome,...(m.nomeComercial ?? [])]
    .map(n=>({nome:m.nome, termo:limpar(n)}))).filter(t=>t.termo.length>=3)
    .sort((a,b)=>b.termo.length-a.termo.length);
  let resto=" "+q+" ";
  const lista:string[]=[];
  for (const {nome,termo} of termos) {
    const token=" "+termo+" ";
    if(!resto.includes(token)) continue;
    if(!lista.includes(nome)) lista.push(nome);
    while(resto.includes(token)) resto=resto.replace(token," ");
  }
  if(!lista.length) return [];
  const extras=resto.split(" ").filter(t=>t&&!/^(gestacao|gestante|gravidez|gravida|na|em|a|o|de|da|do|e|ou|com|entre|interacao|interacoes|interage|medicamentosa|medicamentosas)$/.test(t));
  if(!gravidez&&!interacao&&lista.length===1&&!extras.length) return [];
  const itens:ItemBusca[]=[];
  if(gravidez && lista.some(n=>externos.some(m=>m.nome===n)))
    itens.push({tipo:"Gestação",nome:"Cobertura perinatal incompleta",sub:"Há medicamento sem ficha. Abrir guia geral",href:"/gestacao"});
  if(gravidez) for(const n of lista.filter(x=>medicamentos.some(m=>m.nome===x))) itens.push({tipo:"Gestação",nome:n+" na gestação",
    sub:"Consultar por indicação",href:"/gestacao?farmaco="+encodeURIComponent(n)});
  if(interacao||lista.length>1||extras.length||!itens.length) {
    const params=new URLSearchParams();
    for(const n of lista) params.append("farmaco",n);
    if(extras.length) params.set("parcial","1");
    itens.push({tipo:"Interações",nome:lista.join(" + "),sub:extras.length?
      "Busca parcial · termos não reconhecidos: "+extras.join(" "):"Abrir seleção na calculadora",href:"/interacoes?"+params});
  }
  return itens.concat(getIndiceBusca().filter(i=>i.tipo==="Medicamento"&&lista.includes(i.nome)));
}
