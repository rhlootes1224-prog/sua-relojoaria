// Sua Relojoaria — app do celular.
import { criarDados } from './dados.js';

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ------------------------------------------------------------------ ícones (traço fino, iguais aos do PC)
const ICONES = {
  relogio: '<path d="M8.6 5 9.4 1.3h5.2L15.4 5M8.6 19l.8 3.7h5.2l.8-3.7"/><circle cx="12" cy="12" r="7.2"/><path d="M12 8.3V12h2.7"/>',
  joia: '<circle cx="12" cy="16" r="7"/><path d="M8.2 4.8 10 1.5h4l1.8 3.3L12 8.7zM8.2 4.8h7.6"/>',
  grade: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6"/>',
  etiqueta: '<path d="M3 3h9l9 9.4-8.6 8.6L3 12z"/><circle cx="7.7" cy="7.7" r="1.3"/>',
  aviao: '<path d="M2 11 21.5 2.5 14.5 21.5 10.8 13.6zM10.8 13.6 21.5 2.5"/>',
  checkc: '<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12.4 3.2 3.2 5.8-6.6"/>',
  caixa: '<rect x="2.5" y="3.8" width="19" height="4.8" rx="1.2"/><path d="M4.2 8.6v12h15.6v-12M9.6 13h4.8"/>',
  mais: '<path d="M12 4v16M4 12h16"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="6.7"/><path d="m15.4 15.4 5.6 5.6"/>',
  camera: '<rect x="2" y="7" width="20" height="13" rx="2.2"/><path d="M8 7l1.4-3h5.2L16 7"/><circle cx="12" cy="13.5" r="3.6"/>',
  lixeira: '<path d="M3.5 6.2h17M9 6.2V3h6v3.2M5.5 6.2l1.4 15h10.2l1.4-15M10.2 10.3v7M13.8 10.3v7"/>',
  check: '<path d="m4.5 12.5 5 5 10-10.5"/>',
  xis: '<path d="m6 6 12 12M18 6 6 18"/>',
  desfazer: '<path d="M8 4 3.4 8.6 8 13.2M3.4 8.6c18-1 18.6 14 6.6 12"/>',
  nuvem: '<path d="M7 19a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 17.7 9.5 4.6 4.6 0 0 1 17.5 19z"/>',
  sinc: '<path d="M20 8a8.5 8.5 0 0 0-15.4-1.3M4 16a8.5 8.5 0 0 0 15.4 1.3M19.4 3v5h-5M4.6 21v-5h5"/>',
  voltar: '<path d="M15 5 8 12l7 7"/>',
  sair: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
  telefone: '<path d="M5 3h3.5l1.8 4.6-2.4 1.6a11 11 0 0 0 5 5l1.6-2.4L19 13.6V17a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  mensagem: '<path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 1-1z"/>',
  celular: '<rect x="6" y="2" width="12" height="20" rx="2.4"/><path d="M10.5 18.5h3"/>',
  girar: '<path d="M20 12a8 8 0 1 1-2.4-5.7M20 3.5v5.2h-5.2"/>',
  menos: '<path d="M5 12h14"/>',
  recortar: '<path d="M6 2v16h16M2 6h16v16"/>',
};
const ic = (nome) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONES[nome]}</svg>`;

// ------------------------------------------------------------------ regras (iguais às do PC)
const SITUACOES = [
  { id: 'todos', nome: 'Todos em aberto', icone: 'grade', explica: 'Todas as peças que estão na loja.', ok: (f) => !f.Entregue },
  { id: 'sem', nome: 'Sem orçamento', icone: 'etiqueta', explica: 'Peças que ainda não tiveram o orçamento enviado ao cliente.', ok: (f) => !f.Entregue && !f.Autorizado && !f.OrcamentoEnviado },
  { id: 'enviado', nome: 'Orçamento enviado', icone: 'aviao', explica: 'Orçamento já enviado, aguardando a resposta do cliente.', ok: (f) => !f.Entregue && !f.Autorizado && f.OrcamentoEnviado },
  { id: 'autorizado', nome: 'Autorizados', icone: 'checkc', explica: 'Serviços aprovados: em conserto ou prontos para retirada.', ok: (f) => !f.Entregue && f.Autorizado },
  { id: 'entregue', nome: 'Entregues', icone: 'caixa', explica: 'Histórico das peças já retiradas. Ficam guardadas para consulta.', ok: (f) => f.Entregue },
];
const TIPOS = { Relogio: { nome: 'Relógios', um: 'relógio', icone: 'relogio' }, Joia: { nome: 'Joias', um: 'joia', icone: 'joia' } };

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const numero2 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dois = (n) => String(n).padStart(2, '0');
const agoraLocal = () => { const d = new Date(); return `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())} ${dois(d.getHours())}:${dois(d.getMinutes())}`; };
const dataBR = (s, hora) => { const m = /^(\d{4})-(\d\d)-(\d\d) (\d\d:\d\d)/.exec(s || ''); return m ? `${m[3]}/${m[2]}/${m[1]}${hora ? ' às ' + m[4] : ''}` : (s || ''); };
const numeroFicha = (n) => 'Nº ' + String(n || 0).padStart(4, '0');
const normalizar = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const digitos = (s) => String(s || '').replace(/\D/g, '');
const novoId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(16) + Math.random().toString(16).slice(2)).replace(/-/g, '');

function formatarTelefone(s) {
  const d = digitos(s);
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  if (d.length === 9) return `${d.slice(0, 5)}-${d.slice(5)}`;
  if (d.length === 8) return `${d.slice(0, 4)}-${d.slice(4)}`;
  return String(s || '').trim();
}
function lerValor(texto) {
  const t = String(texto || '').replace('R$', '').trim();
  if (!t) return 0;
  const n = Number(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : NaN;
}

// ------------------------------------------------------------------ estado
const estado = { fichas: [], aba: 'Relogio', filtro: 'todos', busca: '', sinc: 'ok', usuario: null };
let dados, pararOuvir = null;
let ficha = null; // fichário aberto

// ------------------------------------------------------------------ logo com relógio funcionando
function montarLogo(svg) {
  const cor = svg.dataset.cor;
  svg.innerHTML = `
    <defs><clipPath id="corte-${cor.slice(1)}"><rect x="0" y="0" width="100" height="66.5"/></clipPath></defs>
    <rect x="43.5" y="3" width="13" height="8.5" fill="${cor}"/>
    <rect x="47.3" y="11" width="5.4" height="8" fill="${cor}"/>
    <path clip-path="url(#corte-${cor.slice(1)})" fill="${cor}" fill-rule="evenodd"
      d="M10 58a40 40 0 1 0 80 0a40 40 0 1 0-80 0zM13 60.8a37 37 0 1 0 74 0a37 37 0 1 0-74 0z"/>
    <g stroke="${cor}" stroke-width="1.8">
      <path d="M18.5 58h5M76.5 58h5M50 26.5v5M27.7 35.7l2.9 2.9M72.3 35.7l-2.9 2.9"/>
    </g>
    <line class="ph" x1="50" y1="60" x2="50" y2="41" stroke="${cor}" stroke-width="4"/>
    <line class="pm" x1="50" y1="59.6" x2="50" y2="33" stroke="${cor}" stroke-width="2.8"/>
    <line class="ps" x1="50" y1="63" x2="50" y2="31" stroke="${cor === '#ffffff' ? '#BFE2FB' : '#9CCBF0'}" stroke-width="1"/>
    <circle cx="50" cy="58" r="3" fill="${cor}"/>`;
}
function girarLogos() {
  const d = new Date();
  const s = d.getSeconds(), m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
  document.querySelectorAll('.logo-relogio').forEach((svg) => {
    svg.querySelector('.ph').setAttribute('transform', `rotate(${h * 30} 50 58)`);
    svg.querySelector('.pm').setAttribute('transform', `rotate(${m * 6} 50 58)`);
    svg.querySelector('.ps').setAttribute('transform', `rotate(${s * 6} 50 58)`);
  });
}

// ------------------------------------------------------------------ início
async function iniciar() {
  document.querySelectorAll('.logo-relogio').forEach(montarLogo);
  girarLogos();
  setInterval(girarLogos, 1000);
  $('#ic-busca').innerHTML = ic('lupa');
  registrarServiceWorker();

  try {
    dados = await criarDados(mostrarErro);
  } catch (e) {
    console.error(e);
    document.body.innerHTML = '<p style="padding:24px">Não foi possível abrir o app. Verifique a internet e tente de novo.</p>';
    return;
  }

  $('#form-entrada').addEventListener('submit', entrar);
  $('#busca').addEventListener('input', (e) => { estado.busca = e.target.value; desenharGrade(); });
  $('#fab').addEventListener('click', () => abrirFicha(null));
  $('#bt-estado').addEventListener('click', abrirConta);
  window.addEventListener('online', desenharEstado);
  window.addEventListener('offline', desenharEstado);
  window.addEventListener('popstate', () => { if (ficha) fecharFicha(true); });

  dados.aoMudarUsuario((u) => {
    estado.usuario = u;
    if (pararOuvir) { pararOuvir(); pararOuvir = null; }
    $('#tela-entrada').hidden = !!u;
    $('#tela-app').hidden = !u;
    if (!u) return;
    pararOuvir = dados.ouvirFichas((lista, sinc) => {
      estado.fichas = lista;
      estado.sinc = sinc;
      desenhar();
    });
    desenharAvisos();
    desenhar();
  });
}

async function entrar(e) {
  e.preventDefault();
  const bt = $('#bt-entrar');
  bt.disabled = true; bt.textContent = 'Entrando...';
  $('#erro-entrada').textContent = '';
  const erro = await dados.entrar($('#email').value.trim(), $('#senha').value);
  bt.disabled = false; bt.textContent = 'Entrar';
  if (erro) $('#erro-entrada').textContent = erro;
}

function mostrarErro(texto) {
  const av = document.createElement('div');
  av.className = 'aviso';
  av.innerHTML = `${ic('nuvem')}<span>${esc(texto)}</span><button>OK</button>`;
  av.querySelector('button').onclick = () => av.remove();
  $('#avisos').prepend(av);
}

function desenharAvisos() {
  const box = $('#avisos');
  box.querySelectorAll('.info').forEach((x) => x.remove());
  if (dados.modo === 'demo') {
    const av = document.createElement('div');
    av.className = 'aviso info';
    av.innerHTML = `${ic('celular')}<span>Modo demonstração: a nuvem ainda não foi configurada, então as fichas ficam só neste aparelho.</span>`;
    box.append(av);
  }
  const instalado = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  let dispensado = false;
  try { dispensado = localStorage.getItem('sr-instalar-ok') === '1'; } catch {}
  if (!instalado && !dispensado) {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const av = document.createElement('div');
    av.className = 'aviso info';
    av.innerHTML = `${ic('celular')}<span>Instale como app: ${ios
      ? 'toque em <b>Compartilhar</b> e depois em <b>Adicionar à Tela de Início</b>.'
      : 'abra o menu do navegador (⋮) e toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.'}</span><button>Ok</button>`;
    av.querySelector('button').onclick = () => { av.remove(); try { localStorage.setItem('sr-instalar-ok', '1'); } catch {} };
    box.append(av);
  }
}

// ------------------------------------------------------------------ tela principal
const visiveis = () => estado.fichas.filter((f) => !f.Excluido);

function desenhar() {
  desenharEstado();
  const daAba = visiveis().filter((f) => (f.Tipo || 'Relogio') === estado.aba);

  $('#abas').innerHTML = Object.entries(TIPOS).map(([id, t]) => {
    const n = visiveis().filter((f) => (f.Tipo || 'Relogio') === id && !f.Entregue).length;
    return `<button class="aba" role="tab" data-aba="${id}" aria-selected="${id === estado.aba}">${ic(t.icone)}${t.nome}<span class="cont">${n}</span></button>`;
  }).join('');
  $('#abas').querySelectorAll('.aba').forEach((b) => b.onclick = () => {
    estado.aba = b.dataset.aba; estado.filtro = 'todos'; estado.busca = ''; $('#busca').value = ''; desenhar();
  });

  $('#chips').innerHTML = SITUACOES.map((s) =>
    `<button class="chip" role="tab" data-filtro="${s.id}" aria-selected="${s.id === estado.filtro}">${ic(s.icone)}${s.nome}<span class="cont">${daAba.filter(s.ok).length}</span></button>`
  ).join('');
  $('#chips').querySelectorAll('.chip').forEach((b) => b.onclick = () => { estado.filtro = b.dataset.filtro; desenhar(); });
  const ativo = $('#chips [aria-selected="true"]');
  if (ativo) ativo.scrollIntoView({ inline: 'nearest', block: 'nearest' });

  const sit = SITUACOES.find((s) => s.id === estado.filtro);
  $('#explica').textContent = sit.explica;
  $('#fab').innerHTML = `${ic('mais')}${estado.aba === 'Joia' ? 'Nova joia' : 'Novo relógio'}`;
  desenharGrade();
}

function corresponde(f, termo) {
  if (!termo) return true;
  const texto = normalizar([f.Cliente, f.Telefone, f.Modelo, f.Servico, f.Caracteristicas, f.Numero, String(f.Numero || 0).padStart(4, '0')].join(' '));
  if (texto.includes(termo)) return true;
  const d = digitos(termo);
  return d.length >= 3 && d.length === termo.replace(/\s/g, '').length && digitos(f.Telefone).includes(d);
}

function etiquetas(f) {
  const p = (cls, icone, texto) => `<span class="pilula ${cls}">${ic(icone)}${esc(texto)}</span>`;
  if (f.Entregue) return p('p-verde', 'caixa', 'Entregue em ' + dataBR(f.DataEntrega, false));
  if (f.Autorizado) return p('p-verde', 'checkc', 'Autorizado') + (f.Pronto ? p('p-azul', 'check', 'Pronto p/ retirada') : p('p-cinza', 'relogio', 'Em conserto'));
  if (f.OrcamentoEnviado) return p('p-laranja', 'aviao', 'Orçamento enviado');
  return p('p-cinza', 'etiqueta', 'Sem orçamento');
}

function desenharGrade() {
  const sit = SITUACOES.find((s) => s.id === estado.filtro);
  const termo = normalizar(estado.busca.trim());
  let lista = visiveis().filter((f) => (f.Tipo || 'Relogio') === estado.aba && sit.ok(f) && corresponde(f, termo));
  lista.sort(estado.filtro === 'entregue'
    ? (a, b) => String(b.DataEntrega || '').localeCompare(String(a.DataEntrega || '')) || b.Numero - a.Numero
    : (a, b) => (b.Numero || 0) - (a.Numero || 0));

  const grade = $('#grade');
  if (!lista.length) {
    const t = TIPOS[estado.aba];
    let titulo, texto, icone = sit.icone;
    if (termo) { titulo = `Nada encontrado para "${estado.busca.trim()}"`; texto = `A busca procura só em "${sit.nome}". Tente outra aba.`; icone = 'lupa'; }
    else if (estado.filtro === 'todos') { titulo = estado.aba === 'Joia' ? 'Nenhum serviço de joia na loja' : 'Nenhum relógio na loja'; texto = `Toque em "${estado.aba === 'Joia' ? 'Nova joia' : 'Novo relógio'}" para abrir um fichário.`; }
    else { titulo = `${estado.aba === 'Joia' ? 'Nenhuma' : 'Nenhum'} ${t.um} em "${sit.nome}"`; texto = sit.explica; }
    grade.innerHTML = `<div class="vazio"><div class="circulo">${ic(icone)}</div><h3>${esc(titulo)}</h3><p>${esc(texto)}</p></div>`;
    return;
  }

  grade.innerHTML = lista.map((f) => `
    <button class="cartao" data-id="${esc(f.Id)}">
      <div class="foto">${f.Foto ? `<img data-foto="${esc(f.Foto)}" alt="" hidden>` : ''}${ic(TIPOS[f.Tipo] ? TIPOS[f.Tipo].icone : 'relogio')}</div>
      <div class="info">
        <div class="num">${numeroFicha(f.Numero)}${f.DataEntrada ? ' · ' + esc(dataBR(f.DataEntrada, false)) : ''} · ${f.Orcamento > 0 ? moeda.format(f.Orcamento) : 'sem valor'}</div>
        <div class="cliente">${esc(f.Cliente || '(sem nome)')}</div>
        <div class="modelo">${esc(f.Modelo)}</div>
        <div class="pilulas">${etiquetas(f)}</div>
      </div>
    </button>`).join('');
  grade.querySelectorAll('.cartao').forEach((c) => c.onclick = () => abrirFicha(estado.fichas.find((f) => f.Id === c.dataset.id)));
  grade.querySelectorAll('img[data-foto]').forEach(mostrarFotoCartao);
}

async function mostrarFotoCartao(img) {
  const url = await dados.lerFoto(img.dataset.foto);
  if (!url || !img.isConnected) return;
  img.src = url;
  img.hidden = false;
  const icone = img.parentElement.querySelector('.ic');
  if (icone) icone.remove();
}

function desenharEstado() {
  const b = $('#bt-estado');
  let icone = 'sinc', texto = 'Sincronizado', alerta = false;
  if (dados && dados.modo === 'demo') { icone = 'celular'; texto = 'Demonstração'; }
  else if (!navigator.onLine) { icone = 'nuvem'; texto = 'Sem internet'; alerta = true; }
  else if (estado.sinc === 'enviando') { icone = 'nuvem'; texto = 'Enviando...'; }
  else if (estado.sinc === 'cache') { icone = 'nuvem'; texto = 'Conectando...'; }
  b.innerHTML = ic(icone) + `<span class="txt">${texto}</span>`;
  b.title = texto;
  b.setAttribute('aria-label', texto);
  b.classList.toggle('alerta', alerta);
}

function abrirConta() {
  const j = $('#janela-conta');
  const semNet = !navigator.onLine;
  j.innerHTML = `
    <h3>Conta</h3>
    <p>${dados.modo === 'demo' ? 'Modo demonstração (sem nuvem).' : 'Conectado como <b>' + esc(estado.usuario && estado.usuario.email) + '</b>'}</p>
    <p>${semNet
      ? 'Sem internet agora. Pode continuar usando: as mudanças ficam salvas no celular e vão para o computador quando a internet voltar.'
      : 'As fichas são as mesmas do computador. Cada um funciona sozinho e eles trocam as mudanças pela internet.'}</p>
    <div class="bts">
      <button class="bt bt-secundario" id="fechar-conta">Fechar</button>
      ${dados.modo === 'demo' ? '' : `<button class="bt bt-perigo" id="sair-conta">${ic('sair')}Sair da conta</button>`}
    </div>`;
  j.showModal();
  $('#fechar-conta', j).onclick = () => j.close();
  const sair = $('#sair-conta', j);
  if (sair) sair.onclick = async () => {
    if (estado.sinc === 'enviando' && !confirm('Ainda há mudanças sendo enviadas. Se sair agora, elas podem se perder. Sair mesmo assim?')) return;
    j.close();
    await dados.sair();
  };
}

// ------------------------------------------------------------------ fichário
function abrirFicha(original) {
  ficha = {
    original: original || null,
    tipo: original ? (original.Tipo || 'Relogio') : estado.aba,
    foto: original ? original.Foto || null : null,
    fotoNova: null, // { nome, base64 } ainda não enviada
    enviado: original ? !!(original.OrcamentoEnviado || original.Autorizado) : false,
    autorizado: original ? !!original.Autorizado : false,
    pronto: original ? !!original.Pronto : false,
    alterado: false,
  };
  const f = original || {};
  const t = TIPOS[ficha.tipo];
  const titulo = (original ? 'Fichário ' + numeroFicha(f.Numero) : 'Novo fichário') + ' · ' + (ficha.tipo === 'Joia' ? 'Joia' : 'Relógio');
  const sub = original ? 'Entrada em ' + dataBR(f.DataEntrada, true) : 'Preencha os dados e toque em "Aprovar fichário".';
  const seletor = (campo, sim, nao) => `
    <div class="seletor" data-campo="${campo}">
      <button type="button" data-v="1">${ic('check')}${sim}</button>
      <button type="button" data-v="0">${ic('check')}${nao}</button>
    </div>`;

  const tela = $('#tela-ficha');
  tela.innerHTML = `
    <div class="ficha-topo">
      <button class="voltar" id="f-voltar" aria-label="Voltar">${ic('voltar')}</button>
      <div><div class="ficha-titulo">${esc(titulo)}</div><div class="ficha-sub">${esc(sub)}</div></div>
    </div>
    <div class="ficha-corpo">
      <label class="rotulo" style="margin-top:0">Foto da peça</label>
      <button type="button" class="area-foto" id="f-foto"></button>
      <input type="file" accept="image/*" id="f-arquivo" hidden>
      <div class="acoes-foto">
        <button type="button" class="bt bt-secundario" id="f-escolher">${ic('camera')}Tirar ou escolher foto</button>
        <button type="button" class="bt bt-discreto" id="f-ajustar">${ic('recortar')}Ajustar</button>
        <button type="button" class="bt bt-perigo" id="f-remover">${ic('lixeira')}Remover</button>
      </div>

      <label class="rotulo" for="f-cliente">Nome do cliente *</label>
      <input class="campo" id="f-cliente" autocomplete="off" value="${esc(f.Cliente)}">
      <div class="duas">
        <div><label class="rotulo" for="f-telefone">Telefone</label>
          <input class="campo" id="f-telefone" type="tel" inputmode="tel" placeholder="(00) 00000-0000" value="${esc(f.Telefone)}"></div>
        <div><label class="rotulo" for="f-orcamento">Orçamento (R$)</label>
          <input class="campo" id="f-orcamento" inputmode="decimal" placeholder="0,00" value="${f.Orcamento > 0 ? numero2.format(f.Orcamento) : ''}"></div>
      </div>
      <div class="contato" id="f-contato"></div>
      <label class="rotulo" for="f-modelo">Modelo ${ficha.tipo === 'Joia' ? 'da joia' : 'do relógio'} *</label>
      <input class="campo" id="f-modelo" autocomplete="off" value="${esc(f.Modelo)}">
      <label class="rotulo" for="f-caract">Características da peça</label>
      <textarea class="campo" id="f-caract">${esc(f.Caracteristicas)}</textarea>
      <label class="rotulo" for="f-servico">Serviço que será realizado</label>
      <textarea class="campo" id="f-servico">${esc(f.Servico)}</textarea>

      <div class="secao">SITUAÇÃO DO SERVIÇO</div>
      <label class="rotulo">Orçamento enviado ao cliente?</label>${seletor('enviado', 'Enviado', 'Não enviado')}
      <label class="rotulo">Autorizado pelo cliente?</label>${seletor('autorizado', 'Autorizado', 'Não autorizado')}
      <label class="rotulo">Está pronto?</label>${seletor('pronto', 'Pronto', 'Em conserto')}

      ${original ? `<div class="entrega">
        ${f.Entregue
          ? `<span class="entregue-info">${ic('caixa')}Entregue em ${esc(dataBR(f.DataEntrega, true))}</span>
             <button type="button" class="bt bt-discreto" id="f-desfazer">${ic('desfazer')}Desfazer entrega</button>`
          : `<button type="button" class="bt bt-verde" id="f-entregar">${ic('caixa')}Confirmar entrega (dar baixa)</button>`}
        <button type="button" class="bt bt-perigo" id="f-excluir">${ic('lixeira')}Excluir</button>
      </div>` : ''}
    </div>
    <div class="ficha-base">
      <button type="button" class="bt bt-secundario" id="f-cancelar">${ic('xis')}Cancelar</button>
      <button type="button" class="bt bt-primario" id="f-aprovar">${ic('check')}Aprovar fichário</button>
    </div>`;
  tela.hidden = false;
  document.body.style.overflow = 'hidden';
  history.pushState({ ficha: true }, '');

  desenharFoto();
  desenharSeletores();
  desenharContato();

  tela.querySelectorAll('input, textarea').forEach((el) => el.addEventListener('input', () => { ficha.alterado = true; }));
  $('#f-telefone').addEventListener('change', (e) => { e.target.value = formatarTelefone(e.target.value); desenharContato(); });
  $('#f-telefone').addEventListener('input', desenharContato);
  $('#f-orcamento').addEventListener('change', (e) => { const v = lerValor(e.target.value); if (e.target.value.trim() && !isNaN(v)) e.target.value = numero2.format(v); });
  $('#f-foto').onclick = () => $('#f-arquivo').click();
  $('#f-escolher').onclick = () => $('#f-arquivo').click();
  $('#f-arquivo').onchange = escolherFoto;
  $('#f-ajustar').onclick = ajustarFotoAtual;
  $('#f-remover').onclick = () => { ficha.foto = null; ficha.fotoNova = null; ficha.alterado = true; desenharFoto(); };
  tela.querySelectorAll('.seletor button').forEach((b) => b.onclick = () => {
    const campo = b.parentElement.dataset.campo, v = b.dataset.v === '1';
    ficha[campo] = v;
    if (campo === 'autorizado' && v) ficha.enviado = true;       // autorizar = orçamento já foi enviado
    if (campo === 'enviado' && !v) ficha.autorizado = false;     // sem envio, não há autorização
    ficha.alterado = true;
    desenharSeletores();
  });
  $('#f-voltar').onclick = () => fecharFicha();
  $('#f-cancelar').onclick = () => fecharFicha();
  $('#f-aprovar').onclick = aprovar;
  if ($('#f-entregar')) $('#f-entregar').onclick = confirmarEntrega;
  if ($('#f-desfazer')) $('#f-desfazer').onclick = desfazerEntrega;
  if ($('#f-excluir')) $('#f-excluir').onclick = excluir;
  $('.ficha-corpo').scrollTop = 0;
}

function desenharSeletores() {
  document.querySelectorAll('#tela-ficha .seletor').forEach((s) => {
    const v = ficha[s.dataset.campo];
    s.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.v === '1') === v)));
  });
}

function desenharContato() {
  const d = digitos($('#f-telefone').value);
  const box = $('#f-contato');
  if (d.length < 8) { box.innerHTML = ''; return; }
  const zap = d.length >= 10 ? '55' + d : d;
  box.innerHTML = `<a href="tel:${d}">${ic('telefone')}Ligar</a><a href="https://wa.me/${zap}" target="_blank" rel="noopener">${ic('mensagem')}WhatsApp</a>`;
}

async function desenharFoto() {
  const area = $('#f-foto');
  $('#f-remover').hidden = !ficha.foto;
  $('#f-ajustar').hidden = !ficha.foto;
  $('#f-escolher').innerHTML = ic('camera') + (ficha.foto ? 'Trocar foto' : 'Tirar ou escolher foto');
  const vazia = `<span class="vazia">${ic(TIPOS[ficha.tipo].icone)}Toque para tirar ou escolher uma foto</span>`;
  if (!ficha.foto) { area.innerHTML = vazia; return; }
  const url = ficha.fotoNova ? 'data:image/jpeg;base64,' + ficha.fotoNova.base64 : await dados.lerFoto(ficha.foto);
  area.innerHTML = url ? `<img src="${url}" alt="Foto da peça">` : `<span class="vazia">${ic('nuvem')}Foto ainda não baixada (sem internet)</span>`;
}

const nomeFoto = () => { const d = new Date(); return `${d.getFullYear()}${dois(d.getMonth() + 1)}${dois(d.getDate())}_${dois(d.getHours())}${dois(d.getMinutes())}${dois(d.getSeconds())}_${novoId().slice(0, 6)}.jpg`; };

const carregarImagem = (url) => new Promise((ok, falha) => { const i = new Image(); i.onload = () => ok(i); i.onerror = falha; i.src = url; });

async function escolherFoto(e) {
  const arquivo = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!arquivo) return;
  const url = URL.createObjectURL(arquivo);
  try {
    const img = await carregarImagem(url);
    await usarRecorte(img);
  } catch (err) {
    console.error(err);
    alert('Não foi possível abrir essa imagem.');
  } finally { URL.revokeObjectURL(url); }
}

/** Reabre a foto atual no ajuste. */
async function ajustarFotoAtual() {
  const url = ficha.fotoNova ? 'data:image/jpeg;base64,' + ficha.fotoNova.base64 : await dados.lerFoto(ficha.foto);
  if (!url) { alert('A foto ainda não foi baixada (sem internet).'); return; }
  await usarRecorte(await carregarImagem(url));
}

async function usarRecorte(img) {
  const base64 = await abrirRecorte(img);
  if (!base64) return; // cancelou
  const nome = nomeFoto();
  ficha.foto = nome;
  ficha.fotoNova = { nome, base64 };
  ficha.alterado = true;
  desenharFoto();
}

// ------------------------------------------------------------------ ajuste da foto (recorte no formato do cartão, 5:4)
const PROPORCAO = 5 / 4, SAIDA_L = 1000, SAIDA_A = 800;

/** Mostra a tela de ajuste. Devolve a foto recortada (JPEG base64) ou null se cancelar. */
function abrirRecorte(imgOriginal) {
  // reduz uma vez (fotos de celular são enormes e deixariam o arrastar lento)
  const lim = 2200;
  const e0 = Math.min(1, lim / Math.max(imgOriginal.naturalWidth, imgOriginal.naturalHeight));
  const fonte = document.createElement('canvas');
  fonte.width = Math.max(1, Math.round(imgOriginal.naturalWidth * e0));
  fonte.height = Math.max(1, Math.round(imgOriginal.naturalHeight * e0));
  fonte.getContext('2d').drawImage(imgOriginal, 0, 0, fonte.width, fonte.height);

  return new Promise((resolver) => {
    const tela = document.createElement('div');
    tela.className = 'recorte';
    tela.innerHTML = `
      <div class="recorte-topo">
        <div class="ficha-titulo">Ajustar foto</div>
        <div class="ficha-sub">Arraste para posicionar. Aproxime com dois dedos ou com a barra.</div>
      </div>
      <div class="recorte-meio">
        <div class="recorte-area"><canvas></canvas><div class="grade-tercos"></div></div>
        <div class="recorte-controles">
          <button type="button" class="bt bt-secundario r-girar" aria-label="Girar">${ic('girar')}Girar</button>
          <span class="r-menos">${ic('menos')}</span>
          <input type="range" class="r-zoom" min="0" max="1000" value="0" aria-label="Aproximar">
          <span class="r-mais">${ic('mais')}</span>
        </div>
        <button type="button" class="bt bt-discreto r-inteira">Mostrar a foto inteira</button>
      </div>
      <div class="ficha-base">
        <button type="button" class="bt bt-secundario r-cancelar">${ic('xis')}Cancelar</button>
        <button type="button" class="bt bt-primario r-usar">${ic('check')}Usar foto</button>
      </div>`;
    document.body.append(tela);

    const area = tela.querySelector('.recorte-area');
    const canvas = tela.querySelector('canvas');
    const g = canvas.getContext('2d');
    const zoomEl = tela.querySelector('.r-zoom');
    let giro = 0;          // 0..3 (x 90°)
    let zoom = 1;          // 1 = preenche a moldura
    let dx = 0, dy = 0;    // deslocamento do centro, em fração da largura da moldura
    const ZMAX = 5;

    const dimGirada = () => (giro % 2 ? [fonte.height, fonte.width] : [fonte.width, fonte.height]);
    const escalaCobrir = (W, H) => { const [w, h] = dimGirada(); return Math.max(W / w, H / h); };
    const zMin = () => { const [w, h] = dimGirada(); return Math.min(PROPORCAO / (w / h), (w / h) / PROPORCAO, 1); };

    function limitar() {
      zoom = Math.min(ZMAX, Math.max(zMin(), zoom));
      const W = 1, H = 1 / PROPORCAO;                 // moldura em unidades de largura
      const s = escalaCobrir(W, H) * zoom;
      const [w, h] = dimGirada();
      const folgaX = Math.abs(w * s - W) / 2, folgaY = Math.abs(h * s - H) / 2;
      dx = Math.min(folgaX, Math.max(-folgaX, dx));
      dy = Math.min(folgaY, Math.max(-folgaY, dy));
    }

    function desenhar(ctx, W, H) {
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);
      const s = escalaCobrir(W, H) * zoom;
      ctx.translate(W / 2 + dx * W, H / 2 + dy * W);
      ctx.rotate(giro * Math.PI / 2);
      ctx.scale(s, s);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(fonte, -fonte.width / 2, -fonte.height / 2);
      ctx.restore();
    }

    function atualizar() {
      limitar();
      const r = area.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      desenhar(g, W, H);
      const zm = zMin();
      zoomEl.value = String(Math.round(1000 * Math.log(zoom / zm) / Math.log(ZMAX / zm)));
    }

    // arrastar e pinçar
    const toques = new Map();
    let pinca = null;
    area.addEventListener('pointerdown', (ev) => { area.setPointerCapture(ev.pointerId); toques.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); pinca = null; });
    area.addEventListener('pointermove', (ev) => {
      if (!toques.has(ev.pointerId)) return;
      const antes = toques.get(ev.pointerId);
      toques.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      const larg = area.getBoundingClientRect().width;
      if (toques.size === 1) {
        dx += (ev.clientX - antes.x) / larg;
        dy += (ev.clientY - antes.y) / larg;
      } else if (toques.size === 2) {
        const [a, b] = [...toques.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinca) zoom *= dist / pinca;
        pinca = dist;
      }
      atualizar();
    });
    const soltar = (ev) => { toques.delete(ev.pointerId); pinca = null; };
    area.addEventListener('pointerup', soltar);
    area.addEventListener('pointercancel', soltar);
    area.addEventListener('wheel', (ev) => { ev.preventDefault(); zoom *= ev.deltaY < 0 ? 1.1 : 1 / 1.1; atualizar(); }, { passive: false });

    zoomEl.addEventListener('input', () => {
      const zm = zMin();
      zoom = zm * Math.pow(ZMAX / zm, Number(zoomEl.value) / 1000);
      atualizar();
    });
    tela.querySelector('.r-girar').onclick = () => { giro = (giro + 1) % 4; zoom = 1; dx = dy = 0; atualizar(); };
    tela.querySelector('.r-inteira').onclick = () => { zoom = zMin(); dx = dy = 0; atualizar(); };

    const fechar = (resultado) => { window.removeEventListener('resize', atualizar); tela.remove(); resolver(resultado); };
    tela.querySelector('.r-cancelar').onclick = () => fechar(null);
    tela.querySelector('.r-usar').onclick = () => {
      const c = document.createElement('canvas');
      c.width = SAIDA_L; c.height = SAIDA_A;
      desenhar(c.getContext('2d'), SAIDA_L, SAIDA_A);
      let b64 = '';
      for (const q of [0.85, 0.72, 0.6]) {
        b64 = c.toDataURL('image/jpeg', q).split(',')[1];
        if (b64.length < 930000) break;
      }
      fechar(b64);
    };
    window.addEventListener('resize', atualizar);
    requestAnimationFrame(atualizar);
  });
}

function fecharFicha(pelaNavegacao) {
  if (!ficha) return;
  if (ficha.alterado && !confirm('Descartar as alterações deste fichário?')) {
    if (pelaNavegacao) history.pushState({ ficha: true }, '');
    return;
  }
  ficha = null;
  $('#tela-ficha').hidden = true;
  $('#tela-ficha').innerHTML = '';
  document.body.style.overflow = '';
  if (!pelaNavegacao && history.state && history.state.ficha) history.back();
}

/** Confere e monta a ficha com o que está na tela. Retorna null (e avisa) se faltar algo. */
function lerCampos() {
  const cliente = $('#f-cliente').value.trim(), modelo = $('#f-modelo').value.trim();
  if (!cliente) { alert('Informe o nome do cliente.'); $('#f-cliente').focus(); return null; }
  if (!modelo) { alert(`Informe o modelo ${ficha.tipo === 'Joia' ? 'da joia' : 'do relógio'}.`); $('#f-modelo').focus(); return null; }
  const valor = lerValor($('#f-orcamento').value);
  if (isNaN(valor)) { alert('O orçamento não é um valor válido. Use, por exemplo: 350,00'); $('#f-orcamento').focus(); return null; }

  const antes = ficha.original || {};
  const agora = agoraLocal();
  const f = {
    ...antes,
    Tipo: ficha.tipo,
    Cliente: cliente,
    Telefone: formatarTelefone($('#f-telefone').value),
    Modelo: modelo,
    Caracteristicas: $('#f-caract').value.trim(),
    Servico: $('#f-servico').value.trim(),
    Orcamento: valor,
    OrcamentoEnviado: ficha.enviado,
    Autorizado: ficha.autorizado,
    Pronto: ficha.pronto,
    Foto: ficha.foto,
    DataAlteracao: agora,
  };
  if (!ficha.original) {
    f.Id = novoId();
    f.Numero = estado.fichas.reduce((m, x) => Math.max(m, x.Numero || 0), 0) + 1;
    f.DataEntrada = agora;
    f.Entregue = false;
    f.Excluido = false;
  }
  if (f.OrcamentoEnviado && !antes.OrcamentoEnviado) f.DataOrcamentoEnviado = agora;
  if (!f.OrcamentoEnviado) f.DataOrcamentoEnviado = null;
  delete f.Servidor;
  delete f.Pendente;
  return f;
}

function gravar(f) {
  if (ficha.fotoNova && f.Foto === ficha.fotoNova.nome) dados.salvarFoto(ficha.fotoNova.nome, ficha.fotoNova.base64);
  dados.salvarFicha(f);
  ficha.alterado = false;
  fecharFicha();
}

function aprovar() {
  const f = lerCampos();
  if (f) gravar(f);
}

function confirmarEntrega() {
  const f = lerCampos();
  if (!f) return;
  if (!f.Pronto && !confirm('Esta peça não está marcada como pronta.\nDeseja entregar mesmo assim?')) return;
  if (!confirm(`Confirmar a entrega para ${f.Cliente}?\n\n${ficha.tipo === 'Joia' ? 'Joia' : 'Relógio'}: ${f.Modelo}${f.Orcamento > 0 ? '\nOrçamento: ' + moeda.format(f.Orcamento) : ''}\n\nA ficha sai dos serviços em aberto e fica guardada em "Entregues".`)) return;
  f.Entregue = true;
  f.Pronto = true;
  f.DataEntrega = agoraLocal();
  gravar(f);
}

function desfazerEntrega() {
  if (!confirm('Voltar esta ficha para os serviços em aberto?\nUse isso se a entrega foi marcada por engano.')) return;
  const f = lerCampos();
  if (!f) return;
  f.Entregue = false;
  f.DataEntrega = null;
  gravar(f);
}

function excluir() {
  const o = ficha.original;
  if (!confirm(`Excluir definitivamente a ficha ${numeroFicha(o.Numero)} de ${o.Cliente}?\n\nEla NÃO vai para o histórico. Para registrar a retirada, use "Confirmar entrega".`)) return;
  const f = { ...o, Excluido: true, DataAlteracao: agoraLocal() };
  delete f.Servidor;
  ficha.fotoNova = null;
  gravar(f);
}

// ------------------------------------------------------------------ funcionar sem internet
function registrarServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch((e) => console.warn('service worker', e));
  }
}

iniciar();
