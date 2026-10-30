/* Física — módulos 14 a 17 */
EEAR.add({
  id: 'FIS14', m: 'fis', n: 14, t: 'Óptica geométrica', peso: 3, h: 3,
  teoria: `
<h3>Princípios</h3>
<ul>
<li>Propagação retilínea em meios homogêneos, transparentes e isotrópicos (explica sombra, penumbra, eclipses e a câmara escura).</li>
<li>Independência dos raios e reversibilidade.</li>
</ul>
<div class="f">Câmara escura: o/i = p/p'   (objeto/imagem = distância do objeto/profundidade da câmara)</div>
<h3>Reflexão e espelho plano</h3>
<ul>
<li>Ângulo de incidência = ângulo de reflexão (medidos em relação à normal).</li>
<li>Imagem no espelho plano: virtual, direita, mesmo tamanho, simétrica (à mesma distância atrás do espelho) e enantiomorfa (troca direita e esquerda).</li>
<li>Com objeto fixo, espelho que se afasta d na direção normal ao seu plano: a imagem se afasta 2d do objeto. Com raio incidente fixo, se o espelho gira α no plano de incidência, o raio refletido gira 2α.</li>
</ul>
<div class="f">Dois espelhos planos com ângulo α, faces refletoras voltadas uma para a outra e 360°/α inteiro par: n = 360°/α − 1 imagens</div>
<p>A fórmula acima não é universal: fora do caso indicado, é preciso analisar o ângulo e a posição do objeto entre os espelhos.</p>
<h3>Espelhos esféricos</h3>
<p>Use as equações de Gauss para raios próximos do eixo principal e pouco inclinados em relação a ele. Nas classificações abaixo, o objeto é real (p &gt; 0).</p>
<div class="f">f = R/2     1/f = 1/p + 1/p'     A = i/o = −p'/p<br>Côncavo: f &gt; 0     Convexo: f &lt; 0     p' &gt; 0: imagem real; p' &lt; 0: virtual</div>
<ul>
<li><b>Convexo</b>: imagem sempre virtual, direita e menor (retrovisores, espelhos de segurança).</li>
<li><b>Côncavo</b>: objeto além do centro → real, invertida, menor; no centro → real, invertida, igual; entre C e F → real, invertida, maior; no foco → imprópria; entre F e o espelho → virtual, direita, maior (espelho de maquiagem).</li>
</ul>
<h3>Refração</h3>
<div class="f">Índice de refração: n = c/v   (c = 3 × 10⁸ m/s, n ≥ 1)<br>Lei de Snell: n₁·sen θ₁ = n₂·sen θ₂ (ângulos com a normal)<br>Ângulo limite: sen L = n<sub>menor</sub>/n<sub>maior</sub></div>
<ul>
<li>Ao passar para um meio mais refringente (n maior), a luz fica mais lenta e, em incidência oblíqua, aproxima-se da normal. Na incidência normal, não há desvio.</li>
<li><b>Reflexão total</b>: a luz vai do meio mais refringente para o menos refringente, com ângulo de incidência maior que o limite (fibra óptica, brilho do diamante).</li>
</ul>
<h3>Lentes</h3>
<p>Considere lentes delgadas, raios paraxiais e objetos reais nas classificações a seguir.</p>
<div class="f">Mesmas equações: 1/f = 1/p + 1/p'   A = −p'/p<br>Vergência: V = 1/f   (f em metros; unidade: dioptria, "grau")<br>Convergente: f &gt; 0     Divergente: f &lt; 0</div>
<p>Lente divergente dá sempre imagem virtual, direita e menor. A convergente se comporta como o espelho côncavo.</p>
<h3>Olho humano</h3>
<ul>
<li><b>Miopia</b>: imagem antes da retina; não vê bem de longe; corrige com lente <b>divergente</b>.</li>
<li><b>Hipermetropia</b>: imagem depois da retina; não vê bem de perto; corrige com lente <b>convergente</b>.</li>
<li><b>Presbiopia</b> (vista cansada): convergente. <b>Astigmatismo</b>: lente cilíndrica.</li>
</ul>
<p class="dica">Na equação de Gauss, o sinal decide tudo: f negativo para convexo e divergente; p' negativo significa imagem virtual.</p>`,
  ex: [
    ['Um objeto está a 30 cm de um espelho côncavo de foco 10 cm. Onde se forma a imagem e como ela é?', '<p>1/p\' = 1/10 − 1/30 = 2/30 → p\' = 15 cm. Real (p\' &gt; 0), invertida e menor (A = −15/30 = −0,5).</p>'],
    ['Uma luz passa do ar (n = 1) para o vidro (n = √3) com incidência de 60°. Qual o ângulo de refração?', '<p>sen θ₂ = sen 60°/√3 = (√3/2)/√3 = 1/2 → <b>θ₂ = 30°</b>.</p>'],
    ['Uma lente tem vergência de −2 di. Que tipo é e qual sua distância focal?', '<p>Divergente, f = 1/(−2) = <b>−0,5 m</b>. Serve para corrigir miopia.</p>']
  ],
  q: [
    ['Uma pessoa está a 2 m de um espelho plano. A distância entre ela e sua imagem é', ['1 m', '2 m', '4 m', '8 m'], 2, 'A imagem fica 2 m atrás do espelho: 2 + 2 = 4 m.'],
    ['Dois espelhos planos formam um ângulo de 60°. O número de imagens de um objeto entre eles é', ['4', '5', '6', '7'], 1, 'n = 360/60 − 1 = 5.'],
    ['Um objeto a 30 cm de um espelho côncavo de distância focal 10 cm forma imagem a', ['7,5 cm, virtual', '15 cm, real', '20 cm, real', '15 cm, virtual'], 1, '1/p\' = 1/10 − 1/30 = 1/15 → p\' = 15 cm, positivo: real.'],
    ['A imagem formada por um espelho convexo é sempre', ['real, invertida e maior.', 'virtual, direita e menor.', 'real, direita e menor.', 'virtual, invertida e maior.'], 1, 'Por isso ele é usado em retrovisores: amplia o campo visual.'],
    ['A luz se propaga num meio com velocidade de 2 × 10⁸ m/s. O índice de refração desse meio é', ['0,67', '1,5', '2', '6'], 1, 'n = c/v = 3×10⁸ / 2×10⁸ = 1,5.'],
    ['Um raio passa do ar (n = 1) para um vidro de índice √3, com ângulo de incidência de 60°. O ângulo de refração é', ['30°', '45°', '60°', '90°'], 0, 'sen θ₂ = sen 60°/√3 = 1/2 → θ₂ = 30°.'],
    ['A reflexão total pode ocorrer quando a luz', ['passa do ar para a água.', 'passa de um meio mais refringente para um menos refringente, com incidência maior que o ângulo limite.', 'incide perpendicularmente.', 'passa por uma lente convergente.'], 1, 'É o princípio da fibra óptica.'],
    ['A miopia é corrigida com lentes', ['convergentes.', 'divergentes.', 'cilíndricas.', 'bifocais, sempre.'], 1, 'O míope forma a imagem antes da retina; a lente divergente "empurra" a imagem para trás.'],
    ['Um objeto está a 40 cm de uma lente convergente de foco 20 cm. A imagem é', ['virtual e maior.', 'real, invertida e do mesmo tamanho, a 40 cm.', 'real e direita, a 20 cm.', 'imprópria.'], 1, '1/p\' = 1/20 − 1/40 = 1/40 → p\' = 40 cm; A = −1.'],
    ['Uma lente de distância focal 0,5 m tem vergência de', ['0,5 di', '2 di', '5 di', '20 di'], 1, 'V = 1/f = 1/0,5 = 2 di.']
  ],
  fc: [
    ['Imagem no espelho plano', 'Virtual, direita, mesmo tamanho, simétrica.'],
    ['Imagens entre dois espelhos', 'n = 360°/α − 1 quando 360°/α é inteiro par, com faces refletoras voltadas entre si.'],
    ['Equação de Gauss', '1/f = 1/p + 1/p\''],
    ['Espelho convexo', 'Para objeto real: imagem virtual, direita e menor.'],
    ['Índice de refração', 'n = c/v'],
    ['Lei de Snell', 'n₁ sen θ₁ = n₂ sen θ₂'],
    ['Condição de reflexão total', 'Do meio mais refringente para o menos, ângulo > limite.'],
    ['Correção da miopia e da hipermetropia', 'Divergente e convergente.']
  ]
});

