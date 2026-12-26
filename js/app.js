const SHEET_CSV_URL = 'https://sheetdb.io/api/v1/nw9zad3dgeu8d';
const CLAVE_CACHE_STOCK = "koa_stock_sheet_v1";
const INTERVALO_CACHE_STOCK = 5 * 60 * 1000;
const INTERVALO_REINTENTO_STOCK = 15000;

let productos = [
  {
    nombre: "CONO CROCANTE",
    precio: 1400,
    categoria: "Helados",
    descripcion: "Cobertura crocante",
    variantes: [
      { id: "cono-crocante", sabor: "Clásico", imagen: "img/cono-crocante.jpg", stock: 0, precio: 1400 }
    ]
  },
  {
    nombre: "CONO ECO",
    precio: 1600,
    categoria: "Helados",
    descripcion: "Cono clásico e irresistible",
    variantes: [
      { id: "cono-eco-chocolate-blanco", sabor: "Chocolate Blanco", imagen: "img/cono-eco-chocolate-blanco.jpg", stock: 0, precio: 1600 },
      { id: "cono-eco-chocolate-negro", sabor: "Chocolate Negro", imagen: "img/cono-eco-chocolate-negro.jpg", stock: 0, precio: 1600 }
    ]
  },
  {
    nombre: "PIÚ",
    precio: 1500,
    categoria: "Helados",
    descripcion: "Helado relleno cremoso",
    variantes: [
      { id: "piu-avellanas", sabor: "Avellanas", imagen: "img/piu-avellanas.jpg", stock: 0, precio: 1500 },
      { id: "piu-chocolate-negro", sabor: "Chocolate negro", imagen: "img/piu-dulce de leche.jpg", stock: 0, precio: 1600 },
      { id: "piu-chocolate-blanco", sabor: "Chocolate blanco", imagen: "img/piu-chocolate blanco.jpg", stock: 0, precio: 1600 }
    ]
  },
  {
    nombre: "BOMBÓN",
    precio: 600,
    categoria: "Helados",
    descripcion: "Cubierto de chocolate",
    variantes: [
      { id: "bombon", sabor: "Clásico", imagen: "img/bombon.jpg", stock: 0, precio: 600 }
    ]
  },
  {
    nombre: "PICO RICO",
    precio: 400,
    categoria: "Helados",
    descripcion: "Helado refrescante frutal",
    variantes: [
      { id: "pico-rico", sabor: "Clásico", imagen: "img/pico-rico.jpg", stock: 0, precio: 400 }
    ]
  },
  {
    nombre: "PICO RICO CREMA",
    precio: 500,
    categoria: "Helados",
    descripcion: "Helado con relleno de crema",
    variantes: [
      { id: "pico-rico-frutilla", sabor: "Frutilla", imagen: "img/pico-rico-fru.jpg", stock: 0, precio: 500 }
    ]
  },
  {
    nombre: "ACAPULCO AGUA",
    precio: 400,
    categoria: "Helados",
    descripcion: "Helado de agua liviano",
    variantes: [
      { id: "acapulco-agua-uva-frutilla", sabor: "Uva y Frutilla", imagen: "img/acapulco-agua-uva y frutilla.jpg", stock: 0, precio: 400 },
      { id: "acapulco-agua-uva-naranja", sabor: "Uva y Naranja", imagen: "img/acapulco-agua-uva y naranja.jpg", stock: 0, precio: 500 }
    ]
  },
  {
    nombre: "ACAPULCO CREMA",
    precio: 500,
    categoria: "Helados",
    descripcion: "Helado cremoso con sabores",
    variantes: [
      { id: "acapulco-crema-vainilla", sabor: "Vainilla", imagen: "img/acapulco-vainilla.jpg", stock: 0, precio: 500 },
      { id: "acapulco-crema-chocolate", sabor: "Chocolate", imagen: "img/acapulco-chocolate.jpg", stock: 0, precio: 500 },
      { id: "acapulco-crema-frutilla", sabor: "Frutilla", imagen: "img/acapulco-frutilla.jpg", stock: 0, precio: 500 },
      { id: "acapulco-crema-dulce-de-leche", sabor: "Dulce de leche", imagen: "img/acapulco-dulce de leche.jpg", stock: 0, precio: 500 }
    ]
  },
  {
    nombre: "COCA COLA",
    precio: 4500,
    categoria: "Bebidas",
    descripcion: "Bebida 2,25L fría",
    variantes: [
      { id: "coca-cola", sabor: "Original", imagen: "img/coca.jpg", stock: 0, precio: 4500 }
    ]
  },
  {
    nombre: "SPRITE",
    precio: 4500,
    categoria: "Bebidas",
    descripcion: "Refresco lima-limón",
    variantes: [
      { id: "sprite", sabor: "Original", imagen: "img/sprite.jpg", stock: 0, precio: 4500 }
    ]
  },
  {
    nombre: "MANAOS",
    precio: 2000,
    categoria: "Bebidas",
    descripcion: "Gaseosa económica",
    variantes: [
      { id: "manaos-naranja", sabor: "Naranja", imagen: "img/manaos-naranja.jpg", stock: 0, precio: 2000 },
      { id: "manaos-cola", sabor: "Cola", imagen: "img/manaos-cola.jpg", stock: 0, precio: 2000 },
      { id: "manaos-lima", sabor: "Lima", imagen: "img/manaos-lima.jpg", stock: 0, precio: 2000 },
      { id: "manaos-pomelo", sabor: "Pomelo", imagen: "img/manaos-pomelo.jpg", stock: 0, precio: 2000 }
    ]
  },
{
    nombre: "ACUARIUS",
    precio: 3200,
    categoria: "Bebidas",
    descripcion: "Agua Saborisada",
    variantes: [
      { id: "acuarius-pera", sabor: "Pera", imagen: "img/acuarius-pera.jpg", stock: 0, precio: 3200 },
    ]
  },

{
    nombre: "Cepita",
    precio: 2000,
    categoria: "Bebidas",
    descripcion: "Jugo de fruta",
    variantes: [
      { id: "cepita-naranja", sabor: "Naranja", imagen: "img/cepita-naranja.jpg", stock: 0, precio: 3200 },
    ]
  },

  {
    nombre: "Placer",
    precio: 3200,
    categoria: "Bebidas",
    descripcion: "Agua Saborisada",
    variantes: [
      { id: "placer-manzana", sabor: "Manzana", imagen: "img/placer-manzana.jpg", stock: 0, precio: 3200 },
    ]
  },

  {
    nombre: "MILLER",
    precio: 4000,
    categoria: "Bebidas",
    descripcion: "Cerveza rubia fría",
    variantes: [
      { id: "miller", sabor: "Original", imagen: "img/miller.jpg", stock: 0, precio: 4000 }
    ]
  },
  {
    nombre: "BRAHAMA",
    precio: 3500,
    categoria: "Bebidas",
    descripcion: "Cerveza suave",
    variantes: [
      { id: "brahama", sabor: "Original", imagen: "img/brahma.jpg", stock: 0, precio: 3500 }
    ]
  },

  {
    nombre: "MONSTER",
    precio: 3400,
    categoria: "Bebidas",
    descripcion: "Bebida energizante",
    variantes: [
      { id: "monster-negra", sabor: "Negra", imagen: "img/monster-negra.jpg", stock: 0, precio: 3400 }
    ]
  },
 {
    nombre: "SPEED",
    precio: 3400,
    categoria: "Bebidas",
    descripcion: "Bebida energizante",
    variantes: [
      { id: "speed-250ml", sabor: "Original", imagen: "img/speed250.jpg", stock: 0, precio: 3400 }
    ]
  },
  {
    nombre: "TERMIDOR",
    precio: 1900,
    categoria: "Bebidas",
    descripcion: "Vino espumante",
    variantes: [
      { id: "termidor", sabor: "Original", imagen: "img/termidor.jpg", stock: 0, precio: 1900 }
    ]
  },

  {
    nombre: "Federico de Alvear",
    precio: 7800,
    categoria: "Bebidas",
    descripcion: "Vino espumante",
    variantes: [
      { id: "federico-de-alvear", sabor: "Original", imagen: "img/federico-de-alvear.jpg", stock: 0, precio: 1900 }
    ]
  },

  {
    nombre: "ALMACEN",
    precio: 0,
    categoria: "Almacen",
    descripcion: "Snack dulce",
    variantes: [
      { id: "almacen", sabor: "General", imagen: "img/galletitas.jpg", stock: 0, precio: 0 }
    ]
  }
];

// Editá esta lista para elegir qué productos aparecen en "Productos destacados".
const PRODUCTOS_DESTACADOS = [
  "CONO ECO",
  "CONO CROCANTE",
  "COCA COLA",
  "Placer",
];

const CATEGORIAS_PROMO = [
  { id: "cine", nombre: "Cine en casa", descripcion: "Una pausa dulce para disfrutar tu peli.", imagen: "img/cine.jpg", banner: "img/banner cine.jpg" },
  { id: "verano", nombre: "Verano", descripcion: "Algo fresco para los días de calor.", imagen: "img/verano.jpg", banner: "img/banner verano.jpg" },
  { id: "navidad", nombre: "Navidad", descripcion: "Combos para compartir en las fiestas.", imagen: "img/navidad.jpg", banner: "img/banner navidad.jpg" }
];

