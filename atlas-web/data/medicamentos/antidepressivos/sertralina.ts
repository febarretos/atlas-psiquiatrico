import { Medicamento } from "../../types";

export const sertralina: Medicamento = {
  id: "sertralina",

  nome: "Sertralina",

  nomeComercial: [
    "Zoloft",
    "Assert",
    "Serenata",
    "Tolrest",
    "Dieloft",
    "Sered",
  ],

  classe: "Antidepressivo",

  subclasse: "ISRS",

  mecanismo:
    "Inibidor seletivo da recaptação de serotonina (ISRS), aumentando a disponibilidade de serotonina na fenda sináptica.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "50 mg/dia",
      doseUsual: "50–200 mg/dia",
      doseMaxima: "200 mg/dia",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada",
      doseInicial: "25 mg/dia na primeira semana (uso off-label)",
      doseUsual: "50–150 mg/dia em ensaio clínico",
      doseMaxima: "200 mg/dia estudados, sem máximo em bula para TAG",
    },
    {
      indicacao: "Transtorno do Pânico",
      doseInicial: "25 mg/dia por uma semana, depois 50 mg/dia",
      doseUsual: "50–200 mg/dia",
      doseMaxima: "200 mg/dia",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno Obsessivo-Compulsivo",
      doseInicial: "50 mg/dia",
      doseUsual: "50–200 mg/dia",
      doseMaxima: "200 mg/dia",
      nivelEvidencia: 5,
    },
    {
      indicacao: "TEPT",
      doseInicial: "25 mg/dia por uma semana, depois 50 mg/dia",
      doseUsual: "50–200 mg/dia",
      doseMaxima: "200 mg/dia",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Fobia Social",
      doseInicial: "25 mg/dia por uma semana, depois 50 mg/dia",
      doseUsual: "50–200 mg/dia",
      doseMaxima: "200 mg/dia",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno Disfórico Pré-Menstrual",
      doseInicial: "50 mg/dia",
      doseUsual: "50–150 mg/dia no uso contínuo ou 50–100 mg/dia apenas na fase lútea",
      doseMaxima: "150 mg/dia contínuo ou 100 mg/dia na fase lútea",
      nivelEvidencia: 4,
    },
  ],

  meiaVida: "26 horas",

  metabolizacao:
    "Metabolização hepática (CYP2B6, CYP2C19, CYP2D6 e CYP3A4).",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno de Ansiedade Generalizada",
    "Transtorno do Pânico",
    "Transtorno Obsessivo-Compulsivo",
    "Transtorno de Estresse Pós-Traumático",
    "Fobia Social",
    "Transtorno Disfórico Pré-Menstrual",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Hipersensibilidade à sertralina",
  ],

  vantagens: [
    "Excelente evidência científica",
    "Boa tolerabilidade",
    "Baixo potencial de interação medicamentosa",
    "Boa opção em pacientes com doença cardiovascular",
    "Ampla experiência clínica",
  ],

  desvantagens: [
    "Disfunção sexual",
    "Náuseas nas primeiras semanas",
    "Pode aumentar ansiedade no início do tratamento",
  ],

  efeitosAdversos: [
    "Náusea",
    "Diarreia",
    "Insônia",
    "Cefaleia",
    "Tremor",
    "Sudorese",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "IMAO",
    "Linezolida",
    "Tramadol",
    "Lítio",
    "Anticoagulantes (ex. varfarina — risco de sangramento aumentado por inibição plaquetária e discreta inibição da CYP2C9)",
    "Pimozida (contraindicada — aumento dos níveis de pimozida com risco de prolongamento do QT)",
    "AINEs e AAS (aumentam o risco de sangramento)",
    "Substratos da CYP2D6 (inibição leve a moderada pela sertralina, mais relevante em doses mais altas)",
  ],

  ganhoPeso: "Baixo",

  sedacao: "Baixa",

  sexual: "Moderada",

  qt: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Moderado",

  gravidez:
    "Pode ser utilizada quando os benefícios superam os riscos. Uma das opções mais estudadas durante a gestação.",

  gravidezCategoria: "preferencial",

  lactacao:
    "Compatível com amamentação na maioria dos casos, com baixa passagem para o leite materno.",

  lactacaoCategoria: "compativel",

  renal:
    "Não necessita ajuste de dose na insuficiência renal.",

  ajusteRenalNecessario: false,

  hepatica:
    "Considerar doses menores e titulação mais lenta em insuficiência hepática.",

  observacoes:
    "Um dos antidepressivos mais versáteis da prática clínica. Possui excelente evidência para depressão, transtornos de ansiedade, TOC e TEPT. Frequentemente utilizada como primeira escolha devido ao bom equilíbrio entre eficácia, segurança e tolerabilidade.",

  perolasClinicas: [
    "As formulações genéricas variam bastante em relação a alimentos; orientar para tomar sempre da mesma forma (com ou sem alimento) para manter absorção consistente, já que a absorção da sertralina é discretamente aumentada com alimentos.",
    "No TDPM, se necessário, aumentar 50 mg/dia a cada ciclo. Quando o esquema lúteo for de 100 mg/dia, iniciar cada fase com 50 mg/dia por três dias antes de passar para 100 mg/dia.",
    "Para depressão, TOC, pânico, TEPT e ansiedade social em adultos, respeitar pelo menos uma semana entre aumentos. Não usar o teto dessas indicações para TDPM.",
    "TAG isolado é uso fora das indicações da bula brasileira consultada. A faixa da tabela vem de Allgulander et al. (2004). Brawman-Mintzer et al. (2006) estudaram até 200 mg/dia.",
    "Diarreia é o efeito gastrointestinal mais característico da sertralina entre os ISRS (mais que náusea isolada), possivelmente relacionado à ação sobre receptores serotoninérgicos entéricos; costuma atenuar após 1-2 semanas.",
    "Em pacientes com doença cardiovascular estabelecida (pós-IAM, insuficiência cardíaca), é o ISRS com maior corpo de evidência de segurança cardiovascular (estudo SADHART), sendo frequentemente a primeira escolha nesse contexto.",
    "Doses acima de 200 mg/dia raramente agregam benefício adicional relevante e aumentam desproporcionalmente efeitos adversos gastrointestinais e sexuais — refratariedade a 200 mg costuma justificar troca de classe em vez de escalonamento adicional.",
  ],

  referencias: [
    "Posologias adultas revisadas em 18/12/2026. Geolab, cloridrato de sertralina, bula profissional V.15 (03/2026), itens 1 e 8. https://www.geolab.com.br/wp-content/uploads/2021/05/bula_CLORIDRATO-DE-SERTRALINA-profissional.pdf",
    "TAG. Allgulander et al. Am J Psychiatry. 2004. PMID 15337655.",
    "TAG. Brawman-Mintzer et al. J Clin Psychiatry. 2006. PMID 16848646.",
    "CANMAT 2023",
    "APA Practice Guideline",
    "NICE Guideline",
    "Stahl's Essential Psychopharmacology",
    "Maudsley Prescribing Guidelines",
  ],
};