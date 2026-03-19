import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Leaderboards from "./pages/Leaderboards";
import Login from "./pages/Login";
import Equipment from "./pages/Equipment";
import RecUpdates from "./pages/RecUpdates";
import WorkoutSplit from "./pages/WorkoutSplit";
import Home from "./pages/Home";
import ProfilePage from "./pages/Profile";
import ReportMachine from "./pages/ReportMachine";
import Registration from "./pages/Registration";
import WorkoutCreatorSelectionScreen from "./components/WorkoutCreatorSelectionScreen";
import AbsWorkoutPage from "./pages/AbsWorkoutPage";
import BackWorkoutPage from "./pages/BackWorkoutPage";
import BicepWorkoutPage from "./pages/BicepWorkoutPage";
import TricepsWorkoutPage from "./pages/TricepsWorkoutPage";
import ForearmsWorkoutPage from "./pages/ForearmsWorkoutPage";
import HamstringsWorkoutPage from "./pages/HamstringsWorkoutPage";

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
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/report-machine" element={<ReportMachine />} />
        <Route path="/registration" element={<Registration />} />
        <Route
          path="/workout-creation"
          element={<WorkoutCreatorSelectionScreen />}
        />
        <Route path="/abs" element={<AbsWorkoutPage />} />
        <Route path="/back" element={<BackWorkoutPage />} />
        <Route path="/biceps" element={<BicepWorkoutPage />} />
        <Route path="/triceps" element={<TricepsWorkoutPage />} />
        <Route path="/forearms" element={<ForearmsWorkoutPage />} />
        <Route path="/hamstrings" element={<HamstringsWorkoutPage />} />
      </Routes>
    </Router>
  );
}

export default App;
