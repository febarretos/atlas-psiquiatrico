import { Medicamento } from "../../types";

export const quetiapina: Medicamento = {
  id: "quetiapina",

  nome: "Quetiapina",

  nomeComercial: [
    "Seroquel",
    "Seroquel XRO",
    "Ketipinor",
  ],

  classe: "Antipsicótico",

  subclasse: "Atípico (2ª geração)",

  mecanismo:
    "Antagonista dos receptores serotoninérgicos 5-HT2A e dopaminérgicos D2 (ligação transitória de baixa afinidade), com afinidade importante por receptores histaminérgicos H1 e alfa-1 adrenérgicos. O metabólito ativo norquetiapina inibe a recaptação de noradrenalina.",

  posologias: [
    {
      indicacao: "Esquizofrenia",
      doseInicial: "Imediata, dias 1 a 4: 50, 100, 200 e 300 mg/dia em duas tomadas. XRO, 300 mg no dia 1 e 600 mg no dia 2.",
      doseUsual: "Imediata, geralmente 300–450 mg/dia. XRO, 400–800 mg/dia em dose única.",
      doseMaxima: "Imediata, 750 mg/dia. XRO, 800 mg/dia após o dia 2.",
    },
    {
      indicacao: "Mania Aguda (Transtorno Bipolar)",
      doseInicial: "Imediata, dias 1 a 4: 100, 200, 300 e 400 mg/dia em duas tomadas. XRO, 300 mg no dia 1 e 600 mg no dia 2.",
      doseUsual: "400–800 mg/dia. Na imediata, após o dia 4, aumentar no máximo 200 mg por dia. XRO em tomada única.",
      doseMaxima: "800 mg/dia. Imediata a partir do dia 6 e XRO após o dia 2.",
    },
    {
      indicacao: "Depressão Bipolar",
      doseInicial: "Imediata ou XRO em dose única à noite. Dias 1 a 4: 50, 100, 200 e 300 mg/dia.",
      doseUsual: "300 mg à noite. Os estudos de curto prazo não demonstraram benefício adicional com 600 mg/dia.",
      doseMaxima: "A bula admite até 400 mg no dia 5 e até 600 mg/dia no dia 8.",
    },
    {
      indicacao: "Depressão maior — adjuvante ao antidepressivo (XRO)",
      doseInicial: "XRO à noite, 50 mg/dia nos dias 1 e 2 e 150 mg/dia nos dias 3 e 4.",
      doseUsual: "Usar a menor dose eficaz. Estudos avaliaram 150 e 300 mg/dia. Individualizar o aumento para 300 mg pelo maior risco de eventos adversos.",
      doseMaxima: "300 mg/dia no esquema adjuvante XRO.",
    },
    {
      indicacao: "Insônia e TAG (off-label)",
      doseInicial: "Sem esquema inicial aprovado para insônia ou TAG nas bulas brasileiras consultadas.",
      doseUsual: "Insônia primária: 25 mg à noite não superaram significativamente o placebo em ensaio pequeno. TAG: em ensaio com XR, 50 e 150 mg/dia superaram placebo na HAM-A na semana 8. Doses de pesquisa.",
      doseMaxima: "Não estabelecida para esses usos off-label.",
    },
  ],

  meiaVida: "7 horas (6–12 horas); formulação XRO permite dose única diária",

  metabolizacao:
    "Metabolização hepática extensa principalmente pela CYP3A4, com formação do metabólito ativo norquetiapina.",

  indicacoes: [
    "Esquizofrenia",
    "Episódios maníacos e depressivos do Transtorno Bipolar",
    "Manutenção do Transtorno Bipolar",
    "Depressão maior — adjuvante ao antidepressivo (XRO)",
    "Insônia e TAG (off-label)",
  ],

  contraIndicacoes: [
    "Hipersensibilidade à quetiapina",
    "Uso concomitante com inibidores potentes da CYP3A4 (ex.: cetoconazol) em altas doses",
    "ATENÇÃO — alerta de bula (black box, FDA): risco aumentado de mortalidade e de eventos cerebrovasculares em idosos com psicose relacionada à demência — não é indicação aprovada para esse uso; se estritamente necessário, usar menor dose eficaz pelo menor tempo possível",
  ],

  vantagens: [
    "Perfil sedativo útil para pacientes com insônia e agitação associadas",
    "Ampla faixa de doses permite uso tanto como ansiolítico/hipnótico quanto como antipsicótico pleno",
    "Boa eficácia como adjuvante em depressão resistente e no tratamento da depressão bipolar",
    "Baixo risco de sintomas extrapiramidais e hiperprolactinemia em comparação a outros antipsicóticos",
  ],

  desvantagens: [
    "Sedação proeminente, principalmente no início do tratamento",
    "Risco metabólico moderado a alto (ganho de peso, dislipidemia)",
    "Hipotensão ortostática, especialmente em titulação rápida",
    "Necessidade de titulação em múltiplas tomadas na formulação de liberação imediata",
  ],

  efeitosAdversos: [
    "Sedação/sonolência",
    "Ganho de peso",
    "Hipotensão ortostática",
    "Boca seca",
    "Tontura",
    "Dislipidemia e hiperglicemia",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Moderada",

  interacoes: [
    "Inibidores potentes da CYP3A4 (cetoconazol, itraconazol, ritonavir) aumentam níveis séricos",
    "Indutores da CYP3A4 (carbamazepina, fenitoína, rifampicina) reduzem níveis séricos significativamente",
    "Depressores do SNC e álcool (potencialização de sedação)",
    "Anti-hipertensivos (risco de hipotensão aditiva)",
    "Tioridazina (aumenta o clearance oral da quetiapina em cerca de 65%, reduzindo seus níveis séricos)",
    "Lorazepam (quetiapina reduz o clearance do lorazepam em cerca de 20%, potencializando sua sedação)",
    "Divalproato/ácido valproico (interação farmacocinética leve e recíproca; monitorar em uso combinado)",
  ],

  ganhoPeso: "Moderado",

  sedacao: "Alta",

  sexual: "Baixa",

  qt: "Moderado",

  sintomasExtrapiramidais: "Muito baixo",

  hiperprolactinemia: "Muito baixo",

  riscoMetabolico: "Alto",

  hipotensaoOrtostatica: "Alto",

  riscoConvulsivo: "Baixo",

  gravidez:
    "Dados relativamente mais numerosos entre os atípicos; uso possível quando o benefício supera o risco, com monitorização metabólica materna.",

  gravidezCategoria: "cautela",

  lactacao:
    "Passa para o leite materno em pequena quantidade; considerada uma opção razoável quando o tratamento com antipsicótico é necessário durante a amamentação.",

  lactacaoCategoria: "cautela",

  renal:
    "Não necessita ajuste de dose na insuficiência renal.",

  ajusteRenalNecessario: false,

  hepatica:
    "Reduzir dose inicial e titular mais lentamente em insuficiência hepática.",

  observacoes:
    "Esquemas para adultos não idosos sem comprometimento hepático. Os valores de titulação correspondem ao total diário. Confirmar a formulação antes da prescrição. XRO é a apresentação de liberação prolongada.",

  perolasClinicas: [
    "Na depressão maior, a indicação adjuvante descrita é da formulação XRO. Não transferir automaticamente o esquema para comprimidos de liberação imediata.",
    "Na depressão bipolar, distinguir a dose usual do limite da titulação. Reavaliar tolerabilidade antes de cada aumento.",
  ],

  referencias: [
    "Seroquel e Seroquel XRO. Bulas brasileiras, seção 6, reprodução. https://img.drogasil.com.br/raiadrogasil_bula/SeroquelXRO-AstraZeneca.pdf",
    "Seroquel. Pharlab, bula brasileira. https://product-data.raiadrogasil.io/documents/18390039.pdf",
    "Insônia primária. https://pubmed.ncbi.nlm.nih.gov/20572379/",
    "TAG, quetiapina XR. https://pubmed.ncbi.nlm.nih.gov/21694613/",
  ],
};
