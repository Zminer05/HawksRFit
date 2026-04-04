import { Outlet } from "react-router-dom";
import WorkoutSidebar from "../components/WorkoutSidebar";

const WorkoutLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Main content */}
      <div className="w-3/4 p-6">
        <Outlet />
      </div>

      {/* Sidebar */}
      <WorkoutSidebar />
    </div>
  );
};

export default WorkoutLayout;