EEAR.add({
  id: 'FIS15', m: 'fis', n: 15, t: 'Eletrostática', peso: 3, h: 3,
  teoria: `
<h3>Carga elétrica</h3>
<p>Em Q = n·e, n é um inteiro com sinal; para contar elétrons transferidos, use |Q|/e. Nos exemplos, use k = 9 × 10⁹ N·m²/C² e cargas puntiformes no vácuo.</p>
<div class="f">Q = n · e     e = 1,6 × 10⁻¹⁹ C<br>μC = 10⁻⁶ C     nC = 10⁻⁹ C</div>
<p>Cargas de mesmo sinal se repelem; de sinais opostos se atraem. A carga total de um sistema isolado se conserva. Corpo positivo perdeu elétrons; negativo ganhou.</p>
<h3>Processos de eletrização</h3>
<ul>
<li><b>Atrito</b>: dois corpos inicialmente neutros e isolados do exterior ficam com cargas de mesmo módulo e sinais opostos.</li>
<li><b>Contato</b>: esferas condutoras idênticas, isoladas do exterior e sem influência de outros corpos, dividem igualmente a carga total; ficam com mesmo sinal ou ambas neutras se a soma for zero. Ex.: (+6 μC) e (−2 μC) → +2 μC cada.</li>
<li><b>Indução</b>: aproxima-se o indutor de um condutor neutro sem contato, liga-se o condutor à terra e desfaz-se o aterramento mantendo o indutor próximo. Só depois se afasta o indutor: o induzido fica com carga de sinal <b>oposto</b> ao dele.</li>
</ul>
<h3>Lei de Coulomb</h3>
<div class="f">F = k·|Q·q|/d²     k = 9 × 10⁹ N·m²/C²  (no vácuo)</div>
<p>Dobrando a distância, a força cai para 1/4; triplicando, para 1/9.</p>
<h3>Campo elétrico</h3>
<div class="f">Força elétrica: F = q·E (relação vetorial); módulos: E = |F|/|q|<br>Carga puntiforme: E = k·|Q|/d²   (N/C)</div>
<p>As linhas de campo <b>saem</b> das cargas positivas e <b>chegam</b> nas negativas. Carga positiva sofre força no sentido do campo; negativa, no sentido oposto.</p>
<h3>Potencial e trabalho</h3>
<div class="f">Potencial de carga puntiforme: V = k·Q/d   (zero no infinito; escalar, com sinal; volt = J/C)<br>Trabalho da força elétrica: τ<sub>AB</sub> = q·(V<sub>A</sub> − V<sub>B</sub>)<br>Campo uniforme: |U| = E·d (d na direção do campo); o potencial diminui no sentido do campo</div>
<h3>Condutores em equilíbrio</h3>
<ul>
<li>O campo no material condutor é nulo. Sem cargas em cavidades, o excesso de carga fica na superfície externa e o campo nas cavidades também é nulo (blindagem eletrostática, como na carroceria metálica fechada de um carro).</li>
<li>Poder das pontas: a carga se concentra nas regiões pontiagudas (para-raios).</li>
</ul>
<h3>Capacitores</h3>
<p>Para um capacitor ideal de capacitância constante, Q é o módulo da carga em uma armadura e U é o módulo da tensão entre elas.</p>
<div class="f">C = Q/U   (farad)     Energia: E = Q·U/2 = C·U²/2</div>
<p class="dica">Coulomb e campo têm d²; potencial tem d. Trocar um pelo outro é o erro mais comum do tema.</p>`,
  ex: [
    ['Quantos elétrons um corpo perdeu para ficar com +4,8 μC?', '<p>n = 4,8×10⁻⁶ / 1,6×10⁻¹⁹ = <b>3 × 10¹³ elétrons</b>.</p>'],
    ['Duas cargas de 1 μC estão a 3 cm uma da outra. Qual a força entre elas?', '<p>F = 9×10⁹ · 10⁻¹² / (9×10⁻⁴) = <b>10 N</b> (repulsão).</p>'],
    ['Uma carga de 3 μC vai de um ponto de 200 V para um de 50 V. Qual o trabalho da força elétrica?', '<p>τ = 3×10⁻⁶ · (200 − 50) = <b>4,5 × 10⁻⁴ J</b>.</p>']
  ],
  q: [
    ['Um corpo com carga de −3,2 μC tem excesso de', ['2 × 10¹³ elétrons', '2 × 10¹⁹ elétrons', '5 × 10¹² elétrons', '3,2 × 10¹⁹ elétrons'], 0, 'n = 3,2×10⁻⁶ / 1,6×10⁻¹⁹ = 2×10¹³.'],
    ['Duas cargas de 2 μC e 3 μC estão a 0,3 m no vácuo (k = 9 × 10⁹). A força entre elas é', ['0,06 N', '0,6 N', '6 N', '0,18 N'], 1, 'F = 9×10⁹ · 6×10⁻¹² / 0,09 = 0,6 N.'],
    ['Se a distância entre duas cargas triplicar, a força elétrica entre elas', ['triplica.', 'fica 9 vezes menor.', 'fica 3 vezes menor.', 'fica 9 vezes maior.'], 1, 'F ∝ 1/d²: 1/3² = 1/9.'],
    ['Duas esferas condutoras idênticas, com +6 μC e −2 μC, são colocadas em contato e separadas. Cada uma fica com', ['+4 μC', '+2 μC', '+3 μC e −1 μC', '−2 μC'], 1, '(6 − 2)/2 = +2 μC.'],
    ['Na eletrização por atrito de dois corpos inicialmente neutros e isolados do exterior, eles adquirem cargas', ['de mesmo sinal.', 'de sinais opostos e mesmo módulo.', 'nulas.', 'de mesmo sinal e módulos diferentes.'], 1, 'Um corpo perde elétrons e o outro ganha a mesma quantidade.'],
    ['O campo elétrico de uma carga de 4 μC a 0,2 m de distância (k = 9 × 10⁹) tem intensidade', ['1,8 × 10⁵ N/C', '9 × 10⁵ N/C', '9 × 10⁴ N/C', '3,6 × 10⁵ N/C'], 1, 'E = 9×10⁹ · 4×10⁻⁶ / 0,04 = 9×10⁵ N/C.'],
    ['O potencial elétrico criado por uma carga de 2 μC a 0,3 m (k = 9 × 10⁹) é', ['6 × 10⁴ V', '2 × 10⁵ V', '6 × 10³ V', '1,8 × 10⁴ V'], 0, 'V = 9×10⁹ · 2×10⁻⁶ / 0,3 = 6×10⁴ V.'],
    ['Num campo elétrico uniforme de 1000 V/m, o módulo da diferença de potencial entre dois pontos separados por 5 cm na direção do campo é', ['5 V', '50 V', '500 V', '20 V'], 1, 'U = E·d = 1000·0,05 = 50 V.'],
    ['No interior de um condutor eletrizado em equilíbrio eletrostático, o campo elétrico é', ['máximo.', 'nulo.', 'igual ao da superfície.', 'infinito.'], 1, 'Em equilíbrio eletrostático, o campo no material condutor é nulo; caso contrário, as cargas livres se moveriam.'],
    ['Uma carga de 2 μC se desloca de A (100 V) para B (40 V). O trabalho da força elétrica é', ['1,2 × 10⁻⁴ J', '2,8 × 10⁻⁴ J', '1,2 × 10⁻² J', '6 × 10⁻⁵ J'], 0, 'τ = q(VA − VB) = 2×10⁻⁶ · 60 = 1,2×10⁻⁴ J.']
  ],
  fc: [
    ['Carga elementar', 'e = 1,6 × 10⁻¹⁹ C'],
    ['Lei de Coulomb', 'F = k|Qq|/d²'],
    ['Eletrização por contato (esferas iguais)', 'Isoladas e sem influência externa: cada uma fica com metade da carga total; se a soma for zero, ambas ficam neutras.'],
    ['Eletrização por indução', 'Desfaça o aterramento com o indutor ainda próximo; depois afaste-o. O induzido fica com sinal oposto.'],
    ['Campo de carga puntiforme', 'E = k|Q|/d²'],
    ['Potencial de carga puntiforme', 'V = kQ/d (com sinal)'],
    ['Trabalho da força elétrica', 'τ = q(VA − VB)'],
    ['Campo uniforme', '|U| = E·d, com d na direção do campo; potencial diminui no sentido de E.']
  ]
});

