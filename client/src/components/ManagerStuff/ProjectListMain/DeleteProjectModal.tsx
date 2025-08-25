import React from "react";
import { Trash2, AlertCircle } from "lucide-react";
import type { DeleteProjectModalProps } from "../../../interfaces";

const DeleteProjectModal: React.FC<DeleteProjectModalProps> = ({
  project,
  onClose,
  onConfirm,
}) => {
  if (!project) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-error" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-base-content">
              Delete Project
            </h3>
            <p className="text-base-content/70">This action cannot be undone</p>
          </div>
        </div>

        <div className="bg-base-100 rounded-lg p-4 mb-6">
          <p className="text-base-content mb-2">
            Are you sure you want to delete <strong>"{project.name}"</strong>?
          </p>
          <p className="text-sm text-base-content/60">
            This will permanently remove the project and all associated data.
          </p>
        </div>

        <div className="flex gap-3 justify-end">
          <button className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-error" onClick={onConfirm}>
            <Trash2 className="w-4 h-4" />
            Delete Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteProjectModal;
