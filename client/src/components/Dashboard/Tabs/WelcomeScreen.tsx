import type { Bug, ProfileData } from "../../../interfaces";
import RecentActivity from "./RecentActivity";
import StatsCards from "./StatsCards";

interface WelcomeScreenProps {
  profile: ProfileData | null;
  bugs: Bug[];
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ profile, bugs }) => {
  const assignedStats = {
    total: bugs.length,
    started: bugs.filter((b) => b.status === "started").length,
    inProgress: bugs.filter((b) => b.status === "in-progress").length,
    resolved: bugs.filter(
      (b) => b.status === "completed" || b.status === "resolved"
    ).length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold">
          Welcome back, {profile?.fullName?.split(" ")[0]}!
        </h2>
        <p className="text-gray-600 mt-1 text-xs sm:text-base lg:text-lg">
          Role: <span className="font-medium">{profile?.role}</span> | Email:{" "}
          <span className="font-medium break-all">{profile?.email}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <div className="lg:col-span-2">
          <StatsCards
            stats={{
              total: assignedStats.total,
              started: assignedStats.started,
              completed: assignedStats.inProgress,
              resolved: assignedStats.resolved,
            }}
          />
        </div>
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
