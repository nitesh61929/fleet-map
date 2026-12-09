import "./App.css";
import { FleetMap } from "./components/FleetMap";
import { useFleet } from "./hooks/useFleet";
import { useState } from "react";

function App() {
  const { boats } = useFleet();
  const [selectedBoatId, setSelectedBoatId] = useState<string | null>(null);

  return (
    <div className="app">
      <aside className="panel" aria-label="Fleet panel">
        <h1>Fleet Map</h1>
        <span className="badge">Simulated data</span>

        <ul>
          {boats.map((boat) => (
            <li key={boat.id}>
              <strong>{boat.name}</strong> · {boat.status} ·{" "}
              {Math.round(boat.batteryPct)}%
              <br />
              {boat.lat.toFixed(5)}, {boat.lng.toFixed(5)}
            </li>
          ))}
        </ul>
      </aside>

      <main>
        <FleetMap
          boats={boats}
          selectedBoatId={selectedBoatId}
          onSelectBoat={setSelectedBoatId}
        />
      </main>
    </div>
  );
}

export default App;
