import { fontes } from "./fontesInteracoes";

type Regra = {
  classe?: boolean;
  base: string;
  outros: string[];
  nivel: "Revisão prioritária" | "Contraindicada" | "Não recomendada" | "Rever dose" | "Monitorar";
  detalhe: string;
  fonte: string;
};

const clozapina = "883b5d43-0339-7dc1-f775-93791fb9b978";
const lamotrigina = "d7e3572d-56fe-4727-2bb4-013ccca22678";
const triciclicos = ["Amitriptilina", "Nortriptilina", "Clomipramina", "Imipramina"];

// Cada regra cobre apenas os pares entre a base e um dos demais fármacos.
export const regras: Regra[] = [
  {
    base: "Lurasidona", outros: ["Carbamazepina"], nivel: "Contraindicada",
    detalhe: "A carbamazepina induz fortemente a CYP3A4 e reduz a exposição à lurasidona. A bula contraindica o uso concomitante.",
    fonte: "afad3051-9df2-4c54-9684-e8262a133af8",
  },
  {
    base: "Clozapina", outros: ["Carbamazepina"], nivel: "Não recomendada",
    detalhe: "A indução da CYP3A4 pode reduzir a concentração de clozapina. Ao retirar o indutor, a concentração pode voltar a subir. Reavaliar o esquema nas duas situações.",
    fonte: clozapina,
  },
  {
    base: "Clozapina", outros: ["Fluvoxamina"], nivel: "Rever dose",
    detalhe: "A fluvoxamina inibe fortemente a CYP1A2 e pode elevar acentuadamente a concentração de clozapina. Consultar o ajuste específico da bula ao introduzir ou retirar fluvoxamina.",
    fonte: clozapina,
  },
  {
    base: "Clozapina", outros: ["Escitalopram", "Paroxetina", "Bupropiona", "Fluoxetina", "Duloxetina", "Sertralina"], nivel: "Monitorar",
    detalhe: "A concentração de clozapina pode aumentar. Monitorar efeitos adversos e avaliar a necessidade de ajuste.",
    fonte: clozapina,
  },
  {
    base: "Lamotrigina", outros: ["Valproato"], nivel: "Rever dose",
    detalhe: "O valproato aumenta a exposição à lamotrigina e o risco de reações cutâneas graves. Conferir o esquema de titulação específico para uso com valproato.",
    fonte: lamotrigina,
  },
  {
    base: "Lamotrigina", outros: ["Carbamazepina"], nivel: "Rever dose",
    detalhe: "A carbamazepina reduz a concentração de lamotrigina. Conferir o esquema para uso com indutores e considerar se também há valproato.",
    fonte: lamotrigina,
  },
  {
    base: "Atomoxetina", outros: ["Fluoxetina", "Paroxetina"], nivel: "Rever dose",
    detalhe: "A inibição forte da CYP2D6 pode elevar a exposição à atomoxetina. Conferir a dose inicial e o intervalo de titulação previstos na bula.",
    fonte: "47cd1d85-fbc1-4309-9365-58bacf108f5b",
  },
  {
    base: "Sertralina", classe: true, outros: ["Lítio", ...triciclicos], nivel: "Monitorar",
    detalhe: "A associação aumenta o risco de síndrome serotoninérgica. Monitorar sinais e sintomas, sobretudo no início e após aumentos de dose.",
    fonte: "677c90cd-6527-40cb-a564-571796513fcb",
  },
  {
    base: "Zolpidem", classe: true, outros: ["Clonazepam", "Diazepam", "Lorazepam", "Alprazolam", ...triciclicos], nivel: "Rever dose",
    detalhe: "Os efeitos depressores do sistema nervoso central podem se somar. Reavaliar sedação e prejuízo psicomotor no dia seguinte.",
    fonte: "d34336b1-7041-4078-beda-94bc9d9f771e",
  },
];


