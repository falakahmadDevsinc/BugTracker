import React, { useEffect, useState } from "react";
import {
  KanbanComponent,
  ColumnsDirective,
  ColumnDirective,
  type DragEventArgs,
} from "@syncfusion/ej2-react-kanban";
import "@syncfusion/ej2-react-kanban/styles/material.css";
import { fetchProjectBug } from "../../../../api/QA/fetchProjectBug";
import { updateBugStatus } from "../../../../api/Developer/updateBugStatus";
import { fetchProjectUsers } from "../../../../api/Developer/fetchDeveloperInProject";
import { notifyError, notifySuccess } from "../../../../utils/toast";
import { useAuth } from "../../../../context/AuthContext";
import {
  BarChart3,
  Bug,
  Calendar,
  Layers,
  LayoutDashboard,
  Sparkles,
  User,
  Grid3X3,
  List,
} from "lucide-react";
import {
  getPriorityColor,
  getPriorityIcon,
  mapKanbanToApiStatus,
  mapStatusToKanban,
  STATUS_FLOW,
} from "../../../../utils/StatusHelper";
import type { Bug as BugType, User as UserType } from "../../../../interfaces";
import BugDetailModal from "../../../QAStuff/ProjectBugsPage";

type KanbanItem = {
  Id: string | number;
  Status: string;
  Title: string;
  Description: string;
  Priority: "Low" | "Medium" | "High";
  Developer: string;
  Deadline: string;
  Type: "bug" | "feature";
  OriginalId: string;
  OriginalStatus: string;
};

interface BugItem {
  _id: string;
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  type?: string;
  deadline?: string;
  developer?: {
    _id?: string;
    fullName?: string;
    email?: string;
  };
  creator?: {
    _id?: string;
    fullName?: string;
    email?: string;
  };
  screenshot?: string;
}

