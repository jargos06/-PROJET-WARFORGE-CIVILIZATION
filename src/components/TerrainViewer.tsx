import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { TerrainData } from '../types';

function heightColor(height: number) {
  if (height < 0.25) return new THREE.Color('#27658a');
  if (height < 0.45) return new THREE.Color('#3f7d4e');
  if (height < 0.65) return new THREE.Color('#6f7780');
  if (height < 0.85) return new THREE.Color('#aab4bc');
  return new THREE.Color('#dce8ef');
}

export function TerrainViewer({ terrain, className = '' }: { terrain: TerrainData; className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0d1218');
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.set(terrain.size * 0.8, terrain.size * 0.65, terrain.size * 0.8);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    scene.add(new THREE.HemisphereLight('#dce8ef', '#16202a', 2));
    const light = new THREE.DirectionalLight('#ffffff', 3);
    light.position.set(20, 40, 20);
    scene.add(light);

    const positions: number[] = [];
    const colors: number[] = [];
    const indices: number[] = [];
    for (let y = 0; y < terrain.size; y += 1) {
      for (let x = 0; x < terrain.size; x += 1) {
        const height = terrain.heights[y * terrain.size + x];
        positions.push(x - terrain.size / 2, height * terrain.size * 0.18, y - terrain.size / 2);
        const color = heightColor(height);
        colors.push(color.r, color.g, color.b);
        if (x < terrain.size - 1 && y < terrain.size - 1) {
          const a = y * terrain.size + x;
          const b = a + 1;
          const c = a + terrain.size;
          const d = c + 1;
          indices.push(a, c, b, b, c, d);
        }
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true }));
    scene.add(mesh);

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    observer?.observe(mount);
    window.addEventListener('resize', resize);
    resize();
    renderer.setAnimationLoop(() => {
      controls.update();
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      controls.dispose();
      geometry.dispose();
      (mesh.material as THREE.Material).dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [terrain]);

  return <div ref={mountRef} className={className} role="img" aria-label="Aperçu 3D du terrain" />;
}
