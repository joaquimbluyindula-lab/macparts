// ── NÚMERO WHATSAPP DO DONO (alterar aqui) ──
const WA_NUMBER = '244900000000';

// ── DADOS DOS PRODUTOS ──
const PRODUTOS = {
  'placa-mae': {
    nome: 'Placa-mãe MacBook Pro',
    variantes: [
      { nome: 'MacBook Pro 13"', spec: 'Chip M1 — 2020 / 2021', preco: '185.000 Kz', stock: true },
      { nome: 'MacBook Pro 14"', spec: 'Chip M2 Pro — 2023', preco: '310.000 Kz', stock: true },
      { nome: 'MacBook Pro 16"', spec: 'Chip M2 Max — 2023', preco: '430.000 Kz', stock: false },
      { nome: 'MacBook Pro 13"', spec: 'Intel Core i5 — 2019', preco: '120.000 Kz', stock: true },
      { nome: 'MacBook Pro 16"', spec: 'Intel Core i9 — 2019', preco: '195.000 Kz', stock: false },
      { nome: 'MacBook Pro 14"', spec: 'Chip M3 Pro — 2024', preco: '480.000 Kz', stock: false },
    ]
  },
  'bateria': {
    nome: 'Bateria MacBook / iPhone',
    variantes: [
      { nome: 'MacBook Air M1', spec: 'A2337 — 49.9Wh', preco: '29.000 Kz', stock: true },
      { nome: 'MacBook Pro 13" M1', spec: 'A2338 — 58.2Wh', preco: '35.000 Kz', stock: true },
      { nome: 'MacBook Pro 14" M2', spec: 'A2442 — 69.6Wh', preco: '42.000 Kz', stock: true },
      { nome: 'iPhone 14 Pro', spec: 'A2650 — 3200mAh', preco: '19.000 Kz', stock: true },
      { nome: 'iPhone 13', spec: 'A2482 — 3227mAh', preco: '16.000 Kz', stock: true },
      { nome: 'iPhone 12', spec: 'A2403 — 2815mAh', preco: '14.000 Kz', stock: false },
    ]
  },
  'ecra': {
    nome: 'Ecrã / Display',
    variantes: [
      { nome: 'iPhone 14 Pro', spec: 'OLED Super Retina — 6.1"', preco: '95.000 Kz', stock: false },
      { nome: 'iPhone 13', spec: 'OLED Super Retina — 6.1"', preco: '75.000 Kz', stock: false },
      { nome: 'iPhone 12', spec: 'OLED Super Retina — 6.1"', preco: '55.000 Kz', stock: true },
      { nome: 'iPad Pro 11"', spec: 'Liquid Retina — 11"', preco: '120.000 Kz', stock: false },
      { nome: 'MacBook Air 13" M1', spec: 'Retina IPS — 13.3"', preco: '180.000 Kz', stock: false },
      { nome: 'MacBook Pro 14"', spec: 'Liquid Retina XDR — 14.2"', preco: '260.000 Kz', stock: false },
    ]
  },
  'teclado': {
    nome: 'Teclado MacBook',
    variantes: [
      { nome: 'MacBook Air M1/M2', spec: 'Completo — PT / EN', preco: '38.000 Kz', stock: true },
      { nome: 'MacBook Pro 13"', spec: 'Completo Magic — PT', preco: '45.000 Kz', stock: true },
      { nome: 'MacBook Pro 14/16"', spec: 'Completo Touch ID — PT', preco: '60.000 Kz', stock: true },
      { nome: 'Teclas avulsas', spec: 'Compatíveis — todos modelos', preco: '3.500 Kz', stock: true },
    ]
  },
  'camera': {
    nome: 'Módulo de Câmera',
    variantes: [
      { nome: 'iPhone 14 Pro — Traseira', spec: 'Sistema triplo 48MP', preco: '55.000 Kz', stock: false },
      { nome: 'iPhone 14 Pro — Frontal', spec: 'TrueDepth 12MP', preco: '28.000 Kz', stock: false },
      { nome: 'iPhone 13 — Traseira', spec: 'Dupla 12MP', preco: '38.000 Kz', stock: false },
      { nome: 'MacBook — FaceTime HD', spec: '1080p — M1/M2', preco: '22.000 Kz', stock: true },
    ]
  },
  'carregadores': {
    nome: 'Carregadores & Cabos',
    variantes: [
      { nome: 'MagSafe 140W', spec: 'USB-C — MacBook Pro M2', preco: '28.000 Kz', stock: true },
      { nome: 'MagSafe 67W', spec: 'USB-C — MacBook Air M2', preco: '22.000 Kz', stock: true },
      { nome: 'Cabo USB-C 2m', spec: 'Carga rápida certificado', preco: '8.500 Kz', stock: true },
      { nome: 'Cabo Lightning 1m', spec: 'MFi certificado — Apple', preco: '6.000 Kz', stock: true },
      { nome: 'Adaptador USB-C/A', spec: 'Multi-porta — original', preco: '16.000 Kz', stock: true },
    ]
  },
  'caixas': {
    nome: 'Caixas & Chassis',
    variantes: [
      { nome: 'iPhone 14 Pro', spec: 'Titânio — preto / prata', preco: '65.000 Kz', stock: false },
      { nome: 'iPhone 13', spec: 'Alumínio — várias cores', preco: '45.000 Kz', stock: false },
      { nome: 'iPhone 12', spec: 'Alumínio — várias cores', preco: '35.000 Kz', stock: true },
      { nome: 'iPad Pro 11"', spec: 'Alumínio — prateado', preco: '85.000 Kz', stock: false },
    ]
  },
  'ssd-ram': {
    nome: 'SSD & RAM Mac',
    variantes: [
      { nome: 'SSD NVMe 512GB', spec: 'iMac / Mac Pro — Gen4', preco: '45.000 Kz', stock: true },
      { nome: 'SSD NVMe 1TB', spec: 'iMac / Mac Pro — Gen4', preco: '72.000 Kz', stock: true },
      { nome: 'SSD NVMe 2TB', spec: 'Mac Pro — Gen4', preco: '130.000 Kz', stock: false },
      { nome: 'RAM 16GB DDR4', spec: 'iMac 2019/2020', preco: '38.000 Kz', stock: true },
      { nome: 'RAM 32GB DDR4', spec: 'iMac 2019/2020', preco: '68.000 Kz', stock: true },
    ]
  }
};

