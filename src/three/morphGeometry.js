import * as THREE from "three";

/**
 * Builds the centerpiece geometry with two named position morph targets
 * stored once in `geometry.morphAttributes.position`:
 *  - "crystal": beveled octahedral facets + geometric ridges
 *  - "kinetic": pinched equatorial wave-ring with harmonic ribs
 */
export function createMorphSculptureGeometry(widthSegments = 128, heightSegments = 128) {
  const geometry = new THREE.SphereGeometry(1.38, widthSegments, heightSegments);
  const posAttr = geometry.attributes.position;
  const count = posAttr.count;

  const crystalPositions = new Float32Array(count * 3);
  const kineticPositions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    const r = Math.sqrt(x * x + y * y + z * z) || 1;
    const nx = x / r;
    const ny = y / r;
    const nz = z / r;

    // 1. Crystal: beveled octahedral projection + stepped ridge facets
    const l1 = Math.abs(nx) + Math.abs(ny) + Math.abs(nz);
    const ridge =
      Math.abs(Math.sin(nx * 4.5 + ny * 3.0)) * 0.13 +
      Math.abs(Math.cos(nz * 4.5 - ny * 2.5)) * 0.11;
    const crystalRadius = 1.32 / Math.pow(Math.max(l1, 0.5), 0.62) + ridge;
    crystalPositions[i * 3] = nx * crystalRadius;
    crystalPositions[i * 3 + 1] = ny * crystalRadius;
    crystalPositions[i * 3 + 2] = nz * crystalRadius;

    // 2. Kinetic: equatorial wave-ring flare with twisted harmonic ribs
    const phi = Math.acos(THREE.MathUtils.clamp(ny, -1, 1));
    const theta = Math.atan2(nz, nx);
    const sinPhi = Math.sin(phi);
    const cosPhi = Math.cos(phi);
    const equatorFlare = 1.0 + 0.34 * sinPhi * sinPhi - 0.28 * Math.pow(cosPhi, 4);
    const lobes = 0.16 * Math.cos(theta * 5.0 + ny * 3.2) * sinPhi;
    const kineticRadius = 1.38 * equatorFlare + lobes;
    kineticPositions[i * 3] = nx * kineticRadius;
    kineticPositions[i * 3 + 1] = ny * kineticRadius;
    kineticPositions[i * 3 + 2] = nz * kineticRadius;
  }

  const crystalAttr = new THREE.Float32BufferAttribute(crystalPositions, 3);
  crystalAttr.name = "crystal";

  const kineticAttr = new THREE.Float32BufferAttribute(kineticPositions, 3);
  kineticAttr.name = "kinetic";

  geometry.morphAttributes.position = [crystalAttr, kineticAttr];
  geometry.computeBoundingSphere();
  if (geometry.boundingSphere) {
    geometry.boundingSphere.radius = 2.05;
  }

  return geometry;
}
