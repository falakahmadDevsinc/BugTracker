import React, { useState } from "react";
import { notifyError, notifySuccess } from "../../utils/toast";
import type { StatusUpdateButtonProps } from "../../interfaces";
import { updateBugStatus } from "../../api/Developer/updateBugStatus";
import { STATUS_FLOW } from "../../utils/StatusHelper";

const StatusUpdateButton: React.FC<
  StatusUpdateButtonProps & { type?: "bug" | "feature" }
> = ({
  token,
  bugId,
  currentStatus,
  onStatusUpdated,
  type = "bug", // default type
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);

  const handleUpdateStatus = async () => {
    try {
      const data = await updateBugStatus(token, bugId, selectedStatus);
      notifySuccess(data.message);
      setIsModalOpen(false);
      if (onStatusUpdated) await onStatusUpdated();
    } catch (err: any) {
      notifyError(err.message);
    }
  };

  // Get allowed statuses dynamically
  const allowedStatuses = STATUS_FLOW[type] || [];

  return (
    <>
      <button
        className="btn btn-sm btn-secondary w-auto"
        onClick={() => setIsModalOpen(true)}
      >
        Update Status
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
              Update Bug Status
            </h3>

            <div className="form-control mb-4">
              <label className="label text-sm font-medium">Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="select select-bordered w-full text-sm"
              >
                {allowedStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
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
              <button
                className="btn btn-primary btn-sm"
                onClick={handleUpdateStatus}
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StatusUpdateButton;