const BANNERS_PROMO = [
  { categoria: "cine", titulo: "Plan de película", descripcion: "Combos para disfrutar en casa.", imagen: "img/banner cine.jpg" },
  { categoria: "cine", titulo: "Una noche especial", descripcion: "Elegí algo rico para compartir.", imagen: "img/banner cine.jpg" },
  { categoria: "cine", titulo: "Tu momento KOA", descripcion: "Encontrá tu próximo combo favorito.", imagen: "img/banner cine.jpg" },
  { categoria: "verano", titulo: "Sabores para el verano", descripcion: "Opciones frescas para tus días de sol.", imagen: "img/banner verano.jpg" },
  { categoria: "verano", titulo: "Hacé una pausa", descripcion: "Elegí tu combinación refrescante.", imagen: "img/banner verano.jpg" },
  { categoria: "verano", titulo: "Un plan bien fresco", descripcion: "Tus favoritos de KOA, juntos.", imagen: "img/banner verano.jpg" },
  { categoria: "navidad", titulo: "Compartí estas fiestas", descripcion: "Combos para disfrutar en familia.", imagen: "img/banner navidad.jpg" },
  { categoria: "navidad", titulo: "Un brindis con KOA", descripcion: "Descubrí algo rico para la mesa.", imagen: "img/banner navidad.jpg" },
  { categoria: "navidad", titulo: "Momentos para compartir", descripcion: "Elegí tus favoritos para Navidad.", imagen: "img/banner navidad.jpg" }
];

const COMBOS = [
  {
    id: "cine-para-dos",
    categoria: "cine",
    nombre: "Cine para dos",
    descripcion: "Para compartir",
    imagen: "img/combo-duo.jpg",
    precio: 0,
    stock: 0,
    incluye: [{ id: "Pochoclo", cantidad: 1 },{ id: "coca-cola 500ml", cantidad: 2 }, { id: "Palitos pep", cantidad: 1 }],
    extras: ["manaos-naranja", "acuarius-pera", "pico-rico"],
    publicado: true,
    orden: 1
  },
 
  {
    id: "verano-refrescante",
    categoria: "verano",
    nombre: "Verano refrescante",
    descripcion: "Helados y bebida",
    imagen: "img/combo-verano.jpg",
    precio: 3000,
    stock: 0,
    incluye: [{ id: "coca-cola 2.25L", cantidad: 1 }, { id: "Cono Eco", cantidad: 2 }],
    extras: ["coca-cola", "acuarius-pera", "pico-rico"],
    publicado: true,
    orden: 1
  },

  {
    id: "combo-skyy",
    categoria: "navidad",
    nombre: "COMBO SKYY",
    descripcion: "Bebida refrescante ",
    imagen: "img/combo skyy.jpg",
    precio: 8700,
    stock: 0,
    incluye: [{ id: "Skyy Apricot ", cantidad: 1 }, { id: "Cepita de Naranja", cantidad: 2 }],
     extras: ["speed-250ml", "coca-cola", "sprite"],
    publicado: true,
    orden: 1
  },
  {
    id: "combo-fernet",
    categoria: "navidad",
    nombre: "COMBO FERNET",
    descripcion: "Bebida refrescante ",
    imagen: "img/combo fernet.jpg",
    precio: 8700,
    stock: 0,
    incluye: [{ id: "Fernet 750ml", cantidad: 1 },{ id: "Coca-cola", cantidad: 2}],
     extras: ["speed-250ml", "coca-cola", "sprite"],
    publicado: true,
    orden: 1
  },
  {
    id: "combo-smirnoff",
    categoria: "navidad",
    nombre: "COMBO SMIRNOFF",
    descripcion: "Bebida refrescante ",
    imagen: "img/combo smirnoff.jpg",
    precio: 8700,
    stock: 0,
    incluye: [{ id: "smirnoff", cantidad: 1 }, { id: "speed-250ml", cantidad: 4 }],
     extras: ["speed-250ml", "coca-cola", "sprite"],
    publicado: true,
    orden: 1
  },
  {
    id: "combo-federico",
    categoria: "navidad",
    nombre: "COMBO FEDERICO",
    descripcion: "Bebida refrescante ",
    imagen: "img/combo federico.jpg",
    precio: 11300,
    stock: 0,
    incluye: [{ id: "federico-de-alvear", cantidad: 1 }, { id: "speed-250ml", cantidad: 2 }],
    extras: ["speed-250ml", "coca-cola", "sprite"],
    publicado: true,
    orden: 2
  }
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let categoriaActual = "Helados";
let estadoStock = "cargando";
let stockDesactualizado = false;
let mensajeErrorStock = "";
let cargaStockEnCurso = null;
let ultimaCargaStock = 0;
let ultimoIntentoStock = 0;
let finalizandoPedido = false;
let categoriaPromoActual = null;
let comboDetalleActual = null;
let extrasDetalleCombo = {};
let busquedaCombo = "";
let indiceBannerPromo = 0;
let temporizadorBannerPromo = null;
let indiceBannerInicio = 0;
let temporizadorBannerInicio = null;
const CLAVE_TUTORIAL_COMPLETADO = "koa_tutorial_v1_completed";
const TARJETAS_TUTORIAL = [
  {
    imagen: "img/tarjeta 1.jfif",
    alt: "Ilustración de una persona explorando productos en su celular",
    titulo: "¡Elegí tus favoritos!",
    descripcion: "Agregá al pedido los productos y las cantidades que necesites."
  },
  {
    imagen: "img/tarjeta 2.jfif",
    alt: "Ilustración de un carrito con productos seleccionados",
    titulo: "¡Revisá tu pedido!",
    descripcion: "Comprobá los productos, las cantidades y el total antes de finalizar."
  },
  {
    imagen: "img/tarjeta 3.jfif",
    alt: "Ilustración de opciones de pago",
    titulo: "Elegí cómo pagar",
    descripcion: "Transferencia bancaria o efectivo al retirar. Primero enviá el pedido y esperá la confirmación."
  },
  {
    imagen: "img/tarjeta 4.jfif",
    alt: "Ilustración de una persona retirando su pedido",
    titulo: "Esperá el aviso para retirar",
    descripcion: "KOA confirmará el pedido y te avisará cuando esté listo para retirar."
  }
];
let indiceTarjetaTutorial = 0;
let elementoEnfoqueTutorial = null;
let inicioDeslizamientoTutorial = null;
let eventoInstalacionPendiente = null;

function aplicacionInstalada() {
  const modoStandalone = window.matchMedia
    ? window.matchMedia("(display-mode: standalone)").matches
    : false;
  return modoStandalone || navigator.standalone === true;
}

function actualizarBotonInstalacion() {
  document.getElementById("boton-instalar").hidden = aplicacionInstalada();
}

function mostrarAyudaInstalacion() {
  const ayuda = document.getElementById("ayuda-instalacion");
  const esIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  ayuda.textContent = esIOS
    ? "En Safari o Chrome, tocá Compartir y elegí “Agregar a pantalla de inicio”."
    : "En el menú del navegador, elegí “Instalar aplicación” o “Agregar a pantalla principal”.";
  ayuda.hidden = false;
}

async function gestionarInstalacion() {
  if (!eventoInstalacionPendiente) {
    mostrarAyudaInstalacion();
    return;
  }

  const evento = eventoInstalacionPendiente;
  eventoInstalacionPendiente = null;
  try {
    await evento.prompt();
    await evento.userChoice;
  } catch (error) {
    console.error("No se pudo iniciar la instalación de KOA:", error);
    mostrarAyudaInstalacion();
  }
}

window.addEventListener("beforeinstallprompt", evento => {
  evento.preventDefault();
  eventoInstalacionPendiente = evento;
  document.getElementById("ayuda-instalacion").hidden = true;
});

window.addEventListener("appinstalled", () => {
  eventoInstalacionPendiente = null;
  document.getElementById("ayuda-instalacion").hidden = true;
  actualizarBotonInstalacion();
});

actualizarBotonInstalacion();
const consultaModoInstalado = window.matchMedia?.("(display-mode: standalone)");
if (consultaModoInstalado?.addEventListener) {
  consultaModoInstalado.addEventListener("change", actualizarBotonInstalacion);
} else {
  consultaModoInstalado?.addListener?.(actualizarBotonInstalacion);
}

function mostrarTarjetaTutorial(direccion = 0) {
  const imagen = document.getElementById("tutorial-imagen");
  const tarjeta = TARJETAS_TUTORIAL[indiceTarjetaTutorial];
  imagen.src = tarjeta.imagen;
  imagen.alt = tarjeta.alt;
  document.getElementById("tutorial-titulo").textContent = tarjeta.titulo;
  document.getElementById("tutorial-descripcion").textContent = tarjeta.descripcion;
  document.getElementById("tutorial-anuncio").textContent =
    `Tarjeta ${indiceTarjetaTutorial + 1} de ${TARJETAS_TUTORIAL.length}: ${tarjeta.titulo} ${tarjeta.descripcion}`;
  document.querySelectorAll(".tutorial-punto").forEach((punto, indice) => {
    punto.classList.toggle("activo", indice === indiceTarjetaTutorial);
  });
  document.getElementById("tutorial-indicacion").hidden =
    indiceTarjetaTutorial !== TARJETAS_TUTORIAL.length - 1;

  const contenido = document.getElementById("tutorial-contenido");
  contenido.classList.remove("tutorial-desde-izquierda", "tutorial-desde-derecha");
  if (direccion !== 0) {
    void contenido.offsetWidth;
    contenido.classList.add(direccion > 0 ? "tutorial-desde-derecha" : "tutorial-desde-izquierda");
  }
}

function abrirTutorial() {
  const tutorial = document.getElementById("tutorial-bienvenida");
  if (tutorial.open) return;

  indiceTarjetaTutorial = 0;
  elementoEnfoqueTutorial = document.activeElement === document.body
    ? document.getElementById("boton-menu")
    : document.activeElement;
  mostrarTarjetaTutorial();
  tutorial.showModal();
  tutorial.querySelector(".tutorial-cerrar").focus();
}

function abrirTutorialManualmente() {
  alternarMenu(false);
  abrirTutorial();
}

function tarjetaSiguiente() {
  if (indiceTarjetaTutorial >= TARJETAS_TUTORIAL.length - 1) {
    cerrarTutorial();
    return;
  }
  indiceTarjetaTutorial += 1;
  mostrarTarjetaTutorial(1);
}

function tarjetaAnterior() {
  if (indiceTarjetaTutorial <= 0) return;
  indiceTarjetaTutorial -= 1;
  mostrarTarjetaTutorial(-1);
}

function iniciarDeslizamientoTutorial(evento) {
  if (evento.pointerType === "mouse" || evento.target.closest("button")) return;
  inicioDeslizamientoTutorial = {
    x: evento.clientX,
    y: evento.clientY,
    pointerId: evento.pointerId
  };
}

function finalizarDeslizamientoTutorial(evento) {
  if (!inicioDeslizamientoTutorial || inicioDeslizamientoTutorial.pointerId !== evento.pointerId) return;

  const deltaX = evento.clientX - inicioDeslizamientoTutorial.x;
  const deltaY = evento.clientY - inicioDeslizamientoTutorial.y;
  inicioDeslizamientoTutorial = null;

  if (Math.abs(deltaX) < 55 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.3) return;
  if (deltaX < 0) {
    tarjetaSiguiente();
  } else {
    tarjetaAnterior();
  }
}

function cerrarTutorial() {
  const tutorial = document.getElementById("tutorial-bienvenida");
  if (!tutorial.open) return;

  localStorage.setItem(CLAVE_TUTORIAL_COMPLETADO, "true");
  tutorial.close();
  if (elementoEnfoqueTutorial?.isConnected) {
    elementoEnfoqueTutorial.focus();
  }
}

function inicializarTutorial() {
  const tutorial = document.getElementById("tutorial-bienvenida");
  const contenido = document.getElementById("tutorial-contenido");
  contenido.addEventListener("pointerdown", iniciarDeslizamientoTutorial);
  contenido.addEventListener("pointerup", finalizarDeslizamientoTutorial);
  contenido.addEventListener("pointercancel", () => {
    inicioDeslizamientoTutorial = null;
  });

  tutorial.addEventListener("cancel", evento => {
    evento.preventDefault();
    cerrarTutorial();
  });

  if (!tutorial.dataset.teclasRegistradas) {
    tutorial.addEventListener("keydown", evento => {
      if (evento.key === "ArrowRight") {
        evento.preventDefault();
        tarjetaSiguiente();
      } else if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        tarjetaAnterior();
      }
    });
    tutorial.dataset.teclasRegistradas = "true";
  }

  if (localStorage.getItem(CLAVE_TUTORIAL_COMPLETADO) !== "true") {
    abrirTutorial();
  }
}

