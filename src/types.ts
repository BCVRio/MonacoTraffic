export type VehicleType =
  | 'f1' | 'safety_car'
  | 'car' | 'motorcycle' | 'bus'
  | 'superyacht' | 'yacht' | 'motorboat' | 'tender'
  | 'helicopter';

export type VehicleCategory = 'racing' | 'road' | 'marine' | 'air';

export interface Position {
  lat: number;
  lng: number;
}

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  category: VehicleCategory;
  color: string;
  size: number;
  route: Position[];
  routeLength: number;
  speed: number; // km/h
  startOffset: number; // metres along route at t=0
  loop: boolean;
}

export const SIM_DURATION = 3600; // 1 hour in seconds

export const CATEGORY_META: Record<VehicleCategory, { label: string; icon: string; accent: string }> = {
  racing: { label: 'Racing', icon: '🏎️', accent: '#ef4444' },
  road:   { label: 'Road Traffic', icon: '🚗', accent: '#facc15' },
  marine: { label: 'Marine', icon: '⛵', accent: '#38bdf8' },
  air:    { label: 'Air', icon: '🚁', accent: '#a78bfa' },
};
