// NAVEGACIÓN ENTRE INTERFACES



const botones = document.querySelectorAll("nav button");

const pantallas = document.querySelectorAll(".screen");



botones.forEach(function(boton) {



  boton.addEventListener("click", function() {



    botones.forEach(function(b) {

      b.classList.remove("active");

    });



    pantallas.forEach(function(p) {

      p.classList.remove("active");

    });



    boton.classList.add("active");



    const destino = boton.getAttribute("data-target");



    document.getElementById(destino).classList.add("active");



  });



});





// MENSAJES DE PRODUCTOS



function mostrar(categoria) {



  alert("Has seleccionado la categoría: " + categoria);



}





// ASISTENTE DE COMPRAS POR VOZ SIMULADO



function pedidoVoz() {



  const pedido = prompt(

    "Escribe lo que deseas pedir. Ejemplo: 2 kilos de tomate"

  );



  if (pedido && pedido.trim() !== "") {



    document.getElementById("respuestaVoz").textContent =

      "Pedido reconocido: " + pedido +

      ". Revisa los productos antes de confirmar.";



    document.getElementById("pedido").value = pedido;



  }



}





// ENVIAR PEDIDO



function enviarPedido() {



  const pedido = document.getElementById("pedido").value;



  if (pedido.trim() === "") {



    alert("Escribe o registra tu pedido.");



  } else {



    document.getElementById("estadoPedido").textContent =

      "Pedido registrado: " + pedido +

      ". Estado: pendiente de confirmación.";



    alert("Tu pedido de demostración fue registrado.");



  }



}





// SEGUIMIENTO



function seguimiento() {



  document.getElementById("estadoPedido").textContent =

    "Tu pedido está en preparación. Pronto recibirás una actualización.";



}





// REPETIR COMPRA



function repetirCompra() {



  alert("Tu lista semanal se agregó nuevamente al carrito.");



}





// COMPARAR PRECIOS



function comparar() {



  document.getElementById("comparacion").textContent =

    "La mejor opción de ejemplo es el Puesto B: S/ 3.50 por kilogramo.";



}





// RECOMENDACIONES INTELIGENTES SIMULADAS



function recomendar() {



  document.getElementById("recomendacion").textContent =

    "Recomendación simulada: puedes comprar el tomate en el Puesto B por S/ 3.50. Revisa la calidad y disponibilidad antes de agregarlo.";



}





// CONFIRMAR COMPRA



function confirmarCompra() {



  const entrega = document.getElementById("entrega").value;

  const horario = document.getElementById("horario").value;



  if (horario === "") {



    alert("Selecciona un horario.");



  } else {



    document.getElementById("confirmacion").textContent =

      "Pedido de demostración: " + entrega +

      " programado para las " + horario +

      ". Revisa los datos antes de continuar.";



  }



}





// CONSULTAR PEDIDOS



function verPedidos() {



  document.getElementById("detallePedidos").textContent =

    "Tienes 5 pedidos pendientes de preparación.";



}





// ACTUALIZAR INVENTARIO



function actualizarProducto() {



  const producto = document.getElementById("producto").value;

  const precio = document.getElementById("precio").value;

  const stock = document.getElementById("stock").value;



  if (

    producto.trim() === "" ||

    precio === "" ||

    stock === "" ||

    Number(precio) < 0 ||

    Number(stock) < 0

  ) {



    alert("Completa correctamente todos los campos.");



  } else {



    document.getElementById("resultadoProducto").textContent =

      "Producto: " + producto +

      " | Precio: S/ " + precio +

      " | Stock: " + stock +

      ". Cambios simulados correctamente.";



  }



}





// PREDICCIÓN DE INVENTARIO SIMULADA



function predecirInventario() {



  document.getElementById("prediccion").textContent =

    "Análisis de demostración: el tomate presenta una demanda elevada. Se recomienda revisar el stock y considerar una reposición de 10 kg. El comerciante decide si acepta la sugerencia.";



}