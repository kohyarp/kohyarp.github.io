const widthInput = document.querySelector("#slit-width");
const result = document.querySelector("#first-minimum");
const rayCanvas = document.querySelector("#ray-plot");
const waveCanvas = document.querySelector("#wave-plot");
const rayContext = rayCanvas.getContext("2d");
const waveContext = waveCanvas.getContext("2d");

const wavelengthMM = 0.00055;
const distanceMM = 1000;
const limitMM = 24;

function waveIntensity(position, slitWidthMM) {
  const sine = position / Math.hypot(distanceMM, position);
  const phase = Math.PI * slitWidthMM * sine / wavelengthMM;
  return phase === 0 ? 1 : (Math.sin(phase) / phase) ** 2;
}

function drawPlot(context, slitWidthMM, wave, minimumMM) {
  const canvas = context.canvas;
  const { width, height } = canvas.getBoundingClientRect();
  const density = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  context.scale(density, density);

  const plot = { left: 30, right: width - 12, top: 15, bottom: height - 42 };
  const x = (mm) => plot.left + (mm + limitMM) / (2 * limitMM) * (plot.right - plot.left);
  const y = (intensity) => plot.bottom - intensity * (plot.bottom - plot.top);
  const color = wave ? "#2856c3" : "#a24322";

  context.font = "11px system-ui, sans-serif";
  context.fillStyle = "#47556e";
  context.strokeStyle = "#bdc9de";
  context.textAlign = "right";
  for (const intensity of [0, 0.5, 1]) {
    context.beginPath();
    context.moveTo(plot.left, y(intensity));
    context.lineTo(plot.right, y(intensity));
    context.stroke();
    context.fillText(intensity, plot.left - 5, y(intensity) + 4);
  }

  context.textAlign = "center";
  for (const position of [-20, -10, 0, 10, 20]) {
    context.fillText(position, x(position), plot.bottom + 15);
  }
  context.fillText("Screen position (mm)", x(0), height - 8);

  context.strokeStyle = color;
  context.lineWidth = 2;
  context.beginPath();
  if (wave) {
    context.moveTo(x(-limitMM), y(waveIntensity(-limitMM, slitWidthMM)));
    for (let step = 1; step <= 400; step += 1) {
      const position = -limitMM + step * 2 * limitMM / 400;
      context.lineTo(x(position), y(waveIntensity(position, slitWidthMM)));
    }
  } else {
    const edge = slitWidthMM / 2;
    context.moveTo(x(-limitMM), y(0));
    context.lineTo(x(-edge), y(0));
    context.lineTo(x(-edge), y(1));
    context.lineTo(x(edge), y(1));
    context.lineTo(x(edge), y(0));
    context.lineTo(x(limitMM), y(0));
  }
  context.stroke();

  if (wave) {
    context.fillStyle = color;
    for (const position of [-minimumMM, minimumMM]) {
      context.beginPath();
      context.arc(x(position), y(0), 3.5, 0, 2 * Math.PI);
      context.fill();
    }
  }
}

function redraw() {
  const widthMicrometers = Number(widthInput.value);
  const slitWidthMM = widthMicrometers / 1000;
  const minimumMM = distanceMM * Math.tan(Math.asin(wavelengthMM / slitWidthMM));
  const formatted = minimumMM.toFixed(1);
  result.value = `First dark fringes: ±${formatted} mm`;
  rayCanvas.setAttribute("aria-label", `Ray prediction: a narrow, ${widthMicrometers}-micrometer footprint at the center of the screen.`);
  waveCanvas.setAttribute("aria-label", `Wave prediction: a bright central peak, with the first dark fringes ${formatted} millimeters from the center on each side.`);
  drawPlot(rayContext, slitWidthMM, false, minimumMM);
  drawPlot(waveContext, slitWidthMM, true, minimumMM);
}

if (rayContext && waveContext) {
  document.querySelector(".slit-controls").hidden = false;
  document.querySelector(".slit-plots").hidden = false;
  widthInput.addEventListener("change", redraw);
  window.addEventListener("resize", redraw);
  redraw();
}
