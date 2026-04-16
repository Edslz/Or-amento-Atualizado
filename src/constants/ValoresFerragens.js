const BateFechaVA = 18 
const Roldana = 1.25
const MetroEscovinha = 0.60
const LimitadorBaixo = 1.50
const LimitadorCima = 0.60
const TuboSilicone = 12
const Parafuso = 0.25
const TuboPU = 8
const Bucha = 0.10
const Amortecedor = 0
const FechaduraCompleta = 75
const AsteMaximArMax50cm = 30
const AsteMaximAr50a60cm = 60
const FechoMaximAr = 15
const CantosMaximAr = 10
const ESPUMA_MEDIA = 1.5
const BORRACHA_MEDIA = 3
const FechaduraBicoDePapagaio = 65
const ContraFechadura = 3.11
const GuiaDeslizante = 1.10
const RoldanaPortaSuprema = 12
const CaixaDreno = 2.10
const VedacaoSuperior = 2.10
const CalcoVedacao = 1.5
const PuxadorSuprema190MM = 19
const FechoConcha = 16.55
const ContraFecho = 3.11
const RoldanaJanelaSuprema = 6.10
 




function DefinirAsteMaximAr(alt){
    if (alt > 50){
        return AsteMaximArMax50cm 
    } else 
        return AsteMaximAr50a60cm
}

function CalcularItensLarAlt(itemLar, itemAlt, quantidadeLar, quantidadeAlt, lar, alt){
    const VaLar = lar/100 * itemLar * quantidadeLar
    const VaAlt = alt/100 * itemAlt * quantidadeAlt
    const total = VaLar + VaAlt
    return total
}

export const CUSTO_FIXO_JANELA_2F = 50; 
export const CUSTO_FIXO_JANELA_4F = 65;
export const CUSTO_FIXO_PORTA_2F = 90;
export const CUSTO_FIXO_PORTA_4F = 145;
export const CUSTO_FIXO_MAXIM_AR = 55;
export const CUSTO_FIXO_BOX = 25;
export const CUSTO_FIXO_PIVOLTANTE = 155;
export const CUSTO_FIXO_LINHA_SUPREMA_2MOVEIS = 240;

export function CUSTO_FIXO_MAXIM_AR_LINHA_SUPREMA(Largura , Altura){
    const custo = DefinirAsteMaximAr(altura) + FechoMaximAr + CantosMaximAr + CalcularItensLarAlt(BORRACHA_MEDIA, ESPUMA_MEDIA ,  2, 2, largura, altura) 
    console.log(`acho que ta bugado ${CalcularItensLarAlt(BORRACHA_MEDIA, ESPUMA_MEDIA , 4, 4, largura, altura)}`)
    console.log(`Arq ValoresFerragens custo maxim ar ${custo}`)
    return custo
} 

export function CUSTO_FIXO_PORTA_LINHA_SUPREMA_3MOVEIS(Largura, Altura){
    const custo = CalcularItensLarAlt(BORRACHA_MEDIA, BORRACHA_MEDIA, 2, 2, Largura, Altura) + FechaduraBicoDePapagaio *2 + ContraFechadura * 2+ GuiaDeslizante * 12+ RoldanaPortaSuprema *6+ CaixaDreno *2 + VedacaoSuperior*2+ CalcoVedacao*12 * Parafuso * 24 + TuboPU + PuxadorSuprema190MM * 4
    return custo
}
export function CUSTO_FIXO_JANELA_LINHA_SUPREMA_3MOVEIS(Largura, Altura){
    const custo = CalcularItensLarAlt(BORRACHA_MEDIA, BORRACHA_MEDIA, 2, 2, Largura, Altura) + FechoConcha * 2 + ContraFecho * 2 + RoldanaJanelaSuprema * 6 + ContraFechadura * 2 + GuiaDeslizante * 12 + RoldanaJanelaSuprema *6+ CaixaDreno *2 + VedacaoSuperior*2+ CalcoVedacao*12 * Parafuso * 24 + TuboPU
    return custo
}
export function CUSTO_FIXO_JANELA_LINHA_SUPREMA_2MOVEIS(Largura, Altura){
    const custo = CalcularItensLarAlt(BORRACHA_MEDIA, BORRACHA_MEDIA, 2, 2, Largura, Altura) + FechoConcha* 2 + ContraFecho * 2+ GuiaDeslizante * 8+ Roldana * 4+ CaixaDreno + VedacaoSuperior + CalcoVedacao * 8 + Parafuso * 16 + TuboPU 
    return custo
}
export function CUSTO_FIXO_PORTA_LINHA25_PARA_VIDRO(Largura, Altura){
    const custo = CalcularItensLarAlt(BORRACHA_MEDIA, BORRACHA_MEDIA, 2, 2, Largura, Altura) + FechoConcha* 2 + ContraFecho * 2+ GuiaDeslizante * 8+ Roldana * 4+ CaixaDreno + VedacaoSuperior + CalcoVedacao * 8 + Parafuso * 16 + TuboPU 
    return custo
}
