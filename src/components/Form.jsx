// Form.jsx
import React, { useEffect, useMemo, useState } from "react";
import { PRECOS_VIDRO_M2 } from "../constants/ValoresVidros";
import { getCompatibilidade } from "../constants/CompatibilidadeVidro";
import {
  Janela_duas_folhas,
  Janela_quatro_folhas,
  Maxim_ar,
  Janela_basculante,
  Porta_pivoltante,
  Porta_quadro_folhas,
  Porta_duas_folhas,
  Porta_de_correr_duas_folhas,
  VidroFixo,
} from "../functions/CalculosBlindex";
import {
  porta_linha_suprema_2moveis,
  maxim_ar_linha_suprema,
  porta_linha_suprema_3moveis,
  janela_linha_suprema_3moveis,
  janela_linha_suprema_2moveis,
  porta_linha25_para_vidro
} from "../functions/CalculosEsquadrias";


// -----------------------------
// Helper: capitaliza
// -----------------------------
const capitalize = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

// -----------------------------
// Componente
// -----------------------------
export default function Form() {
  const [item, setItem] = useState("");
  const [largura, setLargura] = useState("");
  const [altura, setAltura] = useState("");
  const [corVidro, setCorVidro] = useState("");
  const [espessura, setEspessura] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [porcentagem, setPorcentagem] = useState(0);

  const [tipoVidro, setTipoVidro] = useState("");
  const [CorAluminio, setCorAluminio] = useState("");

  // compatibilidade do item selecionado (manual)
  const compat = useMemo(() => getCompatibilidade(item), [item]);

  // lista de tipos disponíveis (segundo compatibilidade)
  const tiposDisponiveis = useMemo(() => {
    if (!compat) return [];
    return compat.tipos || [];
  }, [compat]);

  // quando o item muda, resetar selects e ajustar altura fixa se houver
  useEffect(() => {
    setCorVidro("");
    setEspessura("");
    setTipoVidro("");
    setAltura("");

    if (!compat) return;

    // se altura fixa definida no compat, aplica
    if (compat.alturaFixa) {
      setAltura(String(compat.alturaFixa));
    }

    // força tipo inicial (primeiro tipo disponível)
    if (tiposDisponiveis.length > 0) {
      setTipoVidro(tiposDisponiveis[0]);
    }
  }, [item]); // eslint-disable-line

  // quando o tipo muda, resetar cor/espessura e forçar primeiro válido
  useEffect(() => {
    setCorVidro("");
    setEspessura("");

    if (!compat || !tipoVidro) return;

    const coresPermitidas = compat.cores || [];
    const espPorTipo = (compat.espessurasPorTipo || {})[tipoVidro] || [];

    // se houver alguma cor permitida, escolha a primeira disponível que também esteja no PRECOS_VIDRO_M2
    const coresComPreco = (PRECOS_VIDRO_M2[tipoVidro] && Object.keys(PRECOS_VIDRO_M2[tipoVidro])) || [];
    const coresValidas = coresPermitidas.filter(c => coresComPreco.includes(c));
    if (coresValidas.length > 0) setCorVidro(coresValidas[0]);

    // espessuras com preço para a cor (será atualizada quando corVidro setar)
    if (espPorTipo.length > 0) {
      // não setamos espessura aqui porque precisamos da cor para filtrar espessuras que existem no PRICE TABLE
    }
  }, [tipoVidro]); // eslint-disable-line

  // === color options: intersection entre compat.cores e PRECOS_VIDRO_M2[tipoVidro] keys
  const colorOptions = useMemo(() => {
    if (!compat || !tipoVidro) return [];
    const coresPermitidas = compat.cores || [];
    const coresComPreco =
      (PRECOS_VIDRO_M2[tipoVidro] && Object.keys(PRECOS_VIDRO_M2[tipoVidro])) || [];
    // intersection, preserve order from compat.cores
    return coresPermitidas.filter((c) => coresComPreco.includes(c));
  }, [compat, tipoVidro]);

  // === thickness options: intersection entre compat.espessurasPorTipo[tipoVidro] e PRECOS_VIDRO_M2[tipoVidro][corVidro] keys
  const thicknessOptions = useMemo(() => {
    if (!compat || !tipoVidro || !corVidro) return [];
    const espPorTipo = (compat.espessurasPorTipo || {})[tipoVidro] || [];
    const precosPorCor = PRECOS_VIDRO_M2[tipoVidro]?.[corVidro] || {};
    const espComPreco = Object.keys(precosPorCor);
    // intersection (mantendo ordem de espPorTipo)
    return espPorTipo.filter((e) => espComPreco.includes(e));
  }, [compat, tipoVidro, corVidro]);

  // quando corVidro mudar, se espessura atual não está em thicknessOptions, set para primeira
  useEffect(() => {
    if (!thicknessOptions || thicknessOptions.length === 0) {
      setEspessura("");
      return;
    }
    if (!espessura || !thicknessOptions.includes(espessura)) {
      setEspessura(thicknessOptions[0]);
    }
  }, [thicknessOptions]); // eslint-disable-line

  // === handle item change
  const handleItemChange = (e) => {
    const sel = e.target.value;
    setItem(sel);
  };

  // === submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const tipoFinal = tipoVidro;
    const l = Number(largura);
    const a = Number(altura);
    const p = Number(porcentagem);

    if (!item || !tipoFinal || !corVidro || !espessura || !CorAluminio) {
      alert("⚠️ Preencha todas as opções antes de adicionar.");
      return;
    }

    switch (item) {
      case "VidroFixo":
        VidroFixo(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "janela_duas_folhas_blindex":
        Janela_duas_folhas(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "janela_quatro_folhas_blindex":
        Janela_quatro_folhas(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "janela_maxim_ar_blindex":
        Maxim_ar(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "janela_basculante_blindex":
        Janela_basculante(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "porta_pivoltante_blindex":
        Porta_pivoltante(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "porta_quatro_folhas_blindex":
        Porta_quadro_folhas(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "porta_duas_folhas_blindex":
        Porta_duas_folhas(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "porta_de_correr_blindex":
        Porta_de_correr_duas_folhas(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "box_duas_folhas_blindex":
        // se quiser, use função específica (ainda não existia antes). Por enquanto, mapeia para Porta_de_correr...
        Porta_de_correr_duas_folhas(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;  
      case "porta_linha_suprema_2moveis":
        porta_linha_suprema_2moveis(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        break;
      case "maxim_ar_linha_suprema":
        maxim_ar_linha_suprema(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
      case"janela_linha_suprema_2moveis" :
        janela_linha_suprema_2moveis(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
      case"porta_linha_suprema_3moveis" :
        porta_linha_suprema_3moveis(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
      case"janela_linha_suprema_3moveis" :
        janela_linha_suprema_3moveis(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        case"janela_linha_suprema_3moveis" :
        porta_linha25_para_vidro(l, a, tipoFinal, corVidro, espessura, CorAluminio, item, p);
        default:
        alert("❌ Item não reconhecido.");
        return;
    }
                  
    alert(`✅ ${item.replaceAll("_", " ")} calculado com sucesso!`);
  };
          
  // === Render
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Gerador de Orçamento</h1>
      <form onSubmit={handleSubmit}>
        <hr />

        <div>
          <label>Item:</label>
          <select value={item} onChange={handleItemChange} required>
            <option value="">Selecione...</option>
            <option value="VidroFixo">Vidro Fixo</option>
            <option value="janela_quatro_folhas_blindex">Janela 4 Folhas</option>
            <option value="janela_duas_folhas_blindex">Janela 2 Folhas</option>
            <option value="janela_maxim_ar_blindex">Janela Maxim Ar</option>
            <option value="janela_basculante_blindex">Janela Basculante</option>
            <option value="porta_pivoltante_blindex">Porta Pivoltante</option>
            <option value="porta_quatro_folhas_blindex">Porta 4 Folhas</option>
            <option value="porta_duas_folhas_blindex">Porta 2 Folhas</option>
            <option value="porta_de_correr_blindex">Porta de Correr</option>
            <option value="box_duas_folhas_blindex">Box 2 Folhas Padrão</option>
            <option value="porta_linha_suprema_2moveis">Porta linha suprema 2 moveis</option>
            <option value="janela_linha_suprema_2moveis">Janela linha suprema 2 moveis</option>
            <option value="porta_linha_suprema_3moveis">Porta linha suprema 3 moveis</option>
            <option value="janela_linha_suprema_3moveis">janela linha suprema 3 moveis</option>
            <option value="maxim_ar_linha_suprema">Janela Maxim ar linha suprema</option>
            <option value="porta_linha25_para_vidro">Porta linha25 para vidro</option>
          </select>
        </div>

        <div>
          <label>Tipo Vidro:</label>

          {/* se houver mais de 1 tipo disponível, mostra select; se houver 1, mostra readOnly */}
          {tiposDisponiveis.length > 1 ? (
            <select
              value={tipoVidro}
              onChange={(e) => setTipoVidro(e.target.value)}
              required
            >
              <option value="">Selecione...</option>
              {tiposDisponiveis.map((t) => (
                <option key={t} value={t}>
                  {capitalize(t)}
                </option>
              ))}
            </select>
          ) : tiposDisponiveis.length === 1 ? (
            <input type="text" readOnly value={capitalize(tiposDisponiveis[0])} />
          ) : (
            <input type="text" readOnly value="—" />
          )}
        </div>

        <div>
          <label>Cor Vidro:</label>
          <select
            value={corVidro}
            onChange={(e) => setCorVidro(e.target.value)}
            required
            disabled={!colorOptions || colorOptions.length === 0}
          >
            <option value="">Selecione...</option>
            {colorOptions.map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Espessura:</label>
          <select
            value={espessura}
            onChange={(e) => setEspessura(e.target.value)}
            required
            disabled={!thicknessOptions || thicknessOptions.length === 0}
          >
            <option value="">Selecione...</option>
            {thicknessOptions.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Cor Alumínio:</label>
          <select
            value={CorAluminio}
            onChange={(e) => setCorAluminio(e.target.value)}
            required
          >
            <option value="">Selecione...</option>
            <option value="PRETO">Preto</option>
            <option value="BRANCO">Branco</option>
            <option value="AMADEIRADO">Amadeirado</option>
          </select>
        </div>

        <div>
          <label>Largura (cm):</label>
          <input
            type="number"
            value={largura}
            onChange={(e) => setLargura(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Altura (cm):</label>
          <input
            type="number"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            // desabilitar caso haja altura fixa (ex: box)
            disabled={!!(compat && compat.alturaFixa)}
          />
        </div>

        <div>
          <label>%:</label>
          <input
            type="number"
            value={porcentagem}
            onChange={(e) => setPorcentagem(e.target.value)}
          />
        </div>

        <div>
          <label>Quantidade:</label>
          <input
            type="number"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
          />
        </div>

        <button type="submit">Calcular Item</button>
      </form>
    </div>
  );
}