const isrs = ["Sertralina", "Fluoxetina", "Paroxetina", "Fluvoxamina", "Citalopram", "Escitalopram"];
const duais = ["Venlafaxina", "Desvenlafaxina", "Duloxetina"];
const benzos = ["Clonazepam", "Diazepam", "Alprazolam", "Lorazepam"];
const aps = ["Risperidona", "Olanzapina", "Quetiapina", "Aripiprazol", "Clozapina", "Haloperidol", "Brexpiprazol", "Lurasidona", "Ziprasidona", "Paliperidona"];
const antimuscarinicos = [...triciclicos, "Paroxetina", "Biperideno", "Ciproeptadina", "Clozapina", "Olanzapina"];
const inibidores = ["Fluoxetina", "Paroxetina"];
const monitorar = "Monitorar", ajustar = "Rever dose", evitar = "Não recomendada", contra = "Contraindicada";

function adicionar(base: string, outros: string[], nivel: Regra["nivel"], fonte: keyof typeof fontes, detalhe: string, classe = false) {
  regras.push({base, outros, nivel, fonte: fontes[fonte], detalhe, classe});
}

adicionar("Agomelatina", ["Fluvoxamina"], contra, "ago", "A inibição da CYP1A2 eleva acentuadamente a exposição à agomelatina. Associação contraindicada pela EMA.");
adicionar("Agomelatina", ["Propranolol"], monitorar, "ago", "A inibição moderada da CYP1A2 pode aumentar a exposição à agomelatina. Usar com cautela.");
for (const base of ["Citalopram", "Escitalopram"]) {
  adicionar(base, ["Haloperidol", ...triciclicos], contra, "qt", "Risco de prolongamento do QT. A MHRA britânica contraindica esta associação. Conferir a bula da apresentação local.", true);
}
adicionar("Citalopram", ["Escitalopram"], contra, "qt", "Ambos prolongam o QT. A MHRA contraindica a combinação com outros prolongadores do QT.", true);
adicionar("Ziprasidona", ["Citalopram", "Escitalopram", "Haloperidol", "Quetiapina", "Trazodona", "Paliperidona"], evitar, "qt2", "A bula orienta evitar outros medicamentos que prolongam o QT. Verificar contraindicações locais e fatores de risco cardíaco.", true);
adicionar("Trazodona", ["Citalopram", "Escitalopram", "Haloperidol"], evitar, "qt5", "Evitar associação com outros prolongadores do QT pelo risco de arritmia.", true);
adicionar("Paliperidona", ["Citalopram", "Escitalopram", "Haloperidol", "Trazodona"], evitar, "pqt", "A bula oral orienta evitar outros fármacos que prolongam o QT.", true);
adicionar("Fluvoxamina", ["Diazepam"], evitar, "flu", "Reduz a depuração do diazepam e favorece acúmulo com doses repetidas.");
adicionar("Fluvoxamina", ["Alprazolam"], ajustar, "flu", "Reduz a depuração do alprazolam. Rever dose inicial e acompanhar prejuízo psicomotor.");
adicionar("Fluvoxamina", ["Propranolol"], ajustar, "flu", "Pode elevar bastante a concentração do propranolol. Rever titulação, pressão e frequência cardíaca.");
adicionar("Fluvoxamina", ["Olanzapina"], ajustar, "ola", "Inibe a CYP1A2, elevando a exposição à olanzapina. Avaliar tolerabilidade e necessidade de ajuste.");
adicionar("Fluvoxamina", ["Duloxetina"], evitar, "dul3", "A inibição potente da CYP1A2 aumenta acentuadamente a exposição à duloxetina. Evitar a associação.");
adicionar("Duloxetina", ["Paroxetina"], monitorar, "dul3", "A paroxetina inibe a CYP2D6 e eleva a exposição à duloxetina. Monitorar tolerabilidade.");
adicionar("Fluoxetina", ["Diazepam", "Alprazolam"], monitorar, "fa", "Pode prolongar a meia-vida do diazepam ou elevar os níveis de alprazolam. Verificar sedação e desempenho psicomotor.");
adicionar("Propranolol", inibidores, monitorar, "pro", "A inibição da CYP2D6 pode aumentar os níveis de propranolol. Acompanhar pulso e pressão.");
adicionar("Zolpidem", ["Sertralina", "Fluvoxamina"], monitorar, "zol", "A exposição ao zolpidem aumenta com sertralina e pode aumentar com fluvoxamina. Avaliar sedação residual.");
adicionar("Mirtazapina", benzos, evitar, "mb", "A bula americana recomenda evitar benzodiazepínicos pelo prejuízo cognitivo e motor adicional.", true);
adicionar("Lorazepam", ["Clozapina"], "Revisão prioritária", "ben", "Há relatos de sedação intensa, hipotensão, delirium e parada respiratória. Avaliar prontamente o risco respiratório.");
adicionar("Lorazepam", ["Valproato"], ajustar, "ben", "O valproato reduz a depuração do lorazepam. Consultar o ajuste específico em bula.");
adicionar("Valproato", ["Diazepam"], monitorar, "val", "Pode aumentar a fração livre de diazepam e inibir seu metabolismo. Observar sedação.");
adicionar("Valproato", ["Carbamazepina"], ajustar, "val", "O metabólito ativo carbamazepina-epóxido pode aumentar mesmo com queda do fármaco original. Avaliar toxicidade.");
adicionar("Valproato", ["Paliperidona"], ajustar, "pv", "Com divalproato de liberação prolongada, a exposição à paliperidona oral aumentou. Confirmar formulação antes de ajustar. Não extrapolar para injetáveis.");
adicionar("Carbamazepina", ["Alprazolam", "Bupropiona", "Citalopram", "Clonazepam", "Haloperidol", "Paliperidona", "Sertralina", "Trazodona", "Valproato", "Ziprasidona", ...triciclicos], monitorar, "cb", "A carbamazepina pode reduzir a exposição ao outro fármaco. Reavaliar resposta na introdução e toxicidade na retirada.", true);
adicionar("Carbamazepina", ["Fluoxetina", "Fluvoxamina", "Trazodona"], monitorar, "cb", "A concentração de carbamazepina pode aumentar. Avaliar sinais de toxicidade e necessidade de dosagem sérica.");
adicionar("Carbamazepina", ["Diazepam"], monitorar, "dia", "A indução enzimática acelera o metabolismo do diazepam e pode reduzir o efeito.");
adicionar("Carbamazepina", ["Zolpidem"], monitorar, "zolc", "Estudo farmacocinético em voluntários encontrou menor exposição ao zolpidem. A magnitude do efeito clínico é incerta.");
for (const [alvo, ref] of [["Quetiapina","que"],["Aripiprazol","ari2"],["Brexpiprazol","bre"],["Mirtazapina","mir"],["Vilazodona","vq"],["Risperidona","ris"]] as const)
  adicionar(alvo, ["Carbamazepina"], ajustar, ref, "A indução enzimática pela carbamazepina reduz a exposição a " + alvo.toLowerCase() + ". Conferir duração, formulação e ajuste na introdução e na retirada.");