// ── DADOS POR MODELO ──
const MODELO_PECAS = {
  'MacBook Air': [
    { nome: 'Bateria MacBook Air M1', preco: '29.000 Kz', stock: true, produto: 'Bateria MacBook Air M1' },
    { nome: 'Teclado MacBook Air M1/M2', preco: '38.000 Kz', stock: true, produto: 'Teclado MacBook Air M1/M2' },
    { nome: 'Ecrã MacBook Air 13" M1', preco: '180.000 Kz', stock: false, produto: 'Ecrã MacBook Air 13" M1' },
    { nome: 'Carregador MagSafe 67W', preco: '22.000 Kz', stock: true, produto: 'Carregador MagSafe 67W' },
  ],
  'MacBook Pro': [
    { nome: 'Placa-mãe MacBook Pro 14" M2', preco: '310.000 Kz', stock: true, produto: 'Placa-mãe MacBook Pro 14" M2 Pro' },
    { nome: 'Bateria MacBook Pro 13" M1', preco: '35.000 Kz', stock: true, produto: 'Bateria MacBook Pro 13" M1' },
    { nome: 'Teclado MacBook Pro 14/16"', preco: '60.000 Kz', stock: true, produto: 'Teclado MacBook Pro 14/16"' },
    { nome: 'Ecrã MacBook Pro 14" XDR', preco: '260.000 Kz', stock: false, produto: 'Ecrã MacBook Pro 14" Liquid Retina XDR' },
    { nome: 'Carregador MagSafe 140W', preco: '28.000 Kz', stock: true, produto: 'Carregador MagSafe 140W' },
  ],
  'iMac': [
    { nome: 'SSD NVMe 512GB iMac', preco: '45.000 Kz', stock: true, produto: 'SSD NVMe 512GB iMac' },
    { nome: 'RAM 16GB DDR4 iMac', preco: '38.000 Kz', stock: true, produto: 'RAM 16GB DDR4 iMac' },
    { nome: 'RAM 32GB DDR4 iMac', preco: '68.000 Kz', stock: true, produto: 'RAM 32GB DDR4 iMac' },
  ],
  'Mac mini': [
    { nome: 'SSD NVMe 512GB', preco: '45.000 Kz', stock: true, produto: 'SSD NVMe 512GB Mac mini' },
    { nome: 'Cabo USB-C 2m', preco: '8.500 Kz', stock: true, produto: 'Cabo USB-C 2m' },
  ],
  'Mac Pro': [
    { nome: 'SSD NVMe 2TB Mac Pro', preco: '130.000 Kz', stock: false, produto: 'SSD NVMe 2TB Mac Pro' },
    { nome: 'RAM 32GB DDR4', preco: '68.000 Kz', stock: true, produto: 'RAM 32GB DDR4' },
  ],
  'iPhone': [
    { nome: 'Bateria iPhone 14 Pro', preco: '19.000 Kz', stock: true, produto: 'Bateria iPhone 14 Pro' },
    { nome: 'Ecrã iPhone 14 Pro OLED', preco: '95.000 Kz', stock: false, produto: 'Ecrã iPhone 14 Pro OLED' },
    { nome: 'Câmera iPhone 13 Traseira', preco: '38.000 Kz', stock: false, produto: 'Módulo câmera iPhone 13' },
    { nome: 'Caixa iPhone 12', preco: '35.000 Kz', stock: true, produto: 'Caixa iPhone 12' },
    { nome: 'Cabo Lightning 1m MFi', preco: '6.000 Kz', stock: true, produto: 'Cabo Lightning 1m MFi' },
  ],
  'iPad': [
    { nome: 'Ecrã iPad Pro 11"', preco: '120.000 Kz', stock: false, produto: 'Ecrã iPad Pro 11" Liquid Retina' },
    { nome: 'Caixa iPad Pro 11"', preco: '85.000 Kz', stock: false, produto: 'Caixa iPad Pro 11"' },
  ],
  'Apple Watch': [
    { nome: 'Consultar peças Watch', preco: 'Sob consulta', stock: false, produto: 'Peças Apple Watch' },
  ]
};

