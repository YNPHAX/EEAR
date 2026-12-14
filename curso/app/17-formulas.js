  /* Aba Fórmulas das aulas de Física: cada fórmula com o tipo (de onde vem o direito de escrever a igualdade),
     a origem, onde é usada e os erros comuns. Os dados ficam em dados/formulas.js. */
  const TIPOS_FORMULA = {
    def: ['Definição', 'cria um conceito novo; não pode estar "errada", é uma convenção'],
    exp: ['Experimental', 'resume medidas; diz como a natureza se comporta, não por quê'],
    dem: ['Demonstrável', 'é deduzida de definições e leis anteriores'],
    pri: ['Princípio', 'ponto de partida da teoria; aceito porque tudo o que vem dele concorda com a experiência']
  };
  function formulasDe(m) { const fx = (E.formulas || {})[m.id]; return Array.isArray(fx) ? fx : []; }
  function blocoFormulas(m) {
    const fx = formulasDe(m);
    if (!fx.length) return '<p class="empty">Sem fórmulas explicadas neste módulo.</p>';
    const usados = Object.keys(TIPOS_FORMULA).filter(t => fx.some(x => x.t === t));
    let h = `<section class="card"><h2 class="h2">De onde vem cada fórmula</h2><p style="margin:0">Antes de decorar, pergunte de onde vem o direito de escrever a igualdade. Toda fórmula daqui é de um destes tipos:</p>
      <ul class="small" style="margin:0;padding-left:1.2em">${usados.map(t => `<li><b>${TIPOS_FORMULA[t][0]}</b>: ${TIPOS_FORMULA[t][1]}.</li>`).join('')}</ul></section>`;
    h += fx.map(x => {
      const tp = TIPOS_FORMULA[x.t] || ['', ''];
      return `<article class="card teoria b-${m.m}"><div class="row between"><h3>${x.n}</h3><span class="chip">${tp[0]}</span></div><div class="f">${x.f}</div>
        <p><b>De onde vem.</b> ${x.de}</p><p><b>Onde é usada.</b> ${x.uso}</p><p><b>Erro comum.</b> ${x.erro}</p></article>`;
    }).join('');
    return h + `<div class="row"><button class="btn pri" data-a="quizmod" data-id="${m.id}">Fazer o quiz (meta 80%)</button></div>`;
  }