adicionar("Bupropiona", ["Venlafaxina", "Nortriptilina", "Imipramina", "Paroxetina", "Fluoxetina", "Sertralina", "Haloperidol", "Risperidona"], ajustar, "bup", "A bupropiona inibe a CYP2D6 e pode elevar a exposição ao outro fármaco. Avaliar tolerabilidade e necessidade de ajuste.");
adicionar("Atomoxetina", ["Bupropiona"], ajustar, "ato", "Em voluntários, a bupropiona elevou a exposição à atomoxetina. Rever titulação e tolerabilidade. A magnitude do efeito clínico é incerta.");
adicionar("Atomoxetina", ["Propranolol"], monitorar, "at", "Se usado como anti-hipertensivo, monitorar pressão e frequência cardíaca durante o uso de atomoxetina.", true);
adicionar("Vortioxetina", [...inibidores, "Bupropiona"], ajustar, "vor", "A inibição forte da CYP2D6 aumenta a exposição à vortioxetina. Conferir ajuste ao iniciar e retirar o inibidor.");
adicionar("Paroxetina", ["Venlafaxina"], ajustar, "par", "A paroxetina pode aumentar a exposição à venlafaxina por inibição da CYP2D6. Avaliar tolerabilidade.");
adicionar("Aripiprazol", inibidores, ajustar, "ari2", "A inibição forte da CYP2D6 eleva a exposição ao aripiprazol. Confirmar apresentação e indicação, incluindo a exceção para adjuvância na depressão na bula oral americana.");
adicionar("Brexpiprazol", inibidores, ajustar, "bre", "A inibição da CYP2D6 eleva a exposição ao brexpiprazol. Na adjuvância da depressão maior a bula americana já considera esse efeito na dose usual.");
adicionar("Risperidona", inibidores, ajustar, "ris", "A inibição da CYP2D6 pode aumentar a exposição à risperidona. Rever dose e efeitos extrapiramidais.");
adicionar("Haloperidol", [...inibidores, "Sertralina", "Venlafaxina", "Fluvoxamina", "Alprazolam"], monitorar, "hal", "A bula do haloperidol injetável descreve possível elevação dos níveis de haloperidol. Conferir apresentação, efeitos adversos e risco de QT.");
adicionar("Metilfenidato", ["Risperidona"], monitorar, "meth", "Observar sintomas extrapiramidais especialmente ao modificar a dose de um dos medicamentos.");
adicionar("Lítio", aps, monitorar, "li", "Há relatos de neurotoxicidade, de sintomas extrapiramidais a síndrome neuroléptica maligna. Acompanhar alterações neurológicas.", true);
adicionar("Lítio", ["Carbamazepina"], monitorar, "li", "A associação pode aumentar reações adversas. Monitorar tolerabilidade e sinais neurológicos.");
adicionar("Flumazenil", triciclicos, "Revisão prioritária", "flz", "Somente no contexto de intoxicação com sinais graves de superdose de antidepressivo cíclico, o flumazenil é contraindicado pelo risco de convulsões. A prescrição habitual isolada não define intoxicação.", true);

