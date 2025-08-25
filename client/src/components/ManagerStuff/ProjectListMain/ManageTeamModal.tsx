import React from "react";
import { X, Users, UserPlus } from "lucide-react";
import type { ManageTeamModalProps } from "../../../interfaces";

const ManageTeamModal: React.FC<ManageTeamModalProps> = ({
  selectedProject,
  availableMembers,
  loadingMembers,
  onClose,
  onAssign,
  onUnassign,
  addingMembers,
  removingMembers,
}) => {
  if (!selectedProject) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-base-content">
              Team Management
            </h3>
            <p className="text-base-content/70">
              Manage team for "{selectedProject.name}"
            </p>
          </div>
          <button className="btn btn-ghost btn-circle" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Current Members */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-base-content">
                Current Members
              </h4>
              <span className="badge badge-primary">
                {selectedProject.members?.length || 0}
              </span>
            </div>

            <div className="bg-base-100 rounded-lg border border-base-300 max-h-80 overflow-y-auto">
              {selectedProject.members && selectedProject.members.length > 0 ? (
                <div className="divide-y divide-base-300">
                  {selectedProject.members.map((member) => (
                    <div
                      key={member._id}
                      className="p-4 flex items-center gap-3"
                    >
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm text-primary-content font-medium">
                          {member.fullName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .substring(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-base-content">
                          {member.fullName}
                        </p>
                        <p className="text-sm text-base-content/60 truncate">
                          {member.email}
                        </p>
                      </div>
                      {member._id !== selectedProject.createdBy?._id && (
                        <button
                          className="btn btn-error btn-sm"
                          onClick={() => onUnassign(member._id)}
                          disabled={removingMembers.has(member._id)}
                        >
                          {removingMembers.has(member._id) ? (
                            <>
                              <span className="loading loading-spinner loading-xs mr-1"></span>
                              Removing...
                            </>
                          ) : (
                            "Remove"
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <Users className="w-12 h-12 text-base-content/30 mx-auto mb-3" />
                  <p className="text-base-content/60">
                    No members assigned yet
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Available Members */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-base-content">
                Available Members
              </h4>
              <span className="badge badge-outline">
                {availableMembers.length}
              </span>
            </div>

            <div className="bg-base-100 rounded-lg border border-base-300 max-h-80 overflow-y-auto">
              {loadingMembers ? (
                <div className="p-8 text-center">
                  <div className="loading loading-spinner loading-md mx-auto mb-3"></div>
                  <p className="text-base-content/60">Loading members...</p>
                </div>
              ) : availableMembers.length > 0 ? (
                <div className="divide-y divide-base-300">
                  {availableMembers.map((member) => (
                    <div
                      key={member._id}
                      className="p-4 flex items-center gap-3"
                    >
                      <div className="w-10 h-10 bg-base-300 rounded-full flex items-center justify-center">
                        <span className="text-sm text-base-content font-medium">
                          {member.fullName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .substring(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-base-content">
                          {member.fullName}
                        </p>
                        <p className="text-sm text-base-content/60 truncate">
                          {member.email}
                        </p>
                      </div>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => onAssign(member._id)}
                        disabled={addingMembers.has(member._id)}
                      >
                        {addingMembers.has(member._id) ? (
                          <>
                            <span className="loading loading-spinner loading-xs mr-1"></span>
                            Adding...
                          </>
                        ) : (
                          "Add"
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <UserPlus className="w-12 h-12 text-base-content/30 mx-auto mb-3" />
                  <p className="text-base-content/60">No available members</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageTeamModal;
