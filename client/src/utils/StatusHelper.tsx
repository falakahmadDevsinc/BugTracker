import {
  Clock,
  Check,
  AlertCircle,
  Plus,
  Ticket,
  Filter,
  Play,
  Sparkles,
  ArrowDown,
  Flag,
  AlertTriangle,
} from "lucide-react";

// --- STATUS HELPERS --- //
export const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
      return "bg-green-100 text-green-800";
    case "completed":
      return "bg-blue-100 text-blue-800";
    case "resolved":
      return "bg-purple-100 text-purple-800";
    case "on-hold":
      return "bg-yellow-100 text-yellow-800";
    case "new":
      return "bg-gray-200 text-gray-900";
    case "started":
      return "bg-indigo-100 text-indigo-800";
    case "in-progress":
      return "bg-pink-100 text-pink-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export const getStatusIcon = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
      return <Clock className="w-3 h-3" />;
    case "completed":
    case "resolved":
      return <Check className="w-3 h-3" />;
    case "started":
      return <Play className="w-3 h-3" />;
    case "new":
      return <Sparkles className="w-3 h-3" />;
    case "on-hold":
      return <AlertCircle className="w-3 h-3" />;
    case "in-progress":
      return <Clock className="w-3 h-3" />;
    default:
      return <Clock className="w-3 h-3" />;
  }
};

// Status flow configuration
export const STATUS_FLOW: Record<"feature" | "bug", string[]> = {
  feature: ["new", "started", "in-progress", "completed"],
  bug: ["new", "started", "in-progress", "resolved"],
};

// --- KANBAN MAPPINGS --- //
export function mapStatusToKanban(
  apiStatus: string,
  itemType: "bug" | "feature"
): string {
  const status = apiStatus.toLowerCase();

  switch (status) {
    case "new":
      return "New";
    case "started":
      return "Started";
    case "in-progress":
    case "in progress":
      return "InProgress";
    case "completed":
      return itemType === "feature" ? "Completed" : "Resolved";
    case "resolved":
      return "Resolved";
    default:
      return "New";
  }
}

export function mapKanbanToApiStatus(
  kanbanStatus: string,
  itemType: "bug" | "feature"
): string {
  switch (kanbanStatus) {
    case "New":
      return "new";
    case "Started":
      return "started";
    case "InProgress":
      return "in-progress";
    case "Completed":
      return "completed";
    case "Resolved":
      return "resolved";
    default:
      return "new";
  }
}

// --- PRIORITY HELPERS --- //
export const getPriorityColor = (priority: "Low" | "Medium" | "High") => {
  switch (priority) {
    case "Low":
      return "bg-green-100 text-green-900 font-medium";
    case "Medium":
      return "bg-yellow-100 text-yellow-900 font-medium";
    case "High":
      return "bg-red-200 text-red-900 font-medium";
    default:
      return "bg-gray-100 text-gray-900 font-medium";
  }
};

export const getPriorityIcon = (priority: string) => {
  switch (priority.toLowerCase()) {
    case "low":
      return <ArrowDown className="w-3 h-3 text-green-600" />;
    case "medium":
      return <Flag className="w-3 h-3 text-yellow-600" />;
    case "high":
      return <AlertTriangle className="w-3 h-3 text-red-600" />;
    default:
      return <Flag className="w-3 h-3 text-gray-500" />;
  }
};

// --- TYPE HELPERS --- //
export const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "feature":
      return <Plus className="w-5 h-5 text-blue-500" />;
    case "bug":
      return <Ticket className="w-5 h-5 text-red-500" />;
    default:
      return <Filter className="w-5 h-5 text-gray-400" />;
  }
};
