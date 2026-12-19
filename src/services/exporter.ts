import JSZip from 'jszip';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { OBJExporter } from 'three/examples/jsm/exporters/OBJExporter.js';
import type { GameAsset } from '../types';
import { createId } from '../utils/assetFactory';
import { createModel } from './modelFactory';
import { generateTextureMaps } from '../utils/textures';

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadJson(data: unknown, filename: string) {
  downloadBlob(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), filename);
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const anchor = document.createElement('a');
  anchor.href = dataUrl;
  anchor.download = filename;
  anchor.click();
}

function disposeModel(model: THREE.Group) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  model.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      geometries.add(object.geometry);
      const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
      objectMaterials.forEach((material) => materials.add(material));
    }
  });
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}

export async function downloadModelGlb(asset: GameAsset) {
  const model = createModel(asset.model.kind, asset.model.color, asset.model.accentColor);
  model.scale.setScalar(asset.model.scale);
  try {
    const result = await new GLTFExporter().parseAsync(model, { binary: true });
    if (!(result instanceof ArrayBuffer)) throw new Error('Export GLB invalide');
    downloadBlob(new Blob([result], { type: 'model/gltf-binary' }), `${asset.name}.glb`);
  } finally {
    disposeModel(model);
  }
}

export function downloadModelObj(asset: GameAsset) {
  const model = createModel(asset.model.kind, asset.model.color, asset.model.accentColor);
  model.scale.setScalar(asset.model.scale);
  try {
    const result = new OBJExporter().parse(model);
    downloadBlob(new Blob([result], { type: 'text/plain' }), `${asset.name}.obj`);
  } finally {
    disposeModel(model);
  }
}

async function addAssetToZip(zip: JSZip, asset: GameAsset) {
  zip.file(`${asset.id}.json`, JSON.stringify(asset, null, 2));
  if (asset.texture) {
    const maps = generateTextureMaps(asset.texture);
    Object.entries(maps).forEach(([name, dataUrl]) => {
      zip.file(`${asset.id}-${name}.png`, dataUrl.split(',')[1], { base64: true });
    });
  }
}

export async function downloadAssetZip(asset: GameAsset) {
  const zip = new JSZip();
  await addAssetToZip(zip, asset);
  downloadBlob(await zip.generateAsync({ type: 'blob' }), `${asset.name}.zip`);
}

export async function exportAssetsZip(assets: GameAsset[]) {
  const zip = new JSZip();
  for (const asset of assets) await addAssetToZip(zip, asset);
  downloadBlob(await zip.generateAsync({ type: 'blob' }), 'warforge-assets.zip');
}

export function downloadTextureMaps(asset: GameAsset) {
  if (!asset.texture) return;
  const maps = generateTextureMaps(asset.texture);
  Object.entries(maps).forEach(([name, dataUrl]) => downloadDataUrl(dataUrl, `${asset.name}-${name}.png`));
}

export function parseImportJson(text: string): GameAsset[] {
  const data = JSON.parse(text) as unknown;
  const candidates = Array.isArray(data)
    ? data
    : typeof data === 'object' && data !== null && 'assets' in data && Array.isArray(data.assets)
      ? data.assets
      : [data];
  return candidates
    .filter((item): item is GameAsset => typeof item === 'object' && item !== null && 'name' in item && 'category' in item)
    .map((item) => ({
      ...item,
      id: createId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
}
