// A peça do caderno pronto, a primeira do curso: as quatro telas do programa do fim, cheias com a família fictícia
// (`familia/familia.json`, o salão da mãe), e o ofício que troca as palavras. Imita o programa que o curso constrói: o
// caderno de verdade ainda não existe, e a peça diz isso. Sem JavaScript, fica a tela de hoje.

import { escapar, janelinha } from './janelinha.js';

/** As palavras de cada ofício, as mesmas dos `장부.txt` das lições 35 a 42. */
const OFICIOS = [
  ['미용실', 'Salão', '단골', '예약', '시술비'],
  ['온라인 판매', 'Loja pela internet', '손님', '주문', '판매금'],
  ['식당', 'Restaurante', '단골', '예약', '밥값'],
  ['공부방', 'Aulas', '학생', '수업', '수강료'],
  ['수리', 'Consertos', '손님', '방문', '공사비'],
  ['부동산', 'Corretor', '손님', '집 보기', '수수료'],
];
const TELAS = [
  ['오늘', 'Hoje'],
  ['사람', 'Pessoas'],
  ['돈', 'Dinheiro'],
  ['챙길 것', 'O que pede atenção'],
];
/** O que fica em volta da janela, em cada língua: a janela é sempre a do programa, em coreano. */
const TEXTOS = {
  pt: {
    titulo: 'O caderno da dona do salão, num sábado',
    oficio: 'O seu ofício',
    telas: 'As telas',
    buscar: 'Buscar pelo nome ou pela anotação',
    nota: 'As pessoas e o dinheiro são de uma família inventada, com três meses de salão. Troque o ofício: as palavras mudam, e o programa é o mesmo.',
    trocou: (ko, pt, 사람, 약속, 돈) => `${pt} (${ko}): ${사람}, ${약속} e ${돈}. Só as palavras mudaram; na parte 5, você faz isso num arquivo de texto.`,
  },
  ko: {
    titulo: '토요일, 미용실 사장님의 장부',
    oficio: '내 일',
    telas: '화면',
    buscar: '이름이나 메모로 찾기',
    nota: '사람도 돈도 지어낸 가족의 것이에요. 미용실을 연 지 석 달이 됐어요. 일을 바꿔 보세요. 낱말만 바뀌고 프로그램은 그대로예요.',
    trocou: (ko, _pt, 사람, 약속, 돈) => `${ko}: ${사람}, ${약속}, ${돈}. 낱말만 바뀌었어요. 5부에서는 이걸 텍스트 파일 하나로 해요.`,
  },
};
const SEMANA = ['일', '월', '화', '수', '목', '금', '토'];
/** As regras do `장부.txt` do salão (a lição 37): o fiado que pede atenção, e os dias sem vir. */
const LIMITE = 50000;
const SUMIU = 45;

/** 15000 → 15,000원, como a aula R3 ensina a escrever. */
const won = (valor) => `${String(valor).replace(/\B(?=(\d{3})+$)/g, ',')}원`;
const numero = (dia) => Date.UTC(Number(dia.slice(0, 4)), Number(dia.slice(5, 7)) - 1, Number(dia.slice(8, 10))) / 86_400_000;
const comSemana = (dia) => `${Number(dia.slice(5, 7))}월 ${Number(dia.slice(8, 10))}일 (${SEMANA[(numero(dia) + 4) % 7]})`;
/** A palavra que muda com o ofício; começa na do salão. */
const DO_SALAO = { 사람: OFICIOS[0][2], 예약: OFICIOS[0][3], 시술비: OFICIOS[0][4] };
const palavra = (qual) => `<span data-palavra="${qual}">${DO_SALAO[qual]}</span>`;

/** O saldo do fiado de cada um: o que ficou devendo menos o que pagou. A linha cancelada não conta. */
function saldos(caderno) {
  const saldo = new Map();
  for (const linha of caderno.돈.filter((m) => m.취소됨 !== true && (m.구분 === '외상' || m.구분 === '갚음'))) {
    const nome = linha.내용.split(',')[0];
    saldo.set(nome, (saldo.get(nome) ?? 0) + (linha.구분 === '외상' ? linha.금액 : -linha.금액));
  }
  return saldo;
}

function telaDeHoje(caderno, saldo) {
  const deHoje = caderno.약속.filter((c) => c.날짜 === caderno.오늘);
  const linhas = deHoje.map((c) => {
    const pessoa = caderno.사람.find((p) => p.이름 === c.사람);
    const deve = saldo.get(c.사람) ?? 0;
    return `<li><b>${c.시}시 ${escapar(c.사람)}</b> <span>${escapar(c.시술)}, ${won(c.금액)}</span>${pessoa.메모 === '' ? '' : `<small>${escapar(pessoa.메모)}</small>`}${deve > 0 ? `<small class="cobrar">외상 ${won(deve)} 받기</small>` : ''}</li>`;
  });
  return `<span class="grande">오늘</span><span>${comSemana(caderno.오늘)}, ${palavra('예약')} ${deHoje.length}개</span><ul class="lista-mini">${linhas.join('')}</ul>`;
}

