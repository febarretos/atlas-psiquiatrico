import { Medicamento } from "../../types";

export const haloperidol: Medicamento = {
  id: "haloperidol",

  nome: "Haloperidol",

  nomeComercial: [
    "Haldol",
    "Haldol Decanoato",
  ],

  classe: "Antipsicótico",

  subclasse: "Típico (1ª geração)",

  mecanismo:
    "Antagonista potente e seletivo dos receptores dopaminérgicos D2, com afinidade mínima por receptores serotoninérgicos, histaminérgicos e muscarínicos (antipsicótico típico de alta potência).",

  posologias: [
    {
      indicacao: "Esquizofrenia (oral, adultos não idosos)",
      doseInicial: "No primeiro episódio, a resposta costuma ocorrer com 2–4 mg/dia.",
      doseUsual: "2–10 mg/dia em uma ou duas tomadas. Ajustes a cada 1–7 dias conforme resposta.",
      doseMaxima: "20 mg/dia. Acima de 10 mg/dia, reavaliar benefício e risco de sintomas extrapiramidais.",
    },
    {
      indicacao: "Agitação grave em psicose ou mania bipolar I (IM imediata, adultos não idosos)",
      doseInicial: "5 mg IM quando a via oral for inadequada.",
      doseUsual: "Reavaliar antes de repetir. A bula permite repetir em intervalos de uma hora se necessário. Até 15 mg/dia costumam bastar.",
      doseMaxima: "20 mg/dia. Não aplicar este esquema ao delirium.",
    },
    {
      indicacao: "Delirium agudo (IM imediata, adultos não idosos)",
      doseInicial: "Após falha das medidas não farmacológicas, iniciar pela menor dose da faixa da bula, 1 mg IM.",
      doseUsual: "Se a agitação persistir, ajustar gradualmente com intervalos de 2–4 horas.",
      doseMaxima: "10 mg/dia. Não usar o intervalo de repetição da agitação psicótica.",
    },
    {
      indicacao: "Manutenção da esquizofrenia (decanoato IM, adultos não idosos)",
      doseInicial: "Após estabilização com haloperidol oral, converter para 10–15 vezes a dose oral diária em mg. A dose inicial costuma ficar entre 25 e 150 mg.",
      doseUsual: "50–200 mg IM a cada 4 semanas. Ajustar em até 50 mg a cada 4 semanas conforme resposta.",
      doseMaxima: "300 mg a cada 4 semanas. Acima de 200 mg por aplicação a cada 4 semanas, reavaliar riscos e benefícios.",
    },
    {
      indicacao: "Síndrome de Tourette (tiques graves, adultos não idosos)",
      doseInicial: "Via oral, limite inferior de 0,5 mg/dia. Reservar para prejuízo grave após falha de intervenções educativas, psicológicas e de outros medicamentos.",
      doseUsual: "0,5–5 mg/dia em uma ou duas tomadas. Ajustar a cada 1–7 dias e reavaliar a necessidade a cada 6–12 meses.",
      doseMaxima: "5 mg/dia é o limite superior da faixa recomendada para tiques na bula britânica.",
    },
  ],

  meiaVida: "18–24 horas (via oral); decanoato: aproximadamente 3 semanas",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP3A4 e CYP2D6.",

  indicacoes: [
    "Esquizofrenia e outros transtornos psicóticos",
    "Agitação grave em psicose ou mania bipolar I",
    "Delirium agudo após falha das medidas não farmacológicas",
    "Síndrome de Tourette e tiques graves",
    "Náusea e vômitos refratários (off-label, doses baixas)",
    "Manutenção de longo prazo via formulação depot (decanoato)",
  ],

  contraIndicacoes: [
    "Parkinsonismo e Doença de Parkinson",
    "Depressão grave do SNC ou estados comatosos",
    "Prolongamento de intervalo QT conhecido ou uso concomitante de outros agentes que prolongam QT",
    "Hipersensibilidade ao haloperidol",
    "ATENÇÃO — alerta de bula (black box, FDA): risco aumentado de mortalidade e de eventos cerebrovasculares em idosos com psicose relacionada à demência — não é indicação aprovada para esse uso; se estritamente necessário, usar menor dose eficaz pelo menor tempo possível",
  ],

  vantagens: [
    "Alta potência antipsicótica, muito eficaz no controle de sintomas positivos e agitação aguda",
    "Amplamente disponível, baixo custo",
    "Formulação depot (decanoato) útil para adesão em manutenção de longo prazo",
    "Extensa experiência clínica em situações de emergência psiquiátrica e delirium",
  ],

  desvantagens: [
    "Alto risco de sintomas extrapiramidais agudos (distonia, parkinsonismo, acatisia)",
    "Alto risco de discinesia tardia com uso prolongado",
    "Baixa eficácia relativa em sintomas negativos e cognitivos",
    "Risco de prolongamento de QT, particularmente por via intravenosa",
  ],

  efeitosAdversos: [
    "Sintomas extrapiramidais (distonia aguda, parkinsonismo, acatisia)",
    "Discinesia tardia (uso prolongado)",
    "Hiperprolactinemia",
    "Sedação leve a moderada",
    "Prolongamento do intervalo QT",
    "Síndrome neuroléptica maligna (rara, porém grave)",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Baixa",

  interacoes: [
    "Outros agentes que prolongam QT (risco de arritmias graves, incluindo torsades de pointes)",
    "Depressores do SNC e álcool (potencialização de sedação)",
    "Carbamazepina e outros indutores enzimáticos (reduzem níveis séricos)",
    "Anticolinérgicos (uso combinado para tratar sintomas extrapiramidais, mas risco de efeitos aditivos)",
    "Lítio (raro relato de neurotoxicidade com uso combinado)",
    "Inibidores da CYP3A4/CYP2D6 (cetoconazol, quinidina, fluoxetina, paroxetina) — aumentam a concentração plasmática e o risco de efeitos adversos, incluindo prolongamento de QT",
    "Rifampicina (indutor enzimático potente, reduz significativamente os níveis séricos)",
  ],

  ganhoPeso: "Baixo",

  sedacao: "Moderada",

  sexual: "Alta",

  qt: "Alto",

  sintomasExtrapiramidais: "Muito alto",

  hiperprolactinemia: "Alto",

  riscoMetabolico: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  gravidez:
    "Uso possível quando o benefício supera o risco, especialmente em quadros agudos; monitorar sintomas extrapiramidais e de abstinência no recém-nascido.",

  gravidezCategoria: "cautela",

  lactacao:
    "Passa para o leite materno; usar com cautela, com monitorização de sedação e sintomas extrapiramidais no lactente.",

  lactacaoCategoria: "cautela",

  renal:
    "Não necessita ajuste de dose específico na insuficiência renal, mas usar com cautela em quadros graves.",

  ajusteRenalNecessario: false,

  hepatica:
    "Reduzir dose e monitorizar em insuficiência hepática, devido à redução do clearance.",

  observacoes:
    "Esquemas britânicos para adultos não idosos. Não extrapolar para idosos ou crianças. Conferir a apresentação antes do uso. O decanoato é de manutenção e não serve para controle imediato da agitação.",

  perolasClinicas: [
    "Para a solução IM de ação imediata, recomenda-se ECG basal e monitorização eletrocardiográfica contínua em caso de doses IM repetidas.",
    "Se houver prolongamento do QTc durante o tratamento injetável, reduzir a dose. Se o QTc ultrapassar 500 ms, suspender o haloperidol.",
  ],

  referencias: [
    "Reino Unido. Haldol oral, seção 4.2. https://www.medicines.org.uk/emc/product/15252/smpc",
    "Reino Unido. Haloperidol 5 mg/mL injetável, seções 4.2 e 4.4. https://www.medicines.org.uk/emc/product/101458/smpc",
    "Reino Unido. Haldol Decanoate, seção 4.2. https://www.medicines.org.uk/emc/product/15245/smpc",
  ],
};
