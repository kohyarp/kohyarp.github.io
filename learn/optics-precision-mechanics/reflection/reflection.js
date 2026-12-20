import { arc, incomingColor, line, normalColor, outgoingColor, point, ray, surface } from "../ray-bench.js";

const canvas = document.querySelector("#reflection-diagram");
const slider = document.querySelector("#mirror-tilt");
const tiltValue = document.querySelector("#tilt-value");
const result = document.querySelector("#reflection-result");

function redraw() {
  const tilt = Number(slider.value);
  const normal = -90 + tilt;
  const incoming = -125;
  const reflected = 2 * normal - incoming;
  const incidence = normal - incoming;
  const change = 2 * Math.abs(tilt);
  const turn = tilt < 0 ? "counterclockwise" : "clockwise";
  const steering = tilt === 0 ? "No steering at zero tilt." : `Beam turns ${change}° ${turn}.`;
  tiltValue.textContent = `${tilt}°`;
  result.value = `Incidence ${incidence}° · Reflection ${incidence}°. ${steering}`;
  canvas.setAttribute("aria-label", result.value);

  const { context, width, height } = surface(canvas);
  const center = { x: width / 2, y: height * 0.63 };
  const length = Math.min(width * 0.40, height * 0.50);
  const mirrorLength = width * 0.37;
  line(context, point(center, mirrorLength, tilt + 180), point(center, mirrorLength, tilt), "#94a7cc", 5);
  if (tilt !== 0) line(context, center, point(center, length, -55), "#667794");
  line(context, point(center, 23, normal + 180), point(center, length + 12, normal), normalColor, 1.5, true);
  ray(context, point(center, length, incoming), center, incomingColor);
  ray(context, center, point(center, length, reflected), outgoingColor);
  arc(context, center, 28, incoming, normal, incomingColor);
  arc(context, center, 28, normal, reflected, outgoingColor);
}

if (canvas.getContext("2d")) {
  for (const element of canvas.closest("figure").querySelectorAll("[hidden]")) element.hidden = false;
  slider.addEventListener("input", redraw);
  window.addEventListener("resize", redraw);
  redraw();
}
