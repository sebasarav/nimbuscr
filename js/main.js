// NimbusCR - scripts del sitio (sin dependencias externas)

// Año automático en el pie de página
document.querySelectorAll('.anio').forEach(function (e) { e.textContent = new Date().getFullYear(); });

// ---------- Rastreo de envíos (simulado) ----------
var ENVIOS = {
  'NCR-1001': { destino: 'Liberia, Guanacaste', estado: 'En tránsito', eventos: [
    ['Paquete recibido en bodega central', 'San José', '02/12/2026 08:15', true],
    ['Clasificado y cargado en unidad NC-14', 'San José', '02/12/2026 13:40', true],
    ['En ruta hacia Guanacaste', 'Cañas', '03/12/2026 07:05', true],
    ['Entrega al destinatario', 'Liberia', 'Pendiente', false]] },
  'NCR-1002': { destino: 'Limón centro', estado: 'Entregado', eventos: [
    ['Paquete recibido en bodega central', 'San José', '28/11/2026 09:00', true],
    ['En ruta hacia el Caribe', 'Guápiles', '28/11/2026 15:20', true],
    ['Entregado - firmó: M. Rojas', 'Limón', '29/11/2026 10:45', true]] },
  'NCR-1003': { destino: 'Pérez Zeledón', estado: 'En bodega', eventos: [
    ['Guía generada por el cliente', 'Heredia', '04/12/2026 16:30', true],
    ['Paquete recibido en bodega central', 'San José', '05/12/2026 08:10', true],
    ['Salida a ruta sur', 'San José', 'Programado', false]] }
};

var formRastreo = document.getElementById('form-rastreo');
if (formRastreo) {
  formRastreo.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var codigo = document.getElementById('codigo').value.trim().toUpperCase();
    var salida = document.getElementById('resultado');
    var envio = ENVIOS[codigo];
    salida.innerHTML = '';
    if (!envio) {
      salida.className = 'mensaje error';
      salida.textContent = 'No se encontró el código "' + codigo + '". Pruebe con NCR-1001, NCR-1002 o NCR-1003.';
      return;
    }
    salida.className = 'mensaje ok';
    var h = document.createElement('h3'); h.textContent = 'Envío ' + codigo; salida.appendChild(h);
    var p = document.createElement('p');
    p.innerHTML = 'Destino: <strong></strong> &nbsp; Estado: <span class="estado"></span>';
    p.querySelector('strong').textContent = envio.destino;
    p.querySelector('.estado').textContent = envio.estado;
    salida.appendChild(p);
    var ul = document.createElement('ul'); ul.className = 'linea';
    envio.eventos.forEach(function (e) {
      var li = document.createElement('li'); if (e[3]) li.className = 'hecho';
      li.textContent = e[0];
      var s = document.createElement('small'); s.textContent = e[1] + ' · ' + e[2];
      li.appendChild(s); ul.appendChild(li);
    });
    salida.appendChild(ul);
  });
}

// ---------- Formulario de cotización (simulado) ----------
var formCot = document.getElementById('form-cotizacion');
if (formCot) {
  formCot.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var salida = document.getElementById('resultado-cot');
    if (!formCot.checkValidity()) {
      salida.className = 'mensaje error';
      salida.textContent = 'Por favor complete todos los campos obligatorios correctamente.';
      return;
    }
    var nombre = document.getElementById('nombre').value.trim();
    var numero = 'COT-' + Math.floor(100000 + Math.random() * 900000);
    salida.className = 'mensaje ok';
    salida.textContent = '¡Gracias, ' + nombre + '! Su solicitud ' + numero +
      ' fue recibida. Un asesor de NimbusCR le contactará en menos de 24 horas hábiles.';
    formCot.reset();
  });
}
