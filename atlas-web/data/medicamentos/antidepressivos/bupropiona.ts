import { Medicamento } from "../../types";

export const bupropiona: Medicamento = {
  id: "bupropiona",

  nome: "Bupropiona",

  nomeComercial: [
    "Wellbutrin XL",
    "Zyban",
    "Zetron",
    "Bup",
  ],

  classe: "Antidepressivo",

  subclasse: "NDRI",

  mecanismo:
    "Inibidor da recaptação de noradrenalina e dopamina (NDRI), com efeito mínimo sobre a recaptação de serotonina. Também atua como antagonista não competitivo de receptores nicotínicos.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "Wellbutrin XL em adultos, 150 mg pela manhã em dose única.",
      doseUsual: "Se a resposta for insuficiente, considerar 300 mg uma vez ao dia pela manhã.",
      doseMaxima: "300 mg/dia (Wellbutrin XL, Brasil)",
    },
    {
      indicacao: "Tabagismo",
      doseInicial: "Zyban em adultos, 150 mg uma vez ao dia por 3 dias.",
      doseUsual: "A partir do 4º dia, 150 mg duas vezes ao dia, com intervalo mínimo de 8 horas. Programar a cessação nas primeiras duas semanas, de preferência na segunda.",
      doseMaxima: "300 mg/dia e 150 mg por tomada (Zyban, Brasil)",
    },
    {
      indicacao: "TDAH (off-label)",
      doseInicial: "Sem dose inicial aprovada para TDAH.",
      doseUsual: "Ensaio em adultos estudou bupropiona XL com doses que ultrapassam o limite brasileiro para depressão. Sem dose padrão aprovada para TDAH.",
      doseMaxima: "Não estabelecida para esta indicação.",
    },
    {
      indicacao: "Disfunção sexual induzida por ISRS (off-label)",
      doseInicial: "Sem dose inicial aprovada para este uso.",
      doseUsual: "Ensaio de 4 semanas com SR 150 mg duas vezes ao dia associada ao ISRS não demonstrou superioridade no escore global de função sexual frente ao placebo.",
      doseMaxima: "Não estabelecida para esta indicação.",
    },
  ],

  meiaVida:
    "21 horas (bupropiona); metabólitos ativos: 20–37 horas",

  metabolizacao:
    "Metabolização hepática principalmente pela CYP2B6, formando metabólitos ativos. É inibidora da CYP2D6.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Cessação do tabagismo",
    "TDAH (off-label)",
    "Disfunção sexual induzida por ISRS (off-label)",
  ],

  contraIndicacoes: [
    "Epilepsia ou outro transtorno convulsivo",
    "Bulimia ou anorexia nervosa, atual ou prévia",
    "Retirada abrupta de álcool ou sedativos",
    "Uso de outro medicamento contendo bupropiona",
    "IMAO concomitante ou nos 14 dias anteriores",
    "Menores de 18 anos (Wellbutrin XL, Brasil)",
    "Hipersensibilidade à bupropiona",
  ],

  vantagens: [
    "Praticamente não causa disfunção sexual",
    "Baixo risco de ganho de peso",
    "Pode favorecer perda ponderal",
    "Melhora energia, motivação e concentração",
    "Útil para cessação do tabagismo",
    "Pode ser associada a ISRS",
  ],

  desvantagens: [
    "Pode piorar ansiedade em alguns pacientes",
    "Insônia",
    "Redução do limiar convulsivo",
  ],

  efeitosAdversos: [
    "Insônia",
    "Boca seca",
    "Tremor",
    "Ansiedade",
    "Taquicardia",
    "Cefaleia",
    "Náusea",
  ],

  serotoninergico: false,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "IMAO",
    "Tramadol",
    "Antipsicóticos que reduzem limiar convulsivo",
    "Teofilina",
    "Corticosteroides sistêmicos",
    "Tamoxifeno (a bupropiona inibe a CYP2D6, reduzindo a formação do metabólito ativo do tamoxifeno e podendo comprometer sua eficácia)",
    "Álcool (a bupropiona reduz o limiar convulsivo; consumo excessivo ou abstinência abrupta de álcool aumenta o risco de convulsão)",
    "Outros substratos da CYP2D6, como metoprolol e antidepressivos tricíclicos (a bupropiona é inibidora potente da CYP2D6 e pode aumentar seus níveis séricos)",
    "Digoxina (a bupropiona pode reduzir os níveis séricos de digoxina)",
    "Inibidores da CYP2B6, como ticlopidina e clopidogrel (podem aumentar os níveis séricos de bupropiona e o risco de toxicidade/convulsão)",
  ],

  ganhoPeso: "Muito baixo",

  sedacao: "Muito baixa",

  sexual: "Muito baixa",

  qt: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Alto",

  sintomasDescontinuacao: "Baixo",

  gravidez:
    "Utilizar quando os benefícios superarem os riscos. A decisão deve ser individualizada.",

  gravidezCategoria: "cautela",

  lactacao:
    "Pequenas quantidades são excretadas no leite. Avaliar individualmente.",

  lactacaoCategoria: "cautela",

  renal:
    "Reduzir dose e/ou aumentar intervalo em insuficiência renal moderada a grave.",

  ajusteRenalNecessario: true,

  hepatica:
    "Utilizar doses menores e titular lentamente em insuficiência hepática.",

  observacoes:
    "O risco de convulsão aumenta com a dose. Verificar a formulação e a presença de bupropiona em outros medicamentos antes de prescrever. Os esquemas de Wellbutrin XL e Zyban são específicos para cada apresentação e indicação.",

  perolasClinicas: [
    "Na cessação do tabagismo, a bula de Zyban prevê pelo menos 7 semanas de tratamento.",
    "Em mulheres com sobrepeso ou obesidade e transtorno de compulsão alimentar, a bupropiona isolada não reduziu a frequência de compulsões mais que o placebo em 8 semanas. Avaliar separadamente o histórico de anorexia e bulimia.",
  ],

  referencias: [
    "GSK Brasil. Wellbutrin XL, bula profissional. https://br.gsk.com/media/m42jfmk2/wellbutrin-xl.pdf",
    "GSK Brasil. Zyban, bula profissional. https://br.gsk.com/media/jdyhpw5h/l1703_zyban_com_rev_lib_lenta_gds32_ipi19.pdf",
    "TDAH em adultos. https://pubmed.ncbi.nlm.nih.gov/15820237/",
    "Disfunção sexual associada a ISRS. https://pubmed.ncbi.nlm.nih.gov/14744170/",
    "Compulsão alimentar. https://pubmed.ncbi.nlm.nih.gov/23656848/",
  ],
};
