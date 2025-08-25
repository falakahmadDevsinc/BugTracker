import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About.tsx";
import { Contact } from "../pages/Contact.tsx";
import Dashboard from "../pages/Dashboard";
import LoginPage from "../pages/Login";
import Register from "../pages/Register";
import NotFound404 from "../components/UI/NotFound404.tsx";
import PrivateRoute from "../components/PrivateRoute";
import ProjectBugsPage from "../components/QAStuff/ProjectBugsPage.tsx";
import { useAuth } from "../context/AuthContext.tsx";
import Profile from "../pages/profile.tsx";
import Layout from "../components/Layout/Layout.tsx";

const AppRoutes = () => {
  const { token } = useAuth();
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route
            path="/projects/:projectId/bugs"
            element={<ProjectBugsPage token={token!} projectId="" />}
          />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFound404 />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
