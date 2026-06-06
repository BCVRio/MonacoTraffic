import { Vehicle, Position } from '../types';
import { routeLength } from '../utils/geo';

// ─── Monaco GP Circuit (counterclockwise ~3337m) ────────────────────────────
export const F1_CIRCUIT: Position[] = [
  { lat: 43.7374, lng: 7.4271 }, // Start/Finish line
  { lat: 43.7367, lng: 7.4262 }, // Pre Sainte Dévote
  { lat: 43.7358, lng: 7.4250 }, // Sainte Dévote apex
  { lat: 43.7362, lng: 7.4244 }, // Sainte Dévote exit
  { lat: 43.7372, lng: 7.4243 }, // Uphill
  { lat: 43.7383, lng: 7.4245 }, // Beau Rivage
  { lat: 43.7394, lng: 7.4250 }, // Climbing
  { lat: 43.7402, lng: 7.4258 }, // Massenet approach
  { lat: 43.7408, lng: 7.4267 }, // Casino approach
  { lat: 43.7412, lng: 7.4274 }, // Casino Square apex
  { lat: 43.7418, lng: 7.4276 }, // Post Casino
  { lat: 43.7424, lng: 7.4274 }, // Mirabeau Haute approach
  { lat: 43.7428, lng: 7.4270 }, // Mirabeau Haute
  { lat: 43.7433, lng: 7.4263 }, // Mirabeau Basse
  { lat: 43.7437, lng: 7.4255 }, // Grand Hôtel entry
  { lat: 43.7441, lng: 7.4247 }, // Grand Hôtel hairpin apex
  { lat: 43.7437, lng: 7.4238 }, // Grand Hôtel exit
  { lat: 43.7430, lng: 7.4247 }, // Portier approach
  { lat: 43.7426, lng: 7.4255 }, // Portier
  { lat: 43.7417, lng: 7.4263 }, // Tunnel entry
  { lat: 43.7407, lng: 7.4251 }, // Tunnel curve
  { lat: 43.7393, lng: 7.4237 }, // Mid-tunnel
  { lat: 43.7379, lng: 7.4222 }, // Tunnel approach exit
  { lat: 43.7366, lng: 7.4215 }, // Nouvelle Chicane approach
  { lat: 43.7358, lng: 7.4214 }, // Chicane 1
  { lat: 43.7351, lng: 7.4219 }, // Chicane 2
  { lat: 43.7348, lng: 7.4230 }, // Post-chicane
  { lat: 43.7347, lng: 7.4240 }, // Tabac
  { lat: 43.7348, lng: 7.4250 }, // Swimming Pool S1
  { lat: 43.7352, lng: 7.4259 }, // Swimming Pool
  { lat: 43.7357, lng: 7.4264 }, // Swimming Pool S2
  { lat: 43.7362, lng: 7.4269 }, // La Rascasse
  { lat: 43.7367, lng: 7.4273 }, // Anthony Noghès
  { lat: 43.7374, lng: 7.4271 }, // back to Start
];

// ─── Street routes ────────────────────────────────────────────────────────────
const AVE_MONTE_CARLO: Position[] = [
  { lat: 43.7380, lng: 7.4180 }, { lat: 43.7382, lng: 7.4198 },
  { lat: 43.7383, lng: 7.4215 }, { lat: 43.7384, lng: 7.4232 },
  { lat: 43.7386, lng: 7.4248 }, { lat: 43.7388, lng: 7.4262 },
  { lat: 43.7391, lng: 7.4276 }, { lat: 43.7393, lng: 7.4290 },
];

const BLVD_MOULINS: Position[] = [
  { lat: 43.7410, lng: 7.4225 }, { lat: 43.7412, lng: 7.4240 },
  { lat: 43.7413, lng: 7.4255 }, { lat: 43.7412, lng: 7.4270 },
  { lat: 43.7410, lng: 7.4284 }, { lat: 43.7407, lng: 7.4296 },
];

const ROUTE_BORD_MER: Position[] = [
  { lat: 43.7364, lng: 7.4192 }, { lat: 43.7361, lng: 7.4207 },
  { lat: 43.7359, lng: 7.4221 }, { lat: 43.7358, lng: 7.4236 },
  { lat: 43.7358, lng: 7.4250 }, { lat: 43.7359, lng: 7.4265 },
  { lat: 43.7361, lng: 7.4279 }, { lat: 43.7364, lng: 7.4292 },
];

