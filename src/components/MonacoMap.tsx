import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Vehicle, VehicleCategory } from '../types';
import { vehiclePosition, vehicleTrail } from '../utils/geo';
import { F1_CIRCUIT } from '../data/vehicles';

interface Props {
  vehicles: Vehicle[];
  time: number;
  filters: Record<VehicleCategory, boolean>;
  onVehicleClick?: (v: Vehicle) => void;
}

const TRAIL_STEPS = 20;
const TRAIL_STEP_SECS = 0.4;

const VEHICLE_ICONS: Record<string, string> = {
  f1: '▲', safety_car: '▲', car: '●', motorcycle: '●',
  bus: '■', superyacht: '◆', yacht: '◆', motorboat: '●',
  tender: '●', helicopter: '✦',
};

export default function MonacoMap({ vehicles, time, filters, onVehicleClick }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const vehiclesRef = useRef(vehicles);
  const timeRef = useRef(time);
  const filtersRef = useRef(filters);
  const circuitLineRef = useRef<L.Polyline | null>(null);

  vehiclesRef.current = vehicles;
  timeRef.current = time;
  filtersRef.current = filters;

  // Init map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [43.7380, 7.4246],
      zoom: 15,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd',
      maxZoom: 20,
    }).addTo(map);

    // Draw F1 circuit overlay
    const circuit = L.polyline(
      F1_CIRCUIT.map(p => [p.lat, p.lng] as [number, number]),
      { color: '#ef444455', weight: 8, dashArray: undefined }
    ).addTo(map);
    circuitLineRef.current = circuit;

    // Attribution
    L.control.attribution({ prefix: false })
      .addAttribution('© <a href="https://carto.com">CARTO</a> | © <a href="https://osm.org/copyright">OpenStreetMap</a>')
      .addTo(map);

    // Canvas overlay
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;top:0;left:0;pointer-events:none;z-index:650;';
    const container = map.getContainer();
    container.style.position = 'relative';
    container.appendChild(canvas);

    const syncCanvas = () => {
      const size = map.getSize();
      canvas.width = size.x;
      canvas.height = size.y;
    };
    syncCanvas();
    map.on('resize', syncCanvas);
    map.on('movestart', () => { canvas.style.opacity = '0'; });
    map.on('moveend', () => { canvas.style.opacity = '1'; draw(); });
    map.on('zoomend', () => { syncCanvas(); draw(); });

    mapRef.current = map;
    canvasRef.current = canvas;

    // Zoom controls (custom position)
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      canvasRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Draw function — called every frame via rAF in parent
  const draw = () => {
    const map = mapRef.current;
    const canvas = canvasRef.current;
    if (!map || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const t = timeRef.current;
    const active = vehiclesRef.current.filter(v => filtersRef.current[v.category]);

    active.forEach(v => {
      const trail = vehicleTrail(v, t, TRAIL_STEPS, TRAIL_STEP_SECS);
      const head = trail[0];
      const headPt = map.latLngToContainerPoint([head.lat, head.lng]);

      // Draw trail
      ctx.save();
      for (let i = 1; i < trail.length; i++) {
        const tp = map.latLngToContainerPoint([trail[i].lat, trail[i].lng]);
        const alpha = (1 - i / trail.length) * 0.55;
        ctx.strokeStyle = v.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(1, v.size * 0.4);
        ctx.beginPath();
        ctx.moveTo(
          map.latLngToContainerPoint([trail[i - 1].lat, trail[i - 1].lng]).x,
          map.latLngToContainerPoint([trail[i - 1].lat, trail[i - 1].lng]).y,
        );
        ctx.lineTo(tp.x, tp.y);
        ctx.stroke();
      }
      ctx.restore();

      // Glow
      ctx.save();
      ctx.globalAlpha = 0.35;
      const grd = ctx.createRadialGradient(
        headPt.x, headPt.y, 0, headPt.x, headPt.y, v.size * 4
      );
      grd.addColorStop(0, v.color);
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(headPt.x, headPt.y, v.size * 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Dot
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.fillStyle = v.color;
      ctx.shadowColor = v.color;
      ctx.shadowBlur = v.type === 'f1' ? 10 : 6;
      ctx.beginPath();
      ctx.arc(headPt.x, headPt.y, v.size, 0, Math.PI * 2);
      ctx.fill();
      // White centre for F1 cars
      if (v.type === 'f1') {
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(headPt.x, headPt.y, v.size * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  };

  // Redraw every frame using rAF
  useEffect(() => {
    let raf: number;
    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%' }}
      onClick={e => {
        if (!mapRef.current || !onVehicleClick) return;
        const map = mapRef.current;
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const t = timeRef.current;
        let closest: Vehicle | null = null;
        let minDist = 24;
        vehiclesRef.current.forEach(v => {
          if (!filtersRef.current[v.category]) return;
          const pos = vehiclePosition(v, t);
          const pt = map.latLngToContainerPoint([pos.lat, pos.lng]);
          const d = Math.hypot(pt.x - px, pt.y - py);
          if (d < minDist) { minDist = d; closest = v; }
        });
        if (closest) onVehicleClick(closest);
      }}
    />
  );
}

export { VEHICLE_ICONS };