adicionar("Clozapina", benzos.filter(n => n !== "Lorazepam"), "Revisão prioritária", "dia2", "Risco raro de colapso circulatório com possível parada cardiorrespiratória, sobretudo ao iniciar ou titular rapidamente a clozapina.", true);
adicionar("Clozapina", antimuscarinicos.filter(n => n !== "Clozapina"), evitar, "clac", "Evitar se possível pela soma dos efeitos anticolinérgicos. Avaliar constipação e hipomotilidade gastrointestinal.", true);
adicionar("Metilfenidato", ["Propranolol"], monitorar, "ma", "Pode reduzir o efeito anti-hipertensivo. Monitorar a pressão se o propranolol for usado nessa indicação.", true);
adicionar("Paliperidona", ["Risperidona"], "Revisão prioritária", "pp", "A paliperidona é metabólito ativo da risperidona. Confirmar a intenção da sobreposição e rever exposição total.");
adicionar("Quetiapina", ["Citalopram","Escitalopram","Haloperidol","Trazodona","Paliperidona"], evitar, "qt9", "A bula orienta evitar outros fármacos conhecidos por prolongar o QT. Conferir fatores de risco cardíaco.", true);
adicionar("Vortioxetina", ["Carbamazepina"], ajustar, "vq2", "A carbamazepina reduz a exposição à vortioxetina. Conferir ajuste para indução prolongada e na retirada do indutor.");
adicionar("Galantamina", ["Amitriptilina", "Fluoxetina", "Fluvoxamina", "Paroxetina"], monitorar, "gala", "Pode ocorrer redução da depuração da galantamina. Observar efeitos colinérgicos.");
adicionar("Galantamina", ["Donepezila", "Rivastigmina"], "Revisão prioritária", "galac", "Possível duplicidade de inibidores da colinesterase. Verificar efeitos colinérgicos aditivos.", true);
adicionar("Rivastigmina", ["Donepezila"], "Revisão prioritária", "riv", "A sobreposição de agentes colinérgicos pode somar efeitos. Conferir intenção e duração da associação.", true);
adicionar("Rivastigmina", ["Propranolol"], monitorar, "riv", "Pode ocorrer bradicardia aditiva e síncope. Revisar a combinação se houver sintomas.", true);
adicionar("Donepezila", ["Propranolol"], monitorar, "brad", "O betabloqueio pode favorecer bradicardia ou síncope com donepezila. Verificar pulso e sintomas.", true);
for (const [nome, fonte] of [["Donepezila","aci"],["Rivastigmina","riv"],["Galantamina","galac"]] as const)
  adicionar(nome, [...antimuscarinicos,"Quetiapina"], monitorar, fonte, "O efeito anticolinérgico pode antagonizar a ação do inibidor da colinesterase. Conferir cognição e benefício observado.", true);