// ── UTILITÁRIOS ──
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}
function closeOnBackdrop(e, id) {
  if (e.target === document.getElementById(id)) closeModal(id);
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    ['modalVariants', 'modalOrcamento', 'modalServico'].forEach(closeModal);
  }
});

// ── MODAL VARIANTES ──
function openVariants(prodId) {
  const prod = PRODUTOS[prodId];
  if (!prod) return;
  document.getElementById('variantsEyebrow').textContent = 'Catálogo de peças';
  document.getElementById('variantsTitle').textContent = prod.nome;
  const grid = document.getElementById('variantsGrid');
  grid.innerHTML = prod.variantes.map(v => `
    <div class="variant-card">
      <div class="variant-photo">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="24" height="24">
          <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
          <circle cx="12" cy="13" r="4"/>
        </svg>
      </div>
      <div class="product-tag ${v.stock ? 'stock' : ''}">${v.stock ? 'Em stock' : 'Sob encomenda'}</div>
      <div class="variant-name">${v.nome}</div>
      <div class="variant-spec">${v.spec}</div>
      <div class="variant-price">${v.preco}</div>
      <button class="btn-variant-consult" onclick="openOrcamento('${v.nome} — ${v.spec} (${v.preco})')">Consultar</button>
    </div>
  `).join('');
  openModal('modalVariants');
}

// ── MODAL ORÇAMENTO ──
function openOrcamento(produto) {
  const box = document.getElementById('prefillBox');
  const txt = document.getElementById('prefillText');
  if (produto) {
    txt.textContent = produto;
    box.style.display = 'flex';
  } else {
    box.style.display = 'none';
  }
  closeModal('modalVariants');
  openModal('modalOrcamento');
}

