import { Medicamento } from "../../types";

export const risperidona: Medicamento = {
  id: "risperidona",

  nome: "Risperidona",

  nomeComercial: [
    "Risperdal",
    "Viverdal",
  ],

  classe: "Antipsicótico",

  subclasse: "Atípico (2ª geração)",

  mecanismo:
    "Antagonista dos receptores dopaminérgicos D2 e serotoninérgicos 5-HT2A, com afinidade adicional por receptores alfa-1 e alfa-2 adrenérgicos e H1 histaminérgicos.",

  posologias: [
    {
      indicacao: "Esquizofrenia",
      doseInicial: "Adultos não idosos, 2 mg/dia em uma ou duas tomadas. Pode-se aumentar para 4 mg/dia no segundo dia.",
      doseUsual: "4–6 mg/dia para a maioria dos adultos. Individualizar conforme tolerabilidade.",
      doseMaxima: "16 mg/dia. Acima de 10 mg/dia não se demonstrou ganho de eficácia e pode haver mais sintomas extrapiramidais.",
    },
    {
      indicacao: "Mania Aguda (Transtorno Bipolar)",
      doseInicial: "Adultos, 2 ou 3 mg uma vez ao dia em monoterapia ou 2 mg uma vez ao dia com estabilizador do humor.",
      doseUsual: "2–6 mg/dia. Em monoterapia, aumentar 1 mg/dia com intervalo mínimo de 24 horas. Com estabilizador, aumentar até 2 mg/dia com intervalo mínimo de 2 dias.",
      doseMaxima: "6 mg/dia é o limite superior da faixa recomendada em adultos.",
    },
    {
      indicacao: "Irritabilidade associada ao Autismo",
      doseInicial: "5 a 17 anos. Abaixo de 20 kg, 0,25 mg/dia. A partir de 20 kg, 0,5 mg/dia.",
      doseUsual: "No dia 4, passar a 0,5 mg/dia abaixo de 20 kg ou 1 mg/dia a partir de 20 kg. Reavaliar por volta do dia 14. Se a resposta for insuficiente, aumentar em passos de 0,25 ou 0,5 mg/dia, respectivamente, com intervalo mínimo de 2 semanas.",
      doseMaxima: "Máximos estudados, não doses-alvo. Abaixo de 20 kg, 1,5 mg/dia. De 20 a 45 kg, 2,5 mg/dia. Acima de 45 kg, 3,5 mg/dia.",
    },
    {
      indicacao: "Agitação Psicomotora",
      doseInicial: "Sem esquema oral universal para agitação de causa não esclarecida.",
      doseUsual: "Em agitação psicótica, um ensaio avaliou 2 mg de risperidona oral com 2 mg de lorazepam oral. Esse estudo não estabelece um esquema de monoterapia ou de repetição de doses.",
      doseMaxima: "Sem limite diário geral estabelecido para este cenário.",
    },
  ],

  meiaVida: "20 horas (incluindo o metabólito ativo 9-hidroxi-risperidona/paliperidona)",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP2D6, gerando o metabólito ativo 9-hidroxi-risperidona (paliperidona).",

  indicacoes: [
    "Esquizofrenia",
    "Episódios maníacos do Transtorno Bipolar",
    "Irritabilidade associada a Transtorno do Espectro Autista",
    "Agitação psicomotora",
  ],

  contraIndicacoes: [
    "Hipersensibilidade à risperidona ou paliperidona",
    "Demência com corpos de Lewy (maior sensibilidade a efeitos extrapiramidais)",
  ],

  vantagens: [
    "Boa eficácia em sintomas positivos",
    "Disponível em formulação de ação prolongada (injetável mensal)",
    "Ampla experiência clínica e uso pediátrico bem estabelecido",
    "Menor sedação e ganho de peso do que olanzapina e clozapina",
  ],

  desvantagens: [
    "Alto risco de sintomas extrapiramidais em doses mais altas (dose-dependente)",
    "Hiperprolactinemia proeminente, mais que outros atípicos",
    "Risco de disfunção sexual e ginecomastia relacionados à prolactina",
  ],

  efeitosAdversos: [
    "Sintomas extrapiramidais (tremor, rigidez, acatisia)",
    "Hiperprolactinemia (galactorreia, amenorreia, ginecomastia)",
    "Ganho de peso moderado",
    "Sedação",
    "Hipotensão ortostática",
    "Aumento do intervalo QT (dose-dependente)",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Baixa",

  interacoes: [
    "Inibidores da CYP2D6 (fluoxetina, paroxetina) aumentam níveis séricos",
    "Carbamazepina reduz níveis séricos (indução enzimática)",
    "Outros agentes que prolongam QT",
    "Depressores do SNC (potencialização de sedação)",
    "Anti-hipertensivos (risco de hipotensão aditiva)",
    "Antiparkinsonianos/agonistas dopaminérgicos — levodopa (antagonismo do efeito antiparkinsoniano)",
    "Distúrbios eletrolíticos por diuréticos (hipocalemia/hipomagnesemia) — corrigir antes de iniciar, pois potencializam o risco de prolongamento de QT e torsades de pointes",
  ],

  ganhoPeso: "Moderado",

  sedacao: "Baixa",

  sexual: "Alta",

  qt: "Moderado",

  sintomasExtrapiramidais: "Moderado",

  hiperprolactinemia: "Muito alto",

  riscoMetabolico: "Moderado",

  hipotensaoOrtostatica: "Moderado",

  riscoConvulsivo: "Baixo",

  gravidez:
    "Dados limitados; uso durante o terceiro trimestre pode associar-se a sintomas extrapiramidais e de abstinência no recém-nascido. Utilizar apenas se o benefício justificar o risco.",

  gravidezCategoria: "cautela",

  lactacao:
    "Passa para o leite materno em pequenas quantidades; usar com cautela, monitorando sedação e ganho de peso no lactente.",

  lactacaoCategoria: "cautela",

  renal:
    "Ajuste de dose recomendado na insuficiência renal moderada a grave; iniciar com doses mais baixas e titular lentamente.",

  ajusteRenalNecessario: true,

  hepatica:
    "Ajuste de dose recomendado na insuficiência hepática; iniciar com doses mais baixas devido à redução do clearance.",

  observacoes:
    "Esquemas por via oral. Na insuficiência renal ou hepática, reduzir doses e titular mais lentamente. Em idosos com demência, considerar o aumento do risco de mortalidade e eventos cerebrovasculares. A indicação brasileira específica para sintomas da doença de Alzheimer não se estende a toda agitação psicomotora.",

  perolasClinicas: [
    "Na irritabilidade associada ao autismo, conferir o peso e usar apresentação que permita medir a dose. Após resposta sustentada, considerar redução gradual até a menor dose eficaz.",
    "Na mania, confirmar se há uso de estabilizador do humor antes de definir o intervalo de titulação.",
  ],

  referencias: [
    "Cristália. Risperidon, bula profissional brasileira, itens 1, 5 e 8. https://www.cristalia.com.br/produto/204/bula-profissional",
    "Agitação psicótica, ensaio randomizado de risperidona oral com lorazepam. https://pubmed.ncbi.nlm.nih.gov/15096079/",
  ],
};
