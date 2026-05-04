const ctx = document.getElementById("grafica").getContext("2d");

let horas = [];
let temperaturas = [];

const grafica = new Chart(ctx, {
  type: "line",
  data: {
    labels: horas,
    datasets: [{
      label: "Temperatura °C",
      data: temperaturas,
      tension: 0.4,
      fill: true,
      borderWidth: 3,
      pointRadius: 5,
      pointHoverRadius: 8,
      backgroundColor: "rgba(59,130,246,0.15)",
      borderColor: "rgba(59,130,246,1)"
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          font: {
            size: 14
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false
      }
    }
  }
});

function obtenerHoraActual() {
  const ahora = new Date();
  return ahora.toLocaleTimeString();
}

function generarTemperatura() {
  return Math.floor(Math.random() * 10) + 25;
}

function actualizarDashboard() {
  const horaActual = obtenerHoraActual();
  const nuevaTemp = generarTemperatura();

  horas.push(horaActual);
  temperaturas.push(nuevaTemp);

  if (horas.length > 10) {
    horas.shift();
    temperaturas.shift();
  }

  grafica.update();

  const promedio = (
    temperaturas.reduce((a, b) => a + b, 0) / temperaturas.length
  ).toFixed(1);

  document.getElementById("tempActual").textContent = nuevaTemp + " °C";
  document.getElementById("promedio").textContent = promedio + " °C";
  document.getElementById("ultimaHora").textContent = horaActual;
}

actualizarDashboard();

setInterval(actualizarDashboard, 5000);