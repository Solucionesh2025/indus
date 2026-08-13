/* =========================================================
   ESTRUCTURAS METÁLICAS CHRISTIAN — SCRIPT PRINCIPAL
   ========================================================= */

(function () {
  'use strict';

  /* =======================================================
     CONFIGURACIÓN GENERAL — MODIFICABLE POR EL PROPIETARIO
     ======================================================= */

  // Número de WhatsApp de la empresa (formato internacional, sin "+" ni espacios)
  const WHATSAPP_NUMBER = '51999999999';

  // RUC de la empresa (opcional). Si lo completas, aparecerá en el
  // encabezado del comprobante en PDF, igual que en la boleta física.
  // Déjalo como cadena vacía '' si prefieres no mostrarlo.
  const RUC_EMPRESA = '10428991279';

  // Dirección de la empresa (opcional). Aparece debajo del RUC en el
  // comprobante, igual que en la boleta física.
  const EMPRESA_DIRECCION = '';

  // ================================
  // POLÍTICA DE ADELANTO
  // Porcentaje del monto total que se solicita como adelanto para
  // iniciar la fabricación del proyecto. El saldo se cancela contra
  // la entrega. Cambia este número si la política de la empresa varía.
  // ================================
  const ADELANTO_PORCENTAJE = 50;

  // ================================
  // CONFIGURACIÓN DE PRECIOS (S/ por m² o por metro lineal según el producto)
  // Reemplazar estos valores de ejemplo por los precios reales de la empresa.
  // ================================
  const precios = {
    // Puertas
    puertaMetalica: 180,
    puertaGalvanizada: 210,
    puertaPlegable: 250,
    puertaPersonalizada: 260,
    // Portones
    portonMetalico: 220,
    portonGalvanizado: 260,
    portonCorredizo: 290,
    portonAbatible: 270,
    // Barandas (precio por metro lineal)
    barandaMetalica: 120,
    barandaGalvanizada: 140,
    barandaEscalera: 130,
    barandaBalcon: 125,
    // Cortinas
    cortinaMetalica: 200,
    cortinaGalvanizada: 230,
    // Ventanas
    ventanaMetalica: 160,
    ventanaProteccion: 190,
    ventanaPersonalizada: 210,
    // Protectores
    protectorVentana: 110,
    protectorPuerta: 130,
    rejaSeguridad: 140,
    // Techos
    techoParabolico: 170,
    techoCaidaAgua: 150,
    estructuraTecho: 180,
    // Otros (precio por metro lineal para cercos)
    cercoMetalico: 115,
    estructuraPersonalizada: 200,
    trabajoEspecial: 200
  };

  /* =======================================================
     CATÁLOGO DE PRODUCTOS
     ======================================================= */
  const productos = [
    // PUERTAS
    { key: 'puertaMetalica', nombre: 'Puerta metálica', cat: 'puertas', icon: 'icon-puerta', unidad: 'm²', calc: 'area',
      desc: 'Puerta de plancha de fierro, robusta y resistente, ideal para exteriores e interiores.' },
    { key: 'puertaGalvanizada', nombre: 'Puerta galvanizada', cat: 'puertas', icon: 'icon-puerta', unidad: 'm²', calc: 'area',
      desc: 'Fabricada en plancha galvanizada, con alta resistencia a la corrosión y la intemperie.' },
    { key: 'puertaPlegable', nombre: 'Puerta plegable', cat: 'puertas', icon: 'icon-puerta', unidad: 'm²', calc: 'area',
      desc: 'Sistema plegable de fácil operación, ideal para espacios con circulación reducida.' },
    { key: 'puertaPersonalizada', nombre: 'Puerta personalizada', cat: 'puertas', icon: 'icon-puerta', unidad: 'm²', calc: 'area',
      desc: 'Diseño a medida según el estilo, material y acabado que necesites para tu proyecto.' },

    // PORTONES
    { key: 'portonMetalico', nombre: 'Portón metálico', cat: 'portones', icon: 'icon-porton', unidad: 'm²', calc: 'area',
      desc: 'Portón de fierro de alta resistencia, ideal para cocheras, negocios e industrias.' },
    { key: 'portonGalvanizado', nombre: 'Portón galvanizado', cat: 'portones', icon: 'icon-porton', unidad: 'm²', calc: 'area',
      desc: 'Portón galvanizado con mayor protección contra el óxido y la humedad.' },
    { key: 'portonCorredizo', nombre: 'Portón corredizo', cat: 'portones', icon: 'icon-porton', unidad: 'm²', calc: 'area',
      desc: 'Sistema corredizo sobre rieles, ideal para accesos vehiculares amplios.' },
    { key: 'portonAbatible', nombre: 'Portón abatible', cat: 'portones', icon: 'icon-porton', unidad: 'm²', calc: 'area',
      desc: 'Apertura tradicional de dos hojas, resistente y de bajo mantenimiento.' },

    // BARANDAS
    { key: 'barandaMetalica', nombre: 'Baranda metálica', cat: 'barandas', icon: 'icon-baranda', unidad: 'm lineal', calc: 'lineal',
      desc: 'Baranda de fierro para exteriores e interiores, con diseño resistente y elegante.' },
    { key: 'barandaGalvanizada', nombre: 'Baranda galvanizada', cat: 'barandas', icon: 'icon-baranda', unidad: 'm lineal', calc: 'lineal',
      desc: 'Baranda galvanizada de mayor duración frente a la intemperie.' },
    { key: 'barandaEscalera', nombre: 'Baranda para escaleras', cat: 'barandas', icon: 'icon-baranda', unidad: 'm lineal', calc: 'lineal',
      desc: 'Diseñada para brindar seguridad y estilo en escaleras interiores y exteriores.' },
    { key: 'barandaBalcon', nombre: 'Baranda para balcones', cat: 'barandas', icon: 'icon-baranda', unidad: 'm lineal', calc: 'lineal',
      desc: 'Protección segura y estética para balcones y terrazas.' },

    // CORTINAS
    { key: 'cortinaMetalica', nombre: 'Cortina enrollable metálica', cat: 'cortinas', icon: 'icon-cortina', unidad: 'm²', calc: 'area',
      desc: 'Sistema enrollable de seguridad para negocios, ideal para cierres rápidos.' },
    { key: 'cortinaGalvanizada', nombre: 'Cortina enrollable galvanizada', cat: 'cortinas', icon: 'icon-cortina', unidad: 'm²', calc: 'area',
      desc: 'Mayor resistencia a la corrosión, ideal para exteriores expuestos.' },

    // VENTANAS
    { key: 'ventanaMetalica', nombre: 'Ventana metálica', cat: 'ventanas', icon: 'icon-ventana', unidad: 'm²', calc: 'area',
      desc: 'Estructura metálica para ventanas, resistente y de acabado prolijo.' },
    { key: 'ventanaProteccion', nombre: 'Ventana con protección', cat: 'ventanas', icon: 'icon-ventana', unidad: 'm²', calc: 'area',
      desc: 'Ventana metálica con reja de seguridad integrada.' },
    { key: 'ventanaPersonalizada', nombre: 'Ventana personalizada', cat: 'ventanas', icon: 'icon-ventana', unidad: 'm²', calc: 'area',
      desc: 'Diseño a medida según las dimensiones y estilo de tu fachada.' },

    // PROTECTORES
    { key: 'protectorVentana', nombre: 'Protector para ventana', cat: 'protectores', icon: 'icon-protector', unidad: 'm²', calc: 'area',
      desc: 'Rejas de seguridad para ventanas con diseño personalizado.' },
    { key: 'protectorPuerta', nombre: 'Protector para puerta', cat: 'protectores', icon: 'icon-protector', unidad: 'm²', calc: 'area',
      desc: 'Refuerzo de seguridad adicional para puertas de acceso.' },
    { key: 'rejaSeguridad', nombre: 'Rejas de seguridad', cat: 'protectores', icon: 'icon-protector', unidad: 'm²', calc: 'area',
      desc: 'Rejas resistentes para proteger accesos, patios y ambientes.' },

    // TECHOS
    { key: 'techoParabolico', nombre: 'Techo parabólico', cat: 'techos', icon: 'icon-techo', unidad: 'm²', calc: 'area',
      desc: 'Cobertura curva en policarbonato o calamina sobre estructura metálica.' },
    { key: 'techoCaidaAgua', nombre: 'Techo con caída de agua', cat: 'techos', icon: 'icon-techo', unidad: 'm²', calc: 'area',
      desc: 'Diseño inclinado para una correcta evacuación pluvial.' },
    { key: 'estructuraTecho', nombre: 'Estructura metálica para techo', cat: 'techos', icon: 'icon-techo', unidad: 'm²', calc: 'area',
      desc: 'Armazón metálico resistente como base para distintos tipos de cobertura.' },

    // OTROS
    { key: 'cercoMetalico', nombre: 'Cerco metálico', cat: 'otros', icon: 'icon-otros', unidad: 'm lineal', calc: 'lineal',
      desc: 'Cercos de fierro para delimitar y proteger patios, terrenos y azoteas.' },
    { key: 'estructuraPersonalizada', nombre: 'Estructura personalizada', cat: 'otros', icon: 'icon-otros', unidad: 'm²', calc: 'area',
      desc: 'Fabricación de estructuras metálicas según el requerimiento del proyecto.' },
    { key: 'trabajoEspecial', nombre: 'Trabajo especial', cat: 'otros', icon: 'icon-otros', unidad: 'm²', calc: 'area',
      desc: 'Trabajos de soldadura y fabricación metálica fuera de catálogo estándar.' }
  ];

  const productMap = Object.fromEntries(productos.map(p => [p.key, p]));

  /* =======================================================
     UTILIDADES
     ======================================================= */
  function formatSoles(n) {
    return 'S/ ' + n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  /* =======================================================
     RENDER — CATÁLOGO DE PRODUCTOS
     ======================================================= */
  const productGrid = document.getElementById('productGrid');

  function renderProducts(filter) {
    productGrid.innerHTML = '';
    const list = filter === 'todos' ? productos : productos.filter(p => p.cat === filter);

    list.forEach((p, i) => {
      const card = el('div', 'product-card');
      card.style.animationDelay = (i * 0.03) + 's';
      card.innerHTML = `
        <div class="product-card-icon"><svg viewBox="0 0 64 64"><use href="#${p.icon}"/></svg></div>
        <h3>${p.nombre}</h3>
        <p>${p.desc}</p>
        <div class="product-card-price">
          <span>Precio referencial</span>
          <strong>${formatSoles(precios[p.key])} / ${p.unidad}</strong>
        </div>
        <div class="product-card-actions">
          <button class="btn btn-mini-outline btn-details" data-key="${p.key}">Ver detalles</button>
          <button class="btn btn-accent btn-calc" data-key="${p.key}">Calcular precio</button>
        </div>
      `;
      productGrid.appendChild(card);
    });
  }

  document.getElementById('catTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    document.querySelectorAll('#catTabs .cat-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.cat);
  });

  productGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-key]');
    if (!btn) return;
    const key = btn.dataset.key;

    if (btn.classList.contains('btn-details')) {
      const p = productMap[key];
      alert(
        p.nombre + '\n\n' + p.desc +
        '\n\nPrecio referencial: ' + formatSoles(precios[key]) + ' / ' + p.unidad +
        '\n\nEl precio final puede variar según diseño, material, espesor, acabado, accesorios e instalación.'
      );
      return;
    }

    if (btn.classList.contains('btn-calc')) {
      document.getElementById('qProduct').value = key;
      document.getElementById('qProduct').dispatchEvent(new Event('change'));
      document.getElementById('cotizador').scrollIntoView({ behavior: 'smooth' });
    }
  });

  renderProducts('todos');

  /* =======================================================
     COTIZADOR
     ======================================================= */
  const qProduct = document.getElementById('qProduct');
  const calcTypeRow = document.getElementById('calcTypeRow');
  const calcTypeSeg = document.getElementById('calcTypeSeg');
  const widthRow = document.getElementById('widthRow');
  const heightRow = document.getElementById('heightRow');
  const lengthRow = document.getElementById('lengthRow');
  const qWidth = document.getElementById('qWidth');
  const qHeight = document.getElementById('qHeight');
  const qLength = document.getElementById('qLength');
  const quoteForm = document.getElementById('quoteForm');
  const quoteError = document.getElementById('quoteError');
  const quoteResult = document.getElementById('quoteResult');
  const dimPreview = document.getElementById('dimPreview');
  const dimShape = document.getElementById('dimShape');
  const dimWidthLabel = document.getElementById('dimWidthLabel');
  const dimHeightLabel = document.getElementById('dimHeightLabel');

  let currentCalc = 'area'; // 'area' | 'lineal'
  let lastQuote = null;

  // Productos con cálculo flexible (m² o metro lineal)
  const FLEXIBLE = ['cercoMetalico', 'estructuraPersonalizada', 'trabajoEspecial', 'barandaMetalica', 'barandaGalvanizada', 'barandaEscalera', 'barandaBalcon'];

  function updateFormMode() {
    const key = qProduct.value;
    if (!key) { calcTypeRow.hidden = true; return; }
    const p = productMap[key];

    if (FLEXIBLE.includes(key)) {
      calcTypeRow.hidden = false;
    } else {
      calcTypeRow.hidden = true;
      currentCalc = p.calc;
      calcTypeSeg.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.calc === currentCalc));
    }
    applyCalcMode();
  }

  function applyCalcMode() {
    if (currentCalc === 'lineal') {
      widthRow.hidden = true;
      heightRow.hidden = true;
      lengthRow.hidden = false;
      dimPreview.style.display = 'none';
    } else {
      widthRow.hidden = false;
      heightRow.hidden = false;
      lengthRow.hidden = true;
      dimPreview.style.display = 'block';
    }
  }

  calcTypeSeg.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    calcTypeSeg.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCalc = btn.dataset.calc;
    applyCalcMode();
  });

  qProduct.addEventListener('change', updateFormMode);

  // Vista previa de dimensiones (dibujo tipo plano técnico)
  function updateDimPreview() {
    const w = parseFloat(qWidth.value);
    const h = parseFloat(qHeight.value);
    dimWidthLabel.textContent = (isFinite(w) && w > 0) ? w.toFixed(2) + ' m' : '— m';
    dimHeightLabel.textContent = (isFinite(h) && h > 0) ? h.toFixed(2) + ' m' : '— m';

    // Ajustar proporción del rectángulo de forma orientativa (máx/min limitados)
    const ratio = (isFinite(w) && isFinite(h) && w > 0 && h > 0) ? Math.max(0.4, Math.min(2.4, w / h)) : 180 / 110;
    let rw = 180, rh = 110;
    if (ratio > 180 / 110) { rw = 180; rh = 180 / ratio; }
    else { rh = 110; rw = 110 * ratio; }
    const x = 40 + (180 - rw) / 2;
    const y = 20 + (110 - rh) / 2;
    dimShape.setAttribute('width', rw.toFixed(1));
    dimShape.setAttribute('height', rh.toFixed(1));
    dimShape.setAttribute('x', x.toFixed(1));
    dimShape.setAttribute('y', y.toFixed(1));
  }
  qWidth.addEventListener('input', updateDimPreview);
  qHeight.addEventListener('input', updateDimPreview);
  updateDimPreview();

  function showQuoteError(msg) {
    quoteError.textContent = msg;
    quoteError.hidden = false;
  }
  function hideQuoteError() {
    quoteError.hidden = true;
  }

  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    hideQuoteError();

    const key = qProduct.value;
    if (!key) { showQuoteError('Por favor selecciona un producto.'); return; }
    const p = productMap[key];

    let area = 0, medidaTexto = '', unidadCalc = '';

    if (currentCalc === 'lineal') {
      const len = parseFloat(qLength.value);
      if (!isFinite(len) || len <= 0) { showQuoteError('Ingresa una longitud válida, mayor a 0.'); return; }
      area = len;
      medidaTexto = len.toFixed(2) + ' m lineales';
      unidadCalc = 'm lineal';
    } else {
      const w = parseFloat(qWidth.value);
      const h = parseFloat(qHeight.value);
      if (!isFinite(w) || w <= 0 || !isFinite(h) || h <= 0) {
        showQuoteError('Ingresa medidas válidas de ancho y alto, mayores a 0.');
        return;
      }
      area = w * h;
      medidaTexto = w.toFixed(2) + ' m × ' + h.toFixed(2) + ' m';
      unidadCalc = 'm²';
    }

    const unitPrice = precios[key];
    const total = area * unitPrice;
    const advance = total * (ADELANTO_PORCENTAJE / 100);
    const balance = total - advance;

    document.getElementById('rProduct').textContent = p.nombre;
    document.getElementById('rMeasure').textContent = medidaTexto;
    document.getElementById('rArea').textContent = area.toFixed(2) + ' ' + unidadCalc;
    document.getElementById('rUnitPrice').textContent = formatSoles(unitPrice) + ' / ' + unidadCalc;
    document.getElementById('rTotal').textContent = formatSoles(total);
    document.getElementById('rAdvanceLabel').textContent = 'Adelanto para iniciar obra (' + ADELANTO_PORCENTAJE + '%)';
    document.getElementById('rAdvance').textContent = formatSoles(advance);
    document.getElementById('rBalance').textContent = formatSoles(balance);
    document.getElementById('rPolicyText').textContent =
      'Política de la empresa: para iniciar la fabricación se solicita un adelanto del ' + ADELANTO_PORCENTAJE +
      '% del monto total. El saldo restante se cancela contra la entrega del proyecto.';

    lastQuote = {
      producto: p.nombre, medida: medidaTexto, area: area.toFixed(2) + ' ' + unidadCalc,
      unitPrice: formatSoles(unitPrice), total: formatSoles(total),
      advance: formatSoles(advance), balance: formatSoles(balance)
    };

    quoteResult.hidden = false;
    quoteResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('btnNewQuote').addEventListener('click', () => {
    quoteForm.reset();
    quoteResult.hidden = true;
    calcTypeRow.hidden = true;
    currentCalc = 'area';
    applyCalcMode();
    updateDimPreview();
    quoteForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  function buildWhatsappMessage() {
    if (!lastQuote) return 'Hola, Estructuras Metálicas Christian. Quiero solicitar una cotización.';
    return (
      'Hola, Estructuras Metálicas Christian. Quiero solicitar una cotización.\n\n' +
      'Producto: ' + lastQuote.producto + '\n' +
      'Medidas: ' + lastQuote.medida + '\n' +
      'Área/Longitud: ' + lastQuote.area + '\n' +
      'Precio referencial: ' + lastQuote.total + '\n' +
      'Adelanto para iniciar obra (' + ADELANTO_PORCENTAJE + '%): ' + lastQuote.advance + '\n' +
      'Saldo contra entrega: ' + lastQuote.balance + '\n\n' +
      'Quisiera obtener una cotización personalizada.'
    );
  }

  function openWhatsapp(message) {
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank', 'noopener');
  }

  document.getElementById('btnWhatsapp').addEventListener('click', () => openWhatsapp(buildWhatsappMessage()));
  document.getElementById('btnRequestQuote').addEventListener('click', () => {
    document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
    if (lastQuote) {
      document.getElementById('cProduct').value = lastQuote.producto;
      document.getElementById('cMeasure').value = lastQuote.medida;
      document.getElementById('cMessage').value = 'Cotización estimada: ' + lastQuote.total +
        ' (adelanto del ' + ADELANTO_PORCENTAJE + '%: ' + lastQuote.advance + '). Deseo confirmar los detalles de mi proyecto.';
    }
  });

  // Botón flotante de WhatsApp — mensaje general
  document.getElementById('whatsappFloat').href =
    'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hola, Estructuras Metálicas Christian. Quiero más información sobre sus productos.');

  /* =======================================================
     GALERÍA (fotos reales si están configuradas, si no
     se usa la ilustración tipo plano técnico como respaldo)
     ======================================================= */
  const galeriaItems = [
    // Para usar una foto real, agrega la propiedad "img" con la ruta
    // del archivo (ej. 'img/puertas/puerta-01.jpg'). Si la omites o
    // la dejas en null, se muestra el ícono de línea automáticamente.
    { cat: 'puertas', icon: 'icon-puerta', img: null, titulo: 'Puerta metálica — acabado mate', nota: 'Proyecto residencial' },
    { cat: 'puertas', icon: 'icon-puerta', img: null, titulo: 'Puerta galvanizada de ingreso', nota: 'Proyecto residencial' },
    { cat: 'portones', icon: 'icon-porton', img: null, titulo: 'Portón corredizo industrial', nota: 'Proyecto industrial' },
    { cat: 'portones', icon: 'icon-porton', img: null, titulo: 'Portón abatible de dos hojas', nota: 'Proyecto residencial' },
    { cat: 'barandas', icon: 'icon-baranda', img: null, titulo: 'Baranda de escalera interior', nota: 'Proyecto residencial' },
    { cat: 'barandas', icon: 'icon-baranda', img: null, titulo: 'Baranda de balcón', nota: 'Proyecto residencial' },
    { cat: 'cortinas', icon: 'icon-cortina', img: null, titulo: 'Cortina enrollable para local', nota: 'Proyecto comercial' },
    { cat: 'ventanas', icon: 'icon-ventana', img: null, titulo: 'Ventana metálica con protección', nota: 'Proyecto residencial' },
    { cat: 'techos', icon: 'icon-techo', img: null, titulo: 'Techo parabólico de policarbonato', nota: 'Proyecto residencial' },
    { cat: 'techos', icon: 'icon-techo', img: null, titulo: 'Estructura de techo con caída de agua', nota: 'Proyecto industrial' },
    { cat: 'protectores', icon: 'icon-protector', img: null, titulo: 'Rejas de seguridad a medida', nota: 'Proyecto residencial' },
    { cat: 'portones', icon: 'icon-porton', img: null, titulo: 'Portón metálico para cochera', nota: 'Proyecto residencial' }
  ];

  const galleryGrid = document.getElementById('galleryGrid');

  function gShapeSvg(icon) {
    return `<svg viewBox="0 0 64 64"><rect x="0" y="0" width="64" height="64" class="g-shape-fill"/><g class="g-shape"><use href="#${icon}" x="0" y="0" width="64" height="64"/></g></svg>`;
  }

  // Devuelve la foto real si existe, o el ícono de línea como respaldo.
  function galleryVisual(g, sizeAttrs) {
    if (g.img) {
      return `<img src="${g.img}" alt="${g.titulo}" loading="lazy" ${sizeAttrs || ''}>`;
    }
    return gShapeSvg(g.icon);
  }

  function renderGallery(filter) {
    galleryGrid.innerHTML = '';
    const list = filter === 'todos' ? galeriaItems : galeriaItems.filter(g => g.cat === filter);
    list.forEach((g, i) => {
      const item = el('div', 'gallery-item');
      item.style.animationDelay = (i * 0.03) + 's';
      item.innerHTML = galleryVisual(g) + `<div class="gallery-caption">${g.titulo}<small>${g.nota}</small></div>`;
      item.addEventListener('click', () => openGalleryModal(g));
      galleryGrid.appendChild(item);
    });
  }

  document.getElementById('galTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    document.querySelectorAll('#galTabs .cat-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.cat);
  });

  renderGallery('todos');

  const galleryModal = document.getElementById('galleryModal');
  const modalVisual = document.getElementById('modalVisual');
  const modalCaption = document.getElementById('modalCaption');

  function openGalleryModal(g) {
    modalVisual.innerHTML = galleryVisual(g);
    modalCaption.textContent = g.titulo + ' — ' + g.nota;
    galleryModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeGalleryModal() {
    galleryModal.hidden = true;
    document.body.style.overflow = '';
  }
  galleryModal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeGalleryModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeGalleryModal(); });

  /* =======================================================
     FORMULARIO DE CONTACTO + PAGO + COMPROBANTE (checkout)
     ======================================================= */
  const contactForm = document.getElementById('contactForm');
  const contactError = document.getElementById('contactError');
  const paymentPanel = document.getElementById('paymentPanel');
  const receiptPanel = document.getElementById('receiptPanel');
  const paymentGrid = document.getElementById('paymentGrid');
  const receiptPreview = document.getElementById('receiptPreview');
  const checkoutSteps = document.querySelectorAll('#checkoutSteps .checkout-step');

  let contactData = null;   // datos del formulario de contacto
  let selectedPayment = null;
  let currentReceipt = null; // datos ya armados del comprobante

  function setCheckoutStep(step) {
    checkoutSteps.forEach(s => {
      const n = parseInt(s.dataset.step, 10);
      s.classList.toggle('active', n === step);
      s.classList.toggle('done', n < step);
    });
  }

  function generarNumeroComprobante() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const rand = String(Math.floor(Math.random() * 900) + 100);
    return 'COT-' + y + m + d + '-' + rand;
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactError.hidden = true;

    const nombre = document.getElementById('cName').value.trim();
    const telefono = document.getElementById('cPhone').value.trim();
    const correo = document.getElementById('cEmail').value.trim();
    const producto = document.getElementById('cProduct').value;
    const medidas = document.getElementById('cMeasure').value.trim();
    const mensaje = document.getElementById('cMessage').value.trim();

    if (!nombre || !telefono) {
      contactError.textContent = 'Por favor completa al menos tu nombre y teléfono.';
      contactError.hidden = false;
      return;
    }
    if (!/^[0-9+\s-]{6,}$/.test(telefono)) {
      contactError.textContent = 'Ingresa un número de teléfono válido.';
      contactError.hidden = false;
      return;
    }

    contactData = { nombre, telefono, correo, producto, medidas, mensaje };

    // Avanzar al paso 2: método de pago
    contactForm.hidden = true;
    paymentPanel.hidden = false;
    setCheckoutStep(2);
    paymentPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('btnBackToForm').addEventListener('click', () => {
    paymentPanel.hidden = true;
    contactForm.hidden = false;
    setCheckoutStep(1);
  });

  paymentGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.payment-option');
    if (!btn) return;
    selectedPayment = btn.dataset.method;

    // Construir los datos del comprobante combinando el formulario
    // y la última cotización calculada (si el cliente usó el cotizador).
    const num = generarNumeroComprobante();
    const fecha = new Date().toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' });

    currentReceipt = {
      numero: num,
      fecha: fecha,
      cliente: contactData.nombre,
      telefono: contactData.telefono,
      correo: contactData.correo,
      mensaje: contactData.mensaje,
      metodoPago: selectedPayment,
      producto: lastQuote ? lastQuote.producto : (contactData.producto || 'Por definir'),
      medida: lastQuote ? lastQuote.medida : (contactData.medidas || '—'),
      area: lastQuote ? lastQuote.area : null,
      unitPrice: lastQuote ? lastQuote.unitPrice : null,
      total: lastQuote ? lastQuote.total : null,
      advance: lastQuote ? lastQuote.advance : null,
      balance: lastQuote ? lastQuote.balance : null
    };

    renderReceiptPreview(currentReceipt);

    paymentPanel.hidden = true;
    receiptPanel.hidden = false;
    setCheckoutStep(3);
    receiptPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  function renderReceiptPreview(r) {
    const montoHtml = r.total
      ? `<div class="qr-row"><span>Área / Longitud</span><strong>${r.area}</strong></div>
         <div class="qr-row"><span>Precio por unidad</span><strong>${r.unitPrice}</strong></div>
         <div class="qr-total"><span>TOTAL ESTIMADO</span><strong>${r.total}</strong></div>
         <div class="qr-policy">
           <div class="qr-row"><span>Adelanto para iniciar obra (${ADELANTO_PORCENTAJE}%)</span><strong>${r.advance}</strong></div>
           <div class="qr-row"><span>Saldo contra entrega</span><strong>${r.balance}</strong></div>
           <p class="qr-policy-text">Política de la empresa: para iniciar la fabricación se solicita un adelanto del ${ADELANTO_PORCENTAJE}% del monto total. El saldo restante se cancela contra la entrega del proyecto.</p>
         </div>`
      : `<p class="qr-note" style="margin-top:14px;">Aún no se ha calculado un monto con el cotizador. Uno de nuestros asesores te confirmará el precio final y el adelanto correspondiente (${ADELANTO_PORCENTAJE}% del total, según política de la empresa).</p>`;

    receiptPreview.innerHTML = `
      <div class="receipt-head">
        <div class="receipt-brand-wrap" style="display:flex; align-items:center; gap:12px;">
          <img src="img/logo.png" alt="Logo">
          <div class="receipt-brand">
            <strong>ESTRUCTURAS METÁLICAS CHRISTIAN</strong>
            <span>FABRICAMOS TUS IDEAS EN METAL${RUC_EMPRESA ? ' · RUC ' + RUC_EMPRESA : ''}</span>
          </div>
        </div>
        <div class="receipt-meta">
          N° ${r.numero}<br>${r.fecha}
        </div>
      </div>

      <div class="receipt-section-title">Cliente</div>
      <div class="qr-row"><span>Nombre</span><strong>${r.cliente}</strong></div>
      <div class="qr-row"><span>Teléfono</span><strong>${r.telefono}</strong></div>
      ${r.correo ? `<div class="qr-row"><span>Correo</span><strong>${r.correo}</strong></div>` : ''}

      <div class="receipt-section-title">Proyecto</div>
      <div class="qr-row"><span>Producto</span><strong>${r.producto}</strong></div>
      <div class="qr-row"><span>Medidas</span><strong>${r.medida}</strong></div>
      ${montoHtml}

      <div class="receipt-section-title">Pago</div>
      <div class="qr-row"><span>Método seleccionado</span><strong>${r.metodoPago}</strong></div>
    `;
  }

  /* ---------- Generar PDF con jsPDF ---------- */
  function buildReceiptPdf(r) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const marginX = 48;
    const contentW = pageW - marginX * 2;
    let y = 50;

    /* ---------- Encabezado estilo boleta clásica ---------- */
    const boxW = 190;
    const boxX = pageW - marginX - boxW;

    // Logo + datos de la empresa (izquierda)
    try {
      doc.addImage(document.querySelector('.receipt-head img') || logoImg, 'PNG', marginX, y, 40, 40);
    } catch (err) { /* si la imagen no carga aún, se omite sin romper el PDF */ }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(11, 26, 43);
    doc.text('ESTRUCTURAS METÁLICAS CHRISTIAN', marginX + 50, y + 12);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(120, 130, 140);
    doc.text('Fabricamos tus ideas en metal', marginX + 50, y + 25);
    if (EMPRESA_DIRECCION) doc.text(EMPRESA_DIRECCION, marginX + 50, y + 36);

    // Recuadro superior: R.U.C.
    if (RUC_EMPRESA) {
      doc.setDrawColor(11, 26, 43);
      doc.setLineWidth(0.8);
      doc.rect(boxX, y, boxW, 20);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(11, 26, 43);
      doc.text('R.U.C.  ' + RUC_EMPRESA, boxX + boxW / 2, y + 13.5, { align: 'center' });
      y += 20;
    }

    // Recuadro inferior: tipo de documento + correlativo + fecha
    const docBoxH = 46;
    doc.setDrawColor(245, 183, 0);
    doc.setLineWidth(1.1);
    doc.rect(boxX, y, boxW, docBoxH);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(11, 26, 43);
    doc.text('COMPROBANTE DE', boxX + boxW / 2, y + 14, { align: 'center' });
    doc.text('COTIZACIÓN', boxX + boxW / 2, y + 24, { align: 'center' });
    doc.setDrawColor(230, 230, 230);
    doc.line(boxX + 4, y + 29, boxX + boxW - 4, y + 29);
    doc.setFont('courier', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(90, 100, 110);
    doc.text(r.numero, boxX + boxW / 2, y + 39, { align: 'center' });

    y = Math.max(y + docBoxH, 50 + 46) + 18;

    /* ---------- Datos del cliente ---------- */
    doc.setDrawColor(210, 215, 220);
    doc.setLineWidth(0.7);
    doc.line(marginX, y, pageW - marginX, y);
    y += 18;

    function fieldLine(label, value) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(90, 100, 110);
      doc.text(label, marginX, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(20, 30, 40);
      doc.text(String(value || '—'), marginX + 62, y);
    }

    fieldLine('SEÑORES:', r.cliente);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(90, 100, 110);
    let labelX = pageW - marginX - 150;
    doc.text('FECHA:', labelX, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(20, 30, 40);
    doc.text(r.fecha, labelX + doc.getTextWidth('FECHA:') + 6, y);
    y += 16;

    fieldLine('TELÉFONO:', r.telefono);
    if (r.correo) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(90, 100, 110);
      doc.text('CORREO:', labelX, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(20, 30, 40);
      doc.text(String(r.correo), labelX + doc.getTextWidth('CORREO:') + 6, y);
    }
    y += 20;

    /* ---------- Tabla CANT / PRODUCTO / P.UNIT / TOTAL ---------- */
    const colCant = 62, colUnit = 90, colTotal = 90;
    const colProd = contentW - colCant - colUnit - colTotal;
    const xCant = marginX, xProd = xCant + colCant, xUnit = xProd + colProd, xTotal = xUnit + colUnit;
    const rowH = r.total ? 40 : 30;
    const headH = 22;

    doc.setDrawColor(11, 26, 43);
    doc.setLineWidth(0.8);
    doc.setFillColor(11, 26, 43);
    doc.rect(marginX, y, contentW, headH, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text('CANT.', xCant + colCant / 2, y + 14, { align: 'center' });
    doc.text('PRODUCTO', xProd + 10, y + 14);
    doc.text('P. UNIT.', xUnit + colUnit / 2, y + 14, { align: 'center' });
    doc.text('TOTAL', xTotal + colTotal / 2, y + 14, { align: 'center' });
    y += headH;

    doc.setDrawColor(210, 215, 220);
    doc.setLineWidth(0.6);
    doc.rect(marginX, y, contentW, rowH); // contorno de la fila
    doc.line(xProd, y, xProd, y + rowH);
    doc.line(xUnit, y, xUnit, y + rowH);
    doc.line(xTotal, y, xTotal, y + rowH);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 30, 40);
    doc.text(r.area || '1', xCant + colCant / 2, y + rowH / 2 + 3, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.text(r.producto, xProd + 10, y + (r.total ? 17 : rowH / 2 + 3));
    if (r.total) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(120, 130, 140);
      doc.text('Medidas: ' + r.medida, xProd + 10, y + 30);
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 30, 40);
    doc.text(r.unitPrice || '—', xUnit + colUnit / 2, y + rowH / 2 + 3, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.text(r.total || 'Por confirmar', xTotal + colTotal / 2, y + rowH / 2 + 3, { align: 'center' });

    y += rowH + 4;

    /* ---------- Recuadro de total tipo "S/." ---------- */
    const totalBoxW = 150, totalBoxH = 26;
    doc.setDrawColor(11, 26, 43);
    doc.setLineWidth(0.8);
    doc.rect(pageW - marginX - totalBoxW, y, totalBoxW, totalBoxH);
    doc.line(pageW - marginX - totalBoxW + 40, y, pageW - marginX - totalBoxW + 40, y + totalBoxH);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(11, 26, 43);
    doc.text('S/.', pageW - marginX - totalBoxW + 20, y + totalBoxH / 2 + 3, { align: 'center' });
    doc.setFontSize(11);
    doc.text(r.total ? r.total.replace('S/', '').trim() : '—', pageW - marginX - totalBoxW + 95, y + totalBoxH / 2 + 3, { align: 'center' });
    y += totalBoxH + 26;

    /* ---------- Política de adelanto ---------- */
    if (r.total) {
      doc.setFillColor(255, 249, 230);
      doc.setDrawColor(245, 183, 0);
      doc.setLineWidth(1);
      doc.roundedRect(marginX, y, contentW, 66, 3, 3, 'FD');
      y += 18;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(150, 110, 0);
      doc.text('POLÍTICA DE ADELANTO', marginX + 12, y);
      y += 18;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(70, 80, 90);
      doc.text('Adelanto para iniciar obra (' + ADELANTO_PORCENTAJE + '%)', marginX + 12, y);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(20, 30, 40);
      doc.text(String(r.advance), pageW - marginX - 12, y, { align: 'right' });
      y += 17;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(70, 80, 90);
      doc.text('Saldo contra entrega', marginX + 12, y);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(20, 30, 40);
      doc.text(String(r.balance), pageW - marginX - 12, y, { align: 'right' });
      y += 30;
    } else {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9.5);
      doc.setTextColor(120, 130, 140);
      doc.text('Monto por confirmar con un asesor. El adelanto será el ' + ADELANTO_PORCENTAJE + '% del total, según política de la empresa.', marginX, y);
      y += 24;
    }

    /* ---------- Método de pago ---------- */
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(107, 184, 232);
    doc.text('MÉTODO DE PAGO', marginX, y);
    y += 16;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(70, 80, 90);
    doc.text('Seleccionado', marginX, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(20, 30, 40);
    doc.text(String(r.metodoPago), pageW - marginX, y, { align: 'right' });
    y += 24;

    /* ---------- Nota legal ---------- */
    doc.setDrawColor(220, 224, 228);
    doc.setLineWidth(0.6);
    doc.line(marginX, y, pageW - marginX, y);
    y += 20;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(140, 148, 156);
    const nota = 'Este documento es un comprobante referencial de cotización y no constituye una boleta o factura electrónica válida ante SUNAT. ' +
      'El comprobante tributario oficial se emitirá al momento de formalizar la compra. El precio final puede variar según diseño, material, ' +
      'espesor, acabado, accesorios, instalación y características específicas del proyecto.';
    const lines = doc.splitTextToSize(nota, contentW);
    doc.text(lines, marginX, y);

    return doc;
  }

  // Precargamos el logo como <img> para poder incrustarlo en el PDF
  const logoImg = new Image();
  logoImg.src = 'img/logo.png';

  document.getElementById('btnDownloadPdf').addEventListener('click', () => {
    if (!currentReceipt) return;
    const doc = buildReceiptPdf(currentReceipt);
    doc.save(currentReceipt.numero + '.pdf');
  });

  document.getElementById('btnPrintReceipt').addEventListener('click', () => {
    if (!currentReceipt) return;
    const doc = buildReceiptPdf(currentReceipt);
    const url = doc.output('bloburl');
    const win = window.open(url, '_blank');
    if (win) {
      win.addEventListener('load', () => { try { win.print(); } catch (err) {} });
    }
  });

  document.getElementById('btnConfirmWhatsapp').addEventListener('click', () => {
    if (!currentReceipt) return;
    const r = currentReceipt;
    let msg = 'Hola, Estructuras Metálicas Christian. Quiero confirmar mi solicitud de cotización.\n\n';
    msg += 'N° de referencia: ' + r.numero + '\n';
    msg += 'Nombre: ' + r.cliente + '\n';
    msg += 'Teléfono: ' + r.telefono + '\n';
    if (r.correo) msg += 'Correo: ' + r.correo + '\n';
    msg += 'Producto: ' + r.producto + '\n';
    msg += 'Medidas: ' + r.medida + '\n';
    if (r.total) {
      msg += 'Precio referencial: ' + r.total + '\n';
      msg += 'Adelanto para iniciar obra (' + ADELANTO_PORCENTAJE + '%): ' + r.advance + '\n';
      msg += 'Saldo contra entrega: ' + r.balance + '\n';
    }
    msg += 'Método de pago elegido: ' + r.metodoPago + '\n';
    if (r.mensaje) msg += 'Mensaje: ' + r.mensaje + '\n';
    openWhatsapp(msg);
  });

  document.getElementById('btnNewRequest').addEventListener('click', () => {
    contactForm.reset();
    contactData = null;
    selectedPayment = null;
    currentReceipt = null;
    receiptPanel.hidden = true;
    paymentPanel.hidden = true;
    contactForm.hidden = false;
    setCheckoutStep(1);
    contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* =======================================================
     NAV MÓVIL
     ======================================================= */
  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', () => {
    const open = siteHeader.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('.main-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      siteHeader.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* =======================================================
     SCROLL REVEAL
     ======================================================= */
  const revealTargets = document.querySelectorAll('.product-card, .feature-card, .process-step, .gallery-item');
  revealTargets.forEach(t => t.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(t => io.observe(t));

  // Reobservar elementos nuevos al cambiar filtros de catálogo / galería
  const reobserve = () => {
    document.querySelectorAll('.product-card, .gallery-item').forEach(t => {
      if (!t.classList.contains('reveal')) t.classList.add('reveal');
      io.observe(t);
      requestAnimationFrame(() => t.classList.add('is-visible'));
    });
  };
  document.getElementById('catTabs').addEventListener('click', reobserve);
  document.getElementById('galTabs').addEventListener('click', reobserve);

  /* =======================================================
     AÑO EN FOOTER
     ======================================================= */
  document.getElementById('year').textContent = new Date().getFullYear();

})();