const AVE_QUARANTAINE: Position[] = [
  { lat: 43.7396, lng: 7.4195 }, { lat: 43.7394, lng: 7.4211 },
  { lat: 43.7391, lng: 7.4226 }, { lat: 43.7389, lng: 7.4240 },
  { lat: 43.7387, lng: 7.4254 }, { lat: 43.7385, lng: 7.4268 },
];

const CHEMIN_REVOIRES: Position[] = [
  { lat: 43.7430, lng: 7.4195 }, { lat: 43.7427, lng: 7.4210 },
  { lat: 43.7424, lng: 7.4225 }, { lat: 43.7420, lng: 7.4238 },
  { lat: 43.7416, lng: 7.4252 }, { lat: 43.7412, lng: 7.4264 },
];

const BLVD_LARVOTTO: Position[] = [
  { lat: 43.7380, lng: 7.4298 }, { lat: 43.7376, lng: 7.4310 },
  { lat: 43.7372, lng: 7.4322 }, { lat: 43.7368, lng: 7.4335 },
  { lat: 43.7365, lng: 7.4348 }, { lat: 43.7362, lng: 7.4360 },
];

const AVE_FONTVIELLE: Position[] = [
  { lat: 43.7290, lng: 7.4155 }, { lat: 43.7298, lng: 7.4165 },
  { lat: 43.7308, lng: 7.4172 }, { lat: 43.7320, lng: 7.4178 },
  { lat: 43.7332, lng: 7.4182 }, { lat: 43.7344, lng: 7.4185 },
];

// ─── Marine routes ────────────────────────────────────────────────────────────
const PORT_INNER_LOOP: Position[] = [
  { lat: 43.7350, lng: 7.4218 }, { lat: 43.7355, lng: 7.4210 },
  { lat: 43.7361, lng: 7.4207 }, { lat: 43.7365, lng: 7.4213 },
  { lat: 43.7363, lng: 7.4221 }, { lat: 43.7357, lng: 7.4226 },
  { lat: 43.7351, lng: 7.4224 }, { lat: 43.7350, lng: 7.4218 },
];

const PORT_OUTER_LOOP: Position[] = [
  { lat: 43.7342, lng: 7.4205 }, { lat: 43.7335, lng: 7.4212 },
  { lat: 43.7328, lng: 7.4222 }, { lat: 43.7326, lng: 7.4235 },
  { lat: 43.7330, lng: 7.4246 }, { lat: 43.7338, lng: 7.4252 },
  { lat: 43.7346, lng: 7.4250 }, { lat: 43.7352, lng: 7.4242 },
  { lat: 43.7354, lng: 7.4230 }, { lat: 43.7350, lng: 7.4218 },
  { lat: 43.7342, lng: 7.4205 },
];

const BAY_EAST: Position[] = [
  { lat: 43.7328, lng: 7.4210 }, { lat: 43.7318, lng: 7.4225 },
  { lat: 43.7312, lng: 7.4248 }, { lat: 43.7315, lng: 7.4272 },
  { lat: 43.7325, lng: 7.4290 }, { lat: 43.7338, lng: 7.4298 },
  { lat: 43.7350, lng: 7.4295 }, { lat: 43.7358, lng: 7.4285 },
  { lat: 43.7362, lng: 7.4272 },
];

const BAY_WEST: Position[] = [
  { lat: 43.7332, lng: 7.4178 }, { lat: 43.7318, lng: 7.4190 },
  { lat: 43.7308, lng: 7.4210 }, { lat: 43.7305, lng: 7.4235 },
  { lat: 43.7310, lng: 7.4258 }, { lat: 43.7320, lng: 7.4275 },
  { lat: 43.7330, lng: 7.4282 },
];

const BAY_PATROL: Position[] = [
  { lat: 43.7300, lng: 7.4200 }, { lat: 43.7295, lng: 7.4225 },
  { lat: 43.7293, lng: 7.4252 }, { lat: 43.7298, lng: 7.4278 },
  { lat: 43.7310, lng: 7.4295 }, { lat: 43.7325, lng: 7.4305 },
  { lat: 43.7340, lng: 7.4310 },
];

