const GEOJSON_URL = './countries.geo.json';

const map = L.map('map', {
  worldCopyJump: false,
  zoomControl: true,
  minZoom: 2,
  maxZoom: 6,
  maxBounds: [
    [-85, -180],
    [85, 180],
  ],
  maxBoundsViscosity: 1,
  preferCanvas: true,
}).setView([18, 0], 2);

const nameEl = document.getElementById('country-name');
const infoEl = document.getElementById('country-info');

let geoLayer = null;
let selectedLayer = null;
let pulseTimer = null;

function countryStyle() {
  return {
    color: '#55b6ff',
    weight: 1.2,
    opacity: 0.96,
    fillColor: '#071a34',
    fillOpacity: 0.56,
  };
}

function hoverStyle() {
  return {
    weight: 2.6,
    color: '#9ae6ff',
    fillColor: '#0d3b76',
    fillOpacity: 0.86,
  };
}

function selectedStyle() {
  return {
    weight: 3,
    color: '#e0f7ff',
    fillColor: '#2563eb',
    fillOpacity: 0.92,
  };
}

function renderCountry(name) {
  nameEl.textContent = name;
  infoEl.textContent = '离线模式';
}

function renderFallback() {
  nameEl.textContent = '加载失败';
  infoEl.textContent = '世界地图数据加载失败';
}

function clearPulse() {
  if (pulseTimer) {
    clearTimeout(pulseTimer);
    pulseTimer = null;
  }
}

function pulseLayer(layer) {
  if (!layer) return;

  clearPulse();
  layer.setStyle({
    ...selectedStyle(),
    fillOpacity: 0.98,
    weight: 3.6,
  });
  layer.bringToFront();
  pulseTimer = setTimeout(() => {
    if (layer === selectedLayer) {
      layer.setStyle(selectedStyle());
      layer.bringToFront();
    }
  }, 420);
}

function setSelectedLayer(layer) {
  if (selectedLayer && selectedLayer !== layer) {
    geoLayer.resetStyle(selectedLayer);
  }

  selectedLayer = layer;
  pulseLayer(layer);
}

function onEachCountry(feature, layer) {
  layer.on({
    mouseover: () => {
      if (layer !== selectedLayer) {
        layer.setStyle(hoverStyle());
      }
      layer.bringToFront();
    },
    mouseout: () => {
      if (layer !== selectedLayer) {
        geoLayer.resetStyle(layer);
      }
    },
    click: () => {
      const countryName = feature.properties.name;
      setSelectedLayer(layer);
      renderCountry(countryName);
    },
  });
}

function addHudDecor() {
  const card = document.querySelector('.info-card');
  if (!card || card.querySelector('.hud-corner')) return;

  ['tl', 'tr', 'bl', 'br'].forEach((pos) => {
    const el = document.createElement('span');
    el.className = `hud-corner ${pos}`;
    card.appendChild(el);
  });

  const scan = document.createElement('span');
  scan.className = 'scan-line';
  card.appendChild(scan);
}

async function initMap() {
  try {
    const response = await fetch(GEOJSON_URL);
    if (!response.ok) {
      throw new Error('无法加载世界地图数据');
    }

    const geojson = await response.json();

    geoLayer = L.geoJSON(geojson, {
      style: countryStyle,
      onEachFeature: onEachCountry,
    }).addTo(map);

    map.fitBounds(geoLayer.getBounds(), { padding: [20, 20] });
    map.setMaxBounds(map.getBounds());

    nameEl.textContent = '请选择一个国家';
    infoEl.textContent = '离线模式：点击国家仅显示名称';
    addHudDecor();
  } catch (error) {
    console.error(error);
    renderFallback();
  }
}

initMap();