function enviarOrcamentoWA() {
  const nome = document.getElementById('oNome').value.trim();
  const tel = document.getElementById('oTel').value.trim();
  const dispositivo = document.getElementById('oDispositivo').value;
  const descricao = document.getElementById('oDescricao').value.trim();
  const produto = document.getElementById('prefillText').textContent;

  if (!nome || !tel) {
    alert('Por favor preenche o nome e o telemóvel.');
    return;
  }

  let msg = '🛒 *Pedido de orçamento — MacParts*\n\n';
  if (produto) msg += `*Produto:* ${produto}\n`;
  if (dispositivo) msg += `*Dispositivo:* ${dispositivo}\n`;
  if (descricao) msg += `\n*Detalhes:*\n${descricao}\n`;
  msg += `\n*Nome:* ${nome}\n*Tel:* ${tel}`;

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  closeModal('modalOrcamento');
}

// ── MODAL SERVIÇO ──
function openServico(servico) {
  document.getElementById('servicoTitle').textContent = servico;
  document.getElementById('sNome').value = '';
  document.getElementById('sTel').value = '';
  document.getElementById('sSerial').value = '';
  document.getElementById('sProblema').value = '';
  document.getElementById('sDispositivo').selectedIndex = 0;
  openModal('modalServico');
}

function enviarServicoWA() {
  const nome = document.getElementById('sNome').value.trim();
  const tel = document.getElementById('sTel').value.trim();
  const dispositivo = document.getElementById('sDispositivo').value;
  const serial = document.getElementById('sSerial').value.trim();
  const problema = document.getElementById('sProblema').value.trim();
  const servico = document.getElementById('servicoTitle').textContent;

  if (!nome || !tel) {
    alert('Por favor preenche o nome e o telemóvel.');
    return;
  }
  if (!problema) {
    alert('Por favor descreve o problema.');
    return;
  }

  let msg = `🔧 *Pedido de assistência — MacParts*\n\n`;
  msg += `*Serviço:* ${servico}\n`;
  if (dispositivo) msg += `*Dispositivo:* ${dispositivo}\n`;
  if (serial) msg += `*Nº de série:* ${serial}\n`;
  msg += `\n*Problema:*\n${problema}\n`;
  msg += `\n*Nome:* ${nome}\n*Tel:* ${tel}`;

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  closeModal('modalServico');
}

// ── FILTRO POR MODELO ──
function filterByModel(modelo, el) {
  document.querySelectorAll('.model-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');

  const pecas = MODELO_PECAS[modelo] || [];
  const container = document.getElementById('modelResults');
  const title = document.getElementById('modelResultsTitle');
  const count = document.getElementById('modelResultsCount');
  const grid = document.getElementById('modelResultsGrid');

  title.textContent = `Peças para ${modelo}`;
  count.textContent = `${pecas.length} peça${pecas.length !== 1 ? 's' : ''} disponível${pecas.length !== 1 ? 'is' : ''}`;

  grid.innerHTML = '';
  pecas.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.cursor = 'default';

    const photo = document.createElement('div');
    photo.className = 'product-photo';

    const placeholder = document.createElement('div');
    placeholder.className = 'product-photo-placeholder';
    placeholder.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28">
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
      <span>foto do produto</span>
    `;
    photo.appendChild(placeholder);

    const tag = document.createElement('span');
    tag.className = `product-tag ${p.stock ? 'stock' : ''}`;
    tag.textContent = p.stock ? 'Em stock' : 'Sob encomenda';

    const titleEl = document.createElement('h3');
    titleEl.textContent = p.nome;

    const price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = p.preco;

    const button = document.createElement('button');
    button.className = 'btn-card';
    button.textContent = 'Consultar';
    button.addEventListener('click', () => openOrcamento(p.produto));

    card.append(photo, tag, titleEl, price, button);
    grid.appendChild(card);
  });

  container.classList.add('visible');
  container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}