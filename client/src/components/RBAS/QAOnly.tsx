import React, { useState } from "react";
import ProjectList from "../QAStuff/ProjectList";
import { useAuth } from "../../context/AuthContext";

interface Project {
  _id: string;
  name: string;
  description?: string;
  members?: any[];
}

const QAHome: React.FC = () => {
  const { token } = useAuth();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  if (!token) return <div>Please login to access QA Dashboard</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-primary">QA Dashboard</h1>
      <ProjectList token={token} onSelectProject={setSelectedProject} />
    </div>
  );
};

export default QAHome;
