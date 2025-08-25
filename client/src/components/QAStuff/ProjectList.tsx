import React, { useEffect, useState } from "react";
import { fetchQAProjects } from "../../api/QA/fetchQAProjects";
import DataTable, { type TableColumn } from "react-data-table-component";
import type { QAProject, QAProjectListProps, User } from "../../interfaces";
import { SquareArrowLeft, Ticket } from "lucide-react";
import KanbanBoard from "../Dashboard/Tabs/kanban/KanbanView";
import BugReportForm from "./BugReportModal";
import { getInitials } from "../../utils/ProfileInitials";
import { getStatusColor, getStatusIcon } from "../../utils/StatusHelper";

const ProjectList: React.FC<QAProjectListProps> = ({
  token,
  onSelectProject,
}) => {
  const [projects, setProjects] = useState<QAProject[]>([]);
  const [selectedProject, setSelectedProject] = useState<QAProject | null>(
    null
  );
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);
  const [modalProjectId, setModalProjectId] = useState<string | null>(null);

  const getMembersAvatars = (members?: User[]) => {
    if (!members || members.length === 0)
      return <span className="text-gray-400">No members</span>;

    return (
      <div className="flex -space-x-2">
        {members.map((m) => (
          <div
            key={m._id}
            className="w-8 h-8 rounded-full bg-primary text-primary-content flex items-center justify-center text-xs font-semibold border-2 border-base-100 tooltip tooltip-top hover:cursor-pointer"
            data-tip={m.fullName}
          >
            {getInitials(m.fullName)}
          </div>
        ))}
      </div>
    );
  };

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchQAProjects(token!);
        setProjects(data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      }
    };
    loadProjects();
  }, [token]);

  const columns: TableColumn<QAProject>[] = [
    {
      name: "Project Name",
      selector: (row) => row.name || "N/A",
      sortable: true,
      cell: (row) => (
        <span className="cursor-pointer">{row.name || "N/A"}</span>
      ),
      minWidth: "150px",
    },
    {
      name: "Manager",
      selector: (row) => row.createdBy?.fullName || "N/A",
      sortable: true,
      cell: (row) =>
        row.createdBy ? (
          <div className="flex flex-col">
            <span className="font-medium">{row.createdBy.fullName}</span>
            <span className="text-xs text-gray-400 dark:text-gray-300 truncate max-w-[150px]">
              {row.createdBy.email}
            </span>
          </div>
        ) : (
          "N/A"
        ),
      minWidth: "180px",
      hide: 768,
    },
    {
      name: "Members",
      selector: (row) =>
        row.members?.map((m) => m.fullName).join(", ") || "N/A",
      cell: (row) => getMembersAvatars(row.members),
      wrap: true,
      minWidth: "200px",
      hide: 768,
    },
    {
      name: "Status",
      selector: (row) => row.status || "N/A",
      sortable: true,
      cell: (row) =>
        row.status ? (
          <span
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
              row.status
            )}`}
          >
            {getStatusIcon(row.status)}
            {row.status}
          </span>
        ) : (
          <span className="badge badge-outline badge-sm">N/A</span>
        ),
      minWidth: "140px",
      hide: 640,
    },
    {
      name: "Create Ticket",
      cell: (row) => (
        <button
          className="flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 hover:cursor-pointer shadow-md text-white font-semibold transition-all duration-200"
          onClick={() => {
            setModalProjectId(row._id);
            setIsBugModalOpen(true);
          }}
        >
          <Ticket className="w-4 h-4" />
          Create
        </button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      minWidth: "150px",
    },
    {
      name: "Actions",
      cell: (row) => (
        <button
          className="btn btn-sm btn-primary"
          onClick={() => setSelectedProject(row)}
        >
          View Detail
        </button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      minWidth: "140px",
      hide: 768,
    },
  ];

  return (
    <div className="bg-base-100 dark:bg-gray-900 p-4">
      {!selectedProject ? (
        <>
          <h2 className="mb-4 text-xl font-semibold">Your Projects</h2>
          <div className="overflow-x-auto rounded-t-2xl">
            <DataTable
              columns={columns}
              data={projects}
              pagination
              highlightOnHover
              striped
              responsive
              className="text-sm w-full"
              onRowClicked={(row) => setSelectedProject(row)}
              pointerOnHover
            />
            {isBugModalOpen && modalProjectId && (
              <BugReportForm
                token={token}
                projectId={modalProjectId}
                onClose={() => setIsBugModalOpen(false)}
                onBugReported={() => {
                  setIsBugModalOpen(false);
                  // optionally reload projects or tickets
                }}
              />
            )}
          </div>
        </>
      ) : (
        <div>
          <button
            className="btn btn-outline mb-4"
            onClick={() => setSelectedProject(null)}
          >
            <SquareArrowLeft className="w-6 h-6 mr-2" />
            Back to Projects
          </button>
          <KanbanBoard token={token} projectId={selectedProject._id} />
        </div>
      )}
    </div>
  );
};

export default ProjectList;
