import { Routes, Route, useNavigate } from "react-router-dom";
import ProjectForm from "../components/ManagerStuff/ProjectForm";
import { useAuth } from "../context/AuthContext";
import { fetchProfileApi } from "../api/Profile/profileFetch";
import type { Bug, ProfileData, Project } from "../interfaces";
import { useState, useEffect } from "react";
import ProjectsTabWrapper from "../components/Dashboard/Tabs/ProjectsTab";
import ProjectList from "../components/QAStuff/ProjectList";
import TicketsTable from "../components/Dashboard/Tabs/TicketsTable";
import { ManagerOnly } from "../components/RBAS/ManagerOnly";
import MyTicketsAssigned from "../components/Dashboard/Tabs/AssignedTickets";
import WelcomeScreen from "../components/Dashboard/Tabs/WelcomeScreen";
import Notifications from "../components/Dashboard/Tabs/Notifications/Notifications";
import { NotificationsProvider } from "../context/NotificationsContext";
import { fetchAssignedBugs } from "../api/Bugs/fetchAssignBugs";

const Dashboard: React.FC = () => {
  const { user, token } = useAuth();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const profileData = await fetchProfileApi();
        setProfile(profileData);
        if (token) {
          const myBugs = await fetchAssignedBugs(token);
          setBugs(myBugs);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  if (!user) return <div>Please login to access the dashboard</div>;
  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      <main className="flex-1 p-6 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full h-full overflow-auto">
          <Routes>
            <Route
              path="/"
              element={<WelcomeScreen profile={profile} bugs={bugs} />}
            />
            <Route
              path="tickets"
              element={<TicketsTable userRole={user?.role || "Developer"} />}
            />
            <Route path="manage-projects" element={<ManagerOnly />} />
            <Route
              path="my-assigned"
              element={<MyTicketsAssigned token={token!} projects={projects} />}
            />
            <Route
              path="projects"
              element={<ProjectsTabWrapper token={token!} role={user.role} />}
            />
            <Route
              path="create-project"
              element={
                <ProjectForm
                  token={token!}
                  onProjectCreated={(newProject) => {
                    console.log("Project created:", newProject);
                    navigate("/dashboard/projects");
                  }}
                  onCancel={() => navigate("/dashboard/projects")}
                />
              }
            />
            <Route
              path="create-ticket"
              element={
                <ProjectList
                  token={token!}
                  onSelectProject={(project) =>
                    navigate(`/dashboard/create-ticket/${project._id}`)
                  }
                />
              }
            />

            <Route
              path="/notifications"
              element={
                <NotificationsProvider>
                  <Notifications />
                </NotificationsProvider>
              }
            />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
