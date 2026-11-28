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
let categoriaActual = "Helados";
let estadoStock = "cargando";
let finalizandoPedido = false;
const CLAVE_TUTORIAL_COMPLETADO = "koa_tutorial_v1_completed";
const TARJETAS_TUTORIAL = [
  {
    imagen: "img/tarjeta 1.jfif",
    alt: "Ilustración de una persona explorando productos en su celular",
    titulo: "¡Elegí tus favoritos!",
    descripcion: "Explorá el catálogo, descubrí todo lo que tenemos y agregá tus productos al carrito."
  },
  {
    imagen: "img/tarjeta 2.jfif",
    alt: "Ilustración de un carrito con productos seleccionados",
    titulo: "¡Tu pedido, a tu manera!",
    descripcion: "Revisá los productos, modificá las cantidades y comprobá el total antes de continuar."
  },
  {
    imagen: "img/tarjeta 3.jfif",
    alt: "Ilustración de opciones de pago",
    titulo: "¡Vos elegís cómo pagar!",
    descripcion: "Elegí transferencia bancaria o efectivo al retirar. ¡La opción que te quede más cómoda!"
  },
  {
    imagen: "img/tarjeta 4.jfif",
    alt: "Ilustración de una persona retirando su pedido",
    titulo: "¡Y listo! Vení a retirar.",
    descripcion: "Enviá tu pedido por WhatsApp. Lo confirmamos, lo preparamos y te avisamos cuando esté listo."
  }
];
let indiceTarjetaTutorial = 0;
let elementoEnfoqueTutorial = null;
let inicioDeslizamientoTutorial = null;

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

  const filtrados = productos.filter(p => p.categoria === categoriaActual);

  filtrados.forEach((producto, index) => {
    const varianteActual = producto.variantes[0];

    const div = document.createElement("div");
    div.className = "producto";

    div.innerHTML = `
      <div class="carousel ${producto.variantes.length > 1 ? 'tiene-variantes' : ''}" id="carousel-${index}" data-variante="0">
        <img src="${varianteActual.imagen}" class="img-producto" alt="${producto.nombre} - ${varianteActual.sabor}" draggable="false">
      </div>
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

function cambiarCategoria(categoria) {
  categoriaActual = categoria;
  mostrarProductos();
}

function agregarAlCarrito(index) {
  const filtrados = productos.filter(p => p.categoria === categoriaActual);
  const producto = filtrados[index];

  const carousel = document.getElementById(`carousel-${index}`);
  const varianteIndex = parseInt(carousel.dataset.variante || 0);
  const variante = producto.variantes[varianteIndex];

  if (estadoStock !== "cargado") {
    alert('No se pudo verificar la disponibilidad. Intentá nuevamente en unos momentos.');
    return;
  }

  if (!precioValido(variante.precio)) {
    alert('Este producto no tiene un precio válido y no se puede agregar al pedido.');
    return;
  }

  if (variante.stock <= 0) {
    alert('Producto sin stock');
    return;
  }

  const itemExistente = carrito.find(item => item.id === variante.id);

  if (itemExistente) {
    if (itemExistente.cantidad >= variante.stock) {
      alert('No hay más unidades disponibles');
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
    alert('No hay más stock disponible');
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

  lista.innerHTML = '';
  mensajeVacio.textContent = carrito.length === 0 ? 'Tu carrito está vacío' : '';

  let total = 0;

  carrito.forEach((item, index) => {
    const li = document.createElement('li');

    li.innerHTML = `
      ${item.nombre} ${item.sabor ? `(${item.sabor})` : ''}
      <br>
      Cantidad:
      <button onclick="disminuirCantidad(${index})">➖</button>
      ${item.cantidad}
      <button onclick="aumentarCantidad(${index})">➕</button>
      <br>
      Subtotal: $${item.precio * item.cantidad}
    `;

    lista.appendChild(li);
    total += item.precio * item.cantidad;
  });

  document.getElementById('total').textContent = `Total: $${total}`;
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
    estadoStockElemento.textContent = "Disponibilidad consultada. KOA confirmará el stock antes de aceptar el pedido.";
    mostrarProductos();
    actualizarCarrito();
    return true;
  } catch (error) {
    console.error('Error al cargar stock:', error);
    estadoStock = "error";
    estadoStockElemento.textContent = "No se pudo verificar la disponibilidad. No agregues productos ni envíes el pedido hasta volver a intentarlo.";
    mostrarProductos();
    actualizarCarrito();
    return false;
  }
}

async function finalizarPedido() {
  if (finalizandoPedido) return;

  if (carrito.length === 0) {
    alert('El carrito está vacío');
    return;
  }

  const nombre = document.getElementById('nombreCliente').value.trim();
  const tipoEntrega = document.querySelector('input[name="tipoEntrega"]:checked');
  const direccionInput = document.getElementById('direccionCliente');

  if (!nombre) {
    alert('Por favor, ingresá tu nombre');
    return;
  }

  if (!tipoEntrega) {
    alert('Seleccioná una opción de entrega');
    return;
  }

  const medioPago = document.querySelector('input[name="medioPago"]:checked');
  if (!medioPago) {
    alert('Seleccioná un medio de pago');
    return;
  }

  const metodo = tipoEntrega.value;
  const direccion = direccionInput.value.trim();

  if (metodo === 'delivery' && !direccion) {
    alert('Por favor, ingresá la dirección de entrega');
    return;
  }

  const ventanaWhatsApp = window.open('about:blank', '_blank');
  if (!ventanaWhatsApp) {
    alert('Permití las ventanas emergentes para continuar a WhatsApp.');
    return;
  }

  const botonFinalizar = document.querySelector('.btn-principal');
  finalizandoPedido = true;
  botonFinalizar.disabled = true;
  botonFinalizar.textContent = 'Verificando pedido...';
  let whatsappAbierto = false;

  try {
    const preciosAnteriores = new Map(
      carrito.map(item => [item.id, item.precio])
    );

    if (!await cargarStock()) {
      alert('No se pudo verificar la disponibilidad. No se abrió WhatsApp; intentá nuevamente más tarde.');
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
        alert('No se pudo verificar un precio válido para uno de los productos. No se abrió WhatsApp.');
        return;
      }

      if (variante.stock < item.cantidad) {
        alert(`No hay stock suficiente de ${item.nombre}. Revisá el carrito antes de continuar.`);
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
      alert('Se actualizaron uno o más precios según la consulta más reciente. Revisá el carrito y volvé a finalizar el pedido si estás de acuerdo.');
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
      '',
      ...lineasProductos,
      '',
      `Total estimado: $${total}`,
      `Nombre: ${nombre}`,
      `Medio de pago: ${nombrePago}`,
      `Retiro: ${metodo === 'delivery' ? 'Delivery' : 'Retiro en local'}`,
      'Pedido sujeto a confirmación de disponibilidad y precios por KOA.'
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

cargarStock();
inicializarTutorial();