EEAR.add({
  id: 'FIS16', m: 'fis', n: 16, t: 'Eletrodinâmica: corrente, resistores e circuitos', peso: 3, h: 3,
  teoria: `
<h3>Corrente elétrica</h3>
<div class="f">Corrente média: i<sub>m</sub> = ΔQ/Δt   (A = C/s)     Q = n·e<br>Gráfico i × t: a área é a carga</div>
<h3>Leis de Ohm</h3>
<p>Para condutores ôhmicos, R permanece constante se as condições físicas, especialmente a temperatura, forem mantidas. Na 2ª lei, considere fio homogêneo de seção uniforme. Nas relações dos circuitos abaixo, use corrente contínua em regime estacionário.</p>
<div class="f">1ª lei: U = R·i<br>2ª lei: R = ρ·L/A   (ρ = resistividade; L = comprimento; A = área da seção)</div>
<p>Dobrar o comprimento dobra R; dobrar a área reduz R à metade.</p>
<h3>Potência e energia</h3>
<div class="f">Potência em resistor: P = U·i = R·i² = U²/R<br>Energia para potência constante: E = P·Δt   (kWh = kW × h)</div>
<p>Lâmpada "60 W – 120 V": i = 60/120 = 0,5 A e R = 120²/60 = 240 Ω.</p>
<h3>Associação de resistores</h3>
<div class="f">Série: R<sub>eq</sub> = R₁ + R₂ + …   (mesma corrente)<br>Paralelo: 1/R<sub>eq</sub> = 1/R₁ + 1/R₂ + …   (mesma tensão)<br>Dois em paralelo: R<sub>eq</sub> = R₁·R₂/(R₁ + R₂)     n iguais em paralelo: R/n</div>
<p>Em paralelo, R<sub>eq</sub> é sempre menor que o menor resistor. As tomadas de uma casa estão em paralelo.</p>
<h3>Geradores e circuito simples</h3>
<div class="f">Gerador real: U = ε − r·i     Corrente de curto-circuito: i<sub>cc</sub> = ε/r<br>Circuito simples (lei de Pouillet): i = ε/(R + r)</div>
<h3>Instrumentos</h3>
<ul>
<li><b>Amperímetro</b>: mede corrente, ligado em <b>série</b>; ideal tem resistência nula.</li>
<li><b>Voltímetro</b>: mede tensão, ligado em <b>paralelo</b>; ideal tem resistência infinita.</li>
</ul>
<h3>Leis de Kirchhoff e ponte de Wheatstone</h3>
<ul>
<li>Nós: a soma das correntes que chegam é igual à soma das que saem.</li>
<li>Malhas: a soma das tensões numa malha fechada é zero.</li>
<li>Ponte de Wheatstone: fonte entre A e C; ramos A → R₁ → B → R₂ → C e A → R₄ → D → R₃ → C; galvanômetro entre B e D. Em equilíbrio, ele marca zero e R₁·R₃ = R₂·R₄.</li>
</ul>
<p class="dica">Em circuitos mistos, resolva de dentro para fora: primeiro os paralelos, depois some com os de série.</p>`,
  ex: [
    ['Calcule a resistência equivalente de 4 Ω em série com um paralelo de 6 Ω e 3 Ω.', '<p>Paralelo: 6·3/9 = 2 Ω. Total: 4 + 2 = <b>6 Ω</b>.</p>'],
    ['Um gerador de ε = 12 V e r = 1 Ω alimenta um resistor de 5 Ω. Calcule a corrente e a tensão nos terminais.', '<p>i = 12/6 = 2 A. U = 12 − 1·2 = <b>10 V</b>.</p>'],
    ['Um aparelho de 1500 W funciona 2 h por dia durante 30 dias. Qual o consumo?', '<p>1,5 kW · 2 h · 30 = <b>90 kWh</b>.</p>']
  ],
  q: [
    ['Um resistor de 4 Ω é submetido a 12 V. A corrente que o atravessa é', ['0,33 A', '3 A', '48 A', '16 A'], 1, 'i = U/R = 12/4 = 3 A.'],
    ['Uma corrente de 2 A passa por um fio durante 10 s. A carga que atravessa a seção é', ['5 C', '12 C', '20 C', '0,2 C'], 2, 'Q = i·Δt = 20 C.'],
    ['Três resistores de 2 Ω, 3 Ω e 5 Ω em série têm resistência equivalente de', ['1 Ω', '10 Ω', '30 Ω', '0,97 Ω'], 1, 'Série: soma = 10 Ω.'],
    ['Resistores de 6 Ω e 3 Ω em paralelo equivalem a', ['2 Ω', '4,5 Ω', '9 Ω', '18 Ω'], 0, '6·3/(6 + 3) = 18/9 = 2 Ω.'],
    ['Uma lâmpada de 60 W ligada em 120 V é percorrida por uma corrente de', ['0,5 A', '2 A', '7200 A', '60 A'], 0, 'i = P/U = 60/120 = 0,5 A.'],
    ['Um aparelho de 1000 W funcionando por 3 h consome', ['0,3 kWh', '3 kWh', '30 kWh', '3000 kWh'], 1, 'E = 1 kW · 3 h = 3 kWh.'],
    ['Um gerador de fem 12 V e resistência interna 1 Ω está ligado a um resistor de 5 Ω. A corrente no circuito é', ['2 A', '2,4 A', '12 A', '1 A'], 0, 'i = ε/(R + r) = 12/6 = 2 A.'],
    ['Mantendo o material e a temperatura, se o comprimento de um fio dobra e a área da seção também dobra, sua resistência', ['dobra.', 'quadruplica.', 'não muda.', 'cai pela metade.'], 2, 'R = ρL/A: 2L/2A mantém a razão.'],
    ['O amperímetro ideal deve ser ligado', ['em paralelo, com resistência infinita.', 'em série, com resistência nula.', 'em série, com resistência infinita.', 'em paralelo, com resistência nula.'], 1, 'Ele precisa ser atravessado pela corrente sem alterá-la.'],
    ['Um resistor de 4 Ω está em série com a associação em paralelo de 6 Ω e 3 Ω. A resistência equivalente é', ['6 Ω', '13 Ω', '2 Ω', '7 Ω'], 0, 'Paralelo: 2 Ω; em série com 4 Ω: 6 Ω.']
  ],
  fc: [
    ['Corrente elétrica média', 'im = ΔQ/Δt; se constante, i = Q/Δt.'],
    ['1ª lei de Ohm', 'U = R·i, com R constante para condutor ôhmico em condições físicas constantes.'],
    ['2ª lei de Ohm', 'R = ρL/A'],
    ['Potência elétrica', 'P = U·i = Ri² = U²/R'],
    ['Resistores em série', 'Soma das resistências; mesma corrente.'],
    ['Dois resistores em paralelo', 'Produto/soma; mesma tensão.'],
    ['Lei de Pouillet', 'i = ε/(R + r)'],
    ['Amperímetro x voltímetro', 'Série (R = 0) x paralelo (R infinita).']
  ]
});

