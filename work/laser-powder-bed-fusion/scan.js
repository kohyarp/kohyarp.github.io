const speedSlider = document.querySelector("#scan-speed-slider");
const result = document.querySelector("#scan-result");
const adjustedTrack = document.querySelector(".scan-track-adjusted");
const powerWatts = 200;
const maxEnergy = powerWatts / Number(speedSlider.min);

function updateScan() {
  const speed = Number(speedSlider.value);
  const energy = powerWatts / speed;
  result.value = `${speed} mm/s · ${energy.toFixed(2)} J/mm`;
  adjustedTrack.style.setProperty("--scan-fraction", energy / maxEnergy);
}

speedSlider.addEventListener("input", updateScan);
updateScan();
speedSlider.closest(".scan-controls").hidden = false;
