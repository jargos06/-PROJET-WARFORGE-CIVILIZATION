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
  const body = new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.35 });
  const accent = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.45, metalness: 0.4 });
  const dark = new THREE.MeshStandardMaterial({ color: '#20262d', roughness: 0.75, metalness: 0.25 });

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
    const hullShape = new THREE.Shape();
    hullShape.moveTo(-1.5, 0);
    hullShape.lineTo(1.1, 0);
    hullShape.lineTo(1.55, 0.45);
    hullShape.lineTo(1.25, 0.95);
    hullShape.lineTo(-1.25, 0.95);
    hullShape.lineTo(-1.55, 0.55);
    hullShape.closePath();
    const hullGeometry = new THREE.ExtrudeGeometry(hullShape, {
      depth: 2,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 2,
    });
    hullGeometry.center();
    addMesh(group, hullGeometry, body, [0, 1, 0]);

    for (const side of [-1, 1]) {
      addMesh(group, new THREE.BoxGeometry(3.1, 0.55, 0.45), dark, [0, 0.35, side * 1.15]);
      addMesh(group, new THREE.BoxGeometry(3.2, 0.12, 0.5), body, [0, 0.68, side * 1.15]);
      for (const x of [-1.1, -0.55, 0, 0.55, 1.1]) {
        addMesh(
          group,
          new THREE.CylinderGeometry(0.27, 0.27, 0.12, 16),
          dark,
          [x, 0.35, side * 1.39],
          [Math.PI / 2, 0, 0],
        );
      }
    }

    addMesh(group, new THREE.CylinderGeometry(0.75, 0.85, 0.45, 6), accent, [0, 1.65, 0], [0, Math.PI / 6, 0]);
    addMesh(group, new THREE.BoxGeometry(0.5, 0.12, 0.5), dark, [0, 1.95, 0]);
    addMesh(group, new THREE.CylinderGeometry(0.07, 0.07, 1.8, 12), dark, [1.35, 1.7, 0], [0, 0, Math.PI / 2]);
    addMesh(group, new THREE.CylinderGeometry(0.11, 0.11, 0.25, 12), dark, [2.25, 1.7, 0], [0, 0, Math.PI / 2]);

    const stripe = new THREE.MeshStandardMaterial({ color: '#8f1d24', roughness: 0.5, metalness: 0.25 });
    addMesh(group, new THREE.BoxGeometry(0.45, 0.75, 0.03), stripe, [-0.55, 1.05, 1.03]);
    addMesh(group, new THREE.BoxGeometry(0.45, 0.75, 0.03), stripe, [-0.55, 1.05, -1.03]);

    const lightMaterial = new THREE.MeshStandardMaterial({ color: '#ffe6a3', emissive: '#ffb347', emissiveIntensity: 0.8 });
    addMesh(group, new THREE.BoxGeometry(0.12, 0.16, 0.22), lightMaterial, [1.5, 1.05, 0.65]);
    addMesh(group, new THREE.BoxGeometry(0.12, 0.16, 0.22), lightMaterial, [1.5, 1.05, -0.65]);
    addMesh(group, new THREE.CylinderGeometry(0.02, 0.03, 0.9, 8), dark, [-1.2, 1.9, -0.6]);

    for (const z of [-0.4, 0, 0.4]) {
      addMesh(group, new THREE.BoxGeometry(0.08, 0.28, 0.22), dark, [-1.25, 1.25, z]);
    }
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
