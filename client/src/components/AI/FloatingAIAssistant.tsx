// --------------Latest One---------------
import { useState, useEffect, type ChangeEvent } from "react";
import {
  Sparkles,
  X,
  Maximize2,
  Minimize2,
  MessageSquare,
  Folder,
  BugIcon,
  Bot,
  Zap,
  ChevronDown,
  Settings,
  RefreshCw,
  Code,
  Brain,
} from "lucide-react";
import GeminiChat from "./Gemini";
import { useAuth } from "../../context/AuthContext";
import { fetchProjects } from "../../api/Manager/Project/NewProjects/fetchAllProjects";
import { fetchDeveloperProjects } from "../../api/Developer/fetchDeveloperProjects";
import { fetchQAProjects } from "../../api/QA/fetchQAProjects";
import { fetchProjectBug } from "../../api/QA/fetchProjectBug";
import type { Bug, Project } from "../../interfaces";

const FloatingAIAssistant = () => {
  const { user, token } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isContextCollapsed, setIsContextCollapsed] = useState(false);

  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [bugs, setBugs] = useState<Bug[]>([]);
  const [selectedBug, setSelectedBug] = useState<Bug | null>(null);

  const [projectsLoading, setProjectsLoading] = useState(false);
  const [bugsLoading, setBugsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Fetch projects based on role
  useEffect(() => {
    if (!token || !isOpen) return;

    const fetchUserProjects = async () => {
      setProjectsLoading(true);
      try {
        let projectsData: Project[] = [];
        if (user?.role === "Manager") {
          projectsData = await fetchProjects(token);
        } else if (user?.role === "Developer") {
          const data = await fetchDeveloperProjects(token);
          projectsData = data.projects || [];
        } else if (user?.role === "QualityAssurance") {
          projectsData = await fetchQAProjects(token);
        }
        setProjects(projectsData);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchUserProjects();
  }, [token, user?.role, isOpen]);

  // Fetch bugs when a project is selected
  useEffect(() => {
    if (!selectedProject || !token) {
      setBugs([]);
      setSelectedBug(null);
      return;
    }

    const fetchBugs = async () => {
      setBugsLoading(true);
      try {
        const bugsData = await fetchProjectBug(token, selectedProject._id);
        setBugs(bugsData || []);
      } catch (error) {
        console.error("Failed to fetch bugs:", error);
      } finally {
        setBugsLoading(false);
      }
    };

    fetchBugs();
  }, [selectedProject, token]);

  const handleProjectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const projectId = e.target.value;
    const project = projects.find((p) => p._id === projectId) || null;
    setSelectedProject(project);
    setSelectedBug(null);
  };

  const handleBugChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const bugId = e.target.value;
    const bug = bugs.find((b) => b._id === bugId) || null;
    setSelectedBug(bug);
  };

  const handleToggleOpen = () => {
    setIsAnimating(true);
    setIsOpen(!isOpen);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const refreshData = () => {
    if (selectedProject) {
      const fetchBugs = async () => {
        setBugsLoading(true);
        try {
          const bugsData = await fetchProjectBug(token!, selectedProject._id);
          setBugs(bugsData || []);
        } catch (error) {
          console.error("Failed to refresh bugs:", error);
        } finally {
          setBugsLoading(false);
        }
      };
      fetchBugs();
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div
          className={`bg-gradient-to-br from-base-100 via-base-100 to-base-200 rounded-2xl shadow-2xl border border-base-300/50 mb-4 transition-all duration-500 ease-out backdrop-blur-sm ${
            isMinimized
              ? "w-80 h-20 hover:shadow-lg"
              : "w-[500px] h-[750px] max-h-[85vh] hover:shadow-3xl"
          } ${isAnimating ? "scale-95" : "scale-100"}`}
          style={{
            maxWidth: "calc(100vw - 3rem)",
            background: isMinimized
              ? undefined
              : "linear-gradient(135deg, hsl(var(--b1)) 0%, hsl(var(--b2)) 50%, hsl(var(--b3)) 100%)",
          }}
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-primary via-primary to-accent text-primary-content p-4 rounded-t-2xl overflow-hidden flex-shrink-0">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)]"></div>
            </div>

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex-shrink-0">
                  <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur opacity-70 animate-pulse"></div>
                  <div className="relative bg-primary-content/20 p-2 rounded-full">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-lg truncate">AI Assistant</h3>
                  <p className="text-xs text-primary-content/80 font-medium truncate">
                    {user?.role} • BugTracker AI
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="dropdown dropdown-end">
                  <button
                    tabIndex={0}
                    className="btn btn-ghost btn-xs text-primary-content hover:bg-primary-focus/30"
                    onClick={() => setShowSettings(!showSettings)}
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                  {showSettings && (
                    <ul className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-box w-40 border border-base-300 absolute right-0 top-full mt-1 z-50">
                      <li>
                        <button
                          onClick={() => {
                            refreshData();
                            setShowSettings(false);
                          }}
                          className="text-sm gap-2"
                        >
                          <RefreshCw className="w-4 h-4" />
                          Refresh
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => setShowSettings(false)}
                          className="text-sm gap-2"
                        >
                          <Brain className="w-4 h-4" />
                          AI Settings
                        </button>
                      </li>
                    </ul>
                  )}
                </div>

                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="btn btn-ghost btn-xs text-primary-content hover:bg-primary-focus/30 transition-colors"
                >
                  {isMinimized ? (
                    <Maximize2 className="w-4 h-4" />
                  ) : (
                    <Minimize2 className="w-4 h-4" />
                  )}
                </button>

                <button
                  onClick={handleToggleOpen}
                  className="btn btn-ghost btn-xs text-primary-content hover:bg-error/20 hover:text-error transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          {!isMinimized && (
            <div className="flex flex-col h-[calc(100%-80px)] min-h-0">
              {/* Context Selection - Collapsible */}
              <div
                className={`border-b border-base-300/50 bg-base-300 flex-shrink-0 transition-all duration-300 ${
                  isContextCollapsed ? "pb-2" : "pb-4"
                }`}
              >
                <div className="p-4 pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Code className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-base-content/80">
                        Context
                      </span>
                      {(selectedProject || selectedBug) && (
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                          <span className="text-xs text-success font-medium">
                            Active
                          </span>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => setIsContextCollapsed(!isContextCollapsed)}
                      className="btn btn-ghost btn-xs text-base-content/60 hover:text-base-content"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isContextCollapsed ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {!isContextCollapsed && (
                  <div className="px-4 space-y-3 animate-in slide-in-from-top-2 duration-300">
                    {/* Project Selection */}
                    <div className="form-control">
                      <label className="label py-1">
                        <span className="label-text text-xs font-medium flex items-center gap-2">
                          <Folder className="w-3 h-3" />
                          Project
                        </span>
                        {projectsLoading && (
                          <span className="loading loading-spinner loading-xs"></span>
                        )}
                      </label>
                      <div className="relative">
                        <select
                          className="select select-sm select-bordered w-full bg-base-100 focus:border-primary focus:outline-none transition-colors"
                          onChange={handleProjectChange}
                          value={selectedProject?._id || ""}
                          disabled={projectsLoading}
                        >
                          <option value="">Choose project...</option>
                          {projects.map((project) => (
                            <option key={project._id} value={project._id}>
                              {project.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-base-content/60 pointer-events-none" />
                      </div>
                    </div>

                    {/* Bug Selection */}
                    {selectedProject && (
                      <div className="form-control animate-in slide-in-from-top-2 duration-300">
                        <label className="label py-1">
                          <span className="label-text text-xs font-medium flex items-center gap-2">
                            <BugIcon className="w-3 h-3 text-error" />
                            Issue ({bugs.length})
                          </span>
                          {bugsLoading && (
                            <span className="loading loading-spinner loading-xs"></span>
                          )}
                        </label>
                        <div className="relative">
                          <select
                            className="select select-sm select-bordered w-full bg-base-100 focus:border-primary focus:outline-none transition-colors"
                            onChange={handleBugChange}
                            value={selectedBug?._id || ""}
                            disabled={bugsLoading || bugs.length === 0}
                          >
                            <option value="">Choose issue...</option>
                            {bugs.map((bug) => (
                              <option key={bug._id} value={bug._id}>
                                {bug.title} • {bug.type}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-base-content/60 pointer-events-none" />
                        </div>
                      </div>
                    )}

                    {/* Context Info */}
                    {selectedProject && (
                      <div className="bg-primary/5 border border-primary/20 rounded-lg p-2 animate-in fade-in duration-300">
                        <div className="flex items-start gap-2">
                          <div className="p-1.5 bg-primary/10 rounded-lg flex-shrink-0">
                            <Sparkles className="w-3 h-3 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-sm text-base-content truncate">
                              {selectedProject.name}
                            </h4>
                            <p className="text-xs text-base-content/70 mt-0.5 truncate">
                              {selectedBug
                                ? `Focus: ${selectedBug.title}`
                                : "Project context loaded"}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Collapsed Context Summary */}
                {isContextCollapsed && selectedProject && (
                  <div className="px-4 pb-2">
                    <div className="flex items-center gap-2 text-xs text-base-content/70">
                      <Folder className="w-3 h-3" />
                      <span className="truncate">{selectedProject.name}</span>
                      {selectedBug && (
                        <>
                          <span>•</span>
                          <BugIcon className="w-3 h-3 text-error" />
                          <span className="truncate">{selectedBug.title}</span>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Interface */}
              <div className="flex-1 min-h-0 overflow-hidden bg-gradient-to-b from-transparent to-base-50/30">
                <div className="h-full overflow-hidden">
                  <GeminiChat
                    projectId={selectedProject?._id}
                    bug={selectedBug || undefined}
                    autofill={!!selectedBug}
                    isGlobal={true}
                    projectContext={
                      selectedProject
                        ? {
                            id: selectedProject._id,
                            name: selectedProject.name,
                            description: selectedProject.description || "",
                          }
                        : null
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* Minimized View */}
          {isMinimized && (
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="relative flex-shrink-0">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-full blur opacity-50 animate-pulse"></div>
                  <div className="relative bg-primary/20 p-1.5 rounded-full">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-base-content truncate">
                    Bug Tracker AI
                  </p>
                  <p className="text-xs text-base-content/60 truncate">
                    {selectedProject ? selectedProject.name : "Ready to help"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                {selectedProject && (
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Button */}
      {!isOpen && (
        <div className="relative group">
          {/* Glow effect */}
          <div className="absolute -inset-2 bg-gradient-to-r from-primary via-accent to-secondary rounded-full blur-md opacity-30 group-hover:opacity-50 animate-pulse transition-opacity duration-300"></div>

          {/* Main button */}
          <button
            onClick={handleToggleOpen}
            className="relative bg-gradient-to-br from-primary via-primary to-accent text-primary-content rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 hover:cursor-pointer active:scale-95 group"
            aria-label="AI Assistant"
          >
            {/* Button background pattern */}
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2)_0%,transparent_70%)]"></div>

            {/* Icon with animation */}
            <div className="relative">
              <MessageSquare className="w-7 h-7 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />

              {/* Sparkle effect */}
              <div className="absolute -top-1 -right-1 w-3 h-3">
                <Zap className="w-3 h-3 text-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
              </div>
            </div>
          </button>

          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-none">
            <div className="bg-base-100 text-base-content px-3 py-2 rounded-lg shadow-lg border border-base-300 whitespace-nowrap text-sm font-medium">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-primary" />
                Bug Tracker AI
              </div>
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-base-100"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FloatingAIAssistant;

// --------------Old One---------------
// import { useState, useEffect, type ChangeEvent } from "react";
// import {
//   Sparkles,
//   X,
//   Maximize2,
//   Minimize2,
//   MessageSquare,
//   Folder,
//   BugIcon,
// } from "lucide-react";
// import GeminiChat from "./Gemini";
// import { useAuth } from "../../context/AuthContext";
// import { fetchProjects } from "../../api/Manager/Project/NewProjects/fetchAllProjects";
// import { fetchDeveloperProjects } from "../../api/Developer/fetchDeveloperProjects";
// import { fetchQAProjects } from "../../api/QA/fetchQAProjects";
// import { fetchProjectBug } from "../../api/QA/fetchProjectBug";
// import type { Bug, Project } from "../../interfaces";

// const FloatingAIAssistant = () => {
//   const { user, token } = useAuth();

//   const [isOpen, setIsOpen] = useState(false);
//   const [isMinimized, setIsMinimized] = useState(false);

//   const [projects, setProjects] = useState<Project[]>([]);
//   const [selectedProject, setSelectedProject] = useState<Project | null>(null);

//   const [bugs, setBugs] = useState<Bug[]>([]);
//   const [selectedBug, setSelectedBug] = useState<Bug | null>(null);

//   const [projectsLoading, setProjectsLoading] = useState(false);
//   const [bugsLoading, setBugsLoading] = useState(false);

//   // Fetch projects based on role
//   useEffect(() => {
//     if (!token || !isOpen) return;

//     const fetchUserProjects = async () => {
//       setProjectsLoading(true);
//       try {
//         let projectsData: Project[] = [];
//         if (user?.role === "Manager") {
//           projectsData = await fetchProjects(token);
//         } else if (user?.role === "Developer") {
//           const data = await fetchDeveloperProjects(token);
//           projectsData = data.projects || [];
//         } else if (user?.role === "QualityAssurance") {
//           projectsData = await fetchQAProjects(token);
//         }
//         setProjects(projectsData);
//       } catch (error) {
//         console.error("Failed to fetch projects:", error);
//       } finally {
//         setProjectsLoading(false);
//       }
//     };

//     fetchUserProjects();
//   }, [token, user?.role, isOpen]);

//   // Fetch bugs when a project is selected
//   useEffect(() => {
//     if (!selectedProject || !token) {
//       setBugs([]);
//       setSelectedBug(null);
//       return;
//     }

//     const fetchBugs = async () => {
//       setBugsLoading(true);
//       try {
//         const bugsData = await fetchProjectBug(token, selectedProject._id);
//         setBugs(bugsData || []);
//       } catch (error) {
//         console.error("Failed to fetch bugs:", error);
//       } finally {
//         setBugsLoading(false);
//       }
//     };

//     fetchBugs();
//   }, [selectedProject, token]);

//   const handleProjectChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const projectId = e.target.value;
//     const project = projects.find((p) => p._id === projectId) || null;
//     setSelectedProject(project);
//     setSelectedBug(null);
//   };

//   const handleBugChange = (e: ChangeEvent<HTMLSelectElement>) => {
//     const bugId = e.target.value;
//     const bug = bugs.find((b) => b._id === bugId) || null;
//     setSelectedBug(bug);
//   };

//   return (
//     <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
//       {/* Chat Window */}
//       {isOpen && (
//         <div
//           className={`bg-base-100 rounded-lg shadow-xl border border-base-300 mb-3 transition-all duration-300 ease-in-out overflow-hidden ${
//             isMinimized ? "w-72 h-16" : "w-96 h-[500px] max-h-[80vh]"
//           }`}
//         >
//           {/* Header */}
//           <div className="bg-primary text-primary-content p-3 flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <Sparkles className="w-5 h-5" />
//               <h3 className="font-semibold">BugTracker Assistant</h3>
//             </div>
//             <div className="flex items-center gap-2">
//               <button
//                 onClick={() => setIsMinimized(!isMinimized)}
//                 className="p-1 hover:bg-primary-focus rounded-md"
//               >
//                 {isMinimized ? (
//                   <Maximize2 className="w-4 h-4" />
//                 ) : (
//                   <Minimize2 className="w-4 h-4" />
//                 )}
//               </button>
//               <button
//                 onClick={() => setIsOpen(false)}
//                 className="p-1 hover:bg-primary-focus rounded-md"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>
//           </div>

//           {/* Content */}
//           {!isMinimized && (
//             <div className="flex flex-col h-[calc(100%-56px)]">
//               {/* Context Selection */}
//               <div className="p-3 border-b border-base-200 space-y-2">
//                 <div className="flex items-center gap-2">
//                   <Folder className="w-4 h-4 text-primary" />
//                   <select
//                     className="select select-sm select-bordered w-full"
//                     onChange={handleProjectChange}
//                     value={selectedProject?._id || ""}
//                     disabled={projectsLoading}
//                   >
//                     <option value="">Select a project</option>
//                     {projects.map((project) => (
//                       <option key={project._id} value={project._id}>
//                         {project.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {selectedProject && (
//                   <div className="flex items-center gap-2">
//                     <BugIcon className="w-4 h-4 text-red-500" />
//                     <select
//                       className="select select-sm select-bordered w-full"
//                       onChange={handleBugChange}
//                       value={selectedBug?._id || ""}
//                       disabled={bugsLoading || bugs.length === 0}
//                     >
//                       <option value="">Select a bug/feature</option>
//                       {bugs.map((bug) => (
//                         <option key={bug._id} value={bug._id}>
//                           {bug.title} ({bug.type})
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 )}

//                 {(projectsLoading || bugsLoading) && (
//                   <div className="flex justify-center">
//                     <div className="loading loading-spinner loading-sm text-primary"></div>
//                   </div>
//                 )}
//               </div>

//               {/* Chat Interface */}
//               <div className="p-3 flex-1 overflow-hidden">
//                 <GeminiChat
//                   projectId={selectedProject?._id}
//                   bug={selectedBug || undefined}
//                   autofill={!!selectedBug}
//                   isGlobal={true}
//                   projectContext={
//                     selectedProject
//                       ? {
//                           id: selectedProject._id,
//                           name: selectedProject.name,
//                           description: selectedProject.description || "",
//                         }
//                       : null
//                   }
//                 />
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Floating Button */}
//       {!isOpen && (
//         <button
//           onClick={() => setIsOpen(true)}
//           className="bg-primary text-primary-content rounded-full p-3 shadow-lg hover:bg-primary-focus transition-colors"
//           aria-label="Open AI Assistant"
//         >
//           <MessageSquare className="w-6 h-6" />
//         </button>
//       )}
//     </div>
//   );
// };

// export default FloatingAIAssistant;
