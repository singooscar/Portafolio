/* [PÁGINA CONTACTO - VALIDACIÓN, MODAL DE ERRORES Y ENVÍO POR MAILTO] */
(function () {
  /* [CONTACTO - REFERENCIAS A LOS ELEMENTOS DEL FORMULARIO Y DEL MODAL] */
  var formulario = document.getElementById("formulario-contacto");
  var campoNombre = document.getElementById("nombre-contacto");
  var campoCorreo = document.getElementById("correo-contacto");
  var campoMensaje = document.getElementById("mensaje-contacto");
  var estadoCorreo = document.getElementById("estado-correo");

  var modalError = document.getElementById("modal-error");
  var listaErrores = document.getElementById("lista-errores");
  var botonCerrarX = document.getElementById("modal-cerrar-x");
  var botonOk = document.getElementById("modal-boton-ok");

  if (
    !formulario ||
    !campoNombre ||
    !campoCorreo ||
    !campoMensaje ||
    !modalError ||
    !listaErrores ||
    !botonCerrarX ||
    !botonOk
  ) {
    return;
  }

  /* [CONTACTO - FUNCIONES PARA ABRIR Y CERRAR EL MODAL DE ERRORES] */
  function abrirModal(mensajes) {
    listaErrores.innerHTML = "";

    for (var i = 0; i < mensajes.length; i++) {
      var elementoLista = document.createElement("li");
      elementoLista.textContent = mensajes[i];
      listaErrores.appendChild(elementoLista);
    }

    modalError.hidden = false;
    botonOk.focus();
  }

  function cerrarModal() {
    modalError.hidden = true;
  }

  botonCerrarX.addEventListener("click", cerrarModal);
  botonOk.addEventListener("click", cerrarModal);

  modalError.addEventListener("click", function (evento) {
    if (evento.target === modalError) {
      cerrarModal();
    }
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !modalError.hidden) {
      cerrarModal();
    }
  });

  /* [CONTACTO - VALIDACIÓN DEL FORMULARIO AL ENVIAR] */
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var errores = [];

    var nombre = campoNombre.value.trim();
    var correo = campoCorreo.value.trim();
    var mensaje = campoMensaje.value.trim();

    if (nombre === "") {
      errores.push("Debes ingresar tu nombre.");
    } else if (!campoNombre.checkValidity()) {
      errores.push("El nombre debe tener al menos 2 caracteres.");
    }

    if (correo === "") {
      errores.push("Debes ingresar tu correo electrónico.");
    } else if (!campoCorreo.checkValidity()) {
      errores.push("Debes ingresar un correo electrónico válido.");
    }

    if (mensaje === "") {
      errores.push("Debes escribir un mensaje.");
    } else if (!campoMensaje.checkValidity()) {
      errores.push("El mensaje debe tener al menos 10 caracteres.");
    }

    /* [CONTACTO - VALIDACIÓN DEL GRUPO CHOICE (1 OPCIÓN OBLIGATORIA)] */
    var opcionesMotivo = document.querySelectorAll('input[name="motivo"]');
    var motivoSeleccionado = "";
    var cantidadMotivo = 0;

    for (var i = 0; i < opcionesMotivo.length; i++) {
      if (opcionesMotivo[i].checked) {
        cantidadMotivo = cantidadMotivo + 1;
        motivoSeleccionado = opcionesMotivo[i].value;
      }
    }

    if (cantidadMotivo === 0) {
      errores.push("Debes seleccionar 1 opción en Choice (motivo de contacto).");
    }

    /* [CONTACTO - VALIDACIÓN DEL GRUPO CHECKBOX (MÍNIMO 2 OPCIONES)] */
    var opcionesIntereses = document.querySelectorAll('input[name="intereses"]');
    var interesesSeleccionados = [];
    var cantidadIntereses = 0;

    for (var j = 0; j < opcionesIntereses.length; j++) {
      if (opcionesIntereses[j].checked) {
        cantidadIntereses = cantidadIntereses + 1;
        interesesSeleccionados.push(opcionesIntereses[j].value);
      }
    }

    if (cantidadIntereses < 2) {
      errores.push("Debes seleccionar al menos 2 opciones en Checkbox (áreas de interés).");
    }

    /* [CONTACTO - MOSTRAR MODAL SI HAY ERRORES] */
    if (errores.length > 0) {
      if (estadoCorreo) {
        estadoCorreo.hidden = true;
      }
      abrirModal(errores);
      return;
    }

    /* [CONTACTO - ARMADO DEL CORREO MAILTO Y CONFIRMACIÓN] */
    var textoIntereses = "";
    for (var k = 0; k < interesesSeleccionados.length; k++) {
      if (k > 0) {
        textoIntereses = textoIntereses + ", ";
      }
      textoIntereses = textoIntereses + interesesSeleccionados[k];
    }

    var asunto = "Consulta sobre mi portafolio";
    var cuerpo =
      "Nombre: " + nombre + "\r\n" +
      "Correo para responder: " + correo + "\r\n" +
      "Motivo de contacto (Choice): " + motivoSeleccionado + "\r\n" +
      "Áreas de interés (Checkbox): " + textoIntereses + "\r\n\r\n" +
      "Mensaje:\r\n" + mensaje;

    var urlMailto =
      "mailto:oscarsingo20004@gmail.com" +
      "?subject=" + encodeURIComponent(asunto) +
      "&body=" + encodeURIComponent(cuerpo);

    if (estadoCorreo) {
      estadoCorreo.textContent = "Se abrió tu aplicación de correo con tu consulta lista para enviar.";
      estadoCorreo.hidden = false;
    }

    window.location.href = urlMailto;
  });
})();
