const COLORS = { Healthy: "#2f9e5b", Warning: "#e0a800", Critical: "#c8402f" };
const BADGE = { Healthy: "Healthy", Warning: "Warning - High Salinity", Critical: "Critical - Over-pumping" };
const WELLCOL = { "Active": "#2f9e5b", "High Salinity": "#e0a800", "Needs Maintenance": "#c8402f" };
const HOME = [26.5, 28.5];

const map = L.map("map").setView(HOME, 6);

L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
  maxZoom: 18,
  attribution: "Tiles &copy; Esri"
}).addTo(map);


const offlineLabels = L.layerGroup().addTo(map);

OASES.forEach(o => {
  L.marker(o.center_coords, {
    interactive: false,
    icon: L.divIcon({
      className: "",
      html: `<div style="color:#2c3538;font-weight:700;font-size:12px;text-shadow:0 0 3px #fff,0 0 3px #fff;white-space:nowrap;transform:translate(12px,-18px)">${o.name}</div>`
    })
  }).addTo(offlineLabels);
});

const wellLayer = L.layerGroup().addTo(map), agriLayer = L.layerGroup().addTo(map), salLayer = L.layerGroup();
const byName = n => OASES.find(o => o.name === n);
const salColor = p => p > 3000 ? "#c8402f" : p > 1500 ? "#e0a800" : "#2f9e5b";

OASES.forEach(o => {
  L.circle(o.center_coords, { radius: 25000, color: COLORS[o.health_status], fillOpacity: .25, weight: 2 })
    .bindPopup(`<b>${o.name}</b><br>${BADGE[o.health_status]}<br>${o.area_feddans.toLocaleString()} feddans`)
    .on("click", () => select(o.name)).addTo(agriLayer);
  L.circle(o.center_coords, { radius: Math.max(15000, o.avg_salinity_ppm * 12), stroke: false, fillColor: salColor(o.avg_salinity_ppm), fillOpacity: .35 })
    .bindTooltip(`${o.name}: ${o.avg_salinity_ppm} ppm`).addTo(salLayer);
});

WELLS.forEach(w => {
  L.circleMarker(w.coords, { radius: 8, color: "#fff", weight: 2, fillColor: WELLCOL[w.status], fillOpacity: 1 })
    .bindPopup(`<b>${w.well_name}</b><br>Status: ${w.status}<br>Depth: ${w.depth_m} m<br>Irrigation: ${w.irrigation_system}<br>Crop: ${w.current_crop}`)
    .addTo(wellLayer);
});

[["l-wells", wellLayer], ["l-agri", agriLayer], ["l-sal", salLayer]].forEach(([id, l]) => {
  document.getElementById(id).onchange = e => e.target.checked ? map.addLayer(l) : map.removeLayer(l);
});

const $ = id => document.getElementById(id);

function select(name) {
  document.querySelectorAll("#jump button").forEach(b => b.classList.toggle("active", b.dataset.oasis === name));
  const badge = $("s-badge");
  if (name === "All") {
    map.flyTo(HOME, 6, { duration: 1.2 });
    const wells = OASES.reduce((s, o) => s + o.active_wells, 0);
    const sal = Math.round(OASES.reduce((s, o) => s + o.avg_salinity_ppm, 0) / OASES.length);
    const depth = Math.round(WELLS.reduce((s, w) => s + w.depth_m, 0) / WELLS.length);
    $("s-name").textContent = "All Oases";
    badge.textContent = "2 of 5 need attention"; badge.className = "badge Warning";
    $("s-wells").textContent = wells; $("s-depth").textContent = depth + " m"; $("s-sal").textContent = sal + " ppm";
    $("s-note").textContent = "Select an oasis to see its status.";
    return;
  }
  const o = byName(name), ws = WELLS.filter(w => w.oasis === name);
  map.flyTo(o.center_coords, 10, { duration: 1.2 });
  $("s-name").textContent = o.name;
  badge.textContent = BADGE[o.health_status]; badge.className = "badge " + o.health_status;
  $("s-wells").textContent = o.active_wells;
  $("s-depth").textContent = Math.round(ws.reduce((s, w) => s + w.depth_m, 0) / ws.length) + " m";
  $("s-sal").textContent = o.avg_salinity_ppm + " ppm";
  $("s-note").textContent = o.summary_note;
}

document.querySelectorAll("#jump button").forEach(b => b.onclick = () => select(b.dataset.oasis));
select("All");

new Chart($("chart"), {
  type: "bar",
  data: { labels: OASES.map(o => o.name), datasets: [{ data: OASES.map(o => o.avg_salinity_ppm), backgroundColor: OASES.map(o => salColor(o.avg_salinity_ppm)) }] },
  options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { title: { display: true, text: "ppm" } } } }
});

OASES.forEach(o => $("f-oasis").add(new Option(o.name, o.name)));
$("f-oasis").onchange = e => { const o = byName(e.target.value); if (o) $("f-sal").value = o.avg_salinity_ppm; };
$("f-go").onclick = () => {
  const soil = $("f-soil").value, s = Number($("f-sal").value);
  let crop, irr, note = "";
  if (isNaN(s) || s < 0) { $("f-out").innerHTML = '<p class="alert">Enter a salinity of 0 ppm or more.</p>'; return; }
  if (s > 3000) { crop = "Date Palms (salt-tolerant), Barley"; irr = "Drip"; note = "Very saline water: add leaching and drainage."; }
  else if (s > 1500) { crop = soil === "Clay" ? "Olives" : "Date Palms / Olives"; irr = "Drip"; }
  else if (s >= 1000) { crop = soil === "Sandy" ? "Medicinal Herbs" : "Wheat / Barley"; irr = "Drip"; }
  else { crop = "Wheat / Faba Beans"; irr = soil === "Sandy" ? "Drip" : "Pivot or Drip"; }
  if (soil === "Clay" && s > 1500) note = "Clay holds salt: leach regularly.";
  $("f-out").innerHTML = `<div class="res"><b>Best crop:</b> ${crop}<br><b>Irrigation:</b> ${irr}<br>${note}<br><small>Flood irrigation is banned: it wastes water and raises salinity.</small></div>`;
};
