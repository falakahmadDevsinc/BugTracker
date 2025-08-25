import React from "react";
import {
  Users,
  Trash2,
  Edit3,
  FolderOpen,
  UserPlus,
  Crown,
  Calendar,
  MoreHorizontal,
} from "lucide-react";
import { formatDate, formatForInput } from "../../../utils/formatDate";
import { getStatusColor, getStatusIcon } from "../../../utils/StatusHelper";
import type { ProjectCardProps } from "../../../interfaces";
import { Badge } from "../../UI/Badge";
import MemberCard from "./MemberCard";
import EditProjectForm from "./EditProjectForm";

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  editingProjectId,
  editFormData,
  startEditing,
  cancelEditing,
  submitEdit,
  openManageTeam,
  setProjectToDelete,
}) => {
  return (
    <div className="bg-base-200 rounded-lg border border-base-300 hover:shadow-lg transition-all duration-200">
      {editingProjectId === project._id ? (
        <EditProjectForm
          projectId={project._id}
          formData={editFormData}
          setFormData={() => {}}
          onSubmit={submitEdit}
          onCancel={cancelEditing}
        />
      ) : (
        <>
          {/* Project Header */}
          <div className="p-6 pb-4 transition-all duration-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-base-content line-clamp-1">
                  {project.name}
                </h3>
              </div>
              <div className="dropdown dropdown-end">
                <button
                  tabIndex={0}
                  className="btn btn-ghost btn-sm btn-circle"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
                <ul
                  tabIndex={0}
                  className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow border border-base-300"
                >
                  <li>
                    <button onClick={() => startEditing(project)}>
                      <Edit3 className="w-4 h-4" />
                      Edit Project
                    </button>
                  </li>
                  <li>
                    <button onClick={() => openManageTeam(project)}>
                      <Users className="w-4 h-4" />
                      Manage Team
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setProjectToDelete(project)}
                      className="text-error hover:bg-error/10"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Project
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Status & Dates */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge className={getStatusColor(project.status || "active")}>
                {getStatusIcon(project.status || "active")}
                {project.status || "active"}
              </Badge>
              <Badge className="bg-blue-100 text-blue-800">
                Start Date:{" "}
                {project.startDate ? formatForInput(project.startDate) : "N/A"}
              </Badge>
              <Badge className="bg-red-100 text-red-800">
                End Date:{" "}
                {project.expectedEndDate
                  ? formatForInput(project.expectedEndDate)
                  : "N/A"}
              </Badge>
            </div>

            {/* Description */}
            <p className="text-sm text-base-content/70 mb-4 line-clamp-2">
              {project.description || "No description provided"}
            </p>

            {/* Project Info */}
            <div className="space-y-2 text-xs text-base-content/60">
              {project.createdBy && (
                <div className="flex items-center gap-2">
                  <Crown className="w-3 h-3" />
                  <span>Created by {project.createdBy.fullName}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar className="w-3 h-3" />
                <span>Created {formatDate(project.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="px-6 pb-4 transition-all duration-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-base-content">
                Team Members
              </h4>
              <span className="text-xs text-base-content/60">
                {project.members?.length || 0} member
                {(project.members?.length || 0) !== 1 ? "s" : ""}
              </span>
            </div>

            {project.members && project.members.length > 0 ? (
              <div className="space-y-2">
                {project.members.slice(0, 3).map((member) => (
                  <MemberCard key={member._id} member={member} />
                ))}
                {project.members.length > 3 && (
                  <div className="text-center">
                    <button
                      className="text-xs text-primary hover:text-primary-focus"
                      onClick={() => openManageTeam(project)}
                    >
                      +{project.members.length - 3} more members
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-4">
                <Users className="w-8 h-8 text-base-content/30 mx-auto mb-2" />
                <p className="text-sm text-base-content/60 mb-3">
                  No team members yet
                </p>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => openManageTeam(project)}
                >
                  <UserPlus className="w-4 h-4" />
                  Add Members
                </button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="px-6 pb-6 transition-all duration-200">
            <div className="flex gap-2">
              <button
                className="btn btn-primary btn-sm flex-1"
                onClick={() => openManageTeam(project)}
              >
                <Users className="w-4 h-4" />
                Manage Team
              </button>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => startEditing(project)}
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectCard;
