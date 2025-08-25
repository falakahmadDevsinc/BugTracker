import { useEffect, useState } from "react";
import ProjectList from "../ManagerStuff/ProjectListMain/ProjectList";
import ProjectFilter from "../ManagerStuff/ProjectFilter";
import { fetchProjects } from "../../api/Manager/Project/NewProjects/fetchAllProjects";
import { handleError } from "../../utils/handleError";
import type { ManagerProject } from "../../interfaces";

export const ManagerOnly = () => {
  const [projects, setProjects] = useState<ManagerProject[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<ManagerProject[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const token = localStorage.getItem("token") || "";

  useEffect(() => {
    if (!token) {
      setError("Authentication token not found");
      setLoading(false);
      return;
    }

    const loadProjects = async () => {
      setLoading(true);
      try {
        const data = await fetchProjects(token);
        const projectArray = Array.isArray(data) ? data : [];
        setProjects(projectArray);
        setFilteredProjects(projectArray); // initialize filtered list
        setError("");
      } catch (err) {
        setError(handleError(err));
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, [token]);

  // Handle filter updates from ProjectFilter component
  const handleFilter = (filtered: ManagerProject[]) => {
    setFilteredProjects(filtered);
  };

  return (
    <>
      {/* Loading */}
      {loading && (
        <div className="flex justify-center items-center py-10">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}
      {/* Error */}
      {!loading && error && (
        <div className="alert alert-error shadow-lg mb-6">
          <span>{error}</span>
        </div>
      )}
      {/* Project Filter */}
      {!loading && projects.length > 0 && (
        <ProjectFilter projects={projects} onFilter={handleFilter} />
      )}
      {/* Project List */}
      {!loading && filteredProjects.length > 0 && (
        <ProjectList
          projects={filteredProjects}
          token={token}
          setProjects={setProjects} // ProjectList edits will update main projects array
        />
      )}

      {/* Empty state */}
      {!loading &&
        filteredProjects.length === 0 &&
        !error &&
        !showCreateForm && (
          <div className="alert alert-info shadow-lg mt-3">
            <span>
              {projects.length === 0
                ? "No projects found. Create one to get started!"
                : "No projects match your search/filter criteria."}
            </span>
          </div>
        )}
    </>
  );
};
