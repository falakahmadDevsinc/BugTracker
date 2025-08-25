import React from "react";
import { Check, X } from "lucide-react";
import type { EditProjectPayload } from "../../../interfaces";

interface EditProjectFormProps {
  projectId: string;
  formData: EditProjectPayload;
  setFormData: React.Dispatch<React.SetStateAction<EditProjectPayload>>;
  onSubmit: (projectId: string) => void;
  onCancel: () => void;
}

const EditProjectForm: React.FC<EditProjectFormProps> = ({
  projectId,
  formData,
  setFormData,
  onSubmit,
  onCancel,
}) => {
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="p-6">
      <div className="space-y-4">
        {/* Project Name */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-2">
            Project Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter project name"
            className="input input-bordered w-full"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter project description"
            className="textarea textarea-bordered w-full h-24 resize-none"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-1">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="select select-bordered w-full"
          >
            <option value="active">Active</option>
            <option value="on-hold">On-Hold</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-1">
            Start Date
          </label>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        {/* Expected End Date */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-1">
            Expected End Date
          </label>
          <input
            type="date"
            name="expectedEndDate"
            value={formData.expectedEndDate}
            onChange={handleChange}
            className="input input-bordered w-full"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <button
            className="btn btn-primary btn-sm flex-1"
            onClick={() => onSubmit(projectId)}
          >
            <Check className="w-4 h-4" />
            Save Changes
          </button>
          <button className="btn btn-ghost btn-sm" onClick={onCancel}>
            <X className="w-4 h-4" />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProjectForm;
