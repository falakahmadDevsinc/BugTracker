import React, { useEffect, useState } from "react";
import DataTable, { type TableColumn } from "react-data-table-component";
import { fetchDeveloperProjects } from "../../api/Developer/fetchDeveloperProjects";
import type { DeveloperProjectsProps, Project } from "../../interfaces";
import KanbanBoard from "../Dashboard/Tabs/kanban/KanbanView";
import { getInitials } from "../../utils/ProfileInitials";

const DeveloperProjects: React.FC<DeveloperProjectsProps> = ({ token }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const renderMemberAvatars = (members?: Project["members"]) => {
    if (!members || members.length === 0) {
      return <span className="text-gray-400">No members</span>;
    }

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
        const data = await fetchDeveloperProjects(token);
        setProjects(data.projects || []);
      } catch (err) {
        console.error("Error fetching developer projects:", err);
      }
    };
    loadProjects();
  }, [token]);

  const columns: TableColumn<Project>[] = [
    {
      name: "Project Name",
      selector: (row) => row.name,
      sortable: true,
      cell: (row) => <span className="font-medium">{row.name}</span>,
      wrap: true,
      minWidth: "150px",
    },
    {
      name: "Description",
      selector: (row) => row.description || "N/A",
      sortable: true,
      cell: (row) => (
        <span className="text-gray-600 dark:text-gray-300">
          {row.description || "N/A"}
        </span>
      ),
      wrap: true,
      minWidth: "200px",
      hide: 768,
    },
    {
      name: "Members",
      selector: (row) => row.members.map((m) => m.fullName).join(", "),
      cell: (row) => renderMemberAvatars(row.members),
      wrap: true,
      minWidth: "150px",
      hide: 640,
    },
    {
      name: "Actions",
      cell: (row) => (
        <button
          className="btn btn-sm btn-primary whitespace-nowrap"
          onClick={() => setSelectedProject(row)}
        >
          View Bugs
        </button>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      minWidth: "120px",
    },
  ];

  return (
    <div className="p-4 bg-base-100 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">My Projects</h2>

      {/* Responsive wrapper for horizontal scroll on small screens */}
      <div className="overflow-x-auto rounded-lg border border-base-300">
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
      </div>

      {/* Bug Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-start pt-6 px-4">
          <div className="bg-base-100 w-full md:w-11/12 lg:w-4/5 xl:w-3/4 rounded-lg shadow-lg p-6 overflow-y-auto max-h-[95vh]">
            <button
              className="btn btn-outline mb-4"
              onClick={() => setSelectedProject(null)}
            >
              Back to Projects
            </button>

            {/* Embed KanbanBoard for the selected project */}
            <KanbanBoard token={token} projectId={selectedProject._id} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DeveloperProjects;
