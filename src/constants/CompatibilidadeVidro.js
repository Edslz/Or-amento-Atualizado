// constants/CompatibilidadeVidro.js
// Tabela MANUAL de compatibilidade entre item -> tipos -> cores -> espessuras
// Você pediu manual (sem "auto") para evitar complexidade.

export const COMPATIBILIDADE = {
  VidroFixo: {
    tipos: ["temperado", "comum"],
    // cores manualmente definidas (devem bater com chaves em PRECOS_VIDRO_M2)
    cores: ["incolor", "fume", "bronze", "verde", "exClear", "acidato", "miniboreal"],
    // espessuras permitidas por TODO o item (caso queira diferenciar por tipo, o Form pode filtrar)
    espessurasPorTipo: {
      temperado: ["6mm", "8mm", "10mm"],
      comum: ["6mm", "8mm", "10mm"]
    }
  },

  // JANELAS — somente temperado 8mm/10mm
  janela_duas_folhas_blindex: {
    tipos: ["temperado"],
    cores: ["incolor", "fume", "bronze", "verde", "acidato", "miniboreal", "exClear"],
    espessurasPorTipo: {
      temperado: ["8mm", "10mm"]
    }
  },
  janela_quatro_folhas_blindex: {
    tipos: ["temperado"],
    cores: ["incolor", "fume", "bronze", "verde", "acidato", "miniboreal", "exClear"],
    espessurasPorTipo: {
      temperado: ["8mm", "10mm"]
    }
  },
  janela_maxim_ar_blindex: {
    tipos: ["temperado"],
    cores: ["incolor", "fume", "bronze", "verde", "acidato", "miniboreal", "exClear"],
    espessurasPorTipo: {
      temperado: ["8mm", "10mm"]
    }
  },
  janela_basculante_blindex: {
    tipos: ["temperado"],
    cores: ["incolor", "fume", "bronze", "verde", "acidato", "miniboreal", "exClear"],
    espessurasPorTipo: {
      temperado: ["8mm", "10mm"]
    }
  },

  // PORTAS — somente temperado 8mm/10mm
  porta_pivoltante_blindex: {
    tipos: ["temperado"],
    cores: ["incolor", "fume", "bronze", "verde", "acidato", "miniboreal", "exClear"],
    espessurasPorTipo: {
      temperado: ["8mm", "10mm"]
    }
  },
  porta_quatro_folhas_blindex: {
    tipos: ["temperado"],
    cores: ["incolor", "fume", "bronze", "verde", "acidato", "miniboreal", "exClear"],
    espessurasPorTipo: {
      temperado: ["8mm", "10mm"]
    }
  },
  porta_duas_folhas_blindex: {
    tipos: ["temperado"],
    cores: ["incolor", "fume", "bronze", "verde", "acidato", "miniboreal", "exClear"],
    espessurasPorTipo: {
      temperado: ["8mm", "10mm"]
    }
  },
  porta_de_correr_blindex: {
    tipos: ["temperado"],
    cores: ["incolor", "fume", "bronze", "verde", "acidato", "miniboreal", "exClear"],
    espessurasPorTipo: {
      temperado: ["8mm", "10mm"]
    }
  },

  // BOX padrão — tipo especial boxPadrao (preserva sua lógica antiga)
  box_duas_folhas_blindex: {
    tipos: ["boxPadrao"],
    cores: ["incolor", "fume", "bronze", "verde", "exClear", "acidato", "miniboreal"],
    espessurasPorTipo: {
      boxPadrao: ["8mm"]
    },
    alturaFixa: 190
  },
  janela_linha_suprema_2moveis : {
    tipos: ["temperado", "comum"],
    cores: ["incolor", "fume", "bronze", "verde", "exClear", "acidato", "miniboreal"],
    espessurasPorTipo: {
      temperado: ["4mm", "6mm"],
      comum: ["4mm", "6mm"]
    }
  },
  porta_linha_suprema_2moveis : {
    tipos: ["temperado", "comum"],
    cores: ["incolor", "fume", "bronze", "verde", "exClear", "acidato", "miniboreal"],
    espessurasPorTipo: {
      temperado: ["4mm", "6mm"],
      comum: ["4mm", "6mm"]
    }
  },
  maxim_ar_linha_suprema : {
    tipos: ["temperado", "comum"],
    cores: ["incolor", "fume", "bronze", "verde", "exClear", "acidato", "miniboreal"],
    espessurasPorTipo: {
      temperado: ["4mm", "6mm"],
      comum: ["4mm", "6mm"]
    }
  },
  porta_linha_suprema_3moveis : {
    tipos: ["temperado", "comum"],
    cores: ["incolor", "fume", "bronze", "verde", "exClear", "acidato", "miniboreal"],
    espessurasPorTipo: {
      temperado: ["4mm", "6mm"],
      comum: ["4mm", "6mm"]
    }
  },
    janela_linha_suprema_3moveis : {
    tipos: ["temperado", "comum"],
    cores: ["incolor", "fume", "bronze", "verde", "exClear", "acidato", "miniboreal"],
    espessurasPorTipo: {
      temperado: ["4mm", "6mm"],
      comum: ["4mm", "6mm"]
    }
  },
  porta_linha25_para_vidro : {
    tipos: ["temperado", "comum"],
    cores: ["incolor", "fume", "bronze", "verde", "exClear", "acidato", "miniboreal"],
    espessurasPorTipo: {
      temperado: ["4mm", "6mm"],
      comum: ["4mm", "6mm"]
    }
  },
};

export const getCompatibilidade = (itemKey) => COMPATIBILIDADE[itemKey] || null;