const TENDER_LOOP: Position[] = [
  { lat: 43.7348, lng: 7.4220 }, { lat: 43.7342, lng: 7.4215 },
  { lat: 43.7338, lng: 7.4222 }, { lat: 43.7342, lng: 7.4230 },
  { lat: 43.7348, lng: 7.4230 }, { lat: 43.7352, lng: 7.4225 },
  { lat: 43.7348, lng: 7.4220 },
];

const WATERPOLICEROUTE: Position[] = [
  { lat: 43.7340, lng: 7.4200 }, { lat: 43.7330, lng: 7.4210 },
  { lat: 43.7322, lng: 7.4225 }, { lat: 43.7320, lng: 7.4242 },
  { lat: 43.7325, lng: 7.4258 }, { lat: 43.7335, lng: 7.4265 },
  { lat: 43.7345, lng: 7.4260 }, { lat: 43.7350, lng: 7.4245 },
  { lat: 43.7348, lng: 7.4228 }, { lat: 43.7340, lng: 7.4200 },
];

// ─── Helicopter routes ────────────────────────────────────────────────────────
const HELI_APPROACH: Position[] = [
  { lat: 43.7285, lng: 7.4155 }, { lat: 43.7298, lng: 7.4168 },
  { lat: 43.7312, lng: 7.4182 }, { lat: 43.7325, lng: 7.4195 },
  { lat: 43.7338, lng: 7.4208 }, { lat: 43.7350, lng: 7.4222 },
  { lat: 43.7362, lng: 7.4235 }, { lat: 43.7375, lng: 7.4250 },
];

const HELI_CIRCUIT: Position[] = [
  { lat: 43.7340, lng: 7.4200 }, { lat: 43.7380, lng: 7.4230 },
  { lat: 43.7420, lng: 7.4275 }, { lat: 43.7440, lng: 7.4320 },
  { lat: 43.7410, lng: 7.4360 }, { lat: 43.7370, lng: 7.4350 },
  { lat: 43.7330, lng: 7.4320 }, { lat: 43.7305, lng: 7.4280 },
  { lat: 43.7308, lng: 7.4235 }, { lat: 43.7340, lng: 7.4200 },
];

// ─── Helper to build a vehicle ────────────────────────────────────────────────
function mk(
  id: string, name: string,
  type: Vehicle['type'], category: Vehicle['category'],
  color: string, size: number,
  route: Position[], speed: number, startOffset: number, loop = true
): Vehicle {
  const rl = routeLength(route);
  return { id, name, type, category, color, size, route, routeLength: rl, speed, startOffset: startOffset * rl, loop };
}

// ─── Vehicle roster ───────────────────────────────────────────────────────────
const CIRCUIT_LEN = routeLength(F1_CIRCUIT);

