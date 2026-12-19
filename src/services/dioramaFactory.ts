import * as THREE from 'three';
import type { MapData, MapTerrain } from '../types';
import { createModel } from './modelFactory';

const dioramaColors: Record<MapTerrain, string> = {
  herbe: '#2f5d3a',
  sable: '#8a6f45',
  roche: '#4f5860',
  neige: '#aebec8',
  eau: '#1f4f66',
};

function addTree(parent: THREE.Group, x: number, y: number, z: number, scale: number, variant: number) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06 * scale, 0.09 * scale, 0.5 * scale, 6),
    new THREE.MeshStandardMaterial({ color: '#5a3d2b', roughness: 1 }),
  );
  trunk.position.set(x, y + 0.25 * scale, z);
  trunk.castShadow = true;
  parent.add(trunk);

  const foliage = new THREE.MeshStandardMaterial({ color: variant % 2 ? '#1f4d2c' : '#2f6b3a', roughness: 0.92 });
  if (variant % 3 === 0) {
    for (let level = 0; level < 2; level += 1) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry((0.36 - level * 0.08) * scale, (0.72 - level * 0.1) * scale, 7), foliage);
      cone.position.set(x, y + (0.68 + level * 0.34) * scale, z);
      cone.castShadow = true;
      parent.add(cone);
    }
  } else {
    for (let level = 0; level < 3; level += 1) {
      const sphere = new THREE.Mesh(new THREE.SphereGeometry((0.28 - level * 0.04) * scale, 8, 6), foliage);
      sphere.position.set(x + (level - 1) * 0.12 * scale, y + (0.65 + level * 0.18) * scale, z + (level % 2 ? 0.1 : -0.1) * scale);
      sphere.scale.set(1, 0.85, 1);
      sphere.castShadow = true;
      parent.add(sphere);
    }
  }
}

function addRock(parent: THREE.Group, x: number, y: number, z: number, scale: number, rotation: number) {
  const rock = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.36 * scale, 0),
    new THREE.MeshStandardMaterial({ color: '#59616a', roughness: 0.96, metalness: 0.05 }),
  );
  rock.position.set(x, y + 0.2 * scale, z);
  rock.rotation.set(rotation, rotation * 0.7, rotation * 0.3);
  rock.scale.set(1.2, 0.75, 1);
  rock.castShadow = true;
  rock.receiveShadow = true;
  parent.add(rock);
}

function addBuilding(parent: THREE.Group, x: number, y: number, z: number, variant: number) {
  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.68, 0.58),
    new THREE.MeshStandardMaterial({ color: variant % 2 ? '#6f675c' : '#7a7062', roughness: 0.86 }),
  );
  walls.position.set(x, y + 0.34, z);
  walls.castShadow = true;
  walls.receiveShadow = true;
  parent.add(walls);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(0.46, 0.36, 4),
    new THREE.MeshStandardMaterial({ color: variant % 2 ? '#3f332b' : '#35404a', roughness: 0.82 }),
  );
  roof.position.set(x, y + 0.86, z);
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  parent.add(roof);

  const windowMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.18, 0.025),
    new THREE.MeshStandardMaterial({ color: '#ffd58a', emissive: '#ffb347', emissiveIntensity: 0.4 }),
  );
  windowMesh.position.set(x, y + 0.38, z + 0.3);
  parent.add(windowMesh);
}

function addCrystal(parent: THREE.Group, x: number, y: number, z: number) {
  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshStandardMaterial({ color: '#f5c84b', emissive: '#f5c84b', emissiveIntensity: 0.45, roughness: 0.3, metalness: 0.35 }),
  );
  crystal.position.set(x, y + 0.38, z);
  crystal.castShadow = true;
  parent.add(crystal);
}

function addHex(parent: THREE.Group, x: number, z: number, color: string, opacity: number) {
  const points: THREE.Vector3[] = [];
  for (let index = 0; index < 6; index += 1) {
    const angle = (Math.PI / 3) * index + Math.PI / 6;
    points.push(new THREE.Vector3(x + Math.cos(angle) * 0.48, 0.06, z + Math.sin(angle) * 0.48));
  }
  const line = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
  );
  parent.add(line);
}

export function createDiorama(map: MapData): THREE.Group {
  const group = new THREE.Group();
  const size = map.size;
  const geometry = new THREE.PlaneGeometry(size, size, size * 4, size * 4);
  geometry.rotateX(-Math.PI / 2);
  const positions = geometry.attributes.position;
  const colors: number[] = [];

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const z = positions.getZ(index);
    const cellX = Math.min(size - 1, Math.max(0, Math.floor(x + size / 2)));
    const cellZ = Math.min(size - 1, Math.max(0, Math.floor(z + size / 2)));
    const cell = map.cells[cellZ * size + cellX] ?? map.cells[0];
    const baseHeight = cell.terrain === 'eau' ? -0.28 : cell.terrain === 'roche' ? 0.65 : 0.28;
    const noise = Math.sin(x * 1.9 + z * 2.7) * 0.08 + Math.sin(x * 4.1 - z * 3.3) * 0.035;
    positions.setY(index, baseHeight + noise);

    const color = new THREE.Color(dioramaColors[cell.terrain]);
    const shade = 0.82 + ((Math.sin(x * 12.9 + z * 78.2) + 1) / 2) * 0.18;
    color.multiplyScalar(shade);
    colors.push(color.r, color.g, color.b);
  }

  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const terrain = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }),
  );
  terrain.castShadow = true;
  terrain.receiveShadow = true;
  group.add(terrain);

  map.cells.forEach((cell, index) => {
    const x = (index % size) - size / 2 + 0.5;
    const z = Math.floor(index / size) - size / 2 + 0.5;
    if (cell.terrain === 'eau') {
      const water = new THREE.Mesh(
        new THREE.PlaneGeometry(0.98, 0.98),
        new THREE.MeshStandardMaterial({ color: '#173f52', roughness: 0.18, metalness: 0.25, transparent: true, opacity: 0.88 }),
      );
      water.rotation.x = -Math.PI / 2;
      water.position.set(x, -0.08, z);
      group.add(water);
      return;
    }

    const groundY = cell.terrain === 'roche' ? 0.65 : 0.35;
    const random = ((Math.sin(index * 91.17) + 1) / 2);
    if (map.grid === 'hexagonale') {
      addHex(group, x, z, cell.city || cell.unit ? '#d9f7ff' : '#72adff', cell.city || cell.unit ? 0.9 : 0.42);
    }

    if (cell.city) {
      addBuilding(group, x, groundY, z, index);
    } else if (random > 0.78) {
      addTree(group, x + (random - 0.5) * 0.35, groundY, z + (random - 0.5) * 0.35, 0.65 + random * 0.45, index);
    } else if (random > 0.68) {
      addRock(group, x, groundY, z, 0.65 + random * 0.5, random * Math.PI);
    }

    if (cell.resource) addCrystal(group, x, groundY, z);
    if (cell.unit) {
      const tank = createModel('vehicule', '#46543f', '#87947a');
      tank.scale.setScalar(0.18);
      tank.position.set(x, groundY + 0.04, z);
      tank.rotation.y = random * Math.PI * 2;
      group.add(tank);
    }
  });

  if (map.grid === 'carree') {
    const grid = new THREE.GridHelper(size, size, '#3a4652', '#252d36');
    grid.position.y = 0.03;
    group.add(grid);
  }

  return group;
}
