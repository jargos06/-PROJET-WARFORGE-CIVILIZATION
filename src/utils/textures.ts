import type { TextureSettings } from '../types';

export type TextureMapType = 'diffuse' | 'normal' | 'roughness' | 'ao' | 'height' | 'metallic';

export type TextureMaps = Record<TextureMapType, string>;

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function hash(x: number, y: number, seed: number) {
  const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return value - Math.floor(value);
}

function smooth(value: number) {
  return value * value * (3 - 2 * value);
}

function valueNoise(x: number, y: number, seed: number) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const tx = smooth(x - x0);
  const ty = smooth(y - y0);
  const a = hash(x0, y0, seed);
  const b = hash(x0 + 1, y0, seed);
  const c = hash(x0, y0 + 1, seed);
  const d = hash(x0 + 1, y0 + 1, seed);
  return (a + (b - a) * tx) * (1 - ty) + (c + (d - c) * tx) * ty;
}

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace('#', '');
  const normalized = value.length === 3 ? value.split('').map((character) => character + character).join('') : value;
  const number = Number.parseInt(normalized, 16);
  return [(number >> 16) & 255, (number >> 8) & 255, number & 255];
}

function generateHeights(size: number, settings: TextureSettings) {
  const heights = new Array<number>(size * size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = (x / size) * settings.repeat * settings.scale;
      const v = (y / size) * settings.repeat * settings.scale;
      const base = valueNoise(u, v, settings.seed);
      const detail = valueNoise(u * 2.7, v * 2.7, settings.seed + 11);
      const fine = valueNoise(u * 6.1, v * 6.1, settings.seed + 23);
      const value = base * 0.55 + detail * 0.3 * settings.density + fine * 0.15 * settings.density;
      heights[y * size + x] = clamp(0.5 + (value - 0.5) * settings.relief);
    }
  }
  return heights;
}

function renderMap(type: TextureMapType, size: number, settings: TextureSettings, heights: number[]) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D indisponible');
  const image = context.createImageData(size, size);
  const [baseRed, baseGreen, baseBlue] = hexToRgb(settings.baseColor);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const index = y * size + x;
      const height = heights[index];
      const grain = hash(x, y, settings.seed + 101);
      let red = 128;
      let green = 128;
      let blue = 255;

      if (type === 'diffuse') {
        const shade = 0.62 + height * 0.55 - settings.humidity * 0.18;
        const dirt = grain < settings.dirt * 0.22 ? 0.45 : 0;
        red = clamp((baseRed / 255) * shade + dirt * 0.35) * 255;
        green = clamp((baseGreen / 255) * shade + dirt * 0.25) * 255;
        blue = clamp((baseBlue / 255) * shade + dirt * 0.12) * 255;
      }
      if (type === 'height') {
        red = height * 255;
        green = height * 255;
        blue = height * 255;
      }
      if (type === 'roughness') {
        const value = clamp(settings.roughness + (height - 0.5) * 0.35 + (grain - 0.5) * 0.12) * 255;
        red = value;
        green = value;
        blue = value;
      }
      if (type === 'metallic') {
        const value = clamp(settings.metallic + (grain - 0.5) * 0.12) * 255;
        red = value;
        green = value;
        blue = value;
      }
      if (type === 'ao') {
        const value = clamp(0.5 + height * 0.5) * 255;
        red = value;
        green = value;
        blue = value;
      }
      if (type === 'normal') {
        const left = heights[y * size + Math.max(0, x - 1)];
        const right = heights[y * size + Math.min(size - 1, x + 1)];
        const top = heights[Math.max(0, y - 1) * size + x];
        const bottom = heights[Math.min(size - 1, y + 1) * size + x];
        const dx = (left - right) * settings.relief * 5;
        const dy = (top - bottom) * settings.relief * 5;
        const length = Math.hypot(dx, dy, 1);
        red = ((dx / length) * 0.5 + 0.5) * 255;
        green = ((dy / length) * 0.5 + 0.5) * 255;
        blue = ((1 / length) * 0.5 + 0.5) * 255;
      }

      const pixel = index * 4;
      image.data[pixel] = red;
      image.data[pixel + 1] = green;
      image.data[pixel + 2] = blue;
      image.data[pixel + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
}

export function generateTextureMaps(settings: TextureSettings, size = 128): TextureMaps {
  const heights = generateHeights(size, settings);
  return {
    diffuse: renderMap('diffuse', size, settings, heights),
    normal: renderMap('normal', size, settings, heights),
    roughness: renderMap('roughness', size, settings, heights),
    ao: renderMap('ao', size, settings, heights),
    height: renderMap('height', size, settings, heights),
    metallic: renderMap('metallic', size, settings, heights),
  };
}
