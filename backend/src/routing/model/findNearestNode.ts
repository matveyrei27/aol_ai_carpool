import { haversine } from './helperfunction';
import { Coordinate, RoadGraph, RoadNode } from '../routing.types';

const EARTH_RADIUS_METERS = 6371000;
const DEG_TO_RAD = Math.PI / 180;

interface KdNode {
  node: RoadNode;
  axis: 0 | 1; // 0 = latitude, 1 = longitude
  left: KdNode | null;
  right: KdNode | null;
  minLat: number;
  maxLat: number;
  minLon: number;
  maxLon: number;
}

const kdTreeCache = new WeakMap<RoadGraph, KdNode | null>();

function buildKdTree(nodes: RoadNode[], depth = 0): KdNode | null {
  if (nodes.length === 0) {
    return null;
  }

  const axis: 0 | 1 = (depth % 2) as 0 | 1;
  const sorted = [...nodes].sort((a, b) =>
    axis === 0 ? a.latitude - b.latitude : a.longitude - b.longitude,
  );

  const mid = Math.floor(sorted.length / 2);
  const current = sorted[mid];
  const left = buildKdTree(sorted.slice(0, mid), depth + 1);
  const right = buildKdTree(sorted.slice(mid + 1), depth + 1);

  let minLat = current.latitude;
  let maxLat = current.latitude;
  let minLon = current.longitude;
  let maxLon = current.longitude;

  for (const child of [left, right]) {
    if (!child) continue;
    if (child.minLat < minLat) minLat = child.minLat;
    if (child.maxLat > maxLat) maxLat = child.maxLat;
    if (child.minLon < minLon) minLon = child.minLon;
    if (child.maxLon > maxLon) maxLon = child.maxLon;
  }

  return {
    node: current,
    axis,
    left,
    right,
    minLat,
    maxLat,
    minLon,
    maxLon,
  };
}

function getKdTree(graph: RoadGraph): KdNode | null {
  if (kdTreeCache.has(graph)) {
    return kdTreeCache.get(graph) ?? null;
  }

  const tree = buildKdTree(graph.nodes);
  kdTreeCache.set(graph, tree);
  return tree;
}

/**
 * Exact lower bound on great-circle distance from `coord` to any point
 * inside the bounding box [minLat, maxLat] x [minLon, maxLon].
 */
function minDistanceToBox(coord: Coordinate, box: KdNode): number {
  let latBound = 0;
  if (coord.latitude < box.minLat) {
    latBound = (box.minLat - coord.latitude) * DEG_TO_RAD * EARTH_RADIUS_METERS;
  } else if (coord.latitude > box.maxLat) {
    latBound = (coord.latitude - box.maxLat) * DEG_TO_RAD * EARTH_RADIUS_METERS;
  }

  let lonBound = 0;
  if (coord.longitude < box.minLon || coord.longitude > box.maxLon) {
    const rawDelta =
      coord.longitude < box.minLon
        ? box.minLon - coord.longitude
        : coord.longitude - box.maxLon;
    const wrappedDelta = Math.min(rawDelta, 360 - rawDelta);

    // Only apply the meridian perpendicular lower bound when safely under 90 deg
    if (wrappedDelta < 90) {
      const maxAbsLat = Math.max(Math.abs(box.minLat), Math.abs(box.maxLat));
      const sinDist =
        Math.cos(maxAbsLat * DEG_TO_RAD) * Math.sin(wrappedDelta * DEG_TO_RAD);
      lonBound =
        EARTH_RADIUS_METERS * Math.asin(Math.min(1, Math.max(0, sinDist)));
    }
  }

  return Math.max(latBound, lonBound);
}

export function findNearestNode(
  graph: RoadGraph,
  coord: Coordinate,
): RoadNode {
  const root = getKdTree(graph);

  if (!root) {
    throw new Error('No graph nodes available');
  }

  let nearest: RoadNode = root.node;
  let minDistance = Infinity;

  const search = (current: KdNode | null) => {
    if (!current) {
      return;
    }

    const dist = haversine(
      coord.latitude,
      coord.longitude,
      current.node.latitude,
      current.node.longitude,
    );

    if (dist < minDistance) {
      minDistance = dist;
      nearest = current.node;
    }

    const coordValue = current.axis === 0 ? coord.latitude : coord.longitude;
    const nodeValue =
      current.axis === 0 ? current.node.latitude : current.node.longitude;

    const first = coordValue < nodeValue ? current.left : current.right;
    const second = coordValue < nodeValue ? current.right : current.left;

    if (first && minDistanceToBox(coord, first) < minDistance) {
      search(first);
    }

    if (second && minDistanceToBox(coord, second) < minDistance) {
      search(second);
    }
  };

  search(root);

  return nearest;
}
