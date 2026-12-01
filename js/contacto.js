(function () {
  var formulario = document.getElementById("formulario-contacto");
  var campoNombre = document.getElementById("nombre-contacto");
  var campoCorreo = document.getElementById("correo-contacto");
  var campoMensaje = document.getElementById("mensaje-contacto");
  var estadoCorreo = document.getElementById("estado-correo");

  if (!formulario || !campoNombre || !campoCorreo || !campoMensaje) {
    return;
  }

  formulario.addEventListener("submit", function (evento) {
    if (!formulario.checkValidity()) {
      return;
    }

    evento.preventDefault();

    var nombre = campoNombre.value.trim();
    var correo = campoCorreo.value.trim();
    var mensaje = campoMensaje.value.trim();

    var asunto = "Consulta sobre mi portafolio";
    var cuerpo =
      "Nombre: " + nombre + "\r\n" +
      "Correo para responder: " + correo + "\r\n\r\n" +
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