adicionar("Fluvoxamina", triciclicos, ajustar, "flu3", "A fluvoxamina pode elevar os níveis do tricíclico. Avaliar ajuste e monitorização de concentração.", true);
for (const base of [...inibidores, "Sertralina"])
  adicionar(base, triciclicos, ajustar, "tri", "A inibição da CYP2D6 pelo ISRS pode elevar a concentração do tricíclico. A intensidade varia entre fármacos. Conferir tolerabilidade e níveis quando disponíveis.", true);
adicionar("Lisdexanfetamina", [...isrs, ...duais, ...triciclicos, "Lítio"], monitorar, "sn", "A associação pode favorecer síndrome serotoninérgica. Observar especialmente na titulação.", true);
adicionar("Lisdexanfetamina", [...inibidores, "Bupropiona"], ajustar, "sn", "Inibidores da CYP2D6 podem aumentar a exposição à dextroanfetamina e o risco de toxicidade serotoninérgica. Conferir titulação.", true);
for (const [nome, fonte] of [["Mirtazapina","mir"],["Trazodona","ser"],["Vilazodona","vil"],["Vortioxetina","vor"]] as const)
  adicionar(nome, [...isrs,...duais,...triciclicos,"Lítio"], monitorar, fonte, "A bula alerta para síndrome serotoninérgica em associações com agentes serotoninérgicos. O risco varia com o mecanismo e a dose. Observar introdução e titulação.", true);
const recap = [...isrs,...duais];
recap.forEach((base,i) => adicionar(base, [...recap.slice(i+1), ...(base === "Sertralina" ? [] : [...triciclicos,"Lítio"])], monitorar, "sri",
  "Advertência de classe para ISRS e IRSN com outros serotoninérgicos. Rever sobreposição e monitorar toxicidade serotoninérgica na introdução e na titulação.", true));
const sedativos = [...benzos,"Zolpidem","Mirtazapina","Trazodona",...triciclicos,"Clozapina","Olanzapina","Quetiapina","Ciproeptadina","Gabapentina","Pregabalina","Valproato","Carbamazepina","Ziprasidona","Haloperidol","Paroxetina","Fluvoxamina"];
for (const base of ["Gabapentina","Pregabalina"])
  adicionar(base, sedativos.filter(n => !["Gabapentina","Pregabalina"].includes(n)), "Revisão prioritária", "gab",
    "Com outros depressores do SNC pode haver depressão respiratória. Avaliar sedação, função respiratória, idade e uso de opioides. O risco varia com o contexto.", true);
benzos.forEach((base, i) => adicionar(base, [...benzos.slice(i+1), ...sedativos.filter(n => ![...benzos, "Mirtazapina", "Zolpidem", "Gabapentina", "Pregabalina", "Clozapina"].includes(n) && !(base === "Lorazepam" && n === "Olanzapina"))], monitorar, "ben",
  "O benzodiazepínico pode somar depressão do SNC ao outro sedativo. Avaliar sonolência, coordenação e risco de quedas.", true));