EEAR.add({
  id: 'FIS17', m: 'fis', n: 17, t: 'Magnetismo e eletromagnetismo', peso: 2, h: 3,
  teoria: `
<h3>Ímãs</h3>
<ul>
<li>Polos de mesmo nome se repelem; de nomes diferentes se atraem.</li>
<li><b>Inseparabilidade</b>: quebrando um ímã, cada pedaço vira um ímã completo, com norte e sul.</li>
<li>Linhas de campo saem do norte e entram no sul (por fora do ímã).</li>
<li>A Terra é um grande ímã: o polo norte geográfico fica perto do polo <b>sul magnético</b>. Por isso o norte da bússola aponta para o norte geográfico.</li>
</ul>
<h3>Campo magnético gerado por corrente</h3>
<p>Considere o vácuo (ou o ar, aproximadamente), fio retilíneo muito longo, espira circular única e campo no interior de um solenoide longo, longe das extremidades.</p>
<div class="f">Fio longo: B = μ₀·i/(2π·d)<br>Centro de espira circular: B = μ₀·i/(2R)<br>Solenoide: B = μ₀·N·i/L<br>μ₀ ≈ 4π × 10⁻⁷ T·m/A</div>
<p>No fio retilíneo, use a mão direita: polegar na corrente convencional, dedos curvados indicam o campo. Na espira e no solenoide, curve os dedos no sentido da corrente; o polegar indica o campo no interior.</p>
<h3>Força magnética</h3>
<div class="f">Sobre carga em movimento: F = |q|·v·B·sen θ (θ entre v e B)<br>Sobre fio retilíneo em campo uniforme: F = B·i·L·sen θ (θ entre a corrente e B)</div>
<ul>
<li>Carga parada ou movendo-se paralela ao campo (θ = 0°): F = 0.</li>
<li>Sob ação apenas de campo magnético uniforme, uma carga lançada perpendicularmente a B faz MCU: R = m·v/(|q|·B).</li>
<li>A força magnética é perpendicular à velocidade: não realiza trabalho nem muda o módulo da velocidade.</li>
<li>Fios paralelos com correntes no mesmo sentido se <b>atraem</b>; em sentidos opostos se repelem.</li>
</ul>
<h3>Indução eletromagnética</h3>
<div class="f">Fluxo em campo uniforme: Φ = B·A·cos θ (θ entre B e a normal à área; weber)<br>Faraday, fem média em uma espira: |ε<sub>m</sub>| = |ΔΦ|/Δt<br>Para N espiras com o mesmo fluxo: |ε<sub>m</sub>| = N·|ΔΦ|/Δt<br>Haste retilínea de comprimento L, com haste, velocidade e campo uniforme mutuamente perpendiculares: |ε| = B·L·v</div>
<ul>
<li><b>Lei de Lenz</b>: a corrente induzida surge com sentido que se opõe à variação do fluxo que a criou.</li>
<li><b>Transformador ideal</b>: U₁/U₂ = N₁/N₂ e i₁/i₂ = N₂/N₁ (valores eficazes, com carga no secundário). Requer fluxo variável, normalmente produzido por corrente <b>alternada</b>. Corrente contínua constante não mantém tensão induzida; ao ligar ou desligar, pode haver indução transitória.</li>
<li>Geradores de usinas e dínamos funcionam por indução.</li>
</ul>
<p class="dica">Para haver corrente induzida num circuito fechado, o fluxo precisa variar. Ímã e espira imóveis, com campo e geometria constantes, não produzem fem induzida.</p>`,
  ex: [
    ['Calcule o campo de um fio longo com 20 A a 10 cm de distância.', '<p>B = 4π×10⁻⁷·20/(2π·0,1) = <b>4 × 10⁻⁵ T</b>.</p>'],
    ['Um transformador ideal tem 200 espiras no primário e 50 no secundário. Alimentado com 220 V alternados, qual a tensão de saída?', '<p>U₂ = 220·50/200 = <b>55 V</b> (rebaixador).</p>'],
    ['O fluxo numa espira cai de 0,8 Wb para 0,2 Wb em 0,3 s. Qual o módulo da fem média induzida?', '<p>ΔΦ = 0,2 − 0,8 = −0,6 Wb. |εₘ| = |ΔΦ|/Δt = 0,6/0,3 = <b>2 V</b>.</p>']
  ],
  q: [
    ['Ao partir um ímã ao meio, obtêm-se', ['um polo norte e um polo sul isolados.', 'dois ímãs, cada um com polo norte e polo sul.', 'dois pedaços sem magnetismo.', 'dois polos norte.'], 1, 'Princípio da inseparabilidade dos polos.'],
    ['O polo norte da agulha de uma bússola aponta para o norte geográfico porque ali se encontra', ['o polo norte magnético da Terra.', 'o polo sul magnético da Terra.', 'o equador magnético.', 'um campo elétrico.'], 1, 'Polos opostos se atraem: o norte da agulha é atraído pelo sul magnético.'],
    ['Um fio longo é percorrido por 10 A. O campo magnético a 0,2 m dele é (μ₀ = 4π × 10⁻⁷ T·m/A)', ['1 × 10⁻⁵ T', '2 × 10⁻⁵ T', '1 × 10⁻⁶ T', '5 × 10⁻⁶ T'], 0, 'B = 4π×10⁻⁷·10/(2π·0,2) = 1×10⁻⁵ T.'],
    ['Uma carga de 2 μC se move a 100 m/s perpendicularmente a um campo de 0,5 T. A força magnética vale', ['1 × 10⁻⁴ N', '1 × 10⁻² N', '100 N', '4 × 10⁻⁴ N'], 0, 'F = qvB = 2×10⁻⁶·100·0,5 = 1×10⁻⁴ N.'],
    ['Uma carga elétrica que se move paralelamente às linhas de um campo magnético uniforme', ['sofre força máxima.', 'não sofre força magnética.', 'faz movimento circular.', 'para imediatamente.'], 1, 'θ = 0° → sen θ = 0 → F = 0.'],
    ['Um fio de 0,5 m, com corrente de 5 A, está perpendicular a um campo de 0,2 T. A força sobre ele é', ['0,5 N', '2 N', '5 N', '0,1 N'], 0, 'F = B·i·L = 0,2·5·0,5 = 0,5 N.'],
    ['Dois fios paralelos percorridos por correntes no mesmo sentido', ['se repelem.', 'se atraem.', 'não interagem.', 'giram.'], 1, 'Correntes de mesmo sentido: atração.'],
    ['Um transformador ideal tem 100 espiras no primário e 500 no secundário. Alimentado com 110 V alternados, fornece', ['22 V', '110 V', '550 V', '5500 V'], 2, 'U₂ = 110·500/100 = 550 V.'],
    ['Um transformador ligado diretamente a uma bateria não mantém tensão induzida no secundário após o transitório de ligação porque', ['a tensão é muito baixa.', 'não há variação de fluxo magnético.', 'a corrente é alta demais.', 'a bateria não tem polos.'], 1, 'Após o transitório, a corrente contínua constante produz fluxo constante e não mantém fem no secundário. Variações ao ligar e desligar podem induzir tensão.'],
    ['O fluxo magnético numa espira varia de 0,5 Wb para 0,1 Wb em 0,2 s. A fem média induzida tem módulo', ['0,08 V', '2 V', '3 V', '0,4 V'], 1, 'ΔΦ = 0,1 − 0,5 = −0,4 Wb; |εₘ| = |ΔΦ|/Δt = 0,4/0,2 = 2 V.']
  ],
  fc: [
    ['Inseparabilidade dos polos', 'Partindo um ímã, cada pedaço tem norte e sul.'],
    ['Polo norte geográfico da Terra', 'Fica perto do polo sul magnético.'],
    ['Campo de fio longo', 'B = μ₀i/(2πd)'],
    ['Força sobre carga em movimento', 'F = |q|vB sen θ'],
    ['Força sobre fio', 'F = B·i·L·sen θ'],
    ['Lei de Faraday', 'Uma espira: |εm| = |ΔΦ|/Δt; N espiras com mesmo fluxo: N·|ΔΦ|/Δt.'],
    ['Lei de Lenz', 'A corrente induzida se opõe à variação do fluxo.'],
    ['Transformador ideal', 'U₁/U₂ = N₁/N₂; requer fluxo variável, normalmente com corrente alternada.']
  ]
});
