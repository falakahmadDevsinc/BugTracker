import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import type { ProjectFilterProps } from "../../interfaces";

const ProjectFilter: React.FC<ProjectFilterProps> = ({
  projects,
  onFilter,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "completed" | "on-hold"
  >("all");

  useEffect(() => {
    let filtered = projects;

    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (project) =>
          project.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          project.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((project) => project.status === statusFilter);
    }

    onFilter(filtered);
  }, [searchTerm, statusFilter, projects, onFilter]);

  return (
    <div className="bg-base-200 rounded-lg border border-base-300 p-4 mb-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 flex-nowrap">
        <div className="flex items-center gap-3 w-full sm:flex-1">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/50" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input input-bordered w-94 pl-6 text-sm"
            />
          </div>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <p className="text-sm font-medium whitespace-nowrap">Status:</p>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="select select-bordered select-sm text-sm"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="on-hold">On-Hold</option>
          </select>
          <span className="text-sm text-base-content/70 whitespace-nowrap">
            {projects.length} project{projects.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectFilter;
