import React, { useState } from "react";
import { reportBug } from "../../api/QA/reportBug";
import { notifyError, notifySuccess } from "../../utils/toast";
import type { BugReportFormProps } from "../../interfaces";

const BugReportForm: React.FC<BugReportFormProps> = ({
  token,
  projectId,
  onClose,
  onBugReported,
}) => {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"bug" | "feature">("bug");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const titleRegex = /^(?!\d+$)[A-Za-z0-9]+(?: [A-Za-z0-9]+)*$/;
    if (!titleRegex.test(title.trim())) {
      return notifyError(
        "Invalid title! Use only alphabets or alphabets + numbers. No special characters or numbers-only."
      );
    }
    // ✅ Deadline validation (must be future date)
    if (deadline) {
      const today = new Date();
      const selectedDate = new Date(deadline);

      // Remove time part for strict date-only comparison
      today.setHours(0, 0, 0, 0);
      selectedDate.setHours(0, 0, 0, 0);

      if (selectedDate <= today) {
        return notifyError("Deadline must be a future date!");
      }
    }

    // File validation
    if (screenshot && !["image/png", "image/gif"].includes(screenshot.type)) {
      setFileError("Only PNG or GIF files are allowed!");
      return;
    } else {
      setFileError("");
    }

    try {
      await reportBug(token, projectId, {
        title,
        type,
        priority,
        description,
        deadline,
        screenshot,
      });
      notifySuccess("Bug reported successfully!");
      onClose();
      if (onBugReported) await onBugReported();
    } catch (err: any) {
      console.error(err);
      const message =
        err?.response?.data?.message || "Failed to report bug. Try again!";
      notifyError(message);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file && !["image/png", "image/gif"].includes(file.type)) {
      setFileError("Only PNG or GIF files are allowed!");
      setScreenshot(null);
    } else {
      setFileError("");
      setScreenshot(file);
    }
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box w-full max-w-sm p-4 relative">
        <button
          className="absolute top-2 right-2 btn btn-ghost btn-sm"
          onClick={onClose}
        >
          ✕
        </button>

        <h3 className="font-bold text-md text-center mb-2">
          Report a Bug / Feature
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          {/* Title */}
          <div className="form-control">
            <label className="label text-sm font-medium">Title *</label>
            <input
              type="text"
              placeholder="Enter bug/feature title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="input input-bordered w-full text-sm py-1"
            />
          </div>

          {/* Type */}
          <div className="form-control">
            <label className="label text-sm font-medium">Type *</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as "bug" | "feature")}
              className="select select-bordered w-full text-sm py-1"
            >
              <option value="bug">Bug</option>
              <option value="feature">Feature</option>
            </select>
          </div>

          {/* Priority */}
          <div className="form-control">
            <label className="label text-sm font-medium">Priority *</label>
            <select
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as "low" | "medium" | "high")
              }
              className="select select-bordered w-full text-sm py-1"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* Description */}
          <div className="form-control">
            <label className="label text-sm font-medium">Description</label>
            <textarea
              placeholder="Describe the bug or feature"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="textarea textarea-bordered w-full resize-none h-12 text-sm py-1"
            />
          </div>

          {/* Deadline */}
          <div className="form-control">
            <label className="label text-sm font-medium">Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="input input-bordered w-full text-sm py-1"
            />
          </div>

          {/* Screenshot */}
          <div className="form-control">
            <label className="label text-sm font-medium">Screenshot</label>
            <input
              type="file"
              accept=".png,.gif"
              onChange={handleFileChange}
              className="file-input file-input-bordered w-full text-sm"
            />
            {fileError && (
              <span className="text-red-500 text-xs mt-1">{fileError}</span>
            )}
          </div>

          {/* Actions */}
          <div className="modal-action justify-end mt-1">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-ghost btn-sm"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BugReportForm;
