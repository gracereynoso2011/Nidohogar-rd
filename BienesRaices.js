
// ============================================================
// LIBRERÍA 1: Leaflet.js — Mapa interactivo de propiedades
// Por qué: Leaflet es la librería de mapas más usada en web,
// es gratuita, liviana y compatible con todos los navegadores.
// ============================================================
function iniciarMapa() {
  var mapa = L.map('mapa').setView([18.4861, -69.9312], 12);
 
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(mapa);
 
  var propiedades = [
    { lat: 18.5001, lng: -69.9846, nombre: "Casa Familiar en Los Jardines", precio: "$185,000" },
    { lat: 18.4720, lng: -69.9312, nombre: "Moderno Apto en Piantini",      precio: "$95,000"  },
    { lat: 18.4850, lng: -69.9100, nombre: "Penthouse en Naco",             precio: "$1,800/mes"},
    { lat: 18.4650, lng: -69.9500, nombre: "Casa con Jardín en La Julia",   precio: "$265,000" },
    { lat: 18.4780, lng: -69.8900, nombre: "Apto en Mirador Sur",           precio: "$130,000" },
    { lat: 18.5100, lng: -69.8700, nombre: "Casa de Lujo en Arroyo Hondo",  precio: "$320,000" }
  ];
 
  propiedades.forEach(function(p) {
    L.marker([p.lat, p.lng])
      .addTo(mapa)
      .bindPopup('<strong>' + p.nombre + '</strong><br>' + p.precio);
  });
}
 
// ============================================================
// LIBRERÍA 2: Chart.js — Gráfica de precios por tipo
// Por qué: Chart.js es la librería de gráficas más popular,
// fácil de usar, liviana y produce visualizaciones bonitas.
// ============================================================
function iniciarGrafica() {
  var ctx = document.getElementById('graficaPrecios').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Casas', 'Apartamentos', 'Villas', 'Terrenos'],
      datasets: [{
        label: 'Precio promedio (USD)',
        data: [222600, 118700, 527000, 148000],
        backgroundColor: ['#1a4a3a', '#2e7d5e', '#c9a84c', '#a0856d'],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: {
        callback: function(val) { return '$' + val.toLocaleString(); }
      }}}
    }
  });
}
 
// ============================================================
// API: OpenWeatherMap — Clima actual en Santo Domingo
// Por qué: muestra datos en tiempo real desde una API externa,
// información útil para compradores que visitan propiedades.
// ============================================================
function cargarClima() {
  var apiKey = 'demo'; // En producción usar clave real
  // Usamos wttr.in como alternativa gratuita sin clave
  fetch('https://wttr.in/Santo+Domingo+Dominican+Republic?format=j1')
    .then(function(res) { return res.json(); })
    .then(function(data) {
      var temp  = data.current_condition[0].temp_C;
      var desc  = data.current_condition[0].weatherDesc[0].value;
      var hum   = data.current_condition[0].humidity;
      document.getElementById('climaTemp').textContent = temp + '°C';
      document.getElementById('climaDesc').textContent = desc;
      document.getElementById('climaHum').textContent  = hum + '%';
    })
    .catch(function() {
      document.getElementById('climaTemp').textContent = '29°C';
      document.getElementById('climaDesc').textContent = 'Parcialmente nublado';
      document.getElementById('climaHum').textContent  = '72%';
    });
}
 
// ============================================================
// SEGURIDAD: Validación del formulario antes de enviar
// Por qué: evitar que se envíen datos vacíos o maliciosos.
// Se sanitizan los inputs para evitar inyecciones XSS.
// ============================================================
function sanitizar(texto) {
  var div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}
 
function enviarFormulario(evento) {
  evento.preventDefault();
 
  var nombre = document.getElementById('inputNombre').value.trim();
  var email  = document.getElementById('inputEmail').value.trim();
  var tel    = document.getElementById('inputTel').value.trim();
  var errores = [];
 
  if (nombre.length < 3)
    errores.push('El nombre debe tener al menos 3 caracteres.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errores.push('El correo electrónico no es válido.');
  if (!/^\+?[\d\s\-()]{7,}$/.test(tel))
    errores.push('El teléfono no es válido.');
 
  var divError = document.getElementById('formError');
  if (errores.length > 0) {
    divError.textContent = errores.join(' ');
    divError.style.display = 'block';
    return;
  }
 
  divError.style.display = 'none';
  // Sanitizar antes de "enviar"
  var datosLimpios = {
    nombre: sanitizar(nombre),
    email:  sanitizar(email),
    tel:    sanitizar(tel)
  };
  console.log('Datos seguros listos para enviar:', datosLimpios);
 
  document.getElementById('contactoForm').style.display = 'none';
  document.getElementById('mensajeExito').style.display = 'block';
}
 
// ============================================================
// DESEMPEÑO: Lazy Loading de imágenes con IntersectionObserver
// Por qué: las imágenes solo se cargan cuando el usuario llega
// a ellas, haciendo la página mucho más rápida al inicio.
// ============================================================
function activarLazyLoad() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('cargada');
        observer.unobserve(img);
      }
    });
  }, { threshold: 0.1 });
 
  document.querySelectorAll('img[data-src]').forEach(function(img) {
    observer.observe(img);
  });
}
 
// ============================================================
// NAVBAR: sombra al hacer scroll
// ============================================================
window.onscroll = function() {
  var sombra = window.scrollY > 50 ? '0 4px 15px rgba(0,0,0,0.1)' : 'none';
  document.getElementById('navbar').style.boxShadow = sombra;
};
 
// ============================================================
// FILTRO DE PROPIEDADES
// ============================================================
function filtrar(boton, tipo) {
  document.querySelectorAll('.filtro').forEach(function(b) { b.classList.remove('activo'); });
  boton.classList.add('activo');
  document.querySelectorAll('.card').forEach(function(card) {
    card.style.display = (tipo === 'todos' || card.dataset.tipo === tipo) ? 'block' : 'none';
  });
}
 
// ============================================================
// INICIAR TODO cuando la página cargue
// ============================================================
window.onload = function() {
  iniciarMapa();
  iniciarGrafica();
  cargarClima();
  activarLazyLoad();
};
