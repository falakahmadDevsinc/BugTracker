import { Bug, Bell, Menu, X } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { ThemeController } from "../ThemeController";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationsContext"; // Import the notifications context
import { getInitials } from "../../utils/ProfileInitials";

interface HeaderProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header: React.FC<HeaderProps> = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const { isAuthenticated, logout, user } = useAuth();
  const { unreadCount } = useNotifications(); // Use the notifications context

  return (
    <header className="bg-base-200 border-b border-base-300 px-6 py-3 sticky top-0 z-50">
      <div className="flex items-center justify-between">
        {/* Left: Logo + Navigation */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-lg hover:bg-base-300 hover:cursor-pointer tooltip tooltip-bottom"
            data-tip="Open / Close"
          >
            {isSidebarOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
          <Link to="/dashboard" className="flex items-center space-x-2">
            <Bug className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-bold text-base-content">BugTracker</h1>
          </Link>

          <nav className="hidden md:flex space-x-6">
            <NavLink
              to="/dashboard"
              end
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium tooltip tooltip-bottom transition-colors ${
                  isActive
                    ? "bg-primary text-primary-content"
                    : "text-base-content hover:bg-base-300"
                }`
              }
              data-tip="Dashboard"
            >
              Dashboard
            </NavLink>
            {user?.role !== "Developer" && (
              <NavLink
                to="/dashboard/tickets"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium tooltip tooltip-bottom transition-colors ${
                    isActive
                      ? "bg-primary text-primary-content"
                      : "text-base-content hover:bg-base-300"
                  }`
                }
                data-tip="Created Tickets"
              >
                Tickets
              </NavLink>
            )}
            <NavLink
              to="/dashboard/projects"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium tooltip tooltip-bottom transition-colors ${
                  isActive
                    ? "bg-primary text-primary-content"
                    : "text-base-content hover:bg-base-300"
                }`
              }
              data-tip="Projects"
            >
              Projects
            </NavLink>
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Notifications with badge */}
          <Link
            to="/dashboard/notifications"
            data-tip={`Notifications${
              unreadCount > 0 ? ` (${unreadCount} unread)` : ""
            }`}
            className="relative p-2 text-base-content tooltip tooltip-bottom hover:bg-base-300 rounded-lg transition-colors hover:cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {/* Notification badge */}
            {unreadCount > 0 && (
              <div className="absolute -top-1 -right-1 min-w-[1.25rem] h-5 bg-error text-error-content text-xs font-bold rounded-full flex items-center justify-center px-1">
                {unreadCount > 99 ? "99+" : unreadCount}
              </div>
            )}
            {/* Pulse animation for new notifications */}
            {unreadCount > 0 && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full animate-ping opacity-75"></div>
            )}
          </Link>

          {/* Profile Dropdown */}
          <div data-tip="Profile" className="relative tooltip tooltip-bottom">
            {isAuthenticated && user && (
              <div className="dropdown dropdown-end">
                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-content flex items-center justify-center py-1 font-bold text-lg">
                    {getInitials(user.fullName)}
                  </div>
                </label>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
                >
                  <li>
                    <Link to="/profile">Profile</Link>
                  </li>
                  <li>
                    <Link to="/dashboard">Dashboard</Link>
                  </li>
                  <li>
                    <Link
                      to="/dashboard/notifications"
                      className="flex items-center justify-between"
                    >
                      <span>Notifications</span>
                      {unreadCount > 0 && (
                        <div className="badge badge-error badge-sm">
                          {unreadCount}
                        </div>
                      )}
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => logout()}
                      className="text-error hover:bg-red-600 hover:text-white"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
          <div className="hidden lg:block ml-2 lg:dropdown-end">
            <ThemeController />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
