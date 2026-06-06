import { useMemo, useState } from 'react';
import { VehicleCategory, Vehicle } from './types';
import { buildVehicles } from './data/vehicles';
import { useSimulation } from './hooks/useSimulation';
import MonacoMap from './components/MonacoMap';
import Controls from './components/Controls';
import Sidebar from './components/Sidebar';

const ALL_VEHICLES = buildVehicles();

export default function App() {
  const sim = useSimulation();

  const [filters, setFilters] = useState<Record<VehicleCategory, boolean>>({
    racing: true,
    road: true,
    marine: true,
    air: true,
  });

  const [selected, setSelected] = useState<Vehicle | null>(null);

  const toggleFilter = (cat: VehicleCategory) => {
    setFilters(f => ({ ...f, [cat]: !f[cat] }));
  };

  const activeCount = useMemo(
    () => ALL_VEHICLES.filter(v => filters[v.category]).length,
    [filters]
  );

  return (
    <div className="app">
      <Sidebar
        vehicles={ALL_VEHICLES}
        filters={filters}
        onToggleFilter={toggleFilter}
        selected={selected}
        onDeselect={() => setSelected(null)}
      />

      <main className="main">
        <div className="map-wrap">
          <MonacoMap
            vehicles={ALL_VEHICLES}
            time={sim.time}
            filters={filters}
            onVehicleClick={setSelected}
          />

          <div className="active-badge">
            {activeCount} vehicles active
          </div>
        </div>

        <Controls
          time={sim.time}
          playing={sim.playing}
          speed={sim.speed}
          onTogglePlay={sim.togglePlay}
          onSetTime={sim.setTime}
          onSetSpeed={sim.setSpeed}
        />
      </main>
    </div>
  );
}
