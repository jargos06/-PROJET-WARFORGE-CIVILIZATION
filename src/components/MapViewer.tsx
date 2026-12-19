import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { MapData } from '../types';
import { mapTerrainColors } from '../utils/map';

export function MapViewer({ map, className = '' }: { map: MapData; className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0d1218');
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.set(map.size * 0.9, map.size * 0.9, map.size * 0.9);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    scene.add(new THREE.HemisphereLight('#dce8ef', '#16202a', 2));
    const light = new THREE.DirectionalLight('#ffffff', 3);
    light.position.set(20, 40, 20);
    scene.add(light);
    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();

    map.cells.forEach((cell, index) => {
      const x = index % map.size;
      const y = Math.floor(index / map.size);
      const height = cell.terrain === 'eau' ? 0.08 : cell.terrain === 'roche' ? 0.8 : 0.3;
      const geometry = new THREE.BoxGeometry(0.92, height, 0.92);
      const material = new THREE.MeshStandardMaterial({ color: mapTerrainColors[cell.terrain], roughness: 0.85 });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x - map.size / 2, height / 2, y - map.size / 2);
      scene.add(mesh);
      geometries.add(geometry);
      materials.add(material);
      if (cell.city || cell.resource || cell.unit) {
        const markerGeometry = cell.city ? new THREE.CylinderGeometry(0.18, 0.22, 0.8, 8) : new THREE.SphereGeometry(0.18, 8, 8);
        const markerMaterial = new THREE.MeshStandardMaterial({ color: cell.city ? '#f5f0dc' : cell.resource ? '#f5c84b' : '#72adff' });
        const marker = new THREE.Mesh(markerGeometry, markerMaterial);
        marker.position.set(x - map.size / 2, height + 0.45, y - map.size / 2);
        scene.add(marker);
        geometries.add(markerGeometry);
        materials.add(markerMaterial);
      }
    });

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
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [map]);

  return <div ref={mountRef} className={className} role="img" aria-label="Aperçu 3D de la carte" />;
}
