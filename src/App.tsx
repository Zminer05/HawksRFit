import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Leaderboards from "./pages/Leaderboards";
import Login from "./pages/Login";
import Equipment from "./pages/Equipment";
import RecUpdates from "./pages/RecUpdates";
import WorkoutSplit from "./pages/WorkoutSplit";
import Home from "./pages/Home";
import ReportMachine from "./pages/ReportMachine";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/leaderboards" element={<Leaderboards />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/rec-updates" element={<RecUpdates />} />
        <Route path="/workout-split" element={<WorkoutSplit />} />
        <Route path="/report-machine" element={<ReportMachine />} />
      </Routes>
    </Router>
  );
}

export default App;
