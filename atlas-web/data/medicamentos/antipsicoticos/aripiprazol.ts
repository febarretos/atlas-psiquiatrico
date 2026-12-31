import { Medicamento } from "../../types";

export const aripiprazol: Medicamento = {
  id: "aripiprazol",

  nome: "Aripiprazol",

  nomeComercial: [
    "Abilify",
    "Aristab",
  ],

  classe: "Antipsicótico",

  subclasse: "Atípico (2ª geração)",

  mecanismo:
    "Agonista parcial dos receptores dopaminérgicos D2 e serotoninérgicos 5-HT1A, e antagonista dos receptores 5-HT2A, atuando como estabilizador do sistema dopamina-serotonina.",

  posologias: [
    {
      indicacao: "Esquizofrenia",
      doseInicial: "Brasil, adultos. Via oral, 10 ou 15 mg uma vez ao dia.",
      doseUsual: "Alvo de 10 ou 15 mg/dia. Em geral, aguardar pelo menos duas semanas antes de aumentar.",
      doseMaxima: "30 mg/dia.",
    },
    {
      indicacao: "Mania Aguda (Transtorno Bipolar)",
      doseInicial: "Brasil, adultos. Via oral, 15 mg uma vez ao dia, isoladamente ou com lítio ou valproato.",
      doseUsual: "Alvo de 15 mg/dia. Aumentar conforme resposta clínica.",
      doseMaxima: "30 mg/dia.",
    },
    {
      indicacao: "Potencialização em Depressão Resistente (TDM)",
      doseInicial: "EUA, adultos em uso de antidepressivo. Via oral, 2–5 mg/dia.",
      doseUsual: "Faixa de 2–15 mg/dia. Ajustar em passos de até 5 mg/dia, com intervalo mínimo de uma semana.",
      doseMaxima: "15 mg/dia como adjuvante.",
    },
    {
      indicacao: "Irritabilidade associada ao Autismo",
      doseInicial: "EUA, 6 a 17 anos. Via oral, 2 mg/dia.",
      doseUsual: "Aumentar para 5 mg/dia e, se necessário, para 10 ou 15 mg/dia. Ajustar em passos de até 5 mg/dia, com intervalo mínimo de uma semana.",
      doseMaxima: "15 mg/dia.",
    },
    {
      indicacao: "Agitação aguda em esquizofrenia ou mania bipolar I (IM de ação imediata, UE)",
      doseInicial: "União Europeia, adultos quando a via oral não é apropriada. Abilify de ação imediata, 9,75 mg por via intramuscular.",
      doseUsual: "Reavaliar antes de repetir. Se necessário, segunda injeção após pelo menos 2 horas. Substituir pela via oral assim que clinicamente adequado.",
      doseMaxima: "Até 3 injeções em 24 horas, sem ultrapassar 30 mg no total diário somando todas as apresentações, inclusive oral.",
    },
  ],

  meiaVida: "75 horas (metabólito ativo desidro-aripiprazol: 94 horas)",

  metabolizacao:
    "Metabolização hepática pela CYP2D6 e CYP3A4, gerando o metabólito ativo desidro-aripiprazol.",

  indicacoes: [
    "Esquizofrenia",
    "Episódios maníacos do Transtorno Bipolar",
    "Manutenção do Transtorno Bipolar",
    "Potencializador em Transtorno Depressivo Maior resistente (adjuvante)",
    "Irritabilidade associada a Transtorno do Espectro Autista",
    "Transtorno de Tourette (indicação pediátrica nos EUA)",
    "Agitação aguda em esquizofrenia ou mania bipolar I (IM de ação imediata, UE)",
  ],

  contraIndicacoes: [
    "Hipersensibilidade ao aripiprazol",
    "ATENÇÃO — alerta de bula (black box, FDA): risco aumentado de mortalidade e de eventos cerebrovasculares em idosos com psicose relacionada à demência — não é indicação aprovada para esse uso; se estritamente necessário, usar menor dose eficaz pelo menor tempo possível",
  ],

  vantagens: [
    "Baixo risco de ganho de peso em comparação com a maioria dos atípicos",
    "Baixa sedação, favorável para pacientes que necessitam manter funcionalidade diurna",
    "Baixo risco de hiperprolactinemia (pode até reduzir prolactina)",
    "Boa opção como potencializador em depressão resistente em doses baixas",
    "Disponível em formulação injetável de ação prolongada (mensal e trimestral)",
  ],

  desvantagens: [
    "Acatisia é efeito adverso relevante e frequente, especialmente no início do tratamento",
    "Meia-vida longa dificulta ajustes rápidos de dose",
    "Pode causar insônia e ativação/inquietação em alguns pacientes",
    "Impulsividade e comportamentos compulsivos (jogo patológico, hiperfagia) raramente relatados",
  ],

  efeitosAdversos: [
    "Acatisia",
    "Insônia",
    "Cefaleia",
    "Náusea",
    "Ansiedade/inquietação",
    "Tontura",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Baixa",

  interacoes: [
    "Inibidores da CYP2D6 (fluoxetina, paroxetina) aumentam níveis séricos — verificar ajuste conforme indicação e bula",
    "Inibidores da CYP3A4 (cetoconazol) aumentam níveis séricos",
    "Indutores da CYP3A4 (carbamazepina, rifampicina) reduzem níveis séricos significativamente",
    "Anti-hipertensivos (risco de hipotensão, embora menos comum que outros antipsicóticos)",
    "Quinidina (inibidor potente da CYP2D6, aumenta níveis séricos — verificar ajuste conforme indicação e bula)",
    "Benzodiazepínicos e álcool (potencialização de sedação, tontura e hipotensão)",
    "Antiparkinsonianos/agonistas dopaminérgicos — levodopa (antagonismo mútuo do efeito, mesmo sendo agonista parcial D2; pode piorar parkinsonismo ou reduzir a eficácia do levodopa)",
  ],

  ganhoPeso: "Muito baixo",

  sedacao: "Muito baixa",

  sexual: "Baixa",

  qt: "Muito baixo",

  sintomasExtrapiramidais: "Moderado",

  hiperprolactinemia: "Muito baixo",

  riscoMetabolico: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  gravidez:
    "Dados limitados; uso possível quando o benefício justifica o risco, com monitorização de sintomas extrapiramidais e de abstinência no recém-nascido.",

  gravidezCategoria: "cautela",

  lactacao:
    "Passa para o leite materno; dados limitados sobre segurança, usar com cautela e monitorização do lactente.",

  lactacaoCategoria: "cautela",

  renal:
    "Não necessita ajuste de dose na insuficiência renal.",

  ajusteRenalNecessario: false,

  hepatica:
    "Não necessita ajuste de dose na insuficiência hepática leve a moderada.",

  observacoes:
    "Os esquemas de depressão e irritabilidade no autismo seguem a bula americana de Abilify. O protocolo europeu de agitação refere-se à solução intramuscular de ação imediata. Não se aplica às apresentações de depósito. Confirmar indicação e disponibilidade locais.",

  perolasClinicas: [
    "Revisar interações com inibidores da CYP2D6. Para o uso adjuvante na depressão maior, a bula americana de Abilify orienta seguir a titulação específica da seção 2.3, sem aplicar automaticamente a redução geral da seção 2.6.",
    "Investigar acatisia diante de inquietação após início ou aumento da dose. Perguntar sobre novos impulsos de jogo, compras, alimentação ou comportamento sexual compulsivo.",
  ],

  referencias: [
    "Aché Brasil. Aripiprazol oral. https://www.ache.com.br/produto/sob-prescricao/aripiprazol/",
    "Otsuka EUA. Abilify oral. https://otsuka-us.com/media/static/Abilify-PI.pdf",
    "EMA. Abilify, solução injetável, seção 4.2. https://www.ema.europa.eu/en/documents/product-information/abilify-epar-product-information_en.pdf",
  ],
};
