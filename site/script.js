const variants = ['cold', 'neutral', 'warm'];
const root = document.documentElement;
const select = selector => document.querySelector(selector);
const tabs = select('#tabs');
const grid = select('#grid');
const grayscaleGrid = select('#grayscale-grid');
const grayscaleGroup = select('#grayscale-group');
const status = select('#palette-status');
const capitalize = word => word[0].toUpperCase() + word.slice(1);
const roleLabel = role => capitalize(role).replace(/(\d+)/, ' $1');
let latestRequest = 0;
let pendingVariant;
let displayedVariant;
let activeTheme = [];

tabs.innerHTML = variants.map(variant =>
  `<button type="button" data-variant="${variant}" aria-pressed="false">${capitalize(variant)}</button>`
).join('');

// Read the mappings and quoted hex values used by the palette files.
function readSwatches(yaml, semantic) {
  let section = '';
  let family = '';
  const swatches = [];

  for (const line of yaml.split(/\r?\n/)) {
    const header = line.match(/^(\w+):\s*$/);
    if (header) section = header[1];
    if (section !== 'colors' && section !== 'grayscale') continue;

    const group = line.match(/^  (\w+):\s*$/);
    if (group) family = group[1];

    const color = line.match(/^( {2}| {4})(\w+):\s*"(#[\da-f]{6})"\s*$/i);
    if (!color) continue;

    const [, indent, role, hex] = color;
    if (semantic && (indent.length !== 4 || !family)) continue;

    const grayscale = section === 'grayscale';
    const label = semantic ? `${capitalize(family)} ${capitalize(role)}`
      : grayscale ? `Grayscale ${roleLabel(role)}` : roleLabel(role);
    swatches.push({ family, role, hex, label, grayscale, themeColor: !semantic && !grayscale });
  }

  if (!swatches.length) throw new Error('No palette colors found');
  return swatches;
}

function copyButton({ label, hex }) {
  return `<button type="button" data-hex="${hex}" aria-label="Copy ${label} ${hex}"><code>${hex}</code></button>`;
}

async function showSemantic() {
  const table = select('#semantic-table');
  const status = select('#semantic-status');
  try {
    const response = await fetch('palettes/semantic/palette.yaml');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const swatches = readSwatches(await response.text(), true);
    const families = [...new Set(swatches.map(({ family }) => family))];
    const tones = [...new Set(swatches.map(({ role }) => role))];
    table.innerHTML = `<thead><tr><td></td>${families.map(family =>
      `<th scope="col">${capitalize(family)}</th>`).join('')}</tr></thead>
      <tbody>${tones.map(tone => `<tr><th scope="row">${capitalize(tone)}</th>${families.map(family => {
        const index = swatches.findIndex(swatch => swatch.family === family && swatch.role === tone);
        if (index === -1) return '<td>—</td>';
        const swatch = swatches[index];
        return `<td><div class="tile"><i style="background:${swatch.hex}" aria-hidden="true"></i>
          ${copyButton(swatch)}</div></td>`;
      }).join('')}</tr>`).join('')}</tbody>`;
    table.hidden = false;
    status.textContent = '';
  } catch {
    status.textContent = 'Could not load Semantic colors. Reload the page to retry.';
  }
}

async function show(variant) {
  if (!variants.includes(variant)) variant = 'neutral';
  if (variant === pendingVariant) return;
  const request = ++latestRequest;
  if (variant === displayedVariant) {
    pendingVariant = undefined;
    if (location.hash !== `#${variant}`) history.replaceState(null, '', `#${variant}`);
    status.textContent = '';
    return;
  }

  pendingVariant = variant;
  const path = `palettes/grayscale/${variant}/palette.yaml`;
  if (!displayedVariant) status.textContent = 'Loading palette…';

  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const yaml = await response.text();
    if (request !== latestRequest) return;
    const swatches = readSwatches(yaml, false);

    for (const role of activeTheme) root.style.removeProperty(`--${role}`);
    activeTheme = [];
    for (const { role, hex, themeColor } of swatches) {
      if (!themeColor) continue;
      root.style.setProperty(`--${role}`, hex);
      activeTheme.push(role);
    }

    const colors = [];
    const grayscaleColors = [];
    swatches.forEach(swatch => {
      const { role, label, hex, grayscale } = swatch;
      const tiles = grayscale ? grayscaleColors : colors;
      tiles.push(`<div class="tile">
        <i style="background:${hex}" aria-hidden="true"></i>
        <b>${grayscale ? roleLabel(role) : label}</b>
        ${copyButton(swatch)}
      </div>`);
    });
    grid.innerHTML = colors.join('');
    grayscaleGrid.innerHTML = grayscaleColors.join('');
    grayscaleGroup.hidden = grayscaleColors.length === 0;

    select('#yaml').textContent = yaml;
    select('#cmd').textContent = path;
    select('#vname').textContent = capitalize(variant);
    document.title = `MonoYou ${capitalize(variant)} — MonoYou Colors`;
    history.replaceState(null, '', `#${variant}`);
    for (const button of tabs.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', button.dataset.variant === variant);
    }
    displayedVariant = variant;
    status.textContent = '';
  } catch {
    if (request === latestRequest) status.textContent = 'Could not load the palette. Select a palette to retry.';
  } finally {
    if (request === latestRequest) pendingVariant = undefined;
  }
}

select('#w-palette').addEventListener('click', async event => {
  const button = event.target.closest('button[data-hex]');
  if (!button || button.disabled) return;
  const code = button.querySelector('code');
  button.disabled = true;
  try {
    await navigator.clipboard.writeText(button.dataset.hex);
    code.textContent = 'Copied!';
  } catch {
    code.textContent = 'Copy failed';
  }
  setTimeout(() => {
    code.textContent = button.dataset.hex;
    button.disabled = false;
  }, 900);
});

tabs.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) show(button.dataset.variant);
});
addEventListener('hashchange', () => show(location.hash.slice(1)));
show(location.hash.slice(1));
showSemantic();
