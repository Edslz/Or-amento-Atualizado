import { PRECOS_VIDRO_M2 } from "../constants/ValoresVidros";
import { KG_ITEMS, VALOR_CORES_ALUMINIO } from "../constants/ValoresAluminios";
import { 
  CUSTO_FIXO_MAXIM_AR_LINHA_SUPREMA,
  CUSTO_FIXO_PORTA_LINHA_SUPREMA_3MOVEIS,
  CUSTO_FIXO_JANELA_LINHA_SUPREMA_3MOVEIS,
  CUSTO_FIXO_JANELA_LINHA_SUPREMA_2MOVEIS,
  CUSTO_FIXO_PORTA_LINHA25_PARA_VIDRO
} from "../constants/ValoresFerragens";
// -------------------- FUNÇÕES UTILITÁRIAS --------------------
//  
function arredondarMedida(medidaCm, multiplo, quantidadePecas = 1) {
  let tamanhoPeca = medidaCm / quantidadePecas;
  if (tamanhoPeca < 25) tamanhoPeca = 25;

  const resto = tamanhoPeca % multiplo;
  const pecaArredondada = resto === 0 ? tamanhoPeca : tamanhoPeca + multiplo - resto;

  return pecaArredondada * quantidadePecas;
}

function arredondarVidro(largCm, quantidadePecas = 1) {
  return arredondarMedida(largCm, 5, quantidadePecas);
}

function arredondarEsquadria(largCm, quantidadePecas = 1) {
  return arredondarMedida(largCm, 50, quantidadePecas);
}

// -------------------- CÁLCULOS PRINCIPAIS --------------------

function calcularCustoAluminio(Lar, Alt, CorAluminio, item, EspessuraVidro) {
  const pesoLargura = KG_ITEMS[item]?.[EspessuraVidro]?.KG_LAR || 0;
  const pesoAltura = KG_ITEMS[item]?.[EspessuraVidro]?.KG_ALT || 0;
  const valorCor = VALOR_CORES_ALUMINIO[CorAluminio] || 0;
  const pesoTotal = (arredondarEsquadria(Lar) * pesoLargura) + (arredondarEsquadria(Alt) * pesoAltura); 
  return pesoTotal * valorCor / 100;
}

function calcularAreaVidro(qtdPecasLargura, Lar, Alt, TranspasseItemCm = 0) {
  const larguraArredondada = (arredondarVidro(Lar, qtdPecasLargura) + TranspasseItemCm) / 100;
  console.log(`largura Arredondada ${larguraArredondada}`)
  const alturaArredondada = arredondarVidro(Alt, 1) / 100;
  console.log(`Altura Arredondada ${alturaArredondada}`)
  return larguraArredondada * alturaArredondada;  
}

function calcularCustoVidro(tipoVidro, CorVidro, EspessuraVidro, areaVidroCm2) {
  const valorM2 = PRECOS_VIDRO_M2[tipoVidro]?.[CorVidro]?.[EspessuraVidro] || 0;
  return areaVidroCm2 * valorM2;
}

// -------------------- FUNÇÃO GENÉRICA --------------------

function calcularItemGenerico({
  nome,
  Lar,
  Alt,
  tipoVidro,
  CorVidro,
  EspessuraVidro,
  CorAluminio,
  Item,
  Porcentagem,
  qtdPecasVidroLar,
  TranspasseItemCm,
  Ferragens

}) {
  const custoAluminio = calcularCustoAluminio(Lar, Alt, CorAluminio, Item, EspessuraVidro);
  const areaVidroCm2 = calcularAreaVidro(qtdPecasVidroLar, Lar, Alt, TranspasseItemCm);
  const custoVidro = calcularCustoVidro(tipoVidro, CorVidro, EspessuraVidro, areaVidroCm2);
  
  console.log(`lar ${Lar} x alt ${Alt}`)
  console.log("Custo Aluminio", + custoAluminio)

  console.log("Custo Ferragens", + Ferragens)
  
  console.log("areaVidro", + areaVidroCm2)
  console.log("Custo vidros", + custoVidro)

  const custoBase = custoAluminio + custoVidro + Ferragens;
  const custoFinal = custoBase * (1 + Porcentagem / 100);

  // return {
  //   nome,
  //   medidas: { largura: Lar, altura: Alt },
  //   materiais: { aluminio: custoAluminio, vidro: custoVidro },
  //   total: custoFinal
  // };
  
  console.log(custoFinal)
}

// --------------------   FUNÇÕES ESPECÍFICAS   --------------------
// Todas chamam a função genérica, mudando apenas o nome e (se necessário) o número de peças.



export const porta_linha_suprema_2moveis = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem, Ferragens) =>
  calcularItemGenerico({
    nome: "porta linha suprema 2 moveis",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0,
//   Ferragens : 
});

export const maxim_ar_linha_suprema = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem, Ferragens) =>
  calcularItemGenerico({
    nome: "janela maxim ar linha suprema",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0,
    Ferragens : CUSTO_FIXO_MAXIM_AR_LINHA_SUPREMA(Lar, Alt)
});

export const porta_linha_suprema_3moveis = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem, Ferragens) =>
  calcularItemGenerico({
    nome: "porta linha suprema 3 moveis",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0,
    Ferragens : CUSTO_FIXO_PORTA_LINHA_SUPREMA_3MOVEIS(Lar, Alt)
});

export const janela_linha_suprema_3moveis = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem, Ferragens) =>
  calcularItemGenerico({
    nome: "janela linha suprema 3 moveis",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0,
    Ferragens : CUSTO_FIXO_JANELA_LINHA_SUPREMA_3MOVEIS(Lar, Alt)
});

export const janela_linha_suprema_2moveis = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem, Ferragens) =>
  calcularItemGenerico({
    nome: "janela linha suprema 3 moveis",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0,
    Ferragens : CUSTO_FIXO_JANELA_LINHA_SUPREMA_2MOVEIS(Lar, Alt)
});

export const porta_linha25_para_vidro = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem, Ferragens) =>
  calcularItemGenerico({
    nome: "janela linha suprema 3 moveis",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0,
    Ferragens : CUSTO_FIXO_PORTA_LINHA25_PARA_VIDRO(Lar, Alt)
});