function precioValido(precio) {
  return Number.isFinite(precio) && precio > 0;
}

function textoStock(variante) {
  if (estadoStock === "cargando") return "Consultando disponibilidad...";
  if (estadoStock === "error") {
    return mensajeErrorStock.includes("HTTP 429")
      ? "Stock sin verificar (límite de hoja)"
      : "No se pudo verificar la disponibilidad";
  }
  if (stockDesactualizado) return `Stock: ${variante.stock} (sin verificar)`;
  return variante.stock > 0 ? `Stock: ${variante.stock}` : "Agotado";
}

function claseIndicadorStock(variante) {
  if (estadoStock === "error" || stockDesactualizado) return "stock-desactualizado";
  if (estadoStock !== "cargado") return "sin-stock";
  if (variante.stock > 5) return "stock-alto";
  if (variante.stock < 3) return "stock-critico";
  return "stock-bajo";
}

function estadoBoton(variante) {
  if (estadoStock === "cargando") return "Consultando...";
  if (estadoStock === "error") {
    return mensajeErrorStock.includes("HTTP 429")
      ? "Límite de consultas"
      : "Disponibilidad sin verificar";
  }
  if (stockDesactualizado) return "Stock sin verificar";
  if (!precioValido(variante.precio)) return "Precio no disponible";
  return variante.stock > 0 ? "Agregar" : "Sin stock";
}

function puedeAgregar(variante) {
  return estadoStock === "cargado" && !stockDesactualizado
    && variante.stock > 0 && precioValido(variante.precio);
}

function actualizarInfoPago() {
  const medioPago = document.querySelector('input[name="medioPago"]:checked');
  document.getElementById("infoTransferencia").hidden = medioPago?.value !== "transferencia";
  document.getElementById("infoEfectivo").hidden = medioPago?.value !== "efectivo";
}

async function copiarAlias() {
  const alias = document.getElementById("alias-bancario").textContent.trim();
  const estado = document.getElementById("estado-copia-alias");

  try {
    await navigator.clipboard.writeText(alias);
  } catch (error) {
    const inputTemporal = document.createElement("textarea");
    inputTemporal.value = alias;
    inputTemporal.setAttribute("readonly", "");
    inputTemporal.style.position = "fixed";
    inputTemporal.style.opacity = "0";
    document.body.appendChild(inputTemporal);
    inputTemporal.select();
    document.execCommand("copy");
    inputTemporal.remove();
  }

  estado.textContent = "Alias copiado";
  window.setTimeout(() => {
    estado.textContent = "";
  }, 2500);
}

function alternarMenu(abierto) {
  const fondo = document.getElementById('fondo-menu');
  const menu = document.getElementById('menu-informacion');
  const botonMenu = document.getElementById('boton-menu');

  fondo.hidden = !abierto;
  menu.setAttribute('aria-hidden', String(!abierto));
  botonMenu.setAttribute('aria-expanded', String(abierto));
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');

  if (abierto) {
    menu.querySelector('.cerrar-menu').focus();
  } else {
    botonMenu.focus();
  }
}

document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape') {
    const tutorial = document.getElementById('tutorial-bienvenida');
    if (tutorial?.open) {
      cerrarTutorial();
      return;
    }

    if (!document.getElementById('fondo-menu').hidden) {
      alternarMenu(false);
    }
  }
});

