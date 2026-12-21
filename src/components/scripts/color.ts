export type RGB = [number, number, number];

/** Parses the `rgb()`/`rgba()` strings `getComputedStyle` returns (or a hex colour) into 0..1 channels. */
export function parseRgb(value: string, fallback: RGB = [0.5, 0.5, 0.5]): RGB {
  const match = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(value || "");
  if (match) {
    return [Number(match[1]) / 255, Number(match[2]) / 255, Number(match[3]) / 255];
  }
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((value || "").trim());
  if (hex) {
    let h = hex[1] ?? "";
    if (h.length === 3) h = h.replace(/./g, "$&$&");
    return [
      parseInt(h.slice(0, 2), 16) / 255,
      parseInt(h.slice(2, 4), 16) / 255,
      parseInt(h.slice(4, 6), 16) / 255,
    ];
  }
  return fallback;
}

export function mixRgb(a: RGB, b: RGB, t: number): RGB {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
