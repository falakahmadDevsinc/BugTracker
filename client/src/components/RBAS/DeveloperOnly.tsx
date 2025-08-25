import React from "react";
import { useAuth } from "../../context/AuthContext";
import DeveloperProjects from "../DeveloperStuff/DeveloperTable";

const DeveloperOnly: React.FC = () => {
  const { token } = useAuth();

  if (!token) return <div>Please login to access Developer Dashboard</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-primary">
        Developer Dashboard
      </h1>
      <DeveloperProjects token={token} />
    </div>
  );
};

export default DeveloperOnly;
