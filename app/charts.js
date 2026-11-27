// NusaStat charts — small dependency-free SVG chart builders.
// Every chart is drawn from the figures in data.js; nothing is fetched.

function svgOpen(width, height, label) {
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
}

function niceMax(values) {
  const max = Math.max(...values);
  const min = Math.min(0, ...values);
  const span = max - min;
  const step = Math.pow(10, Math.floor(Math.log10(span || 1)));
  return { min, max: Math.ceil((max + step * 0.2) / step) * step, span: span || 1 };
}

export function barChart({ years, values, unit = '', decimals = 1, color = '#14524d', highlightLast = true, label = 'Bar chart' }) {
  const W = 640, H = 300, padL = 52, padR = 14, padT = 14, padB = 34;
  const { min, max } = niceMax(values);
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const slot = innerW / values.length;
  const barW = Math.min(56, slot * 0.58);
  const y = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;
  const zeroY = y(0);
  let out = svgOpen(W, H, label);
  // gridlines: min, midpoint, max
  [min, (min + max) / 2, max].forEach((g) => {
    const gy = y(g);
    out += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - padR}" y2="${gy.toFixed(1)}" stroke="#e3ddd0" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5c6d6b">${g.toFixed(decimals)}${unit}</text>`;
  });
  out += `<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${W - padR}" y2="${zeroY.toFixed(1)}" stroke="#0b3d3a" stroke-width="1.5"/>`;
  values.forEach((v, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const top = y(Math.max(v, 0));
    const bottom = v >= 0 ? zeroY : y(v);
    const fill = highlightLast && i === values.length - 1 ? '#e8a33d' : color;
    out += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${fill}"/>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#0b3d3a">${v.toFixed(decimals)}${unit}</text>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="12" fill="#5c6d6b">${years[i]}</text>`;
  });
  out += '</svg>';
  return out;
}

export function lineChart({ years, values, unit = '', decimals = 2, color = '#14524d', label = 'Line chart' }) {
  const W = 640, H = 300, padL = 52, padR = 18, padT = 18, padB = 34;
  const { min, max } = niceMax(values);
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const x = (i) => padL + (i / (values.length - 1)) * innerW;
  const y = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;
  let out = svgOpen(W, H, label);
  [min, (min + max) / 2, max].forEach((g) => {
    const gy = y(g);
    out += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - padR}" y2="${gy.toFixed(1)}" stroke="#e3ddd0" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5c6d6b">${g.toFixed(decimals)}${unit}</text>`;
  });
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  out += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    const last = i === values.length - 1;
    const isMin = v === Math.min(...values);
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${last ? 6 : 4.5}" fill="${last ? '#e8a33d' : '#ffffff'}" stroke="${color}" stroke-width="2.5"/>`;
    // A lowest point's value is already shown by the axis gridline label,
    // so it gets no value label of its own (it would collide with the axis).
    if (!isMin) {
      out += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 12).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#0b3d3a">${v.toFixed(decimals)}${unit}</text>`;
    }
    out += `<text x="${x(i).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="12" fill="#5c6d6b">${years[i]}</text>`;
  });
  out += '</svg>';
  return out;
}

// Horizontal share bars (sectors): name, track, value label.
export function shareBars(rows, { amberLast = false } = {}) {
  const max = Math.max(...rows.map((r) => r.share));
  return rows.map((r, i) => {
    const pct = ((r.share / max) * 100).toFixed(1);
    const cls = amberLast && i === 0 ? 'bar-fill amber' : 'bar-fill';
    return `<div class="bar-row"><span>${r.name}</span><span class="bar-track"><span class="${cls}" style="display:block;width:${pct}%"></span></span><span class="bar-val">${r.share.toFixed(2)}%</span></div>`;
  }).join('');
}
