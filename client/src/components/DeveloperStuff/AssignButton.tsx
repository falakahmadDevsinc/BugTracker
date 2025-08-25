import React, { useState } from "react";
import { assignBug } from "../../api/Developer/assignBug";
import { notifyError, notifySuccess } from "../../utils/toast";

interface User {
  _id: string;
  fullName: string;
  email: string;
}

interface AssignButtonProps {
  token: string;
  bugId: string;
  projectDevelopers: User[];
  onAssigned?: () => void;
  disabled?: boolean;
  currentDeveloper?: User | null;
}

const AssignButton: React.FC<AssignButtonProps> = ({
  token,
  bugId,
  projectDevelopers,
  onAssigned,
  disabled, // ← add this
  currentDeveloper, // ← add this
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDeveloper, setSelectedDeveloper] = useState<string>("");
  // 👇 inside your component, before return
  const uniqueDevelopers = projectDevelopers.filter(
    (dev, index, self) => index === self.findIndex((d) => d._id === dev._id) // dedupe by _id
  );

  const handleAssign = async () => {
    if (!selectedDeveloper) return notifyError("Please select a developer");
    try {
      const res = await assignBug(token, {
        bugId,
        developerId: selectedDeveloper,
      });
      notifySuccess(res.message);

      setIsModalOpen(false);
      setSelectedDeveloper("");

      if (onAssigned) {
        await onAssigned(); // <- make sure you await this
      }
    } catch (err: any) {
      notifyError(err.message);
    }
  };

  return (
    <>
      <button
        className="btn btn-sm btn-primary w-auto"
        onClick={() => setIsModalOpen(true)}
        disabled={disabled}
      >
        Assign
      </button>

      {isModalOpen && (
        <div className="modal modal-open">
          <div className="modal-box w-full max-w-sm p-4 relative">
            <button
              className="absolute top-2 right-2 btn btn-ghost btn-sm"
              onClick={() => setIsModalOpen(false)}
            >
              ✕
            </button>

            <h3 className="font-bold text-md text-center mb-4">
              Assign Bug to Developer
            </h3>

            <div className="form-control mb-4">
              {currentDeveloper ? (
                <p className="text-sm text-gray-500 mb-2">
                  Currently Assigned to:{" "}
                  <span className="font-medium">
                    {currentDeveloper.fullName}
                  </span>
                </p>
              ) : (
                <p className="text-sm text-gray-500 mb-2">Not assigned yet</p>
              )}

              <label className="label text-sm font-medium">Developer</label>
              <select
                value={selectedDeveloper}
                onChange={(e) => setSelectedDeveloper(e.target.value)}
                className="select select-bordered w-full text-sm"
              >
                <option value="">Select Developer</option>
                {uniqueDevelopers.map((dev) => (
                  <option key={dev._id} value={dev._id}>
                    {dev.fullName} ({dev.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="modal-action justify-end">
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button className="btn btn-primary btn-sm" onClick={handleAssign}>
                Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AssignButton;
