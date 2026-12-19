import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createModel } from '../services/modelFactory';
import type { GameAsset } from '../types';

type ModelViewerProps = {
  model: GameAsset['model'];
  label: string;
  className?: string;
};

function addOutline(group: THREE.Group) {
  const meshes: THREE.Mesh[] = [];
  group.traverse((object) => {
    if (object instanceof THREE.Mesh) meshes.push(object);
  });
  meshes.forEach((mesh) => {
    const outline = new THREE.Mesh(
      mesh.geometry,
      new THREE.MeshBasicMaterial({ color: '#e9e4ff', side: THREE.BackSide }),
    );
    outline.position.copy(mesh.position);
    outline.rotation.copy(mesh.rotation);
    outline.scale.copy(mesh.scale).multiplyScalar(1.02);
    mesh.parent?.add(outline);
  });
}

function addGizmo(scene: THREE.Scene, scale: number) {
  const origin = new THREE.Vector3(0, 1.1 * scale, 0);
  const length = 1.25 * scale;
  const axes: Array<[THREE.Vector3, number]> = [
    [new THREE.Vector3(1, 0, 0), 0xff3b30],
    [new THREE.Vector3(0, 1, 0), 0x34c759],
    [new THREE.Vector3(0, 0, 1), 0x2f7bff],
  ];
  axes.forEach(([direction, color]) => {
    scene.add(new THREE.ArrowHelper(direction, origin, length, color, 0.25 * scale, 0.16 * scale));
  });
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.06 * scale, 12, 12),
    new THREE.MeshBasicMaterial({ color: '#ffffff' }),
  );
  center.position.copy(origin);
  scene.add(center);
}

export function ModelViewer({ model, label, className = '' }: ModelViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070a0e');
    scene.fog = new THREE.Fog('#070a0e', 8, 18);
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(4, 3, 5);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    mount.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.6;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 1, 0);
    controls.minDistance = 2;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI / 2.1;

    scene.add(new THREE.HemisphereLight('#dce8ef', '#16202a', 1));
    const sunlight = new THREE.DirectionalLight('#fff4df', 2.4);
    sunlight.position.set(4, 8, 5);
    sunlight.castShadow = true;
    scene.add(sunlight);
    const fill = new THREE.DirectionalLight('#82b7ff', 0.4);
    fill.position.set(-4, 3, -5);
    scene.add(fill);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshStandardMaterial({ color: '#0d1218', roughness: 0.9, metalness: 0.1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    ground.receiveShadow = true;
    scene.add(ground);
    const grid = new THREE.GridHelper(20, 20, '#26384a', '#17232e');
    scene.add(grid);

    const modelGroup = createModel(model.kind, model.color, model.accentColor);
    modelGroup.scale.setScalar(model.scale);
    modelGroup.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => {
          if (material instanceof THREE.MeshStandardMaterial) material.wireframe = model.wireframe;
        });
      }
    });
    if (!model.wireframe) addOutline(modelGroup);
    scene.add(modelGroup);
    if (!model.wireframe) addGizmo(scene, model.scale);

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
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          geometries.add(object.geometry);
          const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
          objectMaterials.forEach((material) => materials.add(material));
        }
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [model.kind, model.color, model.accentColor, model.scale, model.wireframe]);

  return <div ref={mountRef} className={className} role="img" aria-label={label} />;
}
