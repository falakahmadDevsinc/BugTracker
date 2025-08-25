import React, { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { createProject } from "../../api/Manager/Project/NewProjects/createProject";
import { fetchAvailableMembers } from "../../api/Manager/Project/NewProjects/fetchAvailableMembers";
import { handleError } from "../../utils/handleError";
import { Plus } from "lucide-react";
import { validateProjectForm } from "../../utils/createProjectValidation";
import type { Member, ProjectFormProps } from "../../interfaces";
import { notifyError } from "../../utils/toast";

const ProjectForm: React.FC<ProjectFormProps> = ({
  token,
  onProjectCreated,
  onCancel,
}) => {
  const [loading, setLoading] = useState(false);
  const [members, setMembers] = useState<Member[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [fetchingMembers, setFetchingMembers] = useState(true);
  const [fetchError, setFetchError] = useState<string>("");
  const [status, setStatus] = useState<"active" | "on-hold" | "completed">(
    "active"
  );
  const [startDate, setStartDate] = useState<string>("");
  const [expectedEndDate, setExpectedEndDate] = useState<string>("");

  useEffect(() => {
    const loadMembers = async () => {
      try {
        const data = await fetchAvailableMembers(token);
        setMembers(Array.isArray(data) ? data : []);
      } catch (err) {
        setFetchError(handleError(err));
        setMembers([]);
      } finally {
        setFetchingMembers(false);
      }
    };
    loadMembers();
  }, [token]);

  const handleMemberToggle = (memberId: string) => {
    setSelectedMembers((prev) =>
      prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (
      form.elements.namedItem("name") as HTMLInputElement
    )?.value?.trim();
    const description = (
      form.elements.namedItem("description") as HTMLTextAreaElement
    )?.value?.trim();

    const error = validateProjectForm(name);
    if (error) return notifyError(error);

    const projectNameRegex = /^(?!\d+$)[A-Za-z0-9 ]+$/;
    if (!projectNameRegex.test(name)) {
      return notifyError(
        "Invalid project name! Use only alphabets or alphabets + numbers (no special characters or numbers only)."
      );
    }
    // DATE VALIDATION
    if (startDate && expectedEndDate) {
      const start = new Date(startDate);
      const end = new Date(expectedEndDate);
      if (end < start) {
        return notifyError("Expected End Date cannot be before Start Date.");
      }
    }

    setLoading(true);
    try {
      const newProject = await createProject(token, {
        name,
        description,
        members: selectedMembers,
        status,
        startDate,
        expectedEndDate,
      });

      if (!newProject || !newProject._id)
        throw new Error("Invalid project data from server");

      onProjectCreated(newProject);
      form.reset();
      setSelectedMembers([]);
    } catch (err) {
      notifyError(handleError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto bg-base-100 shadow-2xl rounded-xl p-6 sm:p-8 mb-12">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-primary">
          <Plus className="w-5 h-5" /> Create New Project
        </h2>

        {/* Name, Status, Description, Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Project Name */}
          <div className="form-control">
            <label className="label font-medium">Project Name</label>
            <input
              type="text"
              name="name"
              className="input input-bordered input-primary w-full"
              disabled={loading}
              required
            />
          </div>

          {/* Status */}
          <div className="form-control">
            <label className="label font-medium">Status</label>
            <select
              name="status"
              className="select select-bordered select-primary w-full"
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              disabled={loading}
            >
              <option value="active">Active</option>
              <option value="on-hold">On-Hold</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Description spans both cols */}
          <div className="form-control sm:col-span-2">
            <label className="label font-medium">Description</label>
            <textarea
              name="description"
              className="textarea textarea-bordered textarea-primary w-full"
              disabled={loading}
            />
          </div>

          {/* Dates */}
          <div className="form-control">
            <label className="label font-medium">Start Date</label>
            <input
              type="date"
              name="startDate"
              className="input input-bordered input-primary w-full"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="form-control">
            <label className="label font-medium">Expected End Date</label>
            <input
              type="date"
              name="expectedEndDate"
              className="input input-bordered input-primary w-full"
              value={expectedEndDate}
              onChange={(e) => setExpectedEndDate(e.target.value)}
              required
              disabled={loading}
            />
          </div>
        </div>

        {/* Members Table */}
        <div className="overflow-x-auto -mx-2 sm:mx-0">
          <h3 className="font-semibold mb-3 text-lg">Select Members</h3>
          <table className="table table-zebra w-full text-sm sm:text-base">
            <thead>
              <tr>
                <th></th>
                <th className="text-left">Name</th>
                <th className="text-left hidden sm:table-cell">Email</th>
                <th className="text-left hidden md:table-cell">Role</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m._id}>
                  <td>
                    <input
                      type="checkbox"
                      className="checkbox checkbox-primary"
                      checked={selectedMembers.includes(m._id)}
                      onChange={() => handleMemberToggle(m._id)}
                      disabled={loading}
                    />
                  </td>
                  <td>{m.fullName || "N/A"}</td>
                  <td className="hidden sm:table-cell">{m.email || "N/A"}</td>
                  <td className="hidden md:table-cell">{m.role || "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-end">
          <button
            type="submit"
            className="btn btn-primary flex items-center gap-2"
            disabled={loading}
          >
            <Plus className="w-4 h-4" />
            {loading ? "Creating..." : "Create Project"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-ghost"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;
