import React from "react";
import ProjectList from "../../QAStuff/ProjectList";
import DeveloperProjects from "../../DeveloperStuff/DeveloperTable";
import ManagerProjectsTable from "../../ManagerStuff/ProjectsTable";

interface ProjectsTabWrapperProps {
  token: string;
  role: "Manager" | "Developer" | "QualityAssurance";
  onSelectProject?: (project: any) => void;
}

const ProjectsTabWrapper: React.FC<ProjectsTabWrapperProps> = ({
  token,
  role,
  onSelectProject,
}) => {
  switch (role) {
    case "QualityAssurance":
      return <ProjectList token={token} onSelectProject={onSelectProject!} />;
    case "Developer":
      return <DeveloperProjects token={token} />;
    case "Manager":
      return <ManagerProjectsTable token={token} />;
    default:
      return (
        <div className="p-4 text-red-500">
          No projects available for your role
        </div>
      );
  }
};

export default ProjectsTabWrapper;
