import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Leaderboards from "./pages/Leaderboards";
import Login from "./pages/Login";
import Equipment from "./pages/Equipment";
import RecUpdates from "./pages/RecUpdates";
import WorkoutSplit from "./pages/WorkoutSplit";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/leaderboards" element={<Leaderboards />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/rec-updates" element={<RecUpdates />} />
        <Route path="/workout-split" element={<WorkoutSplit />} />
      </Routes>
    </Router>
  );
}

export default App;
