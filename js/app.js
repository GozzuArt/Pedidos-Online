const SHEET_CSV_URL = 'https://sheetdb.io/api/v1/bo51n4scc3xwn';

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
      { id: "cono-eco-chocolate-negro", sabor: "Chocolate Negro", imagen: "img/cono-eco-chocolate-negro.jpg", stock: 0, precio: 1600 },
      { id: "cono-eco-chocolate-blanco", sabor: "Chocolate Blanco", imagen: "img/cono-eco-chocolate-blanco.jpg", stock: 0, precio: 1600 }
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
    nombre: "TERMIDOR",
    precio: 1900,
    categoria: "Bebidas",
    descripcion: "Vino espumante",
    variantes: [
      { id: "termidor", sabor: "Original", imagen: "img/termidor.jpg", stock: 0, precio: 1900 }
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

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let categoriaActual = "Todos";
let estadoStock = "cargando";
let finalizandoPedido = false;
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
  if (estadoStock === "error") return "No se pudo verificar la disponibilidad";
  return variante.stock > 0 ? `Stock: ${variante.stock}` : "Agotado";
}

function estadoBoton(variante) {
  if (estadoStock === "cargando") return "Consultando...";
  if (estadoStock === "error") return "Disponibilidad sin verificar";
  if (!precioValido(variante.precio)) return "Precio no disponible";
  return variante.stock > 0 ? "Agregar" : "Sin stock";
}

function puedeAgregar(variante) {
  return estadoStock === "cargado" && variante.stock > 0 && precioValido(variante.precio);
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
      <p class="stock ${varianteActual.stock > 0 ? '' : 'sin-stock'}" id="stock-${index}">${textoStock(varianteActual)}</p>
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

  let claseStock = 'sin-stock';
  if (estadoStock === 'cargado' && variante.stock > 5) {
    claseStock = 'stock-alto';
  } else if (estadoStock === 'cargado' && variante.stock > 0) {
    claseStock = 'stock-bajo';
  }

  stockElement.className = `stock ${claseStock}`;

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
}

