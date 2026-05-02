import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

//Shared UI component
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { WorkoutProvider } from "./context/WorkoutContext";
import WorkoutLayout from "./components/WorkoutLayout";

//Page imports
import LiveRecData from "./pages/LiveRecData";
import Leaderboards from "./pages/Leaderboards";
import Login from "./pages/Login";
import RecUpdates from "./pages/RecUpdates";
import WorkoutSplit from "./pages/WorkoutSplit";
import Home from "./pages/Home";
import ProfilePage from "./pages/Profile";
import ProfileFriendsPage from "./pages/ProfileFriends";
import ProfilePRPage from "./pages/ProfilePR";
import ProfileSettingsPage from "./pages/ProfileSettings";
import ProfileInfoPage from "./pages/ProfileInfo";
import ReportMachine from "./pages/ReportMachine";
import Registration from "./pages/Registration";
import VerifyEmail from "./pages/VerifyEmail";
import ResetPassword from "./pages/ResetPassword";
import Workouts from "./pages/Workouts";

//Workout creation and muscle group pages
import WorkoutCreatorSelectionScreen from "./pages/WorkoutCreatorSelectionScreen";
import AbsWorkoutPage from "./pages/AbsWorkoutPage";
import BackWorkoutPage from "./pages/BackWorkoutPage";
import BicepWorkoutPage from "./pages/BicepWorkoutPage";
import TricepsWorkoutPage from "./pages/TricepsWorkoutPage";
import ForearmsWorkoutPage from "./pages/ForearmsWorkoutPage";
import HamstringsWorkoutPage from "./pages/HamstringsWorkoutPage";
import ChestWorkoutPage from "./pages/ChestWorkoutPage";
import ShouldersWorkoutPage from "./pages/ShouldersWorkoutPage";
import CalvesWorkoutPage from "./pages/CalvesWorkoutPage";
import GlutesWorkoutPage from "./pages/GlutesWorkoutPage";
import QuadsWorkoutPage from "./pages/QuadsWorkoutPage";

/**
 * Root application router.
 * Registers top-level navigation routes and workout sub-routes.
 */
function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col">
        {/* Persistent top navigation across all routes. */}
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Main navigation routes */}
            <Route path="/live-rec-data" element={<LiveRecData />} />
            <Route path="/leaderboards" element={<Leaderboards />} />
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Home />} />
            <Route path="/hawksrfit" element={<Home />} />
            <Route path="/rec-updates" element={<RecUpdates />} />
            <Route path="/workout-split" element={<WorkoutSplit />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/settings" element={<ProfileSettingsPage />} />
            <Route path="/profile/info" element={<ProfileInfoPage />} />
            <Route path="/profile/friends" element={<ProfileFriendsPage />} />
            <Route path="/profile/pr" element={<ProfilePRPage />} />
            <Route path="/workouts" element={<Workouts />} />
            <Route path="/report-machine" element={<ReportMachine />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="*" element={<Home />} />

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
              <Route path="/shoulders" element={<ShouldersWorkoutPage />} />
              <Route path="/calves" element={<CalvesWorkoutPage />} />
              <Route path="/glutes" element={<GlutesWorkoutPage />} />
              <Route path="/quads" element={<QuadsWorkoutPage />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
