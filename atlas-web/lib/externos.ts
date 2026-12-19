// Entradas exclusivas da calculadora, sem monografia no Atlas.
export const externos = ["Ibuprofeno","Naproxeno","Indometacina","Hidroclorotiazida","Furosemida","Enalapril","Captopril","Lisinopril","Valsartana","Losartana","Ciprofloxacino","Tramadol","Ácido acetilsalicílico","Varfarina"].map(nome=>({
  id:"externo-"+nome,nome,nomeComercial:nome==="Ácido acetilsalicílico"?["AAS","Aspirina"]:[] as string[]
}));