function mostrarProductos() {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";

  const campoBusqueda = document.getElementById("busqueda-productos");
  const busqueda = normalizarTexto(campoBusqueda.value.trim());
  const filtrados = obtenerProductosVisibles();
  const estadoBusqueda = document.getElementById("estado-busqueda");

  estadoBusqueda.hidden = !busqueda;
  estadoBusqueda.textContent = busqueda
    ? `${filtrados.length} ${filtrados.length === 1 ? "resultado" : "resultados"} en todo el catálogo`
    : "";

  filtrados.forEach((producto, index) => {
    const varianteActual = producto.variantes[0];
    const nombreCategoria = producto.categoria === "Almacen" ? "Almacén" : producto.categoria;

    const div = document.createElement("div");
    div.className = "producto";
    const puntosPaginacion = producto.variantes.length > 1
      ? producto.variantes.map((variante, varianteIndex) => `
        <button
          type="button"
          class="punto-variante${varianteIndex === 0 ? " activo" : ""}"
          aria-label="Ver ${variante.sabor}"
          aria-pressed="${varianteIndex === 0}"
          onclick="seleccionarVariante(${index}, ${varianteIndex})"
        ></button>
      `).join("")
      : "";

    div.innerHTML = `
      <div class="carousel ${producto.variantes.length > 1 ? 'tiene-variantes' : ''}" id="carousel-${index}" data-variante="0">
        <img src="${varianteActual.imagen}" class="img-producto" alt="${producto.nombre} - ${varianteActual.sabor}" draggable="false">
      </div>
      <div class="paginacion-variantes" ${producto.variantes.length > 1 ? 'role="group" aria-label="Presentaciones disponibles"' : 'aria-hidden="true"'}>
        ${puntosPaginacion}
      </div>
      ${busqueda ? `<p class="categoria-producto">${nombreCategoria}</p>` : ""}
      <h3>${producto.nombre}</h3>
      <p class="sabor-actual" id="sabor-${index}">${varianteActual.sabor}</p>
      <p class="descripcion">${producto.descripcion}</p>
      <p class="precio" id="precio-${index}">${precioValido(varianteActual.precio) ? `$${varianteActual.precio}` : 'Precio no disponible'}</p>
      <p class="stock ${claseIndicadorStock(varianteActual)}" id="stock-${index}">${textoStock(varianteActual)}</p>
      <button
        id="btn-${index}"
        onclick="agregarAlCarrito(${index})"
        ${puedeAgregar(varianteActual) ? '' : 'disabled'}
        class="${puedeAgregar(varianteActual) ? '' : 'btn-agotado'}"
      >
        ${estadoBoton(varianteActual)}
      </button>
    `;

    contenedor.appendChild(div);
    inicializarSwipe(index, producto);
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `<p class="sin-resultados">${busqueda ? "No encontramos productos con esa búsqueda." : "No hay productos para mostrar en esta categoría."}</p>`;
  }
}

function normalizarTexto(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();
}

function obtenerProductosVisibles() {
  const campoBusqueda = document.getElementById("busqueda-productos");
  const busqueda = normalizarTexto(campoBusqueda.value.trim());

  if (busqueda) {
    return productos.filter(producto =>
      normalizarTexto([
        producto.nombre,
        producto.categoria,
        producto.descripcion,
        ...producto.variantes.map(variante => variante.sabor)
      ].join(" ")).includes(busqueda)
    );
  }

  if (seccionActual === "destacados" && categoriaActual === "Todos") {
    return productos.filter(producto => PRODUCTOS_DESTACADOS.includes(producto.nombre));
  }

  return categoriaActual === "Todos"
    ? productos
    : productos.filter(producto => producto.categoria === categoriaActual);
}

function inicializarSwipe(index, producto) {
  const carousel = document.getElementById(`carousel-${index}`);
  let startX = 0;
  let isMouseDown = false;

  const manejarDeslizamiento = (deltaX) => {
    if (Math.abs(deltaX) < 50 || producto.variantes.length <= 1) return;

    let varianteIndex = parseInt(carousel.dataset.variante || 0);

    if (deltaX > 0) {
      varianteIndex = (varianteIndex + 1) % producto.variantes.length;
    } else {
      varianteIndex = (varianteIndex - 1 + producto.variantes.length) % producto.variantes.length;
    }

    actualizarVariante(index, producto, varianteIndex);
  };

  carousel.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  carousel.addEventListener('touchend', e => {
    const endX = e.changedTouches[0].clientX;
    manejarDeslizamiento(startX - endX);
  });

  carousel.addEventListener('mousedown', e => {
    isMouseDown = true;
    startX = e.clientX;
    e.preventDefault();
  });

  carousel.addEventListener('mouseup', e => {
    if (!isMouseDown) return;
    isMouseDown = false;
    manejarDeslizamiento(startX - e.clientX);
  });

  carousel.addEventListener('mouseleave', () => {
    isMouseDown = false;
  });
}

function actualizarVariante(index, producto, varianteIndex) {
  const variante = producto.variantes[varianteIndex];
  const carousel = document.getElementById(`carousel-${index}`);

  carousel.dataset.variante = varianteIndex;

  const imagen = carousel.querySelector('img');
  imagen.src = variante.imagen;
  imagen.alt = `${producto.nombre} - ${variante.sabor}`;
  carousel.parentElement.querySelectorAll(".punto-variante").forEach((punto, puntoIndex) => {
    const activo = puntoIndex === varianteIndex;
    punto.classList.toggle("activo", activo);
    punto.setAttribute("aria-pressed", String(activo));
  });

  document.getElementById(`sabor-${index}`).textContent = variante.sabor;
  document.getElementById(`precio-${index}`).textContent = precioValido(variante.precio)
    ? `$${variante.precio}`
    : 'Precio no disponible';

  const stockElement = document.getElementById(`stock-${index}`);
  stockElement.textContent = textoStock(variante);

  stockElement.className = `stock ${claseIndicadorStock(variante)}`;

  const boton = document.getElementById(`btn-${index}`);
  boton.disabled = !puedeAgregar(variante);
  boton.textContent = estadoBoton(variante);
  boton.className = puedeAgregar(variante) ? '' : 'btn-agotado';
}

function seleccionarVariante(index, varianteIndex) {
  const producto = obtenerProductosVisibles()[index];
  if (producto) actualizarVariante(index, producto, varianteIndex);
}

function cambiarCategoria(categoria) {
  categoriaActual = categoria;
  document.getElementById("busqueda-productos").value = "";
  document.querySelectorAll(".categoria-opcion").forEach(opcion => {
    const seleccionada = opcion.dataset.categoria === categoria;
    opcion.classList.toggle("activa", seleccionada);
    opcion.setAttribute("aria-pressed", String(seleccionada));
  });
  mostrarProductos();
  actualizarStockSiVencido();
}

function detenerCarruselInicio() {
  if (temporizadorBannerInicio !== null) {
    window.clearInterval(temporizadorBannerInicio);
    temporizadorBannerInicio = null;
  }
}

function mostrarBannerInicio(indice, reiniciarTemporizador = true) {
  const banners = document.querySelectorAll(".banner-inicio-slide");
  const puntos = document.querySelectorAll(".punto-banner-inicio");
  if (banners.length === 0) return;

  indiceBannerInicio = (indice + banners.length) % banners.length;
  banners.forEach((banner, posicion) => {
    const activo = posicion === indiceBannerInicio;
    banner.hidden = !activo;
    banner.classList.toggle("activo", activo);
  });
  puntos.forEach((punto, posicion) => {
    const activo = posicion === indiceBannerInicio;
    punto.classList.toggle("activo", activo);
    punto.setAttribute("aria-current", String(activo));
  });

  if (reiniciarTemporizador) {
    detenerCarruselInicio();
    temporizadorBannerInicio = window.setInterval(() => {
      if (!document.hidden && !document.getElementById("pantalla-inicio").hidden) {
        mostrarBannerInicio(indiceBannerInicio + 1, false);
      }
    }, 5000);
  }
}

function inicializarCarruselInicio() {
  const contenedorBanners = document.getElementById("banners-inicio");
  const controles = document.getElementById("controles-inicio");
  contenedorBanners.innerHTML = CATEGORIAS_PROMO.map((categoria, indice) => `
    <article class="banner-inicio-slide" ${indice ? "hidden" : ""}>
      <img src="${categoria.banner}" alt="Promoción ${categoria.nombre}" loading="${indice ? "lazy" : "eager"}" draggable="false">
      <button type="button" class="boton-ver-promocion" onclick="abrirPromocionDesdeInicio('${categoria.id}')">Ver promoción</button>
    </article>
  `).join("");
  controles.innerHTML = CATEGORIAS_PROMO.map((categoria, indice) => `
    <button
      type="button"
      class="punto-banner-inicio${indice === 0 ? " activo" : ""}"
      aria-label="Ver promoción ${categoria.nombre}"
      aria-current="${indice === 0}"
      onclick="mostrarBannerInicio(${indice})"
    ></button>
  `).join("");

  const carrusel = document.getElementById("carrusel-inicio");
  let inicioDeslizamiento = null;
  carrusel.addEventListener("pointerdown", evento => {
    if (evento.target.closest("button")) return;
    inicioDeslizamiento = {
      x: evento.clientX,
      y: evento.clientY,
      pointerId: evento.pointerId
    };
    carrusel.setPointerCapture(evento.pointerId);
  });
  carrusel.addEventListener("pointerup", evento => {
    if (!inicioDeslizamiento || inicioDeslizamiento.pointerId !== evento.pointerId) return;

    const desplazamientoX = inicioDeslizamiento.x - evento.clientX;
    const desplazamientoY = inicioDeslizamiento.y - evento.clientY;
    inicioDeslizamiento = null;
    if (Math.abs(desplazamientoX) < 45 || Math.abs(desplazamientoX) <= Math.abs(desplazamientoY)) return;

    mostrarBannerInicio(indiceBannerInicio + (desplazamientoX > 0 ? 1 : -1));
  });
  carrusel.addEventListener("pointercancel", () => {
    inicioDeslizamiento = null;
  });
  mostrarBannerInicio(indiceBannerInicio);
}

function abrirCategoriaDesdeInicio(categoria) {
  navegarA("categorias");
  cambiarCategoria(categoria);
}

function abrirPromocionDesdeInicio(categoria) {
  navegarA("promociones");
  seleccionarCategoriaPromo(categoria);
}

function obtenerVariante(id) {
  return productos.flatMap(producto => producto.variantes).find(variante => variante.id === id);
}

function obtenerDemandasCarrito() {
  const demandas = new Map();
  const sumar = (id, cantidad) => demandas.set(id, (demandas.get(id) || 0) + cantidad);

  carrito.forEach(item => {
    if (item.tipo === "combo") {
      (item.extras || []).forEach(extra => sumar(extra.id, extra.cantidad * item.cantidad));
    } else if (typeof item.id === "string") {
      sumar(item.id, item.cantidad);
    }
  });

  return demandas;
}

function obtenerDemandasCombosCarrito() {
  const demandas = new Map();
  carrito.forEach(item => {
    if (item.tipo !== "combo" || typeof item.comboId !== "string") return;
    demandas.set(item.comboId, (demandas.get(item.comboId) || 0) + item.cantidad);
  });
  return demandas;
}

function puedeIncrementarLinea(item) {
  if (estadoStock !== "cargado" || stockDesactualizado) return false;
  const demandas = obtenerDemandasCarrito();
  const requisitos = new Map();

  if (item.tipo === "combo") {
    const combo = COMBOS.find(opcion => opcion.id === item.comboId);
    if (!combo || !combo.publicado) return false;
    const demandaCombo = obtenerDemandasCombosCarrito().get(combo.id) || 0;
    if (combo.stock - demandaCombo < 1) return false;
    (item.extras || []).forEach(extra => {
      requisitos.set(extra.id, (requisitos.get(extra.id) || 0) + extra.cantidad);
    });
  } else {
    requisitos.set(item.id, 1);
  }

  return Array.from(requisitos).every(([id, cantidad]) => {
    const variante = obtenerVariante(id);
    return variante && variante.stock - (demandas.get(id) || 0) >= cantidad;
  });
}

function comboDisponible(combo) {
  if (estadoStock !== "cargado" || stockDesactualizado
    || !combo.publicado || !precioValido(combo.precio)) return false;
  const demandaCombo = obtenerDemandasCombosCarrito().get(combo.id) || 0;
  return combo.stock - demandaCombo >= 1;
}

function extrasComboDisponibles(combo) {
  const demandas = obtenerDemandasCarrito();
  const disponibles = new Map();

  combo.extras.forEach(id => {
    const variante = obtenerVariante(id);
    disponibles.set(id, estadoStock === "cargado" && variante && precioValido(variante.precio)
      ? Math.max(0, variante.stock - (demandas.get(id) || 0))
      : 0);
  });
  return disponibles;
}

function descripcionComponente(componente) {
  const variante = obtenerVariante(componente.id);
  const producto = productos.find(opcion => opcion.variantes.some(item => item.id === componente.id));
  const nombre = producto ? `${producto.nombre}${variante?.sabor ? ` (${variante.sabor})` : ""}` : componente.id;
  return `${componente.cantidad} × ${nombre}`;
}

function detenerCarruselPromo() {
  if (temporizadorBannerPromo !== null) {
    window.clearInterval(temporizadorBannerPromo);
    temporizadorBannerPromo = null;
  }
}

function mostrarBannerPromo(indice, reiniciarTemporizador = true) {
  const banners = document.querySelectorAll(".banner-promo-slide");
  const puntos = document.querySelectorAll(".punto-banner-promo");
  if (banners.length === 0) return;

  indiceBannerPromo = (indice + banners.length) % banners.length;
  banners.forEach((banner, posicion) => {
    const activo = posicion === indiceBannerPromo;
    banner.hidden = !activo;
    banner.classList.toggle("activo", activo);
  });
  puntos.forEach((punto, posicion) => {
    const activo = posicion === indiceBannerPromo;
    punto.classList.toggle("activo", activo);
    punto.setAttribute("aria-current", String(activo));
  });

  if (reiniciarTemporizador) {
    detenerCarruselPromo();
    temporizadorBannerPromo = window.setInterval(
      () => mostrarBannerPromo(indiceBannerPromo + 1, false),
      5000
    );
  }
}

function inicializarSwipeBannerPromo() {
  const carrusel = document.querySelector(".carrusel-promos");
  if (!carrusel) return;

  let inicioDeslizamiento = null;
  carrusel.addEventListener("pointerdown", evento => {
    if (evento.target.closest("button")) return;
    inicioDeslizamiento = {
      x: evento.clientX,
      y: evento.clientY,
      pointerId: evento.pointerId
    };
    carrusel.setPointerCapture(evento.pointerId);
  });
  carrusel.addEventListener("pointerup", evento => {
    if (!inicioDeslizamiento || inicioDeslizamiento.pointerId !== evento.pointerId) return;

    const desplazamientoX = inicioDeslizamiento.x - evento.clientX;
    const desplazamientoY = inicioDeslizamiento.y - evento.clientY;
    inicioDeslizamiento = null;
    if (Math.abs(desplazamientoX) < 45 || Math.abs(desplazamientoX) <= Math.abs(desplazamientoY)) return;

    mostrarBannerPromo(indiceBannerPromo + (desplazamientoX > 0 ? 1 : -1));
  });
  carrusel.addEventListener("pointercancel", () => {
    inicioDeslizamiento = null;
  });
}

function buscarCombos(termino) {
  busquedaCombo = termino;
  mostrarTarjetasCombos();
}

function iconoCategoriaPromo(id) {
  const iconos = {
    cine: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16v12H4zM4 8l1.4-5 4 1.1L8 8m1.4-3.9 4 1.1L12 8m1.4-3.9 4 1.1L16 8M7 12h10M7 16h6"/></svg>',
    verano: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M4.93 4.93l2.12 2.12m9.9 9.9 2.12 2.12M2 12h3m14 0h3M4.93 19.07l2.12-2.12m9.9-9.9 2.12-2.12"/></svg>',
    navidad: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h18v11H3zM2 7h20v4H2zm10 0v14"/><path d="M12 7H8.5a2.5 2.5 0 1 1 2.5-2v2Zm0 0h3.5a2.5 2.5 0 1 0-2.5-2"/></svg>'
  };
  return iconos[id] || "";
}

function mostrarTarjetasCombos() {
  const rejilla = document.getElementById("rejilla-combos");
  if (!rejilla || !categoriaPromoActual) return;

  const busqueda = normalizarTexto(busquedaCombo.trim());
  const combos = COMBOS
    .filter(combo => combo.publicado && combo.categoria === categoriaPromoActual)
    .filter(combo => !busqueda || normalizarTexto([
      combo.nombre,
      combo.descripcion,
      ...combo.incluye.map(descripcionComponente)
    ].join(" ")).includes(busqueda))
    .sort((a, b) => a.orden - b.orden);

  rejilla.innerHTML = combos.length
    ? combos.map(combo => {
      const disponible = comboDisponible(combo);
      const incluye = combo.incluye.map(descripcionComponente).join(" · ");
      const estado = estadoStock === "cargando"
        ? "Consultando stock..."
        : estadoStock === "error"
          ? "Disponibilidad sin verificar"
          : stockDesactualizado
            ? "Stock sin verificar"
          : disponible ? "Disponible" : "No disponible";
      return `
        <article class="tarjeta-combo-catalogo">
          <button type="button" class="imagen-tarjeta-combo" aria-label="Ver ${combo.nombre}" onclick="abrirDetalleCombo('${combo.id}')">
            <img src="${combo.imagen}" alt="" loading="lazy">
            <span class="insignia-combo">COMBO</span>
          </button>
          <div class="contenido-tarjeta-combo">
            <p class="etiqueta-combo">PROMOCIÓN KOA</p>
            <h3>${combo.nombre}</h3>
            <p class="descripcion-combo">${combo.descripcion}</p>
            <p class="incluye-combo">${incluye}</p>
            <div class="pie-tarjeta-combo">
              <div>
                <strong class="precio-combo">${precioValido(combo.precio) ? `$${combo.precio.toLocaleString("es-AR")}` : "Precio no disponible"}</strong>
                <span class="estado-combo ${disponible ? "disponible" : "agotado"}">${estado}</span>
              </div>
              <button
                type="button"
                class="boton-personalizar-combo"
                aria-label="${disponible ? `Personalizar ${combo.nombre}` : `${combo.nombre}: sin stock`}"
                onclick="abrirDetalleCombo('${combo.id}')"
                ${disponible ? "" : "disabled"}
              >${disponible ? "+" : "×"}</button>
            </div>
          </div>
        </article>
      `;
    }).join("")
    : `<p class="sin-resultados">No encontramos combos con esa búsqueda.</p>`;
}

function mostrarPromociones() {
  const categorias = document.getElementById("categorias-promociones");
  const listaCombos = document.getElementById("combos-promocion");
  const aviso = document.getElementById("aviso-promociones");

  if (!categoriaPromoActual) {
    detenerCarruselPromo();
    listaCombos.hidden = true;
    aviso.hidden = true;
    categorias.hidden = false;
    categorias.innerHTML = CATEGORIAS_PROMO.map(categoria => `
      <button
        type="button"
        class="tarjeta-categoria-promo"
        aria-label="${categoria.nombre}"
        onclick="seleccionarCategoriaPromo('${categoria.id}')"
      >
        <span class="imagen-categoria-promo">
          ${iconoCategoriaPromo(categoria.id)}
        </span>
        <strong class="nombre-categoria-promo">${categoria.nombre}</strong>
      </button>
    `).join("");
    return;
  }

  const categoria = CATEGORIAS_PROMO.find(opcion => opcion.id === categoriaPromoActual);
  const banners = BANNERS_PROMO.filter(banner => banner.categoria === categoriaPromoActual);

  categorias.hidden = true;
  listaCombos.hidden = false;
  aviso.hidden = false;
  listaCombos.innerHTML = `
    <button type="button" class="volver-promos" onclick="volverCategoriasPromo()">‹ Todas las promociones</button>
    <section class="carrusel-promos" aria-label="Promociones destacadas">
      <div class="diapositivas-promos">
        ${banners.map((banner, indice) => `
          <article class="banner-promo-slide" ${indice ? "hidden" : ""}>
            <img src="${banner.imagen}" alt="" loading="lazy" draggable="false">
            <div class="contenido-banner-promo">
              <span>${categoria?.nombre || "Promociones KOA"}</span>
              <h2>${banner.titulo}</h2>
              <p>${banner.descripcion}</p>
            </div>
          </article>
        `).join("")}
      </div>
      <div class="controles-banner-promo" aria-label="Seleccionar promoción">
        <div class="puntos-banner-promos">
          ${banners.map((banner, indice) => `
            <button type="button" class="punto-banner-promo${indice === 0 ? " activo" : ""}" aria-label="Mostrar banner ${indice + 1}" aria-current="${indice === 0}" onclick="mostrarBannerPromo(${indice})"></button>
          `).join("")}
        </div>
      </div>
    </section>
    <label class="solo-lectores" for="buscar-combos">Buscar combos</label>
    <input id="buscar-combos" class="busqueda-combos" type="search" placeholder="Buscar combos..." autocomplete="off" oninput="buscarCombos(this.value)">
    <div id="rejilla-combos" class="rejilla-combos"></div>
  `;
  const campoBusqueda = document.getElementById("buscar-combos");
  campoBusqueda.value = busquedaCombo;
  mostrarTarjetasCombos();
  inicializarSwipeBannerPromo();
  mostrarBannerPromo(indiceBannerPromo % Math.max(banners.length, 1));
}

function seleccionarCategoriaPromo(id) {
  categoriaPromoActual = id;
  busquedaCombo = "";
  indiceBannerPromo = 0;
  detenerCarruselPromo();
  mostrarPromociones();
  document.getElementById("pantalla-promociones").scrollIntoView({ behavior: "smooth", block: "start" });
}

function volverCategoriasPromo() {
  categoriaPromoActual = null;
  busquedaCombo = "";
  indiceBannerPromo = 0;
  detenerCarruselPromo();
  mostrarPromociones();
}

function abrirDetalleCombo(id) {
  const combo = COMBOS.find(opcion => opcion.id === id && opcion.publicado);
  if (!combo || !comboDisponible(combo)) {
    alert("Este combo no está disponible en este momento.");
    mostrarPromociones();
    return;
  }

  comboDetalleActual = combo;
  extrasDetalleCombo = {};
  mostrarDetalleCombo();
  document.getElementById("detalle-combo").showModal();
}

function mostrarDetalleCombo() {
  if (!comboDetalleActual) return;
  const combo = comboDetalleActual;
  const disponibles = extrasComboDisponibles(combo);
  const precioExtras = combo.extras.reduce((total, id) => {
    const variante = obtenerVariante(id);
    return total + (variante && precioValido(variante.precio) ? variante.precio * (extrasDetalleCombo[id] || 0) : 0);
  }, 0);

  document.getElementById("contenido-detalle-combo").innerHTML = `
    <img class="detalle-combo-imagen" src="${combo.imagen}" alt="">
    <p class="etiqueta-combo">COMBO KOA</p>
    <h2 id="detalle-combo-titulo">${combo.nombre}</h2>
    <p class="descripcion-combo">${combo.descripcion}</p>
    <section class="detalle-incluye" aria-labelledby="titulo-incluye-combo">
      <h3 id="titulo-incluye-combo">Este combo incluye</h3>
      <ul>${combo.incluye.map(componente => `<li>${descripcionComponente(componente)}</li>`).join("")}</ul>
      <p class="precio-combo">Precio del combo <strong>$${combo.precio.toLocaleString("es-AR")}</strong></p>
    </section>
    <section class="detalle-extras" aria-labelledby="titulo-extras-combo">
      <h3 id="titulo-extras-combo">¿Querés agregar algo más?</h3>
      ${combo.extras.map(id => {
        const variante = obtenerVariante(id);
        const producto = productos.find(opcion => opcion.variantes.some(item => item.id === id));
        if (!variante || !producto) return "";
        const cantidad = extrasDetalleCombo[id] || 0;
        const maximo = disponibles.get(id) || 0;
        const disponible = estadoStock === "cargado" && !stockDesactualizado
          && maximo > 0 && precioValido(variante.precio);
        return `
          <div class="extra-combo ${disponible ? "" : "extra-agotado"}">
            <img src="${variante.imagen}" alt="" loading="lazy">
            <div class="extra-combo-info">
              <strong>${producto.nombre}${variante.sabor ? ` · ${variante.sabor}` : ""}</strong>
              <span>${precioValido(variante.precio) ? `$${variante.precio.toLocaleString("es-AR")} c/u` : "Precio no disponible"}</span>
              ${disponible ? "" : '<span class="extra-sin-stock">No disponible</span>'}
            </div>
            <div class="control-extra">
              <button type="button" aria-label="Quitar una unidad" onclick="cambiarExtraCombo('${id}', -1)" ${cantidad < 1 ? "disabled" : ""}>−</button>
              <span aria-live="polite">${cantidad}</span>
              <button type="button" aria-label="Agregar una unidad" onclick="cambiarExtraCombo('${id}', 1)" ${!disponible || cantidad >= maximo ? "disabled" : ""}>+</button>
            </div>
          </div>
        `;
      }).join("")}
    </section>
    <footer class="pie-detalle-combo">
      <div><span>Total del combo</span><strong>$${(combo.precio + precioExtras).toLocaleString("es-AR")}</strong></div>
      <button type="button" class="btn-principal" onclick="agregarComboAlCarrito()">Agregar al pedido</button>
    </footer>
  `;
}

function cambiarExtraCombo(id, cambio) {
  if (!comboDetalleActual) return;
  const actuales = extrasDetalleCombo[id] || 0;
  const maximo = extrasComboDisponibles(comboDetalleActual).get(id) || 0;
  const cantidad = actuales + cambio;
  if (cantidad < 0 || cantidad > maximo) return;
  if (cantidad === 0) {
    delete extrasDetalleCombo[id];
  } else {
    extrasDetalleCombo[id] = cantidad;
  }
  mostrarDetalleCombo();
}

function agregarComboAlCarrito() {
  const combo = comboDetalleActual;
  if (!combo || !comboDisponible(combo)) {
    alert("No hay stock suficiente para agregar este combo.");
    if (combo) mostrarDetalleCombo();
    return;
  }

  const extras = Object.entries(extrasDetalleCombo)
    .filter(([, cantidad]) => cantidad > 0)
    .map(([id, cantidad]) => ({ id, cantidad, precio: obtenerVariante(id)?.precio }));
  const demandas = obtenerDemandasCarrito();
  const requiere = new Map();
  extras.forEach(extra => requiere.set(extra.id, (requiere.get(extra.id) || 0) + extra.cantidad));
  const hayStock = Array.from(requiere).every(([id, cantidad]) => {
    const variante = obtenerVariante(id);
    return variante && precioValido(variante.precio)
      && variante.stock - (demandas.get(id) || 0) >= cantidad;
  });
  if (!hayStock) {
    alert("Cambió la disponibilidad de algún producto. Revisá los extras e intentá nuevamente.");
    mostrarDetalleCombo();
    mostrarPromociones();
    return;
  }

  const claveExtras = extras
    .map(extra => `${extra.id}:${extra.cantidad}`)
    .sort()
    .join("|");
  const id = `combo:${combo.id}:${claveExtras}`;
  const precio = combo.precio + extras.reduce((total, extra) => total + extra.precio * extra.cantidad, 0);
  const existente = carrito.find(item => item.tipo === "combo" && item.id === id);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      tipo: "combo",
      id,
      comboId: combo.id,
      nombre: combo.nombre,
      imagen: combo.imagen,
      precio,
      extras,
      cantidad: 1
    });
  }

  guardarCarrito();
  actualizarCarrito();
  document.getElementById("detalle-combo").close();
  mostrarPromociones();
}

