import { Medicamento } from "../../types";

export const vilazodona: Medicamento = {
  id: "vilazodona",

  nome: "Vilazodona",

  nomeComercial: [
    "Aymee",
    "Viibryd",
  ],

  classe: "Antidepressivo",

  subclasse: "SPARI (ISRS multimodal)",

  mecanismo:
    "Inibidor seletivo da recaptação de serotonina (ISRS) associado ao agonismo parcial do receptor 5-HT1A. A combinação desses mecanismos aumenta a neurotransmissão serotoninérgica e modula diretamente os receptores 5-HT1A, promovendo efeito antidepressivo e ansiolítico. Possui afinidade mínima por receptores histamínicos, muscarínicos e adrenérgicos, resultando em baixo potencial de sedação, ganho ponderal e efeitos anticolinérgicos.",

  posologias: [
    {
      indicacao: "Transtorno Depressivo Maior",
      doseInicial: "Adultos, 10 mg uma vez ao dia com alimentos por 7 dias.",
      doseUsual: "Passar para 20 mg/dia com alimentos. Se necessário, aumentar para 40 mg/dia após pelo menos 7 dias com 20 mg/dia.",
      doseMaxima: "40 mg/dia no esquema habitual. Com inibidor forte da CYP3A4, limitar a 20 mg/dia. Ver ajuste específico para indutores fortes.",
    },
    {
      indicacao: "Transtorno de Ansiedade Generalizada (off-label)",
      doseInicial: "Sem dose inicial aprovada para TAG.",
      doseUsual: "Um ensaio de dose flexível avaliou 20–40 mg/dia. No ensaio de doses fixas, apenas 40 mg/dia superou o placebo na escala HAM-A. São doses de pesquisa.",
      doseMaxima: "Não estabelecida para TAG.",
    },
  ],

  meiaVida: "Aproximadamente 25 horas",

  metabolizacao:
    "Metabolização hepática predominantemente pela CYP3A4, com menor participação das enzimas CYP2C19 e CYP2D6. Também é substrato da glicoproteína-P (P-gp). Inibidores potentes da CYP3A4 podem exigir redução da dose máxima para 20 mg/dia.",

  indicacoes: [
    "Transtorno Depressivo Maior",
    "Transtorno de Ansiedade Generalizada (off-label)",
  ],

  contraIndicacoes: [
    "IMAO para uso psiquiátrico concomitante ou troca em qualquer direção com intervalo inferior a 14 dias",
    "Hipersensibilidade à vilazodona",
  ],

  vantagens: [
    "Baixa incidência de disfunção sexual",
    "Baixo potencial de ganho de peso",
    "Baixa sedação",
    "Pouco efeito anticolinérgico",
    "Boa tolerabilidade cardiovascular",
    "Pode beneficiar pacientes com sintomas ansiosos associados",
    "Possível menor risco de embotamento emocional em comparação com alguns ISRS (evidências ainda limitadas)",
  ],

  desvantagens: [
    "Necessita titulação gradual",
    "Deve ser administrada obrigatoriamente com alimentos",
    "Náusea e diarreia são frequentes nas primeiras semanas",
    "Experiência clínica menor que a dos ISRS clássicos",
    "Custo elevado",
  ],

  efeitosAdversos: [
    "Náusea",
    "Diarreia",
    "Insônia",
    "Tontura",
    "Cefaleia",
    "Vômitos",
    "Boca seca",
  ],

  serotoninergico: true,

  cargaAnticolinergica: "Nenhuma",

  interacoes: [
    "IMAO",
    "Linezolida",
    "Azul de metileno",
    "Outros agentes serotoninérgicos (ISRS, IRSN, triptanos, tramadol, lítio, erva-de-são-joão)",
    "Inibidores potentes da CYP3A4 (cetoconazol, itraconazol, claritromicina, ritonavir)",
    "Indutores potentes da CYP3A4 (rifampicina, carbamazepina, fenitoína)",
    "Anticoagulantes e antiagregantes plaquetários",
    "AINEs (aumento do risco de sangramento gastrointestinal)",
  ],

  ganhoPeso: "Muito baixo",

  sedacao: "Muito baixa",

  sexual: "Baixa",

  qt: "Baixo",

  hipotensaoOrtostatica: "Baixo",

  riscoConvulsivo: "Baixo",

  sintomasDescontinuacao: "Moderado",

  gravidez:
    "Dados ainda limitados em gestantes. Utilizar apenas quando os benefícios esperados superarem os riscos potenciais.",

  gravidezCategoria: "cautela",

  lactacao:
    "Não existem dados suficientes sobre sua excreção no leite materno. Avaliar individualmente riscos e benefícios.",

  lactacaoCategoria: "cautela",

  renal:
    "Não necessita ajuste de dose em pacientes com insuficiência renal.",

  ajusteRenalNecessario: false,

  hepatica:
    "Não necessita ajuste em insuficiência hepática leve ou moderada. Há poucos dados em insuficiência hepática grave, devendo ser utilizada com cautela.",

  observacoes:
    "Aymee deve ser tomado com alimentos. Em jejum, a exposição à vilazodona pode cair cerca de 50%. Confirmar a forma de administração ao avaliar resposta insuficiente.",

  perolasClinicas: [
    "Com inibidor forte da CYP3A4, como cetoconazol, respeitar o limite de 20 mg/dia. Ao retirar o inibidor, reajustar para a dose original.",
    "Somente com indutor forte da CYP3A4, como carbamazepina, por mais de 14 dias, a bula brasileira permite considerar até o dobro da dose conforme a resposta, sem ultrapassar 80 mg/dia. Ao retirar o indutor, retornar à dose original em 14 dias.",
  ],

  referencias: [
    "Libbs. Aymee, bula profissional brasileira, itens 1, 4, 6 e 8. https://www.libbs.com.br/wp-content/uploads/2024/05/Aymee_Bula_Profissional.pdf",
    "TAG, doses fixas. https://pubmed.ncbi.nlm.nih.gov/25891440/",
    "TAG, dose flexível. https://pubmed.ncbi.nlm.nih.gov/27232052/",
  ],
};
