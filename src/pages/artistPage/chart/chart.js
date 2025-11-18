import { generateDateLabels } from "../../../utils/dates.js";

let statsChart;

let days = generateDateLabels(14);
let formatedDays = [];
days.forEach((day) => {
  formatedDays.push(day.split("/")[0]);
});

function createChart(labels, values) {
  const ctx = document.getElementById("myChart");

  if (statsChart) statsChart.destroy();

  statsChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Amount",
          data: [12, 19, 3, 5, 2, 3],
          borderWidth: 1,
          backgroundColor: ["rgba(161, 108, 95, 1)"],
          barThickness: 7,
        },
      ],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { beginAtZero: true, ticks: { font: { size: 14 } } },
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1,
          },
        },
      },
      plugins: {
        legend: {
          position: "top",
        },
        tooltip: {
          enabled: true,
        },
      },
    },
  });
}

export function initChart() {
  createChart(formatedDays);
}
