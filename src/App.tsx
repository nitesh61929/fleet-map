import "./App.css";
import { BoatDetail } from "./components/BoatDetail";
import { Filters } from "./components/Filters";
import { FleetList } from "./components/FleetList";
import { FleetMap } from "./components/FleetMap";
import { SummaryCards } from "./components/SummaryCards";
import { Legend } from "./components/Legend";
import { SimControls } from "./components/SimControls";

function App() {
  return (
    <div className="app">
      <aside className="panel" aria-label="Fleet panel">
        <h1>Fleet Map</h1>
        <span className="badge">Simulated data</span>
        <SummaryCards />
        <SimControls />
        <BoatDetail />
        <Filters />
        <FleetList />
        <Legend />
      </aside>

      <main>
        <FleetMap />
      </main>
    </div>
  );
}

export default App;