export function buildVehicles(): Vehicle[] {
  const vehicles: Vehicle[] = [];

  // F1 cars — 2026 season liveries
  const f1Roster = [
    { id: 'f1_1', name: 'M. Verstappen  #1', color: '#1d4ed8', num: 0.00 },  // Red Bull
    { id: 'f1_2', name: 'S. Pérez  #11',     color: '#1e40af', num: 0.06 },  // Red Bull
    { id: 'f1_3', name: 'C. Leclerc  #16',   color: '#dc2626', num: 0.12 },  // Ferrari
    { id: 'f1_4', name: 'C. Sainz  #55',     color: '#b91c1c', num: 0.18 },  // Ferrari
    { id: 'f1_5', name: 'L. Hamilton  #44',  color: '#15803d', num: 0.24 },  // Mercedes
    { id: 'f1_6', name: 'G. Russell  #63',   color: '#16a34a', num: 0.30 },  // Mercedes
    { id: 'f1_7', name: 'L. Norris  #4',     color: '#ea580c', num: 0.36 },  // McLaren
    { id: 'f1_8', name: 'O. Piastri  #81',   color: '#c2410c', num: 0.42 },  // McLaren
  ];
  for (const r of f1Roster) {
    vehicles.push(mk(r.id, r.name, 'f1', 'racing', r.color, 6, F1_CIRCUIT, 160, r.num));
  }

  // Safety car
  vehicles.push(mk('sc_1', 'Safety Car', 'safety_car', 'racing', '#fbbf24', 5, F1_CIRCUIT, 60, 0.5));

  // Road traffic — Monaco streets
  const streetRoutes = [
    AVE_MONTE_CARLO, BLVD_MOULINS, ROUTE_BORD_MER,
    AVE_QUARANTAINE, CHEMIN_REVOIRES, BLVD_LARVOTTO, AVE_FONTVIELLE,
  ];
  const carNames = [
    'Taxi Monaco #12', 'Police #3', 'Delivery Van', 'Spectator Bus A',
    'Spectator Bus B', 'Press Vehicle', 'VIP Transfer', 'Ambulance',
    'Race Marshal Van', 'Media Truck', 'Security #1', 'Security #2',
    'Local Traffic #1', 'Local Traffic #2', 'Local Traffic #3',
    'Local Traffic #4', 'Event Shuttle', 'Hospitality Bus',
  ];
  carNames.forEach((name, i) => {
    const route = streetRoutes[i % streetRoutes.length];
    const type: Vehicle['type'] = name.includes('Bus') || name.includes('Shuttle') ? 'bus' : 'car';
    const speed = type === 'bus' ? 25 : 35 + Math.random() * 15;
    vehicles.push(mk(`car_${i}`, name, type, 'road', '#e2e8f0', type === 'bus' ? 5 : 3,
      route, speed, Math.random()));
  });

  // Motorcycles
  ['Moto Press #1', 'Moto Press #2', 'Race Escort'].forEach((name, i) => {
    const route = streetRoutes[i % 3];
    vehicles.push(mk(`moto_${i}`, name, 'motorcycle', 'road', '#fde68a', 3, route, 50 + i * 5, Math.random()));
  });

  // Superyachts — large slow loops in bay
  const yachtColors = ['#0ea5e9', '#0284c7', '#0369a1', '#075985', '#0c4a6e'];
  const yachtNames = ['Lady Moura', 'Rising Sun', 'Pelorus', 'Ecstasea', 'Tango'];
  yachtNames.forEach((name, i) => {
    vehicles.push(mk(`sy_${i}`, name, 'superyacht', 'marine', yachtColors[i], 9,
      i % 2 === 0 ? BAY_WEST : BAY_EAST, 5 + i * 0.8, Math.random()));
  });

  // Motor yachts
  const motorYachtNames = [
    'White Rabbit', 'Sea Spirit', 'Azzurra', 'Blue Dream',
    'Sealion', 'Riviera Star', 'Azure Sky', 'Bella Vita',
  ];
  motorYachtNames.forEach((name, i) => {
    const routes = [PORT_OUTER_LOOP, BAY_EAST, BAY_PATROL];
    vehicles.push(mk(`my_${i}`, name, 'yacht', 'marine', '#38bdf8', 6,
      routes[i % routes.length], 10 + i * 1.5, Math.random()));
  });

  // Motorboats / tenders
  const boatNames = ['Tender A', 'Tender B', 'Water Taxi #1', 'Water Taxi #2',
    'Harbor Patrol', 'Rescue Boat', 'Press Rib', 'VIP Tender'];
  boatNames.forEach((name, i) => {
    const route = i % 2 === 0 ? TENDER_LOOP : PORT_INNER_LOOP;
    const type: Vehicle['type'] = name.includes('Taxi') ? 'motorboat' : 'tender';
    vehicles.push(mk(`bt_${i}`, name, type, 'marine', '#7dd3fc', 4,
      WATERPOLICEROUTE, 20 + i * 3, Math.random()));
  });

  // Harbor patrol / police boats
  vehicles.push(mk('hp_1', 'Harbour Police', 'motorboat', 'marine', '#f472b6', 5,
    WATERPOLICEROUTE, 18, 0.3));
  vehicles.push(mk('hp_2', 'Coast Guard', 'motorboat', 'marine', '#fb923c', 5,
    BAY_PATROL, 25, 0.7));

  // Helicopters
  vehicles.push(mk('heli_1', 'VIP Heli Alpha', 'helicopter', 'air', '#c084fc', 6, HELI_CIRCUIT, 160, 0.0));
  vehicles.push(mk('heli_2', 'Media Heli Beta', 'helicopter', 'air', '#a855f7', 6, HELI_CIRCUIT, 140, 0.5));
  vehicles.push(mk('heli_3', 'Medical Evac', 'helicopter', 'air', '#f43f5e', 5, HELI_APPROACH, 120, 0.0, false));

  return vehicles;
}