function telaDasPessoas(caderno, saldo, buscar) {
  const ultima = (nome) => caderno.약속.filter((c) => c.사람 === nome && c.상태 === '끝남').at(-1)?.날짜;
  const fichas = caderno.사람.map((p) => {
    const memos = caderno.메모.filter((m) => m.사람 === p.이름).map((m) => `<li>${m.날짜.slice(5).replace('-', '/')} ${escapar(m.내용)}</li>`);
    const vezes = caderno.약속.filter((c) => c.사람 === p.이름 && c.상태 !== '예정').length;
    const deve = saldo.get(p.이름) ?? 0;
    return `<div class="ficha-mini" data-ficha="${p.번호}" hidden><button type="button" class="nu" data-voltar>← ${palavra('사람')}</button>
<span class="grande">${escapar(p.이름)}</span><span>전화 ${p.전화}</span>${p.메모 === '' ? '' : `<span>${escapar(p.메모)}</span>`}
<span>마지막 ${ultima(p.이름) === undefined ? '없음' : comSemana(ultima(p.이름))}, ${vezes}번</span><span>외상 ${won(deve)}</span>${p.공식 === '' ? '' : `<span>공식 ${escapar(p.공식)}</span>`}
${memos.length === 0 ? '' : `<ul class="lista-mini">${memos.join('')}</ul>`}</div>`;
  });
  const lista = caderno.사람.map(
    (p) => `<li data-busca="${escapar(`${p.이름} ${p.메모} ${p.전화}`)}"><button type="button" class="nu" data-abrir="${p.번호}">${escapar(p.이름)} <small>${p.전화}</small></button></li>`,
  );
  return `<div class="lista-de-pessoas"><span class="grande">${palavra('사람')}</span>
<input type="text" class="campo-mini" placeholder="이름이나 메모로 찾기" aria-label="${buscar}">
<ul class="lista-mini">${lista.join('')}</ul></div>${fichas.join('')}`;
}

function telaDoDinheiro(caderno) {
  const mes = caderno.오늘.slice(0, 7);
  const contas = caderno.돈.filter((m) => m.취소됨 !== true);
  const soma = (filtro, tipo) => contas.filter((m) => filtro(m.날짜) && m.구분 === tipo).reduce((total, m) => total + m.금액, 0);
  const hoje = numero(caderno.오늘);
  const periodos = [
    ['오늘', (d) => d === caderno.오늘],
    ['이번 주', (d) => hoje - numero(d) < 7 && numero(d) <= hoje],
    ['이번 달', (d) => d.startsWith(mes) && numero(d) <= hoje],
  ];
  const linhas = periodos.map(
    ([nome, filtro]) => `<tr><th>${nome}</th><td>${won(soma(filtro, '받음') + soma(filtro, '갚음'))}</td><td>${won(soma(filtro, '씀'))}</td><td>${won(soma(filtro, '외상'))}</td></tr>`,
  );
  const riscada = caderno.돈.find((m) => m.취소됨 === true);
  return `<span class="grande">${palavra('시술비')}</span><table class="contas-mini"><thead><tr><th></th><th>받음</th><th>씀</th><th>외상</th></tr></thead><tbody>${linhas.join('')}</tbody></table>
${riscada === undefined ? '' : `<span class="riscada"><s>${riscada.날짜.slice(5).replace('-', '/')} ${escapar(riscada.내용)} ${won(riscada.금액)}</s> 취소</span>`}
<span>회계사에게 보내기: ${mes.replace('-', '년 ')}월</span>`;
}