interface KanbanBoardProps {
  projectId: string;
  token: string;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ projectId, token }) => {
  const [items, setItems] = useState<KanbanItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [itemTypes, setItemTypes] = useState<Set<"bug" | "feature">>(new Set());
  const [selectedBug, setSelectedBug] = useState<BugType | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [projectUsers, setProjectUsers] = useState<UserType[]>([]);
  const [allBugsData, setAllBugsData] = useState<BugItem[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");

  const { user } = useAuth();
  const userRole = user?.role;

  // Check if mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      // Auto-switch to list view on mobile
      if (window.innerWidth < 768) {
        setViewMode("list");
      } else {
        setViewMode("kanban");
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Load project users
  useEffect(() => {
    const loadProjectUsers = async () => {
      if (!projectId || !token || !userRole) return;
      try {
        const users = await fetchProjectUsers(token, projectId, userRole);
        setProjectUsers(users);
      } catch (err) {
        console.error("Failed to load project users:", err);
      }
    };

    loadProjectUsers();
  }, [token, projectId, userRole]);

  const handleCardClick = (bugId: string) => {
    const bugData = allBugsData.find((bug) => bug._id === bugId);
    if (bugData) {
      const formattedBug: BugType = {
        _id: bugData._id,
        title: bugData.title || "Untitled",
        description: bugData.description || "",
        status: bugData.status || "new",
        type: bugData.type === "feature" ? "feature" : "bug", // default bug
        priority:
          bugData.priority?.toLowerCase() === "low"
            ? "Low"
            : bugData.priority?.toLowerCase() === "medium"
            ? "Medium"
            : bugData.priority?.toLowerCase() === "high"
            ? "High"
            : undefined,
        deadline: bugData.deadline || undefined,
        screenshot: bugData.screenshot || undefined,
        creator: bugData.creator
          ? {
              _id: bugData.creator._id ?? "",
              fullName: bugData.creator.fullName ?? "Unknown",
              email: bugData.creator.email ?? "",
              role: undefined,
            }
          : undefined,
        developer: bugData.developer
          ? {
              _id: bugData.developer._id ?? "",
              fullName: bugData.developer.fullName ?? "Unknown",
              email: bugData.developer.email ?? "",
              role: undefined,
            }
          : null,
      };

      setSelectedBug(formattedBug);
      setIsDetailModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsDetailModalOpen(false);
    setSelectedBug(null);
  };

  const handleBugUpdate = async () => {
    await loadItems();
    handleCloseModal();
  };

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await fetchProjectBug(token, projectId);
      const itemArray = Array.isArray(data) ? data : data.bugs || [];

      setAllBugsData(itemArray);

      const mapped: KanbanItem[] = itemArray.map(
        (item: BugItem, idx: number) => {
          const itemType =
            item.type?.toLowerCase() === "feature" ? "feature" : "bug";

          return {
            Id: item._id || idx + 1,
            Status: mapStatusToKanban(item.status || "new", itemType),
            Title: item.title || "Untitled",
            Description: item.description || "",
            Priority: item.priority
              ? item.priority.charAt(0).toUpperCase() +
                item.priority.slice(1).toLowerCase()
              : "Medium",
            Developer: item.developer?.fullName || "Unassigned",
            Deadline: item.deadline
              ? new Date(item.deadline).toLocaleDateString()
              : "No deadline",
            Type: itemType,
            OriginalId: item._id,
            OriginalStatus: item.status || "new",
          };
        }
      );

      const types = new Set<"bug" | "feature">();
      mapped.forEach((item) => types.add(item.Type));
      setItemTypes(types);
      setItems(mapped);
    } catch (err) {
      console.error("Error fetching items:", err);
      notifyError("Failed to load items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, [projectId, token]);

  const isValidStatusTransition = (
    itemType: "bug" | "feature",
    newStatus: string
  ): boolean => {
    const allowedStatuses = STATUS_FLOW[itemType] || [];
    const apiStatus = mapKanbanToApiStatus(newStatus, itemType);
    return allowedStatuses.includes(apiStatus);
  };

  const onDragStop = async (args: DragEventArgs) => {
    const draggedCard = args.data?.[0] as KanbanItem;

    if (!draggedCard) {
      console.error("No dragged card data found", args);
      return;
    }

    const newKanbanStatus = draggedCard.Status;
    const itemType = draggedCard.Type;
    const originalId = draggedCard.OriginalId;

    const originalItem = items.find((item) => item.OriginalId === originalId);
    if (!originalItem) {
      console.error("Original item not found");
      return;
    }

    if (originalItem.Status === newKanbanStatus) {
      return;
    }

    if (!isValidStatusTransition(itemType, newKanbanStatus)) {
      notifyError(`Invalid status transition for ${itemType}`);
      args.cancel = true;
      return;
    }

    const newApiStatus = mapKanbanToApiStatus(newKanbanStatus, itemType);

    try {
      const response = await updateBugStatus(token, originalId, newApiStatus);

      setItems((prevItems) =>
        prevItems.map((item) =>
          item.OriginalId === originalId
            ? {
                ...item,
                Status: newKanbanStatus,
                OriginalStatus: newApiStatus,
              }
            : item
        )
      );

      notifySuccess(response.message || "Status updated successfully");
    } catch (error: any) {
      console.error("Failed to update status:", error);
      notifyError(error.message || "Failed to update status");
      args.cancel = true;
    }
  };

  const getColumns = () => {
    const hasFeatures = itemTypes.has("feature");
    const hasBugs = itemTypes.has("bug");

    const baseColumns = [
      <ColumnDirective key="new" headerText="New" keyField="New" />,
      <ColumnDirective key="started" headerText="Started" keyField="Started" />,
      <ColumnDirective
        key="in-progress"
        headerText="In Progress"
        keyField="InProgress"
      />,
    ];

    if (hasFeatures && hasBugs) {
      baseColumns.push(
        <ColumnDirective
          key="completed"
          headerText="Completed"
          keyField="Completed"
        />,
        <ColumnDirective
          key="resolved"
          headerText="Resolved"
          keyField="Resolved"
        />
      );
    } else if (hasFeatures) {
      baseColumns.push(
        <ColumnDirective
          key="completed"
          headerText="Completed"
          keyField="Completed"
        />
      );
    } else {
      baseColumns.push(
        <ColumnDirective
          key="resolved"
          headerText="Resolved"
          keyField="Resolved"
        />
      );
    }

    return baseColumns;
  };

  // Group items by status for list view
  const getItemsByStatus = () => {
    const grouped: { [key: string]: KanbanItem[] } = {};
    items.forEach((item) => {
      if (!grouped[item.Status]) {
        grouped[item.Status] = [];
      }
      grouped[item.Status].push(item);
    });
    return grouped;
  };

  const statusOrder = ["New", "Started", "InProgress", "Completed", "Resolved"];
  const statusLabels: { [key: string]: string } = {
    New: "New",
    Started: "Started",
    InProgress: "In Progress",
    Completed: "Completed",
    Resolved: "Resolved",
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="loading loading-spinner loading-lg"></div>
        <span className="ml-2">Loading kanban board...</span>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header - Responsive */}
      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 flex items-center gap-2 text-base-content">
              <LayoutDashboard className="w-5 h-5 sm:w-6 sm:h-6" />
              Project Board
            </h2>
            <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-base-content/70">
              <span className="flex items-center gap-1">
                <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" />
                Total: {items.length}
              </span>
              {itemTypes.has("bug") && (
                <span className="flex items-center gap-1">
                  <Bug className="w-3 h-3 sm:w-4 sm:h-4 text-error" />
                  Bugs: {items.filter((item) => item.Type === "bug").length}
                </span>
              )}
              {itemTypes.has("feature") && (
                <span className="flex items-center gap-1">
                  <Layers className="w-3 h-3 sm:w-4 sm:h-4 text-info" />
                  Features:{" "}
                  {items.filter((item) => item.Type === "feature").length}
                </span>
              )}
            </div>
          </div>

          {/* View Mode Toggle - Only show on larger screens */}
          <div className="hidden sm:flex items-center gap-2">
            <div className="btn-group flex gap-2">
              <button
                className={`btn btn-sm ${
                  viewMode === "kanban" ? "btn-active" : "btn-outline"
                }`}
                onClick={() => setViewMode("kanban")}
              >
                <Grid3X3 className="w-4 h-4" />
                <span className="hidden lg:inline">Kanban</span>
              </button>
              <button
                className={`btn btn-sm ${
                  viewMode === "list" ? "btn-active" : "btn-outline"
                }`}
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
                <span className="hidden lg:inline">List</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile List View */}
      {isMobile || viewMode === "list" ? (
        <div className="space-y-4">
          {statusOrder.map((status) => {
            const statusItems = getItemsByStatus()[status] || [];
            if (statusItems.length === 0) return null;

            return (
              <div
                key={status}
                className="bg-base-100 rounded-lg border border-base-300"
              >
                <div className="p-3 sm:p-4 border-b border-base-200">
                  <h3 className="font-semibold text-base-content flex items-center justify-between">
                    <span>{statusLabels[status]}</span>
                    <span className="badge badge-sm badge-outline">
                      {statusItems.length}
                    </span>
                  </h3>
                </div>
                <div className="p-2 sm:p-3 space-y-2 sm:space-y-3">
                  {statusItems.map((item) => (
                    <MobileCard
                      key={item.OriginalId}
                      data={item}
                      onCardClick={handleCardClick}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Desktop Kanban View */
        <div className="kanban-container">
          <style>{`
            .kanban-container {
              overflow-x: auto;
              min-height: 500px;
            }

            /* Responsive Kanban Styles */
            .e-kanban {
              min-width: 100%;
            }

            .e-kanban .e-kanban-table {
              min-width: 800px;
            }

            .e-card {
              margin-bottom: 8px !important;
              border-radius: 8px !important;
              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1) !important;
            }

            .e-card:hover {
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
              transform: translateY(-1px);
              transition: all 0.2s ease;
            }

            .e-kanban-column {
              min-width: 250px !important;
            }

            @media (max-width: 1024px) {
              .e-kanban-column {
                min-width: 200px !important;
              }
            }

            @media (max-width: 768px) {
              .kanban-container {
                display: none;
              }
            }
          `}</style>

          <KanbanComponent
            id="kanban"
            keyField="Status"
            dataSource={items}
            dragStop={onDragStop}
            cardSettings={{
              headerField: "Title",
              contentField: "Description",
              template: (data: KanbanItem) =>
                cardTemplate(data, handleCardClick),
            }}
            swimlaneSettings={{
              keyField: "Type",
              textField: "Type",
              showItemCount: true,
            }}
            allowDragAndDrop={true}
            allowKeyboard={true}
          >
            <ColumnsDirective>{getColumns()}</ColumnsDirective>
          </KanbanComponent>
        </div>
      )}

      {/* Bug Detail Modal */}
      {selectedBug && (
        <BugDetailModal
          bug={selectedBug}
          token={token}
          userRole={userRole}
          user={user}
          projectUsers={projectUsers}
          isOpen={isDetailModalOpen}
          onClose={handleCloseModal}
          onUpdate={handleBugUpdate}
        />
      )}
    </div>
  );
};

// Mobile Card Component
const MobileCard: React.FC<{
  data: KanbanItem;
  onCardClick: (bugId: string) => void;
}> = ({ data, onCardClick }) => {
  const typeClasses = {
    bug: "badge-error",
    feature: "badge-info",
  };

  const typeLower = data.Type?.toLowerCase() as keyof typeof typeClasses;
  const typeClass = typeClasses[typeLower] || "badge-neutral";

  return (
    <div
      className="bg-base-100 border border-base-300 rounded-lg p-3 hover:shadow-md transition-all duration-200 cursor-pointer active:scale-[0.98]"
      onClick={() => onCardClick(data.OriginalId)}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-semibold text-sm text-base-content line-clamp-2 flex-1">
          {data.Title}
        </h4>
        <div className={`badge badge-xs ${typeClass} gap-1 flex-shrink-0`}>
          {data.Type === "bug" ? (
            <Bug className="w-2.5 h-2.5" />
          ) : (
            <Sparkles className="w-2.5 h-2.5" />
          )}
          {data.Type}
        </div>
      </div>

      {/* Description */}
      {data.Description && (
        <p className="text-xs text-base-content/70 line-clamp-2 mb-3">
          {data.Description}
        </p>
      )}

      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span
          className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${getPriorityColor(
            data.Priority
          )}`}
        >
          {getPriorityIcon(data.Priority)}
          <span className="capitalize">{data.Priority}</span>
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-base-content/60 pt-2 border-t border-base-200">
        <span className="flex items-center gap-1 truncate flex-1 mr-2">
          <User className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{data.Developer}</span>
        </span>
        {data.Deadline !== "No deadline" && (
          <span className="flex items-center gap-1 flex-shrink-0">
            <Calendar className="w-3 h-3" />
            <span className="text-xs">{data.Deadline}</span>
          </span>
        )}
      </div>
    </div>
  );
};

// Desktop card template
function cardTemplate(data: KanbanItem, onCardClick: (bugId: string) => void) {
  const typeClasses = {
    bug: "badge-error",
    feature: "badge-info",
  };

  const typeLower = data.Type?.toLowerCase() as keyof typeof typeClasses;
  const typeClass = typeClasses[typeLower] || "badge-neutral";

  return (
    <div
      className="card bg-base-100 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer border border-base-300 hover:border-base-400 hover:scale-[1.02]"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onCardClick(data.OriginalId);
      }}
    >
      <div className="card-body p-3">
        <div className="flex items-start justify-between gap-2">
          <h4 className="card-title text-sm line-clamp-2 flex-1">
            {data.Title}
          </h4>
          <div className={`badge badge-sm ${typeClass} gap-1 flex-shrink-0`}>
            {data.Type === "bug" ? (
              <Bug className="w-3 h-3" />
            ) : (
              <Sparkles className="w-3 h-3" />
            )}
            {data.Type}
          </div>
        </div>

        {data.Description && (
          <p className="text-xs text-base-content/70 line-clamp-2 mt-1">
            {data.Description}
          </p>
        )}

        <div className="flex items-center gap-2 mt-2">
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${getPriorityColor(
              data.Priority
            )}`}
          >
            {getPriorityIcon(data.Priority)}
            <span className="capitalize">{data.Priority}</span>
          </span>
        </div>

        <div className="divider my-2"></div>
        <div className="flex items-center justify-between text-xs text-base-content/60">
          <span className="flex items-center gap-1 truncate flex-1 mr-2">
            <User className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{data.Developer}</span>
          </span>
          {data.Deadline !== "No deadline" && (
            <span className="flex items-center gap-1 flex-shrink-0">
              <Calendar className="w-3 h-3" />
              <span className="text-xs">{data.Deadline}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default KanbanBoard;
