export const fontes = {
  adhd: ["Bröms et al. · Atomoxetina, 2023", "https://pubmed.ncbi.nlm.nih.gov/36652686/"],
  st: ["Huybrechts et al. · Estimulantes, 2018", "https://pubmed.ncbi.nlm.nih.gov/29238795/"],
  rec: ["Viguera et al. · Recorrência bipolar, 2007", "https://pubmed.ncbi.nlm.nih.gov/18056236/"],
  "can": [
    "CANMAT 2024 · Diretriz perinatal, tabelas de tratamento",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC11985483/"
  ],
  "acog": [
    "ACOG 2023 · Diretriz clínica nº 5",
    "https://ilpqc.org/wp-content/uploads/2025/05/Treatment-and-Management-of-Mental-Health-Conditions-During-Pregnancy-and-Postpartum_ACOG-Clinical-Practice-Guideline-No.-5-1.pdf"
  ],
  "nice": [
    "NICE CG192 · Saúde mental perinatal",
    "https://www.nice.org.uk/guidance/cg192/chapter/Recommendations"
  ],
  "bula": [
    "Brasil · Depakote, bula profissional, seção 4",
    "https://dam.abbott.com/pt-br/documents/pdfs/nossas-bulas/D/bu-20-depakote-bula-profissional-final.pdf"
  ],
  "anv": [
    "Brasil · Carta sobre Valpakine hospedada pela Anvisa",
    "https://www.gov.br/anvisa/pt-br/assuntos/fiscalizacao-e-monitoramento/cartas-aos-profissionais-de-saude/2019/valpakine-r-valproato-sodico-novas-contraindicacoes-fetos-expostos-via-intrauterina-ao-valpakine-r-apresentam-risco-elevado-de-disturbios-graves-do-neurodesenvolvimento-e-de-malformacoes-congenitas-sanofi-1-d/%40%40download/file"
  ],
  "li": [
    "Patorno et al. · NEJM, 2017",
    "https://pubmed.ncbi.nlm.nih.gov/28591541/"
  ],
  "tdah": [
    "UKTIS/BUMPS · Metilfenidato",
    "https://www.medicinesinpregnancy.org/leaflets-a-z/methylphenidate/"
  ],
  "t": [
    "UKTIS/BUMPS · Anfetaminas terapêuticas",
    "https://www.medicinesinpregnancy.org/leaflets-a-z/dexamfetamine/"
  ],
  "a2": [
    "UKTIS/BUMPS · Atomoxetina",
    "https://www.medicinesinpregnancy.org/leaflets-a-z/atomoxetine/"
  ],
  "risk": [
    "MHRA · Pregabalina",
    "https://www.gov.uk/government/publications/pregabalin-and-risks-in-pregnancy/pregabalin-and-risks-in-pregnancy"
  ],
  "ssri": [
    "UKTIS/BUMPS · Sertralina",
    "https://www.medicinesinpregnancy.org/leaflets-a-z/sertraline/"
  ]
} as const;
export type Fonte = keyof typeof fontes;
export const niveis = {
  primeira: "Primeira linha farmacológica",
  segunda: "Segunda linha",
  terceira: "Terceira linha",
  possivel: "Uso individualizado",
  evitar: "Evitar como rotina",
  poucos: "Dados insuficientes",
  contra: "Contraindicação em bula",
};
export type Nivel = keyof typeof niveis;
export interface Grupo {
  nivel: Nivel;
  nomes: string[];
  nota: string;
  refs: Fonte[];
}
export interface Cenario {
  titulo: string;
  contexto: string;
  grupos: Grupo[];
}
function grupo(nivel: Nivel, nomes: string, nota: string, ...refs: Fonte[]): Grupo {
  return { nivel, nomes: nomes.split("|"), nota, refs: refs.length ? refs : ["can"] };
}
const valproato = grupo("evitar","Valproato","Não iniciar para transtorno bipolar na gestação. Risco elevado de malformações e alterações do neurodesenvolvimento. Se já em uso, organizar revisão especializada urgente, sem interrupção abrupta por conta própria.","can","acog","anv");
const carb = grupo("evitar","Carbamazepina","O NICE orienta não oferecer para indicação psiquiátrica na gestação. A CANMAT admite terceira linha em mania e depressão bipolar I. Aqui se adota a orientação mais restritiva do NICE.","nice","can");
const benzos = grupo("evitar","Clonazepam|Diazepam|Alprazolam|Lorazepam","Evitar uso diário para ansiedade. Em ansiedade grave ou agitação, considerar uso breve e excepcional. Se houver uso regular, avaliar dependência e retirada gradual. Perto do parto, considerar sedação e abstinência neonatal.","acog","nice","can");
const litio = grupo("segunda","Lítio","Pode ser importante após boa resposta prévia. O NICE é mais restritivo para iniciar e prioriza antipsicótico. Exige plano de litemias e acompanhamento obstétrico.","can","acog","nice");
const bip = grupo("primeira","Lamotrigina|Quetiapina","Lamotrigina exige titulação gradual e atenção à alteração da depuração. Quetiapina exige vigilância metabólica. A indicação aqui é depressão bipolar, não mania.","can","nice");
export const cenarios: Cenario[] = [
  {
    titulo: "Depressão unipolar",
    contexto: "Investigar bipolaridade antes de iniciar antidepressivo. Em quadros leves a moderados, oferecer psicoterapia como primeira opção quando acessível. As linhas abaixo comparam medicamentos.",
    grupos: [
      grupo("primeira","Sertralina|Escitalopram|Citalopram","Na ausência de resposta farmacológica prévia conhecida, o ACOG destaca sertralina e escitalopram. A CANMAT também inclui citalopram.","can","acog"),
      grupo("segunda","Fluoxetina|Venlafaxina|Duloxetina|Desvenlafaxina|Mirtazapina|Bupropiona|Fluvoxamina","Uma resposta prévia robusta pode favorecer continuidade. A recomendação para venlafaxina refere-se à formulação XR. Há menos dados para desvenlafaxina."),
      grupo("terceira","Paroxetina|Trazodona|Quetiapina|Amitriptilina|Nortriptilina|Imipramina|Clomipramina","Para paroxetina, há sinal inconsistente de risco cardíaco fetal. Preferir opções mais estudadas ao iniciar. A posição dos tricíclicos é da classe, com diferenças de tolerabilidade."),
      grupo("poucos","Vortioxetina|Vilazodona|Agomelatina","A CANMAT considera os dados insuficientes para recomendar início de rotina. Isso não demonstra teratogenicidade."),
    ],
  },
  {
    titulo: "Ansiedade generalizada",
    contexto: "Considerar psicoterapia e gravidade funcional. As recomendações farmacológicas combinam eficácia fora da gestação com dados perinatais.",
    grupos: [
      grupo("primeira","Escitalopram|Sertralina","Opções para início de tratamento, principalmente sem histórico de outra resposta favorável.","can","acog"),
      grupo("segunda","Citalopram|Duloxetina|Fluoxetina|Venlafaxina","Individualizar por resposta e tolerabilidade maternas."),
      grupo("terceira","Bupropiona|Imipramina|Mirtazapina|Paroxetina|Quetiapina|Trazodona","Alternativas selecionadas. Para bupropiona, a tabela da CANMAT especifica XL."),
      grupo("evitar","Pregabalina","A CANMAT lista como terceira linha, mas a MHRA orienta evitar salvo necessidade clara, pelo possível pequeno aumento de malformações.","can","risk"),
      benzos,
    ],
  },
  {
    titulo: "TOC",
    contexto: "Considerar TCC com exposição e prevenção de resposta. A hierarquia abaixo é específica para sintomas obsessivo-compulsivos.",
    grupos: [
      grupo("primeira","Sertralina|Escitalopram|Citalopram|Fluvoxamina","A fluvoxamina ocupa posição diferente da usada na depressão."),
      grupo("segunda","Clomipramina|Fluoxetina","Considerar resposta prévia e tolerabilidade. A clomipramina tem maior carga de efeitos adversos."),
      grupo("terceira","Paroxetina|Venlafaxina","Reservar para circunstâncias selecionadas após avaliar alternativas."),
    ],
  },
  {
    titulo: "TEPT",
    contexto: "Priorizar psicoterapia focada no trauma. Se houver indicação farmacológica, a CANMAT propõe a sequência abaixo.",
    grupos: [
      grupo("primeira","Sertralina","Opção farmacológica com dados reprodutivos mais favoráveis entre as recomendadas para TEPT."),
      grupo("segunda","Venlafaxina","Considerar tolerabilidade e resposta anterior."),
      grupo("terceira","Paroxetina","Menor preferência para início na gestação. Reavaliar individualmente se já houver resposta."),
    ],
  },
  {
    titulo: "Mania aguda",
    contexto: "Requer avaliação psiquiátrica urgente. A tabela compara monoterapias e não substitui avaliação de psicose, risco e necessidade de internação.",
    grupos: [
      grupo("primeira","Quetiapina|Aripiprazol","Para estado misto clássico com critérios completos de mania e depressão, a CANMAT destaca aripiprazol."),
      grupo("segunda","Haloperidol|Olanzapina|Risperidona","Avaliar tolerabilidade, resposta prévia e efeitos metabólicos, especialmente com olanzapina."),
      litio,
      grupo("terceira","Paliperidona|Ziprasidona|Clonazepam","Opções selecionadas com limitações nos dados de segurança ou eficácia. A posição de clonazepam não justifica uso prolongado."),
      carb, valproato,
    ],
  },
  {
    titulo: "Depressão bipolar I",
    contexto: "Não usar antidepressivo em monoterapia no transtorno bipolar I. A escolha na fase aguda difere da prevenção de recaídas.",
    grupos: [
      bip, litio,
      grupo("segunda","Olanzapina","Considerar risco de ganho ponderal e alterações glicêmicas."),
      grupo("poucos","Lurasidona","Embora eficaz fora da gestação, a CANMAT não a recomenda como escolha de rotina por escassez de dados reprodutivos."),
      carb, valproato,
    ],
  },
  {
    titulo: "Depressão bipolar II",
    contexto: "Investigar características mistas e história de virada. As opções antidepressivas da CANMAT restringem-se aqui a depressão pura, sem sintomas mistos.",
    grupos: [
      bip, litio,
      grupo("segunda","Sertralina","Somente em depressão não mista selecionada, com vigilância para hipomania e piora clínica."),
      grupo("terceira","Fluoxetina|Venlafaxina","Somente em depressão não mista. Acompanhar sinais de ativação."),
      grupo("evitar","Paroxetina","Não recomendada pela CANMAT para esta indicação na gestação."),
      valproato,
    ],
  },
  {
    titulo: "TDAH",
    contexto: "Não há hierarquia entre estes três agentes nesta seção. Avaliar prejuízo funcional sem tratamento, medidas não farmacológicas e exposição por trimestre.",
    grupos: [
      grupo("possivel","Metilfenidato","Estudos levantam possível sinal de cardiopatias após exposição inicial, com incerteza sobre causalidade. Para malformações cardíacas, RR combinado de 1,28 (IC 95% 1,00–1,64). Discutir seguimento com obstetrícia.","tdah","st"),
      grupo("possivel","Lisdexanfetamina","Com anfetaminas terapêuticas, ponderar crescimento fetal na exposição tardia e observação neonatal perto do parto.","t"),
      grupo("possivel","Atomoxetina","Em uma coorte multinacional não se observou aumento global de malformações maiores (razão de prevalência ajustada 0,99, IC 95% 0,74–1,34). A precisão é limitada. Considerar em casos selecionados.","a2","adhd"),
    ],
  },
  {
    titulo: "Valproato por indicação",
    contexto: "O alcance de uma contraindicação depende da indicação, do produto e do país. Conferir a bula vigente da apresentação prescrita.",
    grupos: [
      grupo("contra","Valproato","Profilaxia de enxaqueca durante a gestação é contraindicação expressa na bula brasileira de Depakote (divalproato).","bula"),
      valproato,
      grupo("evitar","Valproato","Para epilepsia, a carta brasileira sobre Valpakine prevê exceção quando não há alternativa adequada. A decisão cabe à neurologia e à obstetrícia. Não suspender abruptamente.","anv"),
    ],
  },
];
export const seguimento: Grupo[] = [
  grupo("possivel","Lítio","Na exposição no primeiro trimestre, uma coorte observou malformações cardíacas em 2,41% dos nascidos vivos expostos e 1,15% dos não expostos (RR ajustado 1,65, IC 95% 1,02–2,68). O ACOG recomenda ultrassonografia detalhada no segundo trimestre. Planejar litemias, função renal, hidratação e revisão de dose no puerpério.","li","acog","nice"),
  grupo("possivel","Lamotrigina","Se possível, registrar concentração de referência antes da gestação. A depuração pode aumentar durante a gravidez e normalizar rapidamente após o parto. Acompanhar clínica e níveis, com plano de revisão precoce da dose para evitar toxicidade.","acog","nice"),
  grupo("possivel","Quetiapina|Olanzapina|Aripiprazol|Risperidona|Haloperidol|Paliperidona|Ziprasidona|Clozapina|Lurasidona|Brexpiprazol","Se a paciente estiver estável e houver risco de recaída sem o antipsicótico, o NICE orienta manter o tratamento. Acompanhar ganho de peso e rastrear diabetes gestacional com a obstetrícia. A orientação de classe não significa evidência equivalente para todos os agentes.","nice"),
  grupo("possivel","Sertralina|Escitalopram|Citalopram|Fluoxetina|Fluvoxamina|Paroxetina|Venlafaxina|Duloxetina|Desvenlafaxina","A exposição tardia a ISRS ou IRSN pode cursar com adaptação neonatal transitória. Avisar a equipe neonatal. Não reduzir rotineiramente no fim da gestação apenas para tentar prevenir sintomas no recém-nascido.","acog","ssri"),
  benzos, carb, valproato,
];
export function porIndicacao(nome: string) {
  return cenarios.flatMap(c => c.grupos.filter(g => g.nomes.includes(nome)).map(g => ({
    titulo: c.titulo, nivel:g.nivel
  })));
}
export function resumoGestacao(nome: string) {
  if (nome === "Clonazepam") return "Evitar rotina · ver indicação";
  if (nome === "Paroxetina") return "Menor preferência para início";
  if (nome === "Valproato") return "Evitar no TAB · ver bula";
  const linhas = porIndicacao(nome);
  if (linhas.some(l=>l.nivel==="primeira")) return "1ª linha por indicação";
  if (linhas.some(l=>l.nivel==="segunda")) return "2ª linha por indicação";
  if (linhas.some(l=>l.nivel==="terceira")) return "3ª linha por indicação";
  if (linhas.some(l=>l.nivel==="evitar")) return "Evitar de rotina";
  if (linhas.some(l=>l.nivel==="poucos")) return "Dados limitados";
  if (linhas.length) return "Individualizar";
}
