const controls = document.querySelector(".drift-controls");
const temperature = document.querySelector("#drift-temperature");
const correction = document.querySelector("#drift-correction");
const temperatureLabel = document.querySelector("#temperature-value");
const reading = document.querySelector("#sensor-reading");
const readingMeter = document.querySelector("#sensor-reading-meter");
const appliedForce = 10;
const referenceTemperature = 20;
const offsetPerDegree = 0.05;

function updateReading() {
  const degrees = Number(temperature.value);
  const offset = offsetPerDegree * (degrees - referenceTemperature);
  const indicatedForce = correction.checked ? appliedForce : appliedForce + offset;
  temperatureLabel.textContent = `${degrees} °C`;
  reading.value = `${indicatedForce.toFixed(2)} N`;
  readingMeter.value = indicatedForce;
}

temperature.addEventListener("input", updateReading);
correction.addEventListener("change", updateReading);
updateReading();
controls.hidden = false;
