import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createDiorama } from '../services/dioramaFactory';
import { createModel } from '../services/modelFactory';
import { createMap } from '../utils/map';

describe('factories 3D', () => {
  it('crée un diorama avec du terrain et des props', () => {
    const diorama = createDiorama(createMap(4));
    expect(diorama.children.length).toBeGreaterThan(0);
  });

  it('crée un véhicule détaillé', () => {
    const model = createModel('vehicule', '#4b91f5', '#b9d7ff');
    let meshes = 0;
    model.traverse((object) => {
      if (object instanceof THREE.Mesh) meshes += 1;
    });
    expect(meshes).toBeGreaterThan(20);
  });
});
