import { Medicamento } from "../../types";

export const fluoxetina: Medicamento = {
  id: "fluoxetina",

  nome: "Fluoxetina",

  nomeComercial: [
    "Prozac",
    "Daforin",
    "Eufor",
    "Verotina",
    "Fluxene",
    "Psiquial",
  ],

  classe: "Antidepressivo",

  subclasse: "ISRS",

  mecanismo:
    "Inibidor seletivo da recaptação de serotonina (ISRS), aumentando a disponibilidade de serotonina na fenda sináptica. Seu metabólito ativo (norfluoxetina) prolonga significativamente sua duração de ação.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "20 mg/dia pela manhã",
      doseUsual: "20 mg/dia. Se a resposta for insuficiente após várias semanas, considerar aumento.",
      doseMaxima: "80 mg/dia",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno Obsessivo-Compulsivo",
      doseInicial: "20 mg/dia pela manhã",
      doseUsual: "20–60 mg/dia. Reavaliar após várias semanas antes de aumentar.",
      doseMaxima: "80 mg/dia em bula dos EUA. Acima de 60 mg/dia, dados de estudos abertos.",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno do Pânico",
      doseInicial: "10 mg/dia por uma semana, depois 20 mg/dia (fora da bula brasileira consultada)",
      doseUsual: "20 mg/dia. Se não houver melhora após várias semanas, considerar aumento.",
      doseMaxima: "60 mg/dia nos ensaios. Doses maiores sem avaliação sistemática para pânico.",
    },
    {
      indicacao: "Bulimia Nervosa",
      doseInicial: "Alvo de 60 mg/dia pela manhã. Se necessário, titular ao longo de alguns dias.",
      doseUsual: "60 mg/dia",
      doseMaxima: "60 mg/dia é a dose recomendada. Doses maiores sem avaliação sistemática para bulimia.",
      nivelEvidencia: 5,
    },
    {
      indicacao: "Transtorno Disfórico Pré-Menstrual",
      doseInicial: "20 mg/dia",
      doseUsual: "20 mg/dia continuamente ou, a cada ciclo, desde 14 dias antes da menstruação prevista até o primeiro dia do fluxo.",
      doseMaxima: "Sem teto específico para TDPM na bula brasileira consultada. Dose recomendada de 20 mg/dia.",
      nivelEvidencia: 4,
    },
    {
      indicacao: "Fobia Social",
      doseInicial: "Uso off-label. Um ensaio iniciou com 20 mg/dia.",
      doseUsual: "Sem dose usual estabelecida. Ensaios com resultados divergentes estudaram 10–60 mg/dia.",
      doseMaxima: "60 mg/dia nos ensaios, sem máximo aprovado para fobia social.",
    },
  ],

  meiaVida:
    "2–4 dias (fluoxetina) e 7–15 dias (norfluoxetina)",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP2D6, originando o metabólito ativo norfluoxetina.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno Obsessivo-Compulsivo",
    "Transtorno do Pânico",
    "Bulimia Nervosa",
    "Transtorno Disfórico Pré-Menstrual",
    "Fobia Social",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Uso concomitante com tioridazina",
    "Uso concomitante com pimozida",
    "Hipersensibilidade à fluoxetina",
  ],

  vantagens: [
    "Excelente evidência científica",
    "Longa meia-vida, reduzindo o risco de síndrome de descontinuação",
    "Primeira escolha para bulimia nervosa",
    "Boa opção em pacientes com baixa adesão",
    "Perfil pouco sedativo",
  ],

  desvantagens: [
    "Pode exacerbar ansiedade e insônia no início do tratamento",
    "Maior potencial de interações medicamentosas por inibição da CYP2D6",
    "Disfunção sexual",
    "Longa meia-vida dificulta ajustes rápidos da dose",
  ],

  efeitosAdversos: [
    "Náusea",
    "Insônia",
    "Ansiedade inicial",
    "Tremor",
    "Sudorese",
    "Disfunção sexual",
    "Perda de apetite",
    "Cefaleia",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "IMAO",
    "Linezolida",
    "Tramadol",
    "Tamoxifeno",
    "Antidepressivos tricíclicos",
    "Lítio",
    "Anticoagulantes",
    "Tioridazina e pimozida (contraindicadas — risco de arritmias fatais por prolongamento do QT associado à inibição da CYP2D6)",
    "Codeína (inibe a conversão em morfina pela CYP2D6, reduzindo a analgesia)",
    "Antipsicóticos substratos da CYP2D6 (ex. risperidona, aumento de até 4x nos níveis plasmáticos)",
    "Carbamazepina e fenitoína (fluoxetina pode elevar seus níveis séricos, com risco de toxicidade)",
    "Benzodiazepínicos metabolizados por CYP2C19/CYP3A4 (ex. diazepam, alprazolam) — aumento de níveis e sedação",
    "AINEs e AAS (aumentam o risco de sangramento)",
  ],

  ganhoPeso: "Baixo",

  sedacao: "Muito baixa",

  sexual: "Moderada",

  qt: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Muito baixo",

  gravidez:
    "Pode ser utilizada durante a gestação quando os benefícios superam os riscos. A decisão deve ser individualizada.",

  gravidezCategoria: "cautela",

  lactacao:
    "Utilizar com cautela durante a amamentação. A sertralina costuma ser preferida por apresentar menor exposição do lactente.",

  lactacaoCategoria: "cautela",

  renal:
    "Não necessita ajuste de dose na insuficiência renal.",

  ajusteRenalNecessario: false,

  hepatica:
    "Considerar redução da dose ou aumento do intervalo entre administrações em pacientes com insuficiência hepática.",

  observacoes:
    "ISRS com maior meia-vida entre os antidepressivos da classe, conferindo menor risco de síndrome de descontinuação. É o antidepressivo com melhor evidência para bulimia nervosa e uma excelente opção em pacientes com baixa adesão ao tratamento. Deve-se considerar seu potencial de interações devido à potente inibição da CYP2D6.",

  perolasClinicas: [
    "Sua longuíssima meia-vida (incluindo o metabólito ativo norfluoxetina) permite estratégia de 'ponte' ao trocar para um IMAO — praticamente a única situação em que se recomenda aguardar 5 semanas de washout (em vez dos 2 semanas usuais de outros ISRS) antes de iniciar um IMAO.",
    "Por essa mesma meia-vida longa, esquecer uma dose ocasional tem impacto clínico mínimo — característica útil em adolescentes ou pacientes com adesão errática, sendo por isso um dos ISRS preferidos nessa população.",
    "Na bulimia nervosa, apenas 60 mg/dia superaram o placebo nos ensaios que compararam 20 e 60 mg/dia.",
    "Ao contrário da maioria dos ISRS, tende a ser levemente anorexígena/ativadora e associada a menor ganho de peso a longo prazo comparada a outros ISRS — pode ser vantajosa em pacientes preocupados com peso, mas ativação/insônia pode ser fator limitante em pacientes ansiosos.",
    "Devido à inibição potente e duradoura da CYP2D6, mesmo após suspensão o efeito inibitório persiste por semanas — atenção redobrada ao reintroduzir substratos de CYP2D6 (tamoxifeno, codeína, muitos antipsicóticos e tricíclicos) logo após a troca de fluoxetina para outro agente.",
  ],

  referencias: [
    "Seis posologias orais em adultos revisadas em 20/12/2026. Eurofarma, cloridrato de fluoxetina, bula profissional, itens 1 e 8 (depressão, TOC, bulimia e TDPM). https://eurofarma.com.br/produtos/bulas/healthcare/pt/bula-cloridrato-de-fluoxetina.pdf",
    "Prozac, bula dos EUA, seções 2.1 a 2.4 (depressão, TOC, bulimia e pânico). https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c88f33ed-6dfb-4c5e-bc01-d8e36dd97299",
    "Fobia social, ensaios randomizados. Kobak et al. (2002), sem superioridade sobre placebo, https://pubmed.ncbi.nlm.nih.gov/12006895/ e Davidson et al. (2004), benefício ao final do estudo, https://pubmed.ncbi.nlm.nih.gov/15466674/",
    "CANMAT 2023",
    "APA Practice Guideline",
    "NICE Guideline",
    "Stahl's Essential Psychopharmacology",
    "Maudsley Prescribing Guidelines",
  ],
};