adicionar("Donepezila", ["Citalopram","Escitalopram","Haloperidol","Quetiapina","Ziprasidona","Trazodona"], monitorar, "dqt", "Cautela ao combinar donepezila com agentes que afetam o QT. Avaliar ECG e fatores de risco.", true);
adicionar("Olanzapina", ["Fluvoxamina"], "Revisão prioritária", "med", "O Medscape sugere alternativa pela inibição da CYP1A2 e preocupação com QT. A bula americana considera redução da dose de olanzapina. Não é uma contraindicação formal nessa bula.");
adicionar("Olanzapina", ["Clozapina"], "Revisão prioritária", "med", "O Medscape sugere alternativa pelo possível efeito no QT e aponta sedação e bloqueio dopaminérgico somados. Os dados de QT para olanzapina são limitados.");
adicionar("Olanzapina", ["Carbamazepina"], monitorar, "med", "A indução da CYP1A2 pela carbamazepina pode reduzir a exposição à olanzapina. Conferir resposta clínica.");
adicionar("Olanzapina", ["Lorazepam"], monitorar, "med", "Os dois agentes podem aumentar a sedação. Conferir também a via de administração.");
adicionar("Olanzapina", benzos, "Revisão prioritária", "im", "Se a olanzapina for intramuscular e o benzodiazepínico parenteral, a associação não é recomendada pelo risco de sedação excessiva e depressão cardiorrespiratória. Essa restrição específica não se aplica às duas apresentações orais.", true);
adicionar("Olanzapina", antimuscarinicos.filter(n => n !== "Olanzapina" && n !== "Clozapina"), monitorar, "olac", "Outros anticolinérgicos podem aumentar o risco de complicações gastrointestinais graves. Avaliar motilidade intestinal.", true);
adicionar("Bupropiona", ["Amitriptilina","Clomipramina"], monitorar, "bup", "A inibição da CYP2D6 pela bupropiona pode elevar a exposição ao tricíclico. Inferência por via metabólica. Conferir tolerabilidade.", true);
adicionar("Quetiapina", ["Valproato"], monitorar, "qv", "Foram descritas pequenas variações de exposição com divalproato. A relevância clínica é incerta. Considerar tolerabilidade e sedação sem ajuste automático.");
// Alertas de classe. A indicação, a via e a fase de transição importam.
aps.forEach((nome, i) => {
  if (i + 1 < aps.length) adicionar(nome, aps.slice(i+1), monitorar, "antipsicoticos",
    "Na psicose ou esquizofrenia em adultos, o NICE orienta evitar iniciar dois antipsicóticos regulares, exceto por períodos breves, como na troca. Conferir indicação, plano de transição e eventual potencialização da clozapina.", true);
});
adicionar("Bromocriptina", aps.filter(n => !["Aripiprazol","Brexpiprazol"].includes(n)), monitorar, "bromocriptina",
  "O antagonismo dopaminérgico pode reduzir a eficácia de ambos. Verificar indicação e formulação. Advertência da bula de Cycloset, com extrapolação por classe.", true);
adicionar("Bupropiona", [...aps,...recap,...triciclicos,"Mirtazapina","Trazodona","Vilazodona","Vortioxetina"], monitorar, "bup",
  "Verificar limiar convulsivo. A bula da bupropiona recomenda cautela extrema com outros medicamentos que reduzem esse limiar. A magnitude varia por fármaco, dose e fatores predisponentes.", true);
for (const base of ["Citalopram","Escitalopram"]) {
  adicionar(base, ["Ziprasidona","Trazodona","Paliperidona","Quetiapina"], contra, "qt",
    "A MHRA britânica contraindica o uso com outros prolongadores do QT. Aplicação da regra por classe. Confirmar a bula local e avaliar QTc e eletrólitos.", true);
}
const ordem: Regra["nivel"][] = [contra, evitar, "Revisão prioritária", ajustar, monitorar];
const bulaLitio="bfececc8-b2ab-47d1-b126-1c6592bc9c26";
const aines=["Ibuprofeno","Naproxeno","Indometacina"];
regras.push(
  {base:"Lítio",outros:aines,nivel:"Revisão prioritária",fonte:bulaLitio,
   detalhe:"O anti-inflamatório pode reduzir a depuração renal do lítio e elevar a litemia. Rever a necessidade do AINE e intensificar o controle da litemia ao alterar o esquema."},
  {base:"Lítio",outros:["Hidroclorotiazida","Furosemida"],nivel:"Revisão prioritária",fonte:bulaLitio,
   detalhe:"A perda de sódio associada ao diurético pode reduzir a eliminação de lítio. Monitorar eletrólitos e litemia mais frequentemente e reavaliar a dose conforme evolução."},
  {base:"Lítio",outros:["Enalapril","Captopril","Lisinopril","Valsartana"],nivel:"Revisão prioritária",fonte:bulaLitio,
   detalhe:"O bloqueio do sistema renina-angiotensina pode elevar a litemia. Intensificar a monitorização dos níveis de lítio e avaliar sinais de toxicidade."},
  {base:"Lítio",outros:["Losartana"],nivel:"Revisão prioritária",fonte:"0f3a6984-e601-4a74-9910-49ee5e352d6b",
   detalhe:"Há relatos de aumento da litemia e toxicidade com antagonistas da angiotensina II. Monitorar o lítio sérico durante a associação."},
  {base:"Clozapina",outros:["Ciprofloxacino"],nivel:"Revisão prioritária",fonte:clozapina,
   detalhe:"Inibição forte da CYP1A2 com possível elevação importante da exposição à clozapina. Conferir o ajuste de dose na bula ao iniciar e ao retirar o antibiótico."},
  {base:"Tramadol",outros:recap,classe:true,nivel:"Revisão prioritária",
   fonte:"https://www.medsafe.govt.nz/profs/PUArticles/September2022/Opioids-and-serotonergic%20medicines-risk-of-serotonin-syndrome.html",
   detalhe:"O tramadol tem alto potencial de interação serotoninérgica com ISRS e IRSN. Rever a analgesia e avaliar sinais de síndrome serotoninérgica, como clônus, agitação e hipertermia."}
);
for(const base of isrs) regras.push({base,classe:true,outros:[...aines,"Ácido acetilsalicílico","Varfarina"],nivel:"Monitorar",
  detalhe:"ISRS podem comprometer a função plaquetária e aumentar o risco de sangramento, sobretudo gastrointestinal, com AINE, antiagregante ou anticoagulante. Rever história de sangramento e medicamentos concomitantes.",
  fonte:"https://cpd.mhra.gov.uk/ssri/CON146583_16"});
