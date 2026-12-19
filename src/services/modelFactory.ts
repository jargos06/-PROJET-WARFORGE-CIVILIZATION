import * as THREE from 'three';
import type { ModelKind } from '../types';

type Position = [number, number, number];

function addMesh(
  parent: THREE.Group,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  position: Position,
  rotation?: Position,
) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  if (rotation) mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function createModel(kind: ModelKind, color: string, accentColor: string): THREE.Group {
  const group = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.18 });
  const accent = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.5, metalness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: '#20262d', roughness: 0.8, metalness: 0.1 });

  if (kind === 'soldat') {
    addMesh(group, new THREE.CylinderGeometry(0.16, 0.2, 0.85, 10), dark, [-0.24, 0.43, 0]);
    addMesh(group, new THREE.CylinderGeometry(0.16, 0.2, 0.85, 10), dark, [0.24, 0.43, 0]);
    addMesh(group, new THREE.BoxGeometry(0.9, 1.05, 0.48), body, [0, 1.35, 0]);
    addMesh(group, new THREE.SphereGeometry(0.32, 16, 12), accent, [0, 2.12, 0]);
    addMesh(group, new THREE.ConeGeometry(0.38, 0.35, 16), body, [0, 2.42, 0]);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.14, 0.9, 10), body, [-0.58, 1.35, 0], [0, 0, -0.18]);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.14, 0.9, 10), body, [0.58, 1.35, 0], [0, 0, 0.18]);
    addMesh(group, new THREE.BoxGeometry(0.55, 0.75, 0.12), accent, [-0.72, 1.25, 0.28]);
  }

  if (kind === 'vehicule') {
    addMesh(group, new THREE.BoxGeometry(0.48, 0.52, 3), dark, [-1, 0.35, 0]);
    addMesh(group, new THREE.BoxGeometry(0.48, 0.52, 3), dark, [1, 0.35, 0]);
    addMesh(group, new THREE.BoxGeometry(1.85, 0.65, 2.8), body, [0, 0.85, 0]);
    addMesh(group, new THREE.BoxGeometry(1.15, 0.5, 1.15), accent, [0, 1.42, -0.15]);
    addMesh(group, new THREE.CylinderGeometry(0.08, 0.1, 1.9, 12), dark, [0, 1.48, 1.25], [Math.PI / 2, 0, 0]);
  }

  if (kind === 'aeronef') {
    addMesh(group, new THREE.CylinderGeometry(0.35, 0.45, 3, 16), body, [0, 1, 0], [Math.PI / 2, 0, 0]);
    addMesh(group, new THREE.ConeGeometry(0.45, 0.85, 16), accent, [0, 1, 1.9], [Math.PI / 2, 0, 0]);
    addMesh(group, new THREE.BoxGeometry(4, 0.12, 1), body, [0, 1, 0]);
    addMesh(group, new THREE.BoxGeometry(1.5, 0.12, 0.65), accent, [0, 1, -1.25]);
    addMesh(group, new THREE.CylinderGeometry(0.18, 0.18, 0.8, 12), dark, [-1.2, 0.82, 0], [Math.PI / 2, 0, 0]);
    addMesh(group, new THREE.CylinderGeometry(0.18, 0.18, 0.8, 12), dark, [1.2, 0.82, 0], [Math.PI / 2, 0, 0]);
  }

  if (kind === 'navire') {
    addMesh(group, new THREE.BoxGeometry(1.6, 0.7, 3.4), body, [0, 0.5, 0]);
    addMesh(group, new THREE.ConeGeometry(0.8, 1, 4), body, [0, 0.5, 2.05], [Math.PI / 2, Math.PI / 4, 0]);
    addMesh(group, new THREE.BoxGeometry(1.4, 0.15, 3), accent, [0, 0.95, 0]);
    addMesh(group, new THREE.BoxGeometry(0.9, 0.8, 1), body, [0, 1.4, -0.4]);
    addMesh(group, new THREE.CylinderGeometry(0.05, 0.07, 1.5, 8), dark, [0, 2.25, -0.4]);
  }

  if (kind === 'machine') {
    addMesh(group, new THREE.BoxGeometry(1.4, 0.4, 1.6), dark, [0, 0.4, 0]);
    addMesh(group, new THREE.BoxGeometry(1.1, 0.8, 1), body, [0, 1.05, 0]);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.16, 1.1, 10), accent, [-0.65, 0.55, -0.55], [0, 0, 0.35]);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.16, 1.1, 10), accent, [0.65, 0.55, -0.55], [0, 0, -0.35]);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.16, 1.1, 10), accent, [-0.65, 0.55, 0.55], [0, 0, 0.35]);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.16, 1.1, 10), accent, [0.65, 0.55, 0.55], [0, 0, -0.35]);
    addMesh(group, new THREE.BoxGeometry(0.25, 0.25, 1.8), body, [0, 1.45, 0.9], [-0.35, 0, 0]);
  }

  if (kind === 'batiment') {
    addMesh(group, new THREE.BoxGeometry(2, 1.5, 2), body, [0, 0.75, 0]);
    addMesh(group, new THREE.BoxGeometry(1, 1.5, 1), accent, [0, 2.25, 0]);
    addMesh(group, new THREE.ConeGeometry(1.15, 1, 4), body, [0, 3.5, 0], [0, Math.PI / 4, 0]);
    addMesh(group, new THREE.BoxGeometry(0.5, 0.8, 0.12), dark, [0, 0.4, 1.05]);
  }

  return group;
}
