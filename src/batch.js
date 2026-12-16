import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { T } from "./studio.js";

// Bake static offsets in each joint's local space, keeping the joints, material
// properties and UVs intact. Reused source geometries must never be transformed.
export function batchRigid(...joints) {
  const moving = new Set(joints);
  for (const joint of joints) {
    const batches = new Map();
    joint.updateWorldMatrix(true, true);
    const inverse = joint.matrixWorld.clone().invert();
    function collect(node) {
      if (node !== joint && moving.has(node)) return;
      if (node.isMesh && node.castShadow && !node.material.transparent) {
        if (!batches.has(node.material)) batches.set(node.material, []);
        batches.get(node.material).push(node);
      }
      node.children.forEach(collect);
    }
    collect(joint);
    for (const [material, list] of batches) {
      if (list.length < 2) continue;
      const parts = list.map((obj) => {
        const geo = obj.geometry.clone();
        if (!geo.index)
          geo.setIndex(
            Array.from({ length: geo.attributes.position.count }, (_, i) => i),
          );
        return geo.applyMatrix4(
          new T.Matrix4().multiplyMatrices(inverse, obj.matrixWorld),
        );
      });
      const geometry = mergeGeometries(parts);
      if (!geometry) continue;
      const combined = new T.Mesh(geometry, material);
      combined.castShadow = combined.receiveShadow = true;
      list.forEach((obj) => obj.removeFromParent());
      joint.add(combined);
    }
  }
}
