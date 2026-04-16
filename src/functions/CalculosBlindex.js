import { PRECOS_VIDRO_M2 } from "../constants/ValoresVidros";
import { KG_ITEMS, VALOR_CORES_ALUMINIO } from "../constants/ValoresAluminios";

// -------------------- FUNÇÕES UTILITÁRIAS --------------------
// internet-----surgiu--- na guerra fria
// oq é tcp ip e quantas camadas (5) e protocolos?
// oq é intranet? 
// quantos bits / octetos tem o ip?
// oq é octetos/ bytes?
// ip tem 4 numero variando de 0 a 255
// qual é o formato de um ip, como identificar? (4 números separados por . e de 0 até 255)
// ipv4 4,3 bilhoes de endereço
// ipv6 128bits  8 grupos com 4 caracteres, variando de 0 até F "citar esquema de abreviação de 0 e ::"

//-------- CAMADA DE APLICAÇÂO --------------------
//dhc dhcp 
//para ter um domínio 2 26
//dominios podem ter assento quando brs se terminar com .com não pode
// ver os finais de .org .ong .br  https://registro.br/dominio/categorias/
// URL

//oq é wireless
//radio difusão

// comunicação sem fio
// ad hoc -- carater temporário
// ap -- acess point
// SSID ??????
// hotspot =/= acess point

function arredondarMedida(medidaCm, multiplo, quantidadePecas = 1) {
  let tamanhoPeca = medidaCm / quantidadePecas;
  if (tamanhoPeca < 25) tamanhoPeca = 25;

  const resto = tamanhoPeca % multiplo;
  const pecaArredondada = resto === 0 ? tamanhoPeca : tamanhoPeca + multiplo - resto;

  return pecaArredondada * quantidadePecas;
}

function arredondarBlindex(largCm, quantidadePecas = 1) {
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
  const pesoTotal = (Lar * pesoLargura) + (Alt * pesoAltura); 
  return pesoTotal * valorCor / 100;
}

function calcularAreaVidro(qtdPecasLargura, Lar, Alt, TranspasseItemCm = 0) {
  const larguraArredondada = (arredondarBlindex(Lar, qtdPecasLargura) + TranspasseItemCm) / 100;
  console.log(`largura Arredondada ${larguraArredondada}`)
  const alturaArredondada = arredondarBlindex(Alt, 1) / 100;
  console.log(`Altura Arredondada ${alturaArredondada}`)
  return larguraArredondada * alturaArredondada; // 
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
  TranspasseItemCm
}) {
  const custoAluminio = calcularCustoAluminio(Lar, Alt, CorAluminio, Item, EspessuraVidro);
  const areaVidroCm2 = calcularAreaVidro(qtdPecasVidroLar, Lar, Alt, TranspasseItemCm);
  const custoVidro = calcularCustoVidro(tipoVidro, CorVidro, EspessuraVidro, areaVidroCm2);

  console.log(`lar ${Lar} x alt ${Alt}`)
  console.log("Custo Aluminio", + custoAluminio)

  console.log("areaVidro", + areaVidroCm2)
  console.log("Custo vidros", + custoVidro)

  const custoBase = custoAluminio + custoVidro;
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

export const Janela_duas_folhas = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Janela duas folhas",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 2,
    TranspasseItemCm : 5
  });

export const Janela_quatro_folhas = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Janela quatro folhas",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 4,
    TranspasseItemCm : 10
  });
 
export const Maxim_ar = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Maxim-ar",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0
  });

export const Janela_basculante = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Janela basculante",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0
  });

export const Porta_pivoltante = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Porta pivoltante",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0
  });

export const Porta_quadro_folhas = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Porta quatro folhas",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 4,
    TranspasseItemCm : 10
  });

export const Porta_duas_folhas = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Porta duas folhas",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 2,
    TranspasseItemCm : 5
  });
//
export const Porta_de_correr_uma_folha = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Porta de correr uma folha",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 5
  });

export const Porta_de_correr_duas_folhas = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Porta de correr duas folhas",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar:2,
    TranspasseItemCm : 10
  });

export const VidroFixo = (Lar, Alt, tipoVidro, CorVidro, EspessuraVidro, CorAluminio, Item, Porcentagem) =>
  calcularItemGenerico({
    nome: "Vidro Fixo",
    Lar, Alt, tipoVidro, CorVidro,
    EspessuraVidro,
    CorAluminio,
    Item, Porcentagem,
    qtdPecasVidroLar: 1,
    TranspasseItemCm : 0
});