function navegarA(seccion) {
  if (seccion === "carrito") {
    actualizarStockSiVencido();
    abrirCarrito();
    return;
  }

  seccionActual = seccion;
  const seccionNavegacion = seccion === "destacados" ? "categorias" : seccion;
  document.querySelectorAll(".nav-opcion").forEach(opcion => {
    const seleccionada = opcion.dataset.seccion === seccionNavegacion;
    opcion.classList.toggle("activo", seleccionada);
    if (seleccionada) {
      opcion.setAttribute("aria-current", "page");
    } else {
      opcion.removeAttribute("aria-current");
    }
  });

  const viendoInicio = seccion === "inicio";
  const viendoPromociones = seccion === "promociones";
  if (viendoInicio) {
    mostrarBannerInicio(indiceBannerInicio);
  } else {
    detenerCarruselInicio();
  }
  if (!viendoPromociones) detenerCarruselPromo();
  document.querySelector(".encabezado").hidden = viendoPromociones;
  document.getElementById("pantalla-inicio").hidden = !viendoInicio;
  document.getElementById("pantalla-productos").hidden = viendoInicio || viendoPromociones;
  document.getElementById("pantalla-promociones").hidden = !viendoPromociones;
  document.getElementById("datos-cliente").hidden = viendoInicio || viendoPromociones;
  document.getElementById("seccion-categorias").hidden = viendoInicio || viendoPromociones;
  document.getElementById("titulo-listado-productos").hidden = seccion !== "destacados";

  if (seccion === "inicio") {
    categoriaPromoActual = null;
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (seccion === "destacados") {
    categoriaPromoActual = null;
    categoriaActual = "Todos";
    document.getElementById("busqueda-productos").value = "";
    document.querySelectorAll(".categoria-opcion").forEach(opcion => {
      opcion.classList.remove("activa");
      opcion.setAttribute("aria-pressed", "false");
    });
    mostrarProductos();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (seccion === "categorias") {
    categoriaPromoActual = null;
    document.getElementById("seccion-categorias").scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (seccion === "buscar") {
    categoriaPromoActual = null;
    const busqueda = document.getElementById("busqueda-productos");
    busqueda.scrollIntoView({ behavior: "smooth", block: "center" });
    busqueda.focus({ preventScroll: true });
  } else if (viendoPromociones) {
    mostrarPromociones();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  actualizarStockSiVencido();
}

let elementoEnfoqueCarrito = null;
let seccionAnteriorCarrito = "inicio";
let seccionActual = "inicio";
let temporizadorCierreCarrito = null;

function abrirCarrito() {
  const modal = document.getElementById("pantalla-carrito");
  if (!modal.hidden) {
    window.clearTimeout(temporizadorCierreCarrito);
    modal.classList.remove("cerrando");
    registrarHistorialCarrito();
    return;
  }

  elementoEnfoqueCarrito = document.activeElement;
  seccionAnteriorCarrito = seccionActual;
  if (seccionAnteriorCarrito === "promociones") detenerCarruselPromo();
  window.clearTimeout(temporizadorCierreCarrito);
  modal.hidden = false;
  modal.classList.remove("cerrando");
  document.body.classList.add("carrito-abierto");
  registrarHistorialCarrito();
  navegarA("carrito");
  modal.querySelector(".cerrar-carrito").focus();
}

let carritoHistorialActivo = false;

function registrarHistorialCarrito() {
  if (carritoHistorialActivo) return;
  window.history.pushState({ koaCarritoAbierto: true }, "", window.location.href);
  carritoHistorialActivo = true;
}

function cerrarCarrito(actualizarHistorial = true) {
  const modal = document.getElementById("pantalla-carrito");
  if (modal.hidden || modal.classList.contains("cerrando")) return;

  if (actualizarHistorial && carritoHistorialActivo) {
    carritoHistorialActivo = false;
    window.history.back();
  }
  modal.classList.add("cerrando");
  temporizadorCierreCarrito = window.setTimeout(() => {
    modal.hidden = true;
    modal.classList.remove("cerrando");
    document.body.classList.remove("carrito-abierto");
    carritoHistorialActivo = false;
    navegarA(seccionAnteriorCarrito === "carrito" ? "inicio" : seccionAnteriorCarrito);
    if (elementoEnfoqueCarrito?.isConnected) elementoEnfoqueCarrito.focus();
  }, 200);
}

function guiarAlCampo(elemento) {
  const modal = document.getElementById("pantalla-carrito");
  const datosOcultos = elemento.closest("#datos-cliente")?.hidden;
  if (!modal.hidden) {
    window.clearTimeout(temporizadorCierreCarrito);
    if (carritoHistorialActivo) {
      carritoHistorialActivo = false;
      window.history.back();
    }
    modal.hidden = true;
    modal.classList.remove("cerrando");
    document.body.classList.remove("carrito-abierto");
    carritoHistorialActivo = false;
    navegarA(datosOcultos || seccionAnteriorCarrito === "carrito" ? "inicio" : seccionAnteriorCarrito);
  } else if (datosOcultos) {
    navegarA("inicio");
  }

  elemento.scrollIntoView({ behavior: "smooth", block: "center" });
  if (typeof elemento.focus === "function") {
    elemento.focus({ preventScroll: true });
  }
}

function avisarYGuiar(mensaje, elemento) {
  alert(mensaje);
  guiarAlCampo(elemento);
}

function agregarAlCarrito(index) {
  const filtrados = obtenerProductosVisibles();
  const producto = filtrados[index];

  const carousel = document.getElementById(`carousel-${index}`);
  const varianteIndex = parseInt(carousel.dataset.variante || 0);
  const variante = producto.variantes[varianteIndex];

  if (estadoStock !== "cargado") {
    alert('Todavía no se pudo confirmar el stock. Volvé a intentar en unos momentos.');
    return;
  }

  if (!precioValido(variante.precio)) {
    alert('Este producto no tiene un precio confirmado y no puede agregarse al pedido.');
    return;
  }

  if (variante.stock <= 0) {
    alert('Este producto no está disponible en este momento.');
    return;
  }

  const demandas = obtenerDemandasCarrito();
  if (variante.stock - (demandas.get(variante.id) || 0) < 1) {
    alert('Ya agregaste todas las unidades disponibles de este producto.');
    return;
  }

  const itemExistente = carrito.find(item => item.id === variante.id);

  if (itemExistente) {
    itemExistente.cantidad += 1;
  } else {
    carrito.push({
      id: variante.id,
      nombre: producto.nombre,
      sabor: variante.sabor,
      precio: variante.precio,
      cantidad: 1
    });
  }

  guardarCarrito();
  actualizarCarrito();
}

function aumentarCantidad(index) {
  const item = carrito[index];
  if (!item || !puedeIncrementarLinea(item)) {
    alert('No hay stock suficiente para agregar otra unidad de este artículo.');
    return;
  }

  item.cantidad += 1;
  guardarCarrito();
  actualizarCarrito();
}

function disminuirCantidad(index) {
  if (carrito[index].cantidad > 1) {
    carrito[index].cantidad -= 1;
  } else {
    carrito.splice(index, 1);
  }

  guardarCarrito();
  actualizarCarrito();
}

function vaciarCarrito() {
  if (carrito.length === 0) return;
  if (!window.confirm('¿Querés vaciar todos los productos del carrito?')) return;

  carrito = [];
  guardarCarrito();
  actualizarCarrito();
}

function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function actualizarCarrito() {
  const lista = document.getElementById('carrito');
  const mensajeVacio = document.getElementById('carrito-vacio');
  const resumen = document.getElementById('resumen-carrito');
  const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  lista.innerHTML = '';
  const vacio = carrito.length === 0;
  mensajeVacio.innerHTML = vacio
    ? '<span aria-hidden="true">🛍️</span><strong>Tu carrito está vacío</strong><span>Explorá el catálogo y agregá tus favoritos.</span><button type="button" onclick="cerrarCarrito()">Volver a comprar</button>'
    : '';
  mensajeVacio.hidden = !vacio;
  document.querySelector(".carrito-acciones .btn-vaciar").disabled = vacio;
  document.querySelector(".carrito-pie .btn-principal").disabled = vacio;

  carrito.forEach((item, index) => {
    const li = document.createElement('li');
    const variante = item.tipo === "combo" ? null : obtenerVariante(item.id);
    const combo = item.tipo === "combo"
      ? COMBOS.find(opcion => opcion.id === item.comboId)
      : null;
    const precioTextoCombo = precioValido(combo?.precio)
      ? `Combo $${combo.precio.toLocaleString("es-AR")}`
      : "Precio del combo no disponible";
    const imagen = item.imagen || variante?.imagen || "img/tarjeta 2.jfif";
    const detalleCombo = item.tipo === "combo"
      ? `<span class="sabor-carrito">Incluye: ${combo?.incluye.map(descripcionComponente).join(", ") || "productos KOA"}</span>
        ${(item.extras || []).length ? `<span class="sabor-carrito">Extras por combo: ${item.extras.map(extra => {
          const producto = productos.find(opcion => opcion.variantes.some(v => v.id === extra.id));
          const extraVariante = obtenerVariante(extra.id);
          return `${producto?.nombre || extra.id}${extraVariante?.sabor ? ` (${extraVariante.sabor})` : ""} ×${extra.cantidad}`;
        }).join(", ")}</span>` : ""}
        <span class="precio-carrito">${precioTextoCombo}</span>
        ${(item.extras || []).map(extra => {
          const producto = productos.find(opcion => opcion.variantes.some(v => v.id === extra.id));
          const extraVariante = obtenerVariante(extra.id);
          return `<span class="precio-carrito">${producto?.nombre || extra.id}${extraVariante?.sabor ? ` (${extraVariante.sabor})` : ""} ×${extra.cantidad} · $${(extra.precio * extra.cantidad).toLocaleString("es-AR")}</span>`;
        }).join("")}`
      : "";

    li.innerHTML = `
      <img class="imagen-carrito" src="${imagen}" alt="" loading="lazy">
      <div class="detalle-carrito">
        <strong>${item.nombre}</strong>
        ${item.tipo === "combo" ? detalleCombo : `${item.sabor ? `<span class="sabor-carrito">${item.sabor}</span>` : ''}<span class="precio-carrito">$${item.precio.toLocaleString("es-AR")}</span>`}
        <div class="control-cantidad" aria-label="Cantidad de ${item.nombre}">
          <button type="button" aria-label="Disminuir cantidad" onclick="disminuirCantidad(${index})">−</button>
          <span>${item.cantidad}</span>
          <button type="button" aria-label="Aumentar cantidad" onclick="aumentarCantidad(${index})">+</button>
        </div>
      </div>
      <strong class="subtotal-carrito">$${(item.precio * item.cantidad).toLocaleString("es-AR")}</strong>
    `;

    li.className = 'item-carrito';
    lista.appendChild(li);
  });

  document.getElementById('total').textContent = `Total: $${total}`;
  document.getElementById('resumen-cantidad').textContent =
    `${cantidadTotal} ${cantidadTotal === 1 ? 'producto' : 'productos'} en el carrito`;
  document.getElementById('resumen-total').textContent = `Total: $${total}`;
  resumen.hidden = vacio;
  const insignia = document.getElementById("insignia-carrito");
  insignia.textContent = cantidadTotal > 99 ? "99+" : String(cantidadTotal);
  insignia.hidden = vacio;
  document.querySelector(".nav-carrito").setAttribute(
    "aria-label",
    vacio ? "Carrito vacío" : `Carrito, ${cantidadTotal} ${cantidadTotal === 1 ? 'producto' : 'productos'}`
  );
  if (!document.getElementById("pantalla-promociones").hidden
    && document.getElementById("pantalla-carrito").hidden) {
    mostrarPromociones();
  }
}

function aplicarStockDeHoja(stockData) {
  stockData.forEach(itemStock => {
    if (!itemStock || typeof itemStock.id !== "string") return;
    const idSheet = itemStock.id.trim().toLowerCase();
    if (!idSheet) return;

    const stockInformado = itemStock.stock !== undefined && itemStock.stock !== null
      && String(itemStock.stock).trim() !== "";
    const stock = Number(itemStock.stock);
    const stockValido = stockInformado && Number.isInteger(stock) && stock >= 0;
    const precioInformado = itemStock.precio !== undefined && itemStock.precio !== null
      && String(itemStock.precio).trim() !== "";
    const precio = Number(itemStock.precio);
    const precioValidoHoja = precioInformado && precioValido(precio);
    const combo = COMBOS.find(opcion => opcion.id.toLowerCase() === idSheet);

    if (combo) {
      if (stockValido) combo.stock = stock;
      if (precioInformado) combo.precio = precioValidoHoja ? precio : null;
      return;
    }

    const variante = productos
      .flatMap(producto => producto.variantes)
      .find(opcion => opcion.id.toLowerCase() === idSheet);
    if (!variante) return;

    if (stockValido) variante.stock = stock;
    if (precioInformado) variante.precio = precioValidoHoja ? precio : null;

    if (typeof itemStock.img === "string" && itemStock.img.trim()) {
      variante.imagen = itemStock.img.trim();
    }
  });
}

function leerCacheStock() {
  try {
    const cache = JSON.parse(localStorage.getItem(CLAVE_CACHE_STOCK) || "null");
    if (cache && Array.isArray(cache.datos) && Number.isFinite(cache.guardadoEn)) {
      return cache;
    }

    if (cache !== null) localStorage.removeItem(CLAVE_CACHE_STOCK);
    return null;
  } catch (error) {
    console.warn("No se pudo leer el último stock guardado:", error);
    return null;
  }
}

async function cargarStock(forzarActualizacion = false) {
  if (cargaStockEnCurso) return cargaStockEnCurso;

  const ahora = Date.now();
  if (!forzarActualizacion && estadoStock === "cargado" && !stockDesactualizado
    && ahora - ultimaCargaStock < INTERVALO_CACHE_STOCK) {
    return true;
  }

  const cache = leerCacheStock();
  const edadCache = cache ? ahora - cache.guardadoEn : Infinity;
  const cacheVigente = cache && edadCache >= 0 && edadCache < INTERVALO_CACHE_STOCK;
  if (!forzarActualizacion && !stockDesactualizado && cacheVigente) {
    aplicarStockDeHoja(cache.datos);
    estadoStock = "cargado";
    mensajeErrorStock = "";
    ultimaCargaStock = cache.guardadoEn;
    document.getElementById("estado-stock").textContent =
      "Stock recuperado de la caché local y actualizado recientemente.";
    mostrarProductos();
    actualizarCarrito();
    return true;
  }
  if (cache && !cacheVigente) {
    try {
      localStorage.removeItem(CLAVE_CACHE_STOCK);
    } catch (error) {
      console.warn("No se pudo eliminar la caché vencida del stock:", error);
    }
  }

  if ((estadoStock === "error" || stockDesactualizado)
    && ahora - ultimoIntentoStock < INTERVALO_REINTENTO_STOCK) {
    return false;
  }

  estadoStock = "cargando";
  stockDesactualizado = false;
  ultimoIntentoStock = ahora;
  const estadoStockElemento = document.getElementById("estado-stock");
  estadoStockElemento.textContent = "Consultando disponibilidad...";
  mostrarProductos();

  cargaStockEnCurso = (async () => {
    try {
      const respuesta = await fetch(SHEET_CSV_URL);
      if (!respuesta.ok) {
        const detalle = respuesta.status === 429
          ? "La hoja alcanzó el límite de consultas (HTTP 429). Revisá el límite de tu plan de SheetDB."
          : `La consulta de stock respondió con estado ${respuesta.status}.`;
        throw new Error(detalle);
      }

      const stockData = await respuesta.json();
      if (!Array.isArray(stockData)) {
        throw new Error("La consulta de stock no devolvió una lista de productos.");
      }

      aplicarStockDeHoja(stockData);
      estadoStock = "cargado";
      stockDesactualizado = false;
      mensajeErrorStock = "";
      const guardadoEn = Date.now();
      ultimaCargaStock = guardadoEn;
      estadoStockElemento.textContent = "Stock consultado. KOA confirmará la disponibilidad antes de aprobar el pedido.";
      try {
        localStorage.setItem(CLAVE_CACHE_STOCK, JSON.stringify({ guardadoEn, datos: stockData }));
      } catch (error) {
        console.warn("No se pudo guardar una copia local del stock:", error);
      }
      mostrarProductos();
      actualizarCarrito();
      return true;
    } catch (error) {
      console.error("Error al cargar stock:", error);
      mensajeErrorStock = error instanceof Error ? error.message : String(error);
      if (cache) {
        aplicarStockDeHoja(cache.datos);
        estadoStock = "cargado";
        stockDesactualizado = true;
        estadoStockElemento.textContent = `${mensajeErrorStock} Se muestra el último stock guardado, pero no se pueden confirmar pedidos hasta actualizarlo. Recargá la página para volver a intentar.`;
      } else {
        estadoStock = "error";
        estadoStockElemento.textContent = `${mensajeErrorStock} No se pudo verificar el stock. Recargá la página para volver a intentar.`;
      }
      mostrarProductos();
      actualizarCarrito();
      return false;
    } finally {
      cargaStockEnCurso = null;
    }
  })();

  return cargaStockEnCurso;
}

function actualizarStockSiVencido() {
  if (estadoStock !== "cargado" || stockDesactualizado
    || Date.now() - ultimaCargaStock < INTERVALO_CACHE_STOCK) {
    return;
  }
  void cargarStock();
}

async function finalizarPedido() {
  if (finalizandoPedido) return;

  if (carrito.length === 0) {
    alert('Agregá al menos un producto al carrito antes de finalizar.');
    return;
  }

  const nombre = document.getElementById('nombreCliente').value.trim();
  const tipoEntrega = document.querySelector('input[name="tipoEntrega"]:checked');
  const direccionInput = document.getElementById('direccionCliente');

  if (!nombre) {
    avisarYGuiar('Completá tu nombre de Retiro.', document.getElementById('nombreCliente'));
    return;
  }

  if (!tipoEntrega) {
    avisarYGuiar(
      'Seleccioná cómo querés recibir el pedido: retiro en local.',
      document.querySelector('input[name="tipoEntrega"]')
    );
    return;
  }

  const medioPago = document.querySelector('input[name="medioPago"]:checked');
  if (!medioPago) {
    avisarYGuiar(
      'Seleccioná una opción de pago.',
      document.querySelector('input[name="medioPago"]')
    );
    return;
  }

  const metodo = tipoEntrega.value;
  const direccion = direccionInput.value.trim();

  if (metodo === 'delivery' && !direccion) {
    avisarYGuiar('Por favor, ingresá la dirección de entrega.', direccionInput);
    return;
  }

  const ventanaWhatsApp = window.open('about:blank', '_blank');
  if (!ventanaWhatsApp) {
    alert('Permití las ventanas emergentes para abrir WhatsApp.');
    return;
  }

  const botonFinalizar = document.querySelector('.btn-principal');
  finalizandoPedido = true;
  botonFinalizar.disabled = true;
  botonFinalizar.textContent = 'Consultando disponibilidad...';
  let whatsappAbierto = false;

  try {
    const preciosAnteriores = new Map(carrito.map(item => [item, item.precio]));

    if (!await cargarStock(true)) {
      alert(`${document.getElementById("estado-stock").textContent} El pedido no se abrió en WhatsApp.`);
      return;
    }

    let cambioPrecio = false;

    for (const item of carrito) {
      if (!item || typeof item.id !== 'string' || !Number.isInteger(item.cantidad) || item.cantidad < 1) {
        alert('Hay un artículo inválido en el carrito. Revisá el pedido antes de continuar.');
        return;
      }

      if (item.tipo === "combo") {
        const combo = COMBOS.find(opcion => opcion.id === item.comboId && opcion.publicado);
        if (!combo || !precioValido(combo.precio)) {
          alert('Uno de los combos no está disponible o no tiene un precio confirmado. Revisá el pedido antes de continuar.');
          return;
        }

        for (const extra of item.extras || []) {
          const varianteExtra = obtenerVariante(extra.id);
          if (!varianteExtra || !precioValido(varianteExtra.precio) || !Number.isInteger(extra.cantidad) || extra.cantidad < 1) {
            alert('Uno de los extras no tiene precio confirmado. No se abrió WhatsApp.');
            return;
          }
          if (extra.precio !== varianteExtra.precio) {
            extra.precio = varianteExtra.precio;
            cambioPrecio = true;
          }
        }

        const nuevoPrecioCombo = combo.precio + (item.extras || []).reduce(
          (total, extra) => total + extra.precio * extra.cantidad,
          0
        );
        if (preciosAnteriores.get(item) !== nuevoPrecioCombo) cambioPrecio = true;
        item.precio = nuevoPrecioCombo;
      } else {
        const variante = obtenerVariante(item.id);
        if (!variante || !precioValido(variante.precio)) {
          alert('Uno de los productos no tiene precio confirmado. No se abrió WhatsApp.');
          return;
        }

        if (preciosAnteriores.get(item) !== variante.precio) {
          item.precio = variante.precio;
          cambioPrecio = true;
        }
      }
    }

    for (const [id, cantidad] of obtenerDemandasCombosCarrito()) {
      const combo = COMBOS.find(opcion => opcion.id === id && opcion.publicado);
      if (!combo || combo.stock < cantidad) {
        alert(`No hay stock suficiente del combo ${combo?.nombre || id}. Ajustá el carrito e intentá nuevamente.`);
        return;
      }
    }

    for (const [id, cantidad] of obtenerDemandasCarrito()) {
      const variante = obtenerVariante(id);
      if (!variante || variante.stock < cantidad) {
        const producto = productos.find(opcion => opcion.variantes.some(item => item.id === id));
        alert(`No hay stock suficiente de ${producto?.nombre || id} para completar el pedido. Ajustá el carrito e intentá nuevamente.`);
        return;
      }
    }

    if (cambioPrecio) {
      guardarCarrito();
      actualizarCarrito();
      alert('Los precios fueron actualizados. Revisá el nuevo total y finalizá el pedido nuevamente.');
      return;
    }

    const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    const lineasProductos = carrito.flatMap(item => {
      const subtotal = item.precio * item.cantidad;
      if (item.tipo !== "combo") {
        const variante = item.sabor ? ` (${item.sabor})` : '';
        return [`• ${item.nombre}${variante} — ${item.cantidad} × $${item.precio} = $${subtotal}`];
      }

      const combo = COMBOS.find(opcion => opcion.id === item.comboId);
      const lineas = [`• Combo ${item.nombre} — ${item.cantidad} × $${item.precio} = $${subtotal}`];
      if (combo) {
        lineas.push(`  Precio promocional: $${combo.precio} por combo`);
        lineas.push(`  Incluye por combo: ${combo.incluye.map(descripcionComponente).join(", ")}`);
      }
      if (item.extras?.length) {
        lineas.push(`  Extras por combo: ${item.extras.map(extra => {
          const variante = obtenerVariante(extra.id);
          const producto = productos.find(opcion => opcion.variantes.some(itemVariante => itemVariante.id === extra.id));
          const nombreExtra = `${producto?.nombre || extra.id}${variante?.sabor ? ` (${variante.sabor})` : ""}`;
          return `${nombreExtra} ×${extra.cantidad} ($${extra.precio} c/u)`;
        }).join(", ")}`);
      }
      return lineas;
    });

    const nombrePago = medioPago.value === 'transferencia'
      ? 'Transferencia bancaria'
      : 'Efectivo al retirar';
    const lineasMensaje = [
      '🛒 *Solicitud de pedido Köa*',
      'Estado inicial: Pedido recibido',
      '',
      ...lineasProductos,
      '',
      `*Total estimado:* $${total}`,
      '',
      '*Datos del pedido*',
      `Nombre: ${nombre}`,
      `Medio de pago: ${nombrePago}`,
      `Forma de entrega: Retiro en local`,
      '',
      '*Siguiente paso:*',
      'Esperá la confirmación de stock y precio.',
      medioPago.value === 'transferencia'
        ? 'No transfieras hasta recibir el estado “Pendiente de pago”.'
        : 'Al confirmar el pedido, aboná en efectivo al retirar.',
      ''
    ];

    if (metodo === 'delivery') {
      lineasMensaje.splice(lineasMensaje.length - 1, 0, `Dirección: ${direccion}`);
    }

    const telefono = '5491138599611';
    const mensaje = encodeURIComponent(lineasMensaje.join('\n'));
    const url = `https://wa.me/${telefono}?text=${mensaje}`;

    ventanaWhatsApp.location.href = url;
    whatsappAbierto = true;
  } finally {
    if (!whatsappAbierto) {
      ventanaWhatsApp.close();
    }
    finalizandoPedido = false;
    botonFinalizar.disabled = false;
    botonFinalizar.textContent = 'Finalizar pedido';
  }
}

document.getElementById("busqueda-productos").addEventListener("input", () => {
  mostrarProductos();
  actualizarStockSiVencido();
});
document.getElementById("busqueda-productos").addEventListener("keydown", evento => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    evento.currentTarget.blur();
    navegarA("buscar");
  }
});
document.addEventListener("keydown", evento => {
  if (evento.key === "Escape" && !document.getElementById("pantalla-carrito").hidden) {
    cerrarCarrito();
  }
});
window.addEventListener("popstate", () => {
  const modal = document.getElementById("pantalla-carrito");
  if (!modal.hidden && !modal.classList.contains("cerrando")) {
    carritoHistorialActivo = false;
    cerrarCarrito(false);
  }
});

inicializarCarruselInicio();
actualizarCarrito();
cargarStock();
inicializarTutorial();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .catch(error => console.error("No se pudo registrar el Service Worker de KOA:", error));
}