function telaDeAtencao(caderno, saldo) {
  const hoje = numero(caderno.오늘);
  const devem = [...saldo].filter(([, valor]) => valor > 0).sort(([, a], [, b]) => b - a);
  const sumiram = caderno.사람.filter((p) => {
    const vindas = caderno.약속.filter((c) => c.사람 === p.이름 && c.상태 !== '취소');
    const ultima = vindas.filter((c) => c.상태 === '끝남').at(-1);
    return ultima !== undefined && hoje - numero(ultima.날짜) > SUMIU && !vindas.some((c) => c.상태 === '예정');
  });
  const amanha = caderno.약속.filter((c) => numero(c.날짜) === hoje + 1);
  return `<span class="grande">챙길 것</span>
<span class="titulo-mini">안 온 지 ${SUMIU}일 넘은 ${palavra('사람')}</span><ul class="lista-mini">${sumiram.map((p) => `<li>${escapar(p.이름)} <small>${escapar(p.메모)}</small></li>`).join('') || '<li>없음</li>'}</ul>
<span class="titulo-mini">외상</span><ul class="lista-mini">${devem.map(([nome, valor]) => `<li${valor > LIMITE ? ' class="cobrar"' : ''}>${escapar(nome)} ${won(valor)}${valor > LIMITE ? ' <small>한도 넘음</small>' : ''}</li>`).join('')}</ul>
<span class="titulo-mini">내일 ${palavra('예약')}</span><ul class="lista-mini">${amanha.map((c) => `<li>${c.시}시 ${escapar(c.사람)} <small>"내일 ${c.시}시, 괜찮으세요?"</small></li>`).join('') || '<li>없음</li>'}</ul>`;
}

export async function html(lingua = 'pt') {
  const l = lingua === 'ko' ? 'ko' : 'pt';
  const t = TEXTOS[l];
  const { default: caderno } = await import('../familia/familia.json', { with: { type: 'json' } });
  const saldo = saldos(caderno);
  const telas = [telaDeHoje(caderno, saldo), telaDasPessoas(caderno, saldo, t.buscar), telaDoDinheiro(caderno), telaDeAtencao(caderno, saldo)];
  const abas = TELAS.map(
    ([ko, pt], i) =>
      `<button type="button" class="botao-mini${i === 0 ? '' : ' apagado'}" data-tela="${i}" aria-pressed="${i === 0}" title="${l === 'pt' ? pt : ko}">${ko === '사람' ? palavra('사람') : ko === '돈' ? palavra('시술비') : ko}</button>`,
  );
  const oficios = OFICIOS.map(
    ([ko, pt], i) => `<label><input type="radio" name="oficio" value="${i}"${i === 0 ? ' checked' : ''}><span>${l === 'pt' ? `${pt} <span lang="ko">${ko}</span>` : ko}</span></label>`,
  );
  return `<div class="janela-viva caderno-pronto"><h3>${t.titulo}</h3>
<fieldset><legend>${t.oficio}</legend>${oficios.join('')}</fieldset>
${janelinha(
  `<div class="abas-mini linha-mini" role="group" aria-label="${t.telas}">${abas.join('')}</div>${telas.map((tela, i) => `<div class="tela-mini" data-tela="${i}"${i === 0 ? '' : ' hidden'}>${tela}</div>`).join('')}`,
)}
<p class="nota" aria-live="polite">${t.nota}</p></div>`;
}

export function ligar(peca) {
  const t = TEXTOS[peca.closest('[lang]')?.lang === 'ko' ? 'ko' : 'pt'];
  const nota = peca.querySelector('.nota');
  const mostrarTela = (qual) => {
    for (const aba of peca.querySelectorAll('.abas-mini button')) {
      const esta = aba.dataset.tela === qual;
      aba.setAttribute('aria-pressed', String(esta));
      aba.classList.toggle('apagado', !esta);
    }
    for (const tela of peca.querySelectorAll('.tela-mini')) tela.hidden = tela.dataset.tela !== qual;
  };
  const abrirFicha = (numero) => {
    peca.querySelector('.lista-de-pessoas').hidden = numero !== null;
    for (const ficha of peca.querySelectorAll('.ficha-mini')) ficha.hidden = ficha.dataset.ficha !== numero;
  };

  peca.addEventListener('click', ({ target }) => {
    const aba = target.closest('[data-tela]');
    if (aba?.tagName === 'BUTTON') mostrarTela(aba.dataset.tela);
    const abrir = target.closest('[data-abrir]');
    if (abrir !== null) abrirFicha(abrir.dataset.abrir);
    if (target.closest('[data-voltar]') !== null) abrirFicha(null);
  });
  peca.querySelector('.campo-mini').addEventListener('input', ({ target }) => {
    const busca = target.value.trim();
    for (const linha of peca.querySelectorAll('[data-busca]')) linha.hidden = busca !== '' && !linha.dataset.busca.includes(busca);
  });
  peca.addEventListener('change', ({ target }) => {
    if (target.name !== 'oficio') return;
    const [ko, pt, 사람, 약속, 돈] = OFICIOS[Number(target.value)];
    const troca = { 사람, 예약: 약속, 시술비: 돈 };
    for (const lugar of peca.querySelectorAll('[data-palavra]')) lugar.textContent = troca[lugar.dataset.palavra];
    nota.textContent = t.trocou(ko, pt, 사람, 약속, 돈);
  });
}
