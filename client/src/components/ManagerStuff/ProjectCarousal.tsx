import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ManagerProject } from "../../interfaces";
import ProjectCard from "./ProjectListMain/ProjectCard";

interface ProjectCarouselProps {
  projects: ManagerProject[];
  editingProjectId: string | null;
  editFormData: any;
  startEditing: (project: ManagerProject) => void;
  cancelEditing: () => void;
  submitEdit: (projectId: string) => void;
  openManageTeam: (project: ManagerProject) => void;
  setProjectToDelete: (project: ManagerProject) => void;
}

const ProjectCarousel: React.FC<ProjectCarouselProps> = ({
  projects,
  editingProjectId,
  editFormData,
  startEditing,
  cancelEditing,
  submitEdit,
  openManageTeam,
  setProjectToDelete,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  // Each card width (including gap)
  const cardWidth = 320 + 16; // card width + gap (16px)

  const scrollLeft = () => {
    carouselRef.current?.scrollBy({ left: -cardWidth, behavior: "smooth" });
  };

  const scrollRight = () => {
    carouselRef.current?.scrollBy({ left: cardWidth, behavior: "smooth" });
  };

  return (
    <div className="relative w-full">
      <div
        ref={carouselRef}
        className="flex gap-4 overflow-hidden scroll-smooth" // allow horizontal scrolling
      >
        {projects.map((project) => (
          <div key={project._id} className="flex-none w-[400px]">
            <ProjectCard
              project={project}
              editingProjectId={editingProjectId}
              editFormData={editFormData}
              startEditing={startEditing}
              cancelEditing={cancelEditing}
              submitEdit={submitEdit}
              openManageTeam={openManageTeam}
              setProjectToDelete={setProjectToDelete}
            />
          </div>
        ))}
      </div>
      {/* Arrows */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow hover:bg-gray-100"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow hover:bg-gray-100"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};

export default ProjectCarousel;
