import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import type { Bug } from "../../../interfaces";
import { getStatusColor, getStatusIcon } from "../../../utils/StatusHelper";
import { fetchAssignedBugs } from "../../../api/Bugs/fetchAssignBugs";
import { Link } from "react-router-dom";

export default function RecentActivity() {
  const { token } = useAuth();
  const [tickets, setTickets] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBugs = async () => {
      if (!token) return;
      try {
        const bugs = await fetchAssignedBugs(token);
        setTickets(bugs);
      } catch (err: any) {
        setError(err.message || "Failed to fetch bugs");
      } finally {
        setLoading(false);
      }
    };
    loadBugs();
  }, [token]);

  if (loading) return <div>Loading bugs...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (tickets.length === 0) return <div>No recent activity.</div>;

  return (
    <div className="bg-base-200 rounded-lg border border-base-300">
      <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-base-300 flex items-center justify-between">
        <h3 className="text-base sm:text-lg font-semibold text-base-content">
          Recent Activity
        </h3>
        <Link
          to="/dashboard/my-assigned"
          className="text-primary hover:text-primary-focus text-xs sm:text-sm font-medium"
        >
          View All
        </Link>
      </div>
      <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
        {tickets.slice(0, 3).map((ticket) => (
          <div
            key={ticket._id}
            className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 p-3 bg-base-100 rounded-lg"
          >
            <div className="flex-shrink-0 mb-2 sm:mb-0">
              {getStatusIcon(ticket.status)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-base-content truncate">
                {ticket.title}
              </p>
              <p className="text-xs text-base-content/70 break-words">
                <strong>{ticket._id.slice(-6)}</strong> - {ticket.description} •{" "}
                Updated by {ticket.developer?.fullName || "Unassigned"}
              </p>
            </div>
            <div className="mt-2 sm:mt-0 flex items-center sm:justify-end">
              <span
                className={`flex items-center gap-1 px-2 py-1 text-[10px] sm:text-xs rounded-full ${getStatusColor(
                  ticket.status
                )}`}
              >
                {getStatusIcon(ticket.status)}
                <span className="capitalize">
                  {ticket.status.replace("-", " ")}
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