const indice = new Map<string, Regra[]>();
const chave = (a: string,b: string) => [a,b].sort().join("|");
for (const r of regras) for (const b of r.outros) {
  const k = chave(r.base,b);
  const lista = indice.get(k) ?? [];
  lista.push(r);
  indice.set(k, lista.sort((a,b) => ordem.indexOf(a.nivel) - ordem.indexOf(b.nivel)));
}
export const cobertura = indice.size;
export const especificos = [...indice.values()].filter(rs => rs.some(r => !r.classe)).length;
export function avaliarPares(nomes: string[]) {
  const unicos = [...new Set(nomes)].sort();
  return unicos.flatMap((a, i) => unicos.slice(i + 1).map(b => {
    const alertas = indice.get(chave(a,b)) ?? [];
    return { a, b, alertas, regra: alertas[0], prioridade: alertas.length ? ordem.indexOf(alertas[0].nivel) : ordem.length };
  })).sort((x, y) => x.prioridade - y.prioridade);
}

const qt = ["Citalopram","Escitalopram","Haloperidol","Ziprasidona","Quetiapina","Trazodona","Paliperidona","Donepezila",...triciclicos,"Risperidona","Clozapina"];


export function avaliarConjunto(nomes: string[], idoso = false) {
  const lista = [...new Set(nomes)].sort();
  const avisos: {titulo:string; envolvidos:string[]; detalhe:string; fonte:string}[] = [];
  function sinal(titulo:string, grupo:string[], detalhe:string, fonte:string, minimo=2) {
    const envolvidos = lista.filter(n => grupo.includes(n));
    if (envolvidos.length >= minimo) avisos.push({titulo, envolvidos, detalhe, fonte});
  }
  sinal("Intervalo QT", qt, "Rever QTc, bradicardia, cardiopatia, potássio, magnésio e necessidade de ECG. Os efeitos não são necessariamente aditivos. A lista não classifica risco de torsades.", fontes.qt7);
  sinal("Sedação e coordenação", sedativos, "Rever sonolência, quedas, direção de veículos e uso adicional de álcool ou opioides. Verificar se as tomadas se sobrepõem.", fontes.ben);
  sinal("Carga anticolinérgica", [...antimuscarinicos,"Quetiapina"], "Avaliar constipação, retenção urinária e confusão. Em idosos há preocupação adicional com delirium e quedas. Triagem qualitativa, sem pontuação ACB.", fontes.sed);
  sinal("Toxicidade serotoninérgica", [...recap,...triciclicos,"Lítio","Mirtazapina","Trazodona","Vortioxetina","Vilazodona","Lisdexanfetamina"], "Rever doses, início recente e trocas com sobreposição. Clônus, hiperreflexia, agitação e hipertermia sugerem necessidade de avaliação urgente. Os agentes têm potenciais distintos.", fontes.sri);
  if (idoso) sinal("Quedas e fraturas em idosos", [...recap,...triciclicos,...aps,...benzos,"Zolpidem","Gabapentina","Pregabalina","Valproato","Carbamazepina","Lamotrigina"], "Critérios de Beers 2023. Rever a necessidade do uso simultâneo de três ou mais agentes ativos no SNC das classes sinalizadas.", fontes.sed,3);
  return avisos;
}

export function linkFonte(fonte:string) {
  return fonte.startsWith("https://") ? fonte : "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=" + fonte;
}
