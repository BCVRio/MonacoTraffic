import { Position, Vehicle } from '../types';

export function haversine(a: Position, b: Position): number {
  const R = 6371000;
  const dLat = (b.lat - a.lat) * (Math.PI / 180);
  const dLng = (b.lng - a.lng) * (Math.PI / 180);
  const lat1 = a.lat * (Math.PI / 180);
  const lat2 = b.lat * (Math.PI / 180);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function routeLength(route: Position[]): number {
  let total = 0;
  for (let i = 0; i < route.length - 1; i++) total += haversine(route[i], route[i + 1]);
  return total;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function positionAlongRoute(route: Position[], totalLen: number, targetDist: number): Position {
  if (targetDist <= 0) return route[0];
  let acc = 0;
  for (let i = 0; i < route.length - 1; i++) {
    const seg = haversine(route[i], route[i + 1]);
    if (acc + seg >= targetDist) {
      const t = (targetDist - acc) / seg;
      return { lat: lerp(route[i].lat, route[i + 1].lat, t), lng: lerp(route[i].lng, route[i + 1].lng, t) };
    }
    acc += seg;
  }
  return route[route.length - 1];
}

export function vehiclePosition(v: Vehicle, time: number): Position {
  const ms = v.speed / 3.6;
  let dist = v.startOffset + time * ms;
  if (v.loop) {
    dist = ((dist % v.routeLength) + v.routeLength) % v.routeLength;
  } else {
    dist = Math.min(Math.max(dist, 0), v.routeLength);
  }
  return positionAlongRoute(v.route, v.routeLength, dist);
}

export function vehicleTrail(v: Vehicle, time: number, steps: number, stepSecs: number): Position[] {
  const trail: Position[] = [];
  for (let i = 0; i < steps; i++) {
    trail.push(vehiclePosition(v, Math.max(0, time - i * stepSecs)));
  }
  return trail;
}
