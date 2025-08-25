import React from "react";
import {
  Plus,
  Ticket,
  LayoutDashboard,
  ListCheck,
  Folder,
  Folders,
  TicketPlus,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

interface SidebarProps {
  role: string;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ role, isOpen }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    // <aside
    //   className={`bg-base-200 border-base-200 min-h-screen p-4
    //     transition-all
    //     ${isOpen ? "w-52" : "w-16"}`}
    // >
    <aside
      className={`
    bg-base-200 border-base-200 min-h-screen p-4 transition-all
    ${isOpen ? "w-52" : "hidden md:w-16"}
    md:block
  `}
    >
      {/* Sidebar content */}
      <div className="space-y-2">
        <div
          className={`text-xs font-semibold text-base-content/60 uppercase tracking-wider mb-3 ${
            !isOpen ? "hidden" : ""
          }`}
        >
          Navigation
        </div>
        <button
          onClick={() => navigate("/dashboard")}
          className="w-full flex items-center space-x-3 py-2 px-1 hover:text-primary-content rounded-lg hover:bg-primary/90 tooltip tooltip-right transition-colors hover:cursor-pointer"
          data-tip="Dashboard"
        >
          <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-primary-content">
            <LayoutDashboard className="w-4 h-4" />
          </div>
          {isOpen && <span className="text-sm font-medium">Dashboard</span>}
        </button>
        {(role === "Manager" || role === "QualityAssurance") && (
          <button
            onClick={() => navigate("/dashboard/tickets")}
            className="w-full flex items-center space-x-3 py-2 px-1 hover:text-primary-content rounded-lg hover:bg-primary/90 tooltip tooltip-right transition-colors hover:cursor-pointer"
            data-tip="Created Tickets"
          >
            <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-primary-content">
              <ListCheck className="w-4 h-4" />
            </div>
            {isOpen && <span className="text-sm font-medium">Tickets</span>}
          </button>
        )}
        <button
          onClick={() => navigate("/dashboard/my-assigned")}
          className="w-full flex items-center space-x-3 px-1 py-2 hover:text-primary-content rounded-lg hover:bg-primary/90 tooltip tooltip-right transition-colors hover:cursor-pointer"
          data-tip="Tickets Assigned"
        >
          <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-primary-content">
            <Ticket className="w-4 h-4" />
          </div>
          {isOpen && <span className="text-sm font-medium">Assignee's</span>}
        </button>
        <button
          onClick={() => navigate("/dashboard/projects")}
          className="w-full flex items-center space-x-3 px-1 py-2 hover:text-primary-content rounded-lg hover:bg-primary/90 tooltip tooltip-right transition-colors hover:cursor-pointer"
          data-tip="Projects"
        >
          <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-primary-content">
            <Folder className="w-4 h-4" />
          </div>
          {isOpen && <span className="text-sm font-medium">Projects</span>}
        </button>
        {(role === "Manager" || role === "QualityAssurance") && (
          <>
            <div
              className={`text-xs font-semibold text-base-content/60 uppercase tracking-wider mb-3 ${
                !isOpen ? "hidden" : ""
              }`}
            >
              Quick Actions
            </div>

            {/* Only Manager can see Create Project */}
            {role === "Manager" && (
              <>
                <button
                  onClick={() => navigate("/dashboard/create-project")}
                  className="w-full flex items-center space-x-3 px-1 py-2 hover:outline rounded-md tooltip tooltip-right transition-colors hover:cursor-pointer"
                  data-tip="Create Projects"
                >
                  <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-primary-content">
                    <Plus className="w-4 h-4" />
                  </div>
                  {isOpen && (
                    <span className="text-sm font-medium">Create Project</span>
                  )}
                </button>
                <button
                  onClick={() => navigate("/dashboard/manage-projects")}
                  className="w-full flex items-center space-x-3 px-1 py-2 hover:outline rounded-md tooltip tooltip-right transition-colors hover:cursor-pointer"
                  data-tip="Manage Projects"
                >
                  <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-primary-content">
                    <Folders className="w-4 h-4" />
                  </div>
                  {isOpen && (
                    <span className="text-sm font-medium">Manage Projects</span>
                  )}
                </button>
              </>
            )}

            {/* Both Manager and QA can see Create Ticket */}
            <button
              onClick={() => navigate("/dashboard/create-ticket")}
              className="w-full flex items-center space-x-3 px-1 py-2 hover:outline rounded-md tooltip tooltip-right transition-colors hover:cursor-pointer"
              data-tip="Create Ticket"
            >
              <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-primary-content">
                <TicketPlus className="w-4 h-4" />
              </div>

              {isOpen && (
                <span className="text-sm font-medium">Create Ticket</span>
              )}
            </button>
          </>
        )}
        <button
          onClick={() => logout()}
          className="w-full flex items-center space-x-3 px-1 py-2 hover:outline rounded-md tooltip tooltip-right transition-colors hover:cursor-pointer"
          data-tip="Logout"
        >
          <div className="w-6 h-6 bg-red-600 hover:bg-red-700 rounded-md flex items-center justify-center text-primary-content">
            <LogOut className="w-4 h-4 text-white" />
          </div>

          {isOpen && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