function navegarA(seccion) {
  if (seccion === "carrito") {
    abrirCarrito();
    return;
  }

  document.querySelectorAll(".nav-opcion").forEach(opcion => {
    const seleccionada = opcion.dataset.seccion === seccion;
    opcion.classList.toggle("activo", seleccionada);
    if (seleccionada) {
      opcion.setAttribute("aria-current", "page");
    } else {
      opcion.removeAttribute("aria-current");
    }
  });

  if (seccion === "inicio") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (seccion === "categorias") {
    document.getElementById("seccion-categorias").scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (seccion === "buscar") {
    const busqueda = document.getElementById("busqueda-productos");
    busqueda.scrollIntoView({ behavior: "smooth", block: "center" });
    busqueda.focus({ preventScroll: true });
  }
}

let elementoEnfoqueCarrito = null;
let seccionAnteriorCarrito = "inicio";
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
  const opcionActiva = document.querySelector(".nav-opcion.activo");
  seccionAnteriorCarrito = opcionActiva?.dataset.seccion || "inicio";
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
    navegarA(seccionAnteriorCarrito === "carrito" ? "inicio" : seccionAnteriorCarrito);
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

  const itemExistente = carrito.find(item => item.id === variante.id);

  if (itemExistente) {
    if (itemExistente.cantidad >= variante.stock) {
      alert('Ya agregaste todas las unidades disponibles.');
      return;
    }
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

  let varianteEncontrada = null;

  for (const producto of productos) {
    const variante = producto.variantes.find(v => v.id === item.id);
    if (variante) {
      varianteEncontrada = variante;
      break;
    }
  }

  if (!varianteEncontrada) return;

  if (item.cantidad >= varianteEncontrada.stock) {
    alert('No hay más unidades disponibles de este producto.');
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
    const variante = productos
      .flatMap(producto => producto.variantes)
      .find(productoVariante => productoVariante.id === item.id);
    const imagen = variante?.imagen || "img/tarjeta 2.jfif";

    li.innerHTML = `
      <img class="imagen-carrito" src="${imagen}" alt="" loading="lazy">
      <div class="detalle-carrito">
        <strong>${item.nombre}</strong>
        ${item.sabor ? `<span class="sabor-carrito">${item.sabor}</span>` : ''}
        <span class="precio-carrito">$${item.precio}</span>
        <div class="control-cantidad" aria-label="Cantidad de ${item.nombre}">
          <button type="button" aria-label="Disminuir cantidad" onclick="disminuirCantidad(${index})">−</button>
          <span>${item.cantidad}</span>
          <button type="button" aria-label="Aumentar cantidad" onclick="aumentarCantidad(${index})">+</button>
        </div>
      </div>
      <strong class="subtotal-carrito">$${item.precio * item.cantidad}</strong>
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
}

async function cargarStock() {
  estadoStock = "cargando";
  const estadoStockElemento = document.getElementById("estado-stock");
  estadoStockElemento.textContent = "Consultando disponibilidad...";
  mostrarProductos();

  try {
    const respuesta = await fetch(SHEET_CSV_URL);
    if (!respuesta.ok) {
      throw new Error(`La consulta de stock respondió con estado ${respuesta.status}`);
    }

    const stockData = await respuesta.json();
    if (!Array.isArray(stockData)) {
      throw new Error('La consulta de stock no devolvió una lista de productos');
    }

    stockData.forEach(itemStock => {
      const idSheet = (itemStock.id || '').trim().toLowerCase();
      if (!idSheet) return;

      for (const producto of productos) {
        const variante = producto.variantes.find(v => v.id.toLowerCase() === idSheet);

        if (variante) {
          const stock = Number(itemStock.stock);
          variante.stock = Number.isInteger(stock) && stock >= 0 ? stock : 0;

          if (itemStock.precio !== undefined && itemStock.precio !== '') {
            const precio = Number(itemStock.precio);
            variante.precio = precioValido(precio) ? precio : null;
          }

          if (itemStock.img && itemStock.img.trim() !== '') {
            variante.imagen = itemStock.img.trim();
          }

          break;
        }
      }
    });

    estadoStock = "cargado";
    estadoStockElemento.textContent = "Stock consultado. KOA confirmará la disponibilidad antes de aprobar el pedido.";
    mostrarProductos();
    actualizarCarrito();
    return true;
  } catch (error) {
    console.error('Error al cargar stock:', error);
    estadoStock = "error";
    estadoStockElemento.textContent = "No se pudo consultar el stock. Intentá finalizar el pedido nuevamente.";
    mostrarProductos();
    actualizarCarrito();
    return false;
  }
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
    const preciosAnteriores = new Map(
      carrito.map(item => [item.id, item.precio])
    );

    if (!await cargarStock()) {
      alert('No se pudo consultar el stock. El pedido no se abrió en WhatsApp.');
      return;
    }

    let cambioPrecio = false;

    for (const item of carrito) {
      if (!item || typeof item.id !== 'string' || !Number.isInteger(item.cantidad) || item.cantidad < 1) {
        alert('Hay un artículo inválido en el carrito. Revisá el pedido antes de continuar.');
        return;
      }

      const variante = productos
        .flatMap(producto => producto.variantes)
        .find(productoVariante => productoVariante.id === item.id);

      if (!variante || !precioValido(variante.precio)) {
        alert('Uno de los productos no tiene precio confirmado. No se abrió WhatsApp.');
        return;
      }

      if (variante.stock < item.cantidad) {
        alert(`No hay suficientes unidades de ${item.nombre}. Ajustá la cantidad antes de continuar.`);
        return;
      }

      if (preciosAnteriores.get(item.id) !== variante.precio) {
        item.precio = variante.precio;
        cambioPrecio = true;
      }
    }

    if (cambioPrecio) {
      guardarCarrito();
      actualizarCarrito();
      alert('Los precios fueron actualizados. Revisá el nuevo total y finalizá el pedido nuevamente.');
      return;
    }

    const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    const lineasProductos = carrito.map(item => {
      const subtotal = item.precio * item.cantidad;
      const variante = item.sabor ? ` (${item.sabor})` : '';
      return `• ${item.nombre}${variante} — ${item.cantidad} × $${item.precio} = $${subtotal}`;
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

document.getElementById("busqueda-productos").addEventListener("input", mostrarProductos);
document.getElementById("busqueda-productos").addEventListener("keydown", evento => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    evento.currentTarget.blur();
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

actualizarCarrito();
cargarStock();
inicializarTutorial();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .catch(error => console.error("No se pudo registrar el Service Worker de KOA:", error));
}
