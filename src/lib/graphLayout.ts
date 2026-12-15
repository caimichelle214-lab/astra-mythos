import type { Character, Relation } from '../types/data';

export interface LayoutNode {
  id: string;
  character: Character;
  x: number;
  y: number;
  radius: number;
  degree: number;
}

export interface LayoutEdge {
  relation: Relation;
  from: string;
  to: string;
}

export interface NetworkLayout {
  nodes: LayoutNode[];
  edges: LayoutEdge[];
  width: number;
  height: number;
}

const WIDTH = 1000;
const HEIGHT = 720;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function hashString(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Deterministic, dependency-free force layout. Characters start in small
 * constellation clusters, then edge springs and repulsion settle the graph.
 * The same archive always produces the same initial view.
 */
export function layoutNetwork(
  characters: Character[],
  relations: Relation[],
  constellationOrder: string[],
): NetworkLayout {
  const sortedCharacters = [...characters].sort((a, b) =>
    a.id.localeCompare(b.id),
  );
  const visibleIds = new Set(sortedCharacters.map((character) => character.id));
  const edges: LayoutEdge[] = relations
    .filter(
      (relation) => visibleIds.has(relation.from) && visibleIds.has(relation.to),
    )
    .map((relation) => ({
      relation,
      from: relation.from,
      to: relation.to,
    }));

  const degree = new Map(sortedCharacters.map((character) => [character.id, 0]));
  for (const edge of edges) {
    degree.set(edge.from, (degree.get(edge.from) ?? 0) + 1);
    degree.set(edge.to, (degree.get(edge.to) ?? 0) + 1);
  }

  const orderIndex = new Map(
    constellationOrder.map((id, index) => [id, index]),
  );
  const clusterCount = Math.max(constellationOrder.length, 1);
  const clusterCenters = Array.from({ length: clusterCount }, (_, index) => {
    const angle = -Math.PI / 2 + (index / clusterCount) * Math.PI * 2;
    return {
      x: WIDTH / 2 + Math.cos(angle) * WIDTH * 0.32,
      y: HEIGHT / 2 + Math.sin(angle) * HEIGHT * 0.32,
    };
  });

  const nodes = sortedCharacters.map((character, index) => {
    const primary = character.constellationIds[0] ?? '';
    const clusterIndex = orderIndex.get(primary) ?? hashString(primary) % clusterCount;
    const center = clusterCenters[clusterIndex] ?? { x: WIDTH / 2, y: HEIGHT / 2 };
    const seed = hashString(character.id);
    const angle = (seed % 360) * (Math.PI / 180) + index * GOLDEN_ANGLE;
    const radius = 14 + (seed % 64);
    return {
      id: character.id,
      character,
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius,
      radius: 7 + Math.min(12, (degree.get(character.id) ?? 0) * 1.8),
      degree: degree.get(character.id) ?? 0,
      vx: 0,
      vy: 0,
    };
  });

  const byId = new Map(nodes.map((node) => [node.id, node]));
  const centerX = WIDTH / 2;
  const centerY = HEIGHT / 2;

  for (let iteration = 0; iteration < 360; iteration += 1) {
    const displacement = new Map(
      nodes.map((node) => [node.id, { x: 0, y: 0 }]),
    );

    for (let aIndex = 0; aIndex < nodes.length; aIndex += 1) {
      for (let bIndex = aIndex + 1; bIndex < nodes.length; bIndex += 1) {
        const a = nodes[aIndex];
        const b = nodes[bIndex];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let distanceSq = dx * dx + dy * dy;
        if (distanceSq < 1) {
          dx = 0.01;
          dy = 0.01;
          distanceSq = 0.0002;
        }
        const distance = Math.sqrt(distanceSq);
        const force = Math.min(4.5, 8500 / distanceSq);
        const moveX = (dx / distance) * force;
        const moveY = (dy / distance) * force;
        const aDisp = displacement.get(a.id);
        const bDisp = displacement.get(b.id);
        if (aDisp && bDisp) {
          aDisp.x -= moveX;
          aDisp.y -= moveY;
          bDisp.x += moveX;
          bDisp.y += moveY;
        }
      }
    }

    for (const edge of edges) {
      const from = byId.get(edge.from);
      const to = byId.get(edge.to);
      if (!from || !to) {
        continue;
      }
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const distance = Math.max(Math.hypot(dx, dy), 1);
      const force = (distance - 122) * 0.012;
      const moveX = (dx / distance) * force;
      const moveY = (dy / distance) * force;
      const fromDisp = displacement.get(from.id);
      const toDisp = displacement.get(to.id);
      if (fromDisp && toDisp) {
        fromDisp.x += moveX;
        fromDisp.y += moveY;
        toDisp.x -= moveX;
        toDisp.y -= moveY;
      }
    }

    for (const node of nodes) {
      const disp = displacement.get(node.id);
      if (!disp) {
        continue;
      }
      node.vx = (node.vx + disp.x + (centerX - node.x) * 0.004) * 0.82;
      node.vy = (node.vy + disp.y + (centerY - node.y) * 0.004) * 0.82;
      node.vx = clamp(node.vx, -8, 8);
      node.vy = clamp(node.vy, -8, 8);
      node.x = clamp(node.x + node.vx, 92, WIDTH - 92);
      node.y = clamp(node.y + node.vy, 62, HEIGHT - 62);
    }
  }

  return {
    nodes: nodes.map(({ vx, vy, ...node }) => node),
    edges,
    width: WIDTH,
    height: HEIGHT,
  };
}
