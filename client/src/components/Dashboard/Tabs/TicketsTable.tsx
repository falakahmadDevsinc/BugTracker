import React, { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import type { Bug, User } from "../../../interfaces";
import { fetchMyBugs } from "../../../api/Bugs/fetchMyBugs";
import {
  getPriorityColor,
  getStatusColor,
  getStatusIcon,
  getTypeIcon,
} from "../../../utils/StatusHelper";
import AssignButton from "../../DeveloperStuff/AssignButton";
import { fetchProjectUsers } from "../../../api/Developer/fetchDeveloperInProject";
import { getInitials } from "../../../utils/ProfileInitials";

interface TicketsTableProps {
  userRole: "Developer" | "Manager" | "QualityAssurance";
}

const TicketsTable: React.FC<TicketsTableProps> = ({ userRole }) => {
  const { token } = useAuth();
  const [tickets, setTickets] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [projectUsersMap, setProjectUsersMap] = useState<{
    [pid: string]: User[];
  }>({});

  useEffect(() => {
    const loadData = async () => {
      if (!token) return;
      try {
        const bugs = await fetchMyBugs(token);
        const normalizedBugs = bugs.map((b: any) => ({
          ...b,
          priority:
            b.priority?.toLowerCase() === "high"
              ? "High"
              : b.priority?.toLowerCase() === "medium"
              ? "Medium"
              : "Low",
          developer: b.developer || null,
          projectId: b.project?._id || null,
        }));
        setTickets(normalizedBugs);

        const uniqueProjectIds = Array.from(
          new Set(normalizedBugs.map((b) => b.projectId).filter(Boolean))
        );

        const usersMap: { [pid: string]: User[] } = {};
        for (const pid of uniqueProjectIds) {
          const users = await fetchProjectUsers(token, pid!, userRole);
          usersMap[pid!] = users;
        }
        setProjectUsersMap(usersMap);
      } catch (err: any) {
        setError(err.message || "Failed to load bugs");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [token, userRole]);

  if (loading) return <div>Loading bugs...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (tickets.length === 0) return <div>No bugs created yet.</div>;

  return (
    <div className="w-full max-w-full overflow-hidden">
      <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold px-1">
        Created Tickets
      </h2>

      {/* Table for md+ screens */}
      <div className="hidden md:block overflow-x-auto">
        <table className="table table-zebra w-full mt-4">
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Assigned To</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket._id}>
                <td>{ticket.title}</td>
                <td>{getTypeIcon(ticket.type)}</td>
                <td className="whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusColor(
                      ticket.status
                    )}`}
                  >
                    {getStatusIcon(ticket.status)}
                    <span className="capitalize">
                      {ticket.status.replace("-", " ")}
                    </span>
                  </span>
                </td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(
                      ticket.priority || "Low"
                    )}`}
                  >
                    {ticket.priority || "Low"}
                  </span>
                </td>
                <td>
                  {ticket.developer ? (
                    ticket.developer.fullName
                  ) : (
                    <AssignButton
                      token={token!}
                      bugId={ticket._id}
                      projectDevelopers={
                        projectUsersMap[ticket.project?._id || ""] || []
                      }
                      onAssigned={async () => {
                        const bugs = await fetchMyBugs(token!);
                        setTickets(
                          bugs.map((b: any) => ({
                            ...b,
                            priority:
                              b.priority?.toLowerCase() === "high"
                                ? "High"
                                : b.priority?.toLowerCase() === "medium"
                                ? "Medium"
                                : "Low",
                            developer: b.developer || null,
                            projectId: b.project?._id || null,
                          }))
                        );
                      }}
                      currentDeveloper={ticket.developer || null}
                      disabled={!!ticket.developer}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card view for sm screens - FULLY RESPONSIVE */}
      <div className="md:hidden mt-4 w-full max-w-full">
        <div className="space-y-3">
          {tickets.map((ticket) => {
            const priority = (ticket.priority || "Low").toString();
            const accentBg =
              priority.toLowerCase() === "high"
                ? "bg-error"
                : priority.toLowerCase() === "medium"
                ? "bg-warning"
                : "bg-success";

            return (
              <article
                key={ticket._id}
                className="relative w-full overflow-hidden rounded-lg border border-base-300 bg-base-100 shadow-sm"
              >
                {/* Priority accent bar */}
                <div
                  aria-hidden
                  className={`absolute left-0 top-0 h-full w-1 ${accentBg}`}
                />

                <div className="p-3">
                  {/* Header section */}
                  <div className="flex items-start gap-2">
                    {/* Type icon */}
                    <div className="shrink-0">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-base-200 text-base-content/70">
                        {getTypeIcon(ticket.type)}
                      </div>
                    </div>

                    {/* Title and status */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[12px]">{ticket.title}</p>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusColor(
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
                  </div>

                  {/* Meta information */}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[11px] ${getPriorityColor(
                        ticket.priority || "Low"
                      )}`}
                    >
                      {priority}
                    </span>

                    {ticket.project?.name && (
                      <span className="inline-flex items-center gap-0.5 text-[11px] text-base-content/70 max-w-[150px]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-3 h-3 shrink-0"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v13.25a.75.75 0 01-1.2.6L16 16.5l-3.8 3.35a.75.75 0 01-1 0L7.4 16.5 4 19.85a.75.75 0 01-1.2-.6V6z" />
                        </svg>
                        <span className="truncate">{ticket.project.name}</span>
                      </span>
                    )}
                  </div>

                  {/* Assignee section */}
                  <div className="mt-2 flex">
                    <div className="flex-1 min-w-0">
                      {ticket.developer ? (
                        <div className="flex items-center gap-1.5">
                          <div className="shrink-0 w-5 h-5 rounded-full bg-primary text-primary-content text-[10px] flex items-center justify-center">
                            {getInitials(ticket.developer.fullName)}
                          </div>
                          <span className="truncate text-[11px] text-base-content">
                            {ticket.developer.fullName}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[11px] text-base-content/70">
                          Unassigned
                        </span>
                      )}
                    </div>

                    {!ticket.developer && (
                      <div>
                        <AssignButton
                          token={token!}
                          bugId={ticket._id}
                          projectDevelopers={
                            projectUsersMap[ticket.project?._id || ""] || []
                          }
                          onAssigned={async () => {
                            const bugs = await fetchMyBugs(token!);
                            setTickets(
                              bugs.map((b: any) => ({
                                ...b,
                                priority:
                                  b.priority?.toLowerCase() === "high"
                                    ? "High"
                                    : b.priority?.toLowerCase() === "medium"
                                    ? "Medium"
                                    : "Low",
                                developer: b.developer || null,
                                projectId: b.project?._id || null,
                              }))
                            );
                          }}
                          currentDeveloper={ticket.developer || null}
                          disabled={!!ticket.developer}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TicketsTable;
