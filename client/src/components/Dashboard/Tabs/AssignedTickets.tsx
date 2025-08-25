import { useEffect, useState } from "react";
import type { Bug, Project } from "../../../interfaces";
import { fetchAssignedBugs } from "../../../api/Bugs/fetchAssignBugs";
import { formatDate } from "../../../utils/formatDate";
import {
  getPriorityColor,
  getStatusColor,
  getStatusIcon,
} from "../../../utils/StatusHelper";
import KanbanBoard from "../../Dashboard/Tabs/kanban/KanbanView"; // import KanbanBoard
import { FolderOpen } from "lucide-react";
import { notifyError } from "../../../utils/toast";

interface MyTicketsAssignedProps {
  token: string;
  projects: Project[];
}

const MyTicketsAssigned: React.FC<MyTicketsAssignedProps> = ({ token }) => {
  const [allBugs, setAllBugs] = useState<Bug[]>([]);
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await fetchAssignedBugs(token);
        setAllBugs(data);
        setBugs(data);
      } catch (error: any) {
        console.error(error);
        notifyError(error.message || "Failed to fetch bugs");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  useEffect(() => {
    if (!selectedProjectId) setBugs(allBugs);
    else
      setBugs(allBugs.filter((bug) => bug.project?._id === selectedProjectId));
  }, [selectedProjectId, allBugs]);

  if (loading) return <p>Loading bugs...</p>;

  const projectOptions = Array.from(
    new Map(allBugs.map((b) => [b.project?._id, b.project])).values()
  );

  const handleOpenProject = (project: Project | undefined) => {
    if (project) setSelectedProject(project);
  };

  if (selectedProject) {
    // Show KanbanBoard if a project is selected
    return (
      <div>
        <button
          className="btn btn-outline mb-4"
          onClick={() => setSelectedProject(null)}
        >
          Back to Bugs
        </button>
        <KanbanBoard token={token} projectId={selectedProject._id} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Project Filter */}
      <div className="flex items-center gap-2">
        <label htmlFor="projectFilter" className="font-medium">
          Filter by Project:
        </label>
        <select
          id="projectFilter"
          value={selectedProjectId}
          onChange={(e) => setSelectedProjectId(e.target.value)}
          className="select select-bordered w-60"
        >
          <option value="">All Projects</option>
          {projectOptions.map((proj) => (
            <option key={proj?._id} value={proj?._id}>
              {proj?.name}
            </option>
          ))}
        </select>
      </div>

      {/* DataTable */}
      {bugs.length === 0 ? (
        <p>No assigned bugs found.</p>
      ) : (
        <div className="hidden md:block overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Title</th>
                <th>Project</th>
                <th>Assigned By</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Deadline</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bugs.map((bug) => (
                <tr key={bug._id}>
                  <td>{bug.title}</td>
                  <td>{bug.project?.name || "-"}</td>
                  <td>{bug.creator?.fullName || "-"}</td>
                  <td className="whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusColor(
                        bug.status
                      )}`}
                    >
                      {getStatusIcon(bug.status)}
                      <span className="capitalize">
                        {bug.status.replace("-", " ")}
                      </span>
                    </span>
                  </td>

                  <td>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(
                        bug.priority
                          ? ((bug.priority.charAt(0).toUpperCase() +
                              bug.priority.slice(1).toLowerCase()) as
                              | "Low"
                              | "Medium"
                              | "High")
                          : "Low"
                      )}`}
                    >
                      {bug.priority
                        ? bug.priority.charAt(0).toUpperCase() +
                          bug.priority.slice(1).toLowerCase()
                        : "Low"}
                    </span>
                  </td>
                  <td className="text-[10px] whitespace-nowrap">
                    {formatDate(bug.deadline)}
                  </td>
                  <td>
                    <button
                      className="flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 shadow-md text-white font-semibold  hover:cursor-pointer transition-all duration-200"
                      onClick={() => handleOpenProject(bug.project)}
                    >
                      <span className="flex items-center justify-center w-6 h-6  bg-opacity-20 rounded-full">
                        <FolderOpen className="w-4 h-4" />
                      </span>
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {/* ✅ Card View (Mobile) */}
      <div className="md:hidden mt-4 w-full max-w-full">
        {bugs.map((bug) => {
          const priority = (bug.priority || "Low").toString();
          const accentBg =
            priority.toLowerCase() === "high"
              ? "bg-error"
              : priority.toLowerCase() === "medium"
              ? "bg-warning"
              : "bg-success";

          return (
            <article
              key={bug._id}
              className="relative w-full overflow-hidden rounded-lg border border-base-300 bg-base-100 shadow-sm"
            >
              {/* Priority accent bar */}
              <div
                aria-hidden
                className={`absolute left-0 top-0 h-full w-1 ${accentBg}`}
              />

              <div className="p-3">
                {/* Title + Status */}
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13px] font-medium">{bug.title}</p>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs whitespace-nowrap ${getStatusColor(
                      bug.status
                    )}`}
                  >
                    {getStatusIcon(bug.status)}
                    <span className="capitalize">
                      {bug.status.replace("-", " ")}
                    </span>
                  </span>
                </div>

                {/* Project + Creator */}
                <div className="mt-1 text-[11px] text-base-content/70">
                  <p>Project: {bug.project?.name || "-"}</p>
                  <p>Assigned By: {bug.creator?.fullName || "-"}</p>
                </div>

                {/* Priority + Deadline */}
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(
                      bug.priority
                        ? ((bug.priority.charAt(0).toUpperCase() +
                            bug.priority.slice(1).toLowerCase()) as
                            | "Low"
                            | "Medium"
                            | "High")
                        : "Low"
                    )}`}
                  >
                    {bug.priority
                      ? bug.priority.charAt(0).toUpperCase() +
                        bug.priority.slice(1).toLowerCase()
                      : "Low"}
                  </span>
                  <span className="text-[10px]">
                    Deadline: {formatDate(bug.deadline)}
                  </span>
                </div>

                {/* Action */}
                <div className="mt-3">
                  <button
                    className="flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 shadow-md text-white font-semibold transition-all duration-200 w-full justify-center hover:cursor-pointer"
                    onClick={() => handleOpenProject(bug.project)}
                  >
                    <FolderOpen className="w-4 h-4" />
                    Open
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default MyTicketsAssigned;
