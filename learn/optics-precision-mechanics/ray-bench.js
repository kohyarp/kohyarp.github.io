export const incomingColor = "#73e2df";
export const outgoingColor = "#ffd283";
export const normalColor = "#acbbd6";

const radians = (degrees) => degrees * Math.PI / 180;

export function point(origin, length, degrees) {
  const angle = radians(degrees);
  return { x: origin.x + length * Math.cos(angle), y: origin.y + length * Math.sin(angle) };
}

export function surface(canvas) {
  const context = canvas.getContext("2d");
  const { width, height } = canvas.getBoundingClientRect();
  const density = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  context.scale(density, density);
  return { context, width, height };
}

export function line(context, from, to, color, width = 2, dashed = false) {
  context.save();
  context.strokeStyle = color;
  context.lineWidth = width;
  if (dashed) context.setLineDash([5, 5]);
  context.beginPath();
  context.moveTo(from.x, from.y);
  context.lineTo(to.x, to.y);
  context.stroke();
  context.restore();
}

export function ray(context, from, to, color) {
  line(context, from, to, color, 3);
  const heading = Math.atan2(to.y - from.y, to.x - from.x) * 180 / Math.PI;
  const tip = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
  line(context, tip, point(tip, 10, heading + 145), color, 3);
  line(context, tip, point(tip, 10, heading - 145), color, 3);
}

export function arc(context, origin, radius, first, last, color) {
  context.strokeStyle = color;
  context.lineWidth = 1.5;
  context.beginPath();
  context.arc(origin.x, origin.y, radius, radians(Math.min(first, last)), radians(Math.max(first, last)));
  context.stroke();
}
