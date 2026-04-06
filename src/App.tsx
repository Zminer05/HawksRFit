import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

//Shared UI component
import Navbar from "./components/Navbar";
import { WorkoutProvider } from "./context/WorkoutProvider";
import WorkoutLayout from "./components/WorkoutLayout";

//Page imports
import ChestWorkoutPage from "./pages/ChestWorkoutPage";
import Leaderboards from "./pages/Leaderboards";
import Login from "./pages/Login";
import Equipment from "./pages/Workouts";
import RecUpdates from "./pages/RecUpdates";
import WorkoutSplit from "./pages/WorkoutSplit";
import Home from "./pages/Home";
import ProfilePage from "./pages/Profile";
import ReportMachine from "./pages/ReportMachine";
import Registration from "./pages/Registration";

//Workout creation and muscle group pages
import WorkoutCreatorSelectionScreen from "./pages/WorkoutCreatorSelectionScreen";
import AbsWorkoutPage from "./pages/AbsWorkoutPage";
import BackWorkoutPage from "./pages/BackWorkoutPage";
import BicepWorkoutPage from "./pages/BicepWorkoutPage";
import TricepsWorkoutPage from "./pages/TricepsWorkoutPage";
import ForearmsWorkoutPage from "./pages/ForearmsWorkoutPage";
import HamstringsWorkoutPage from "./pages/HamstringsWorkoutPage";
import ShouldersWorkoutPage from "./pages/ShouldersWorkoutPage";
import CalvesWorkoutPage from "./pages/CalvesWorkoutPage";
import GlutesWorkoutPage from "./pages/GlutesWorkoutPage";
import QuadsWorkoutPage from "./pages/QuadsWorkoutPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Main navigation routes */}
        <Route path="/leaderboards" element={<Leaderboards />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/rec-updates" element={<RecUpdates />} />
        <Route path="/workout-split" element={<WorkoutSplit />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/report-machine" element={<ReportMachine />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/shoulders" element={<ShouldersWorkoutPage />} />
        <Route path="/calves" element={<CalvesWorkoutPage />} />
        <Route path="/glutes" element={<GlutesWorkoutPage />} />

        {/* Workout routes with sidebar + global state */}
        <Route
          element={
            <WorkoutProvider>
              <WorkoutLayout />
            </WorkoutProvider>
          }
        >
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
          <Route path="/chest" element={<ChestWorkoutPage />} />
          <Route path="/quads" element={<QuadsWorkoutPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
