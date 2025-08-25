import React from "react";
import {
  X,
  BugIcon,
  Clock,
  User as UserIcon,
  AlertCircle,
  CheckCircle2,
  PlayCircle,
  Calendar,
  Tag,
  Image as ImageIcon,
  Zap,
  Star,
  FileText,
  Users,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import AssignButton from "../DeveloperStuff/AssignButton";
import StatusUpdateButton from "../DeveloperStuff/StatusUpdateButton";
import type { Bug, User } from "../../interfaces";
import { IMAGE_UPLOAD_URL } from "../../constants/config";
import GeminiChat from "../AI/Gemini";

interface BugDetailModalProps {
  bug: Bug;
  token: string;
  userRole?: string;
  user?: any;
  projectUsers: User[];
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

const BugDetailModal: React.FC<BugDetailModalProps> = ({
  bug,
  token,
  userRole,
  user,
  projectUsers,
  isOpen,
  onClose,
  onUpdate,
}) => {
  if (!isOpen) return null;

  const getStatusConfig = (status: string) => {
    switch (status.toLowerCase()) {
      case "new":
      case "open":
        return {
          color: "bg-red-50 text-red-700 border-red-200",
          icon: <AlertCircle className="w-4 h-4" />,
          dotColor: "bg-red-500",
          bgGradient: "from-red-50 to-red-100",
        };
      case "started":
      case "in-progress":
        return {
          color: "bg-amber-50 text-amber-700 border-amber-200",
          icon: <PlayCircle className="w-4 h-4" />,
          dotColor: "bg-amber-500",
          bgGradient: "from-amber-50 to-amber-100",
        };
      case "completed":
      case "resolved":
        return {
          color: "bg-emerald-50 text-emerald-700 border-emerald-200",
          icon: <CheckCircle2 className="w-4 h-4" />,
          dotColor: "bg-emerald-500",
          bgGradient: "from-emerald-50 to-emerald-100",
        };
      default:
        return {
          color: "bg-slate-50 text-slate-700 border-slate-200",
          icon: <Clock className="w-4 h-4" />,
          dotColor: "bg-slate-500",
          bgGradient: "from-slate-50 to-slate-100",
        };
    }
  };

  const getPriorityConfig = (priority?: string) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return {
          color: "bg-red-50 text-red-700 border-red-200",
          dotColor: "bg-red-500",
          icon: <Zap className="w-3 h-3" />,
        };
      case "medium":
        return {
          color: "bg-orange-50 text-orange-700 border-orange-200",
          dotColor: "bg-orange-500",
          icon: <Star className="w-3 h-3" />,
        };
      case "low":
        return {
          color: "bg-green-50 text-green-700 border-green-200",
          dotColor: "bg-green-500",
          icon: <FileText className="w-3 h-3" />,
        };
      default:
        return {
          color: "bg-gray-50 text-gray-700 border-gray-200",
          dotColor: "bg-gray-400",
          icon: <FileText className="w-3 h-3" />,
        };
    }
  };

  const getTypeConfig = (type: string) => {
    return type?.toLowerCase() === "bug"
      ? {
          color: "bg-red-50 text-red-700 border-red-200",
          icon: <BugIcon className="w-4 h-4" />,
        }
      : {
          color: "bg-blue-50 text-blue-700 border-blue-200",
          icon: <Zap className="w-4 h-4" />,
        };
  };

  const statusConfig = getStatusConfig(bug.status);
  const priorityConfig = getPriorityConfig(bug.priority);
  const typeConfig = getTypeConfig(bug.type);
  const isOverdue = bug.deadline && new Date(bug.deadline) < new Date();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-base-100 rounded-2xl shadow-2xl flex flex-col">
        {/* Header with gradient background */}
        <div
          className={`bg-gradient-to-r ${statusConfig.bgGradient} px-6 py-5 border-b border-gray-200 rounded-t-2xl`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-4">
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${typeConfig.color} border`}>
                  {typeConfig.icon}
                </div>
                <div>
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border ${statusConfig.color}`}
                  >
                    {statusConfig.icon}
                    {bug.status}
                  </span>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                {bug.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/80 rounded-full transition-colors duration-200 ml-2 hover:cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          <div className="p-6 space-y-6">
            {/* Tags and Meta Info */}
            <div className="flex flex-wrap gap-3">
              {/* Type */}
              <span
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border ${typeConfig.color}`}
              >
                {typeConfig.icon}
                {bug.type}
              </span>

              {/* Priority */}
              {bug.priority && (
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border ${priorityConfig.color}`}
                >
                  {priorityConfig.icon}
                  {bug.priority} Priority
                </span>
              )}

              {/* Deadline */}
              {bug.deadline && (
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border ${
                    isOverdue
                      ? "bg-red-50 text-red-700 border-red-200 animate-pulse"
                      : "bg-gray-50 text-gray-700 border-gray-200"
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  Due: {new Date(bug.deadline).toLocaleDateString()}
                  {isOverdue && (
                    <span className="font-bold text-red-600">(OVERDUE)</span>
                  )}
                </span>
              )}
            </div>

            {/* Action Buttons */}
            {(userRole === "Developer" ||
              userRole === "QualityAssurance" ||
              userRole === "Manager") && (
              <div className=" bg-base-300 rounded-xl p-4">
                <h3 className="text-sm font-semibol mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Actions
                </h3>
                <div className="flex flex-wrap gap-3">
                  <AssignButton
                    token={token}
                    bugId={bug._id}
                    projectDevelopers={projectUsers}
                    onAssigned={onUpdate}
                    currentDeveloper={bug.developer || null}
                    disabled={!!bug.developer}
                  />
                  {user && bug.developer && bug.developer._id === user._id && (
                    <StatusUpdateButton
                      token={token}
                      bugId={bug._id}
                      currentStatus={bug.status}
                      role={userRole}
                      type={bug.type as "bug" | "feature"}
                      onStatusUpdated={onUpdate}
                    />
                  )}
                </div>
              </div>
            )}

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Description
              </h3>
              <div className="bg-base-300 rounded-xl p-4">
                <p className="text-content/70 leading-relaxed whitespace-pre-wrap">
                  {bug.description || "No description provided."}
                </p>
              </div>
            </div>

            {/* Screenshot */}
            {bug.screenshot && (
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5" />
                  Screenshot
                </h3>
                <div className="relative group">
                  <img
                    src={`${IMAGE_UPLOAD_URL}${bug.screenshot}`}
                    alt={bug.title}
                    className="w-full max-h-80 object-contain rounded-xl border border-gray-200 shadow-sm bg-gray-50"
                  />
                  <button
                    onClick={() =>
                      window.open(
                        `${IMAGE_UPLOAD_URL}${bug.screenshot}`,
                        "_blank"
                      )
                    }
                    className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-black/90 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* People Involved */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Creator */}
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <h3 className="text-sm font-semibold text-blue-900 mb-3 flex items-center gap-2">
                  <UserIcon className="w-4 h-4" />
                  Created By
                </h3>
                {bug.creator ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {bug.creator.fullName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium text-blue-900">
                        {bug.creator.fullName}
                      </p>
                      <p className="text-sm text-blue-700">
                        {bug.creator.email}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-blue-700">Unknown</p>
                )}
              </div>

              {/* Assigned Developer */}
              <div
                className={`rounded-xl p-4 border ${
                  bug.developer
                    ? "bg-green-50 border-green-200"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <h3
                  className={`text-sm font-semibold mb-3 flex items-center gap-2 ${
                    bug.developer ? "text-green-900" : "text-gray-700"
                  }`}
                >
                  <UserIcon className="w-4 h-4" />
                  Assigned To
                </h3>
                {bug.developer ? (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {bug.developer.fullName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium text-green-900">
                        {bug.developer.fullName}
                      </p>
                      <p className="text-sm text-green-700">
                        {bug.developer.email}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <UserIcon className="w-5 h-5 text-gray-500" />
                    </div>
                    <p className="text-gray-600 font-medium">Unassigned</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* AI Assistant Section */}
          <div className="px-6 pb-6">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              AI Assistant
            </h3>
            <GeminiChat
              projectId={
                typeof bug.project === "object" ? bug.project._id : bug.project
              }
              bug={bug}
              autofill={true}
            />
          </div>
        </div>

        {/* Footer */}
        {/* Footer (always visible) */}
        <div className="px-6 py-4 bg-base-300 border-t border-base-200 flex justify-between items-center rounded-b-2xl">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            <span>Last updated: {new Date().toLocaleDateString()}</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium border rounded-lg hover:bg-white hover:text-black hover:cursor-pointer transition-colors duration-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default BugDetailModal;
