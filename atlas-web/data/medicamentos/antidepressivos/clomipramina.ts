import { Medicamento } from "../../types";

export const clomipramina: Medicamento = {
  id: "clomipramina",

  nome: "Clomipramina",

  nomeComercial: [
    "Anafranil",
    "Anafranil SR",
    "Clomipran",
    "Fenatil",
  ],

  classe: "Antidepressivo",

  subclasse: "Antidepressivo Tricíclico (TCA)",

  mecanismo:
    "Antidepressivo tricíclico com potente inibição da recaptação de serotonina e menor efeito sobre a recaptação de noradrenalina. Também antagoniza receptores muscarínicos, histamínicos H1 e α1-adrenérgicos.",

  posologias: [
    {
      indicacao: "Transtorno Obsessivo-Compulsivo",
      doseInicial: "Adultos não idosos, 50–75 mg/dia em drágeas de 25 mg divididas em 2 ou 3 tomadas, ou SR 75 mg uma vez ao dia. Em idosos, iniciar com 10 mg/dia.",
      doseUsual: "Em adultos não idosos, aumentar gradualmente conforme tolerância até 100–150 mg/dia na primeira semana. Após melhora nítida, ajustar para 50–100 mg/dia.",
      doseMaxima: "250 mg/dia em casos graves em adultos não idosos.",
    },
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "Adultos não idosos, 50–75 mg/dia em drágeas de 25 mg divididas em 2 ou 3 tomadas, ou SR 75 mg uma vez ao dia. Em idosos, iniciar com 10 mg/dia.",
      doseUsual: "Em adultos não idosos, aumentar gradualmente conforme tolerância até 100–150 mg/dia na primeira semana. Após melhora nítida, ajustar para 50–100 mg/dia.",
      doseMaxima: "250 mg/dia em casos graves em adultos não idosos.",
    },
    {
      indicacao: "Transtorno do Pânico",
      doseInicial: "10 mg/dia em adultos.",
      doseUsual: "25–100 mg/dia. Aumentar gradualmente conforme resposta e tolerância. Em idosos, ver orientação específica.",
      doseMaxima: "150 mg/dia se necessário em adultos não idosos.",
    },
    {
      indicacao: "Dor neuropática crônica",
      doseInicial: "Individualizar conforme os analgésicos em uso. A bula não especifica dose inicial para neuropatia.",
      doseUsual: "A bula brasileira descreve 10–150 mg/dia para condições dolorosas crônicas em adultos. Não define uma faixa própria para neuropatia.",
      doseMaxima: "150 mg/dia é o limite da faixa para dor crônica em adultos não idosos.",
    },
  ],

  meiaVida: "19–37 horas",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP2D6, formando desmetilclomipramina, metabólito ativo com maior ação noradrenérgica.",

  indicacoes: [
    "Transtorno Obsessivo-Compulsivo",
    "Transtorno Depressivo Maior",
    "Transtorno do Pânico",
    "Dor neuropática crônica",
  ],

  contraIndicacoes: [
    "Uso concomitante com IMAO",
    "Infarto agudo do miocárdio recente",
    "Arritmias cardíacas significativas",
    "Glaucoma de ângulo fechado",
    "Retenção urinária",
    "Epilepsia não controlada",
    "Hipersensibilidade à clomipramina",
  ],

  vantagens: [
    "Um dos antidepressivos mais eficazes para TOC",
    "Alta potência serotoninérgica",
    "Boa eficácia em transtorno do pânico",
    "Pode beneficiar pacientes com dor neuropática",
  ],

  desvantagens: [
    "Importante efeito anticolinérgico",
    "Sedação",
    "Ganho de peso",
    "Hipotensão ortostática",
    "Maior risco de convulsões",
    "Maior cardiotoxicidade em overdose",
  ],

  efeitosAdversos: [
    "Boca seca",
    "Constipação",
    "Sonolência",
    "Sudorese",
    "Hipotensão ortostática",
    "Taquicardia",
    "Disfunção sexual",
    "Ganho de peso",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Alta",

  interacoes: [
    "IMAO",
    "Fluoxetina",
    "Paroxetina",
    "Tramadol",
    "Linezolida",
    "Álcool",
    "Outros medicamentos que prolongam QT",
    "Cimetidina (inibe o metabolismo hepático da clomipramina, aumentando seus níveis séricos)",
    "Simpatomiméticos, incluindo anestésicos locais com vasoconstritor — adrenalina/noradrenalina (risco de efeitos cardiovasculares exagerados)",
    "Hormônio tireoidiano (pode aumentar o risco de arritmias)",
    "Clonidina (a clomipramina pode reduzir/reverter seu efeito anti-hipertensivo)",
    "Varfarina (pode aumentar o risco de sangramento)",
    "Triptanos e outros agentes serotoninérgicos (risco de síndrome serotoninérgica)",
  ],

  ganhoPeso: "Alto",

  sedacao: "Alta",

  sexual: "Muito alta",

  qt: "Alto",

  hipotensaoOrtostatica: "Alto",

  riscoConvulsivo: "Alto",

  sintomasDescontinuacao: "Moderado",

  gravidez:
    "Pode ser utilizada quando os benefícios superarem os riscos. Existe experiência clínica durante a gestação, embora ISRS sejam geralmente preferidos.",

  gravidezCategoria: "cautela",

  lactacao:
    "É excretada no leite materno em pequenas quantidades. Avaliar individualmente.",

  lactacaoCategoria: "cautela",

  renal:
    "Geralmente não necessita ajuste de dose, porém recomenda-se acompanhamento clínico.",

  ajusteRenalNecessario: false,

  hepatica:
    "Iniciar com doses menores e titular lentamente em pacientes com insuficiência hepática.",

  observacoes:
    "Esquemas orais para adultos. Em idosos, iniciar com 10 mg/dia e aumentar com cautela até 30–50 mg/dia em cerca de 10 dias, conforme tolerância. Não aplicar os limites gerais à população pediátrica.",

  perolasClinicas: [
    "No pânico, pode ocorrer aumento transitório da ansiedade nos primeiros dias. Em geral, diminui em até duas semanas.",
    "A bula inclui condições dolorosas crônicas. O ensaio citado avaliou sintomas de neuropatia diabética e não estabelece doses para todas as neuropatias.",
    "Ao associar medicamentos serotoninérgicos, avaliar o risco de síndrome serotoninérgica. O uso concomitante com IMAO é contraindicado.",
  ],

  referencias: [
    "Anafranil e Anafranil SR, bula profissional brasileira, itens 1, 4, 5 e 8 (reprodução). https://uploads.consultaremedios.com.br/drug_leaflet/pro/Bula-Anafranil-Profissional-Consulta-Remedios.pdf",
    "Sindrup et al. Ensaio cruzado em neuropatia diabética. https://pubmed.ncbi.nlm.nih.gov/2271367/",
  ],
};
