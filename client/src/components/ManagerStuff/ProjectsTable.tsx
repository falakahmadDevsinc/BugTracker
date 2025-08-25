import React, { useEffect, useState } from "react";
import DataTable, {
  type TableColumn,
  type TableStyles,
} from "react-data-table-component";
import { Users } from "lucide-react";
import type { Member, Project } from "../../interfaces";
import { fetchProjects } from "../../api/Manager/Project/NewProjects/fetchAllProjects";
import { fetchAvailableMembers } from "../../api/Manager/Project/NewProjects/fetchAvailableMembers";
import ManageTeamModal from "./ProjectListMain/ManageTeamModal";
import { assignMember } from "../../api/Manager/Project/ProjectDetails/AssignMember";
import { unassignMember } from "../../api/Manager/Project/ProjectDetails/UnassignMember";
import { getInitials } from "../../utils/ProfileInitials";
import { notifyError } from "../../utils/toast";

interface ProjectsTabProps {
  token: string;
}

const ManagerProjectsTable: React.FC<ProjectsTabProps> = ({ token }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [availableMembers, setAvailableMembers] = useState<Member[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [addingMembers, setAddingMembers] = useState<Set<string>>(new Set());
  const [removingMembers, setRemovingMembers] = useState<Set<string>>(
    new Set()
  );

  const handleAssign = async (userId: string) => {
    if (!selectedProject) return;
    try {
      // Set loading state for this specific member
      setAddingMembers((prev) => new Set([...prev, userId]));

      const updatedProject = await assignMember(
        selectedProject._id,
        userId,
        token
      );

      setProjects((prev) =>
        prev.map((p) => (p._id === selectedProject._id ? updatedProject : p))
      );
      setSelectedProject((prev) =>
        prev ? { ...prev, members: updatedProject.members } : prev
      );
      setAvailableMembers((prev) => prev.filter((m) => m._id !== userId));
    } catch (error: any) {
      console.error(error);
      notifyError(error.message || "Error assigning member");
    } finally {
      // Clear loading state when done
      setAddingMembers((prev) => {
        const newSet = new Set([...prev]);
        newSet.delete(userId);
        return newSet;
      });
    }
  };

  const refreshAvailableMembers = async (currentMembers: Member[]) => {
    if (!selectedProject) return;
    setLoadingMembers(true);
    try {
      const members = await fetchAvailableMembers(token);
      const filteredMembers = members.filter(
        (member: Member) => !currentMembers.some((m) => m._id === member._id)
      );
      setAvailableMembers(filteredMembers);
    } catch (err: any) {
      console.error(err);
      notifyError(err.message || "Failed to fetch members");
    } finally {
      setLoadingMembers(false);
    }
  };

  const handleUnassign = async (userId: string) => {
    if (!selectedProject) return;
    try {
      setRemovingMembers((prev) => new Set([...prev, userId]));

      const data = await unassignMember(selectedProject._id, userId, token);

      // Update projects and selectedProject
      setProjects((prev) =>
        prev.map((p) =>
          p._id === selectedProject._id
            ? { ...p, members: data.project.members }
            : p
        )
      );

      setSelectedProject((prev) =>
        prev ? { ...prev, members: data.project.members } : prev
      );

      await refreshAvailableMembers(data.project.members);
    } catch (error: any) {
      console.error(error);
      notifyError(error.message || "Error unassigning member");
    } finally {
      setRemovingMembers((prev) => {
        const newSet = new Set([...prev]);
        newSet.delete(userId);
        return newSet;
      });
      setLoadingMembers(false);
    }
  };

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await fetchProjects(token);
        setProjects(response);
      } catch (err: any) {
        setError(err.message || "Failed to fetch projects");
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, [token]);

  const openManageTeam = async (project: Project) => {
    setSelectedProject(project);
    setLoadingMembers(true);
    try {
      const members = await fetchAvailableMembers(token);
      const filteredMembers = members.filter(
        (member: Member) => !project.members.some((m) => m._id === member._id)
      );
      setAvailableMembers(filteredMembers);
    } catch (err: any) {
      console.error(err);
      notifyError(err.message || "Failed to fetch members");
    } finally {
      setLoadingMembers(false);
    }
  };

  const closeManageTeam = () => setSelectedProject(null);

  const getMembersAvatars = (members: Member[]) => {
    if (!members || members.length === 0)
      return <span className="text-content/90">No members</span>;

    return (
      <div className="flex -space-x-2">
        {members.map((m) => (
          <div
            key={m._id}
            className="w-8 h-8 bg-primary rounded-full text-content/90 flex items-center justify-center text-xs font-semibold border-2 border-content/90 tooltip tooltip-top"
            data-tip={m.fullName}
          >
            {getInitials(m.fullName)}
          </div>
        ))}
      </div>
    );
  };

  const columns: TableColumn<Project>[] = [
    {
      name: "Project Name",
      selector: (row) => row.name,
      sortable: true,
      wrap: true,
      minWidth: "150px",
    },
    {
      name: "Description",
      selector: (row) => row.description || "No description",
      wrap: true,
      minWidth: "200px",
      hide: 768,
    },
    {
      name: "Members",
      selector: (row) => row.members.map((m) => m.fullName).join(", "),
      cell: (row) => getMembersAvatars(row.members),
      wrap: true,
      minWidth: "200px",
      hide: 640,
    },
    {
      name: "Created By",
      selector: (row) =>
        typeof row.createdBy === "string"
          ? row.createdBy
          : row.createdBy?.fullName || "N/A",
      sortable: true,
      minWidth: "150px",
      hide: 768,
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            className="btn btn-xs btn-primary flex items-center gap-1"
            onClick={() => openManageTeam(row)}
          >
            <Users className="w-4 h-4" /> Manage Team
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      minWidth: "180px",
    },
  ];

  const customStyles: TableStyles = {
    headCells: {
      style: {
        fontWeight: "600",
        fontSize: "0.95rem",
        paddingLeft: "0.75rem",
        paddingRight: "0.75rem",
      },
    },
    cells: {
      style: {
        paddingTop: "0.5rem",
        paddingBottom: "0.5rem",
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
  };

  if (loading)
    return <div className="p-4 text-gray-500">Loading projects...</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="rounded-md">
      <h2 className="text-xl font-semibold mb-4">Your Projects:</h2>
      <DataTable
        columns={columns}
        data={projects}
        pagination
        highlightOnHover
        pointerOnHover
        dense
        responsive
        customStyles={customStyles}
        className="text-sm w-full"
        onRowClicked={openManageTeam}
      />

      {selectedProject && (
        <ManageTeamModal
          selectedProject={selectedProject}
          availableMembers={availableMembers}
          loadingMembers={loadingMembers}
          onClose={closeManageTeam}
          onAssign={handleAssign}
          onUnassign={handleUnassign}
          addingMembers={addingMembers}
          removingMembers={removingMembers}
        />
      )}
    </div>
  );
};

export default ManagerProjectsTable;
