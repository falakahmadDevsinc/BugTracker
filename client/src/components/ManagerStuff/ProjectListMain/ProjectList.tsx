import React, { useState } from "react";
import { formatForInput } from "../../../utils/formatDate";
import { deleteProject } from "../../../api/Manager/Project/ProjectDetails/DeleteProject";
import { updateProject } from "../../../api/Manager/Project/ProjectDetails/UpdateProject";
import { assignMember } from "../../../api/Manager/Project/ProjectDetails/AssignMember";
import { unassignMember } from "../../../api/Manager/Project/ProjectDetails/UnassignMember";
import type {
  ManagerProject,
  Member,
  ProjectListProps,
} from "../../../interfaces";
import ManageTeamModal from "./ManageTeamModal";
import DeleteProjectModal from "./DeleteProjectModal";
import { fetchAvailableMembers } from "../../../api/Manager/Project/NewProjects/fetchAvailableMembers";
import ProjectCarousel from "../ProjectCarousal";
import { notifyError } from "../../../utils/toast";

const ProjectList: React.FC<ProjectListProps> = ({
  projects,
  token,
  setProjects,
}) => {
  const [selectedProject, setSelectedProject] = useState<ManagerProject | null>(
    null
  );
  const [projectToDelete, setProjectToDelete] = useState<ManagerProject | null>(
    null
  );
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState({
    name: "",
    description: "",
    status: "active" as "active" | "on-hold" | "completed",
    startDate: "",
    expectedEndDate: "",
  });
  const [availableMembers, setAvailableMembers] = useState<Member[]>([]);
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [addingMembers, setAddingMembers] = useState<Set<string>>(new Set());
  const [removingMembers, setRemovingMembers] = useState<Set<string>>(
    new Set()
  );

  // Delete project
  const handleDelete = async () => {
    if (!projectToDelete) return;
    try {
      await deleteProject(projectToDelete._id, token);
      setProjects((prev) => prev.filter((p) => p._id !== projectToDelete._id));
      setProjectToDelete(null);
    } catch (error: any) {
      console.error(error);
      notifyError(error.message || "Network error while deleting project");
    }
  };

  // Start editing
  const startEditing = (project: ManagerProject) => {
    setEditingProjectId(project._id);
    setEditFormData({
      name: project.name,
      description: project.description || "",
      status: project.status || "active",
      startDate: formatForInput(project.startDate),
      expectedEndDate: formatForInput(project.expectedEndDate),
    });
  };

  const cancelEditing = () => {
    setEditingProjectId(null);
    setEditFormData({
      name: "",
      description: "",
      status: "active",
      startDate: "",
      expectedEndDate: "",
    });
  };
  const submitEdit = async (projectId: string) => {
    if (!editFormData.name.trim()) {
      notifyError("Project name is required");
      return;
    }
    if (editFormData.startDate && editFormData.expectedEndDate) {
      const start = new Date(editFormData.startDate);
      const end = new Date(editFormData.expectedEndDate);
      if (end < start) {
        notifyError("Expected End Date cannot be before Start Date.");
        return;
      }
    }
    try {
      const updatedProject = await updateProject(
        projectId,
        token,
        editFormData
      );
      setProjects((prev) =>
        prev.map((p) => (p._id === projectId ? updatedProject : p))
      );
      cancelEditing();
    } catch (error: any) {
      console.error(error);
      notifyError(error.message || "Network error while updating project");
    }
  };

  const openManageTeam = async (project: ManagerProject) => {
    setSelectedProject(project);
    setLoadingMembers(true);
    try {
      const members = await fetchAvailableMembers(token);
      const filteredMembers = members.filter(
        (member: Member) => !project.members?.some((m) => m._id === member._id)
      );
      setAvailableMembers(filteredMembers);
    } catch (error: any) {
      console.error(error);
      notifyError(error.message || "Network error while fetching members");
    } finally {
      setLoadingMembers(false);
    }
  };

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

  return (
    <div className="space-y-6">
      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6">
        <ProjectCarousel
          projects={projects} // your projects array
          editingProjectId={editingProjectId} // state for editing project
          editFormData={editFormData} // form data state
          startEditing={startEditing} // edit handler
          cancelEditing={cancelEditing} // cancel handler
          submitEdit={submitEdit} // submit edit handler
          openManageTeam={openManageTeam} // manage team handler
          setProjectToDelete={setProjectToDelete} // delete project handler
        />
      </div>
      {/* Manage Team Modal */}
      {selectedProject && (
        <ManageTeamModal
          selectedProject={selectedProject}
          availableMembers={availableMembers}
          loadingMembers={loadingMembers}
          onClose={() => setSelectedProject(null)}
          onAssign={handleAssign}
          onUnassign={handleUnassign}
          addingMembers={addingMembers}
          removingMembers={removingMembers}
        />
      )}
      {/* Delete Confirmation Modal */}
      {projectToDelete && (
        <DeleteProjectModal
          project={projectToDelete}
          onClose={() => setProjectToDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};

export default ProjectList;
