import { artistName } from "../../../../script.js";
import { generateDateLabels } from "../../../utils/dates.js";
import { renderChartData } from "./chartData.js";

let statsChart;

let days = generateDateLabels(30);
let formatedDays = [];
days.forEach((day) => {
  formatedDays.push(day.split("-")[0]);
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
          data: values,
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
  const daysBtn = document.querySelectorAll("#daysBtn");

  const values = renderChartData(artistName, days);
  createChart(formatedDays, values);

  daysBtn.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const daysOnButton = e.target.textContent.split(" ")[0];
      const renderNumOfDays = formatedDays.slice(0, daysOnButton);
      const renderValuesforNumOfDays = values.slice(0, daysOnButton);
      createChart(renderNumOfDays, renderValuesforNumOfDays);
      daysBtn.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
}
