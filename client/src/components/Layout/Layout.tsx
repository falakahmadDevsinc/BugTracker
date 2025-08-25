import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Header from "../Dashboard/Header";
import Navbar from "./Navbar";
import { Footer } from "./Footer";
import Sidebar from "../Dashboard/Sidebar";
import { NotificationsProvider } from "../../context/NotificationsContext";

const Layout: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Outlet />
          <Footer />
        </main>
      </div>
    );
  }

  return (
    <NotificationsProvider>
      <div className="flex flex-col min-h-screen">
        <Header
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <div className="flex flex-1 min-h-[calc(100vh-64px)]">
          <Sidebar role={user?.role || ""} isOpen={isSidebarOpen} />
          <main className="flex-1 p-4">
            <Outlet />
          </main>
        </div>
      </div>
    </NotificationsProvider>
  );
};
export default Layout;
