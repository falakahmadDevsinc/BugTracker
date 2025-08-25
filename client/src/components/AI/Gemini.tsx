import { useState, useEffect, type FormEvent } from "react";
import { Sparkles, BugIcon, Zap } from "lucide-react";
import type { Bug } from "../../interfaces";
import { generateGeminiResponse } from "../../api/AI/AiResponses";
import { LoadingButton } from "../UI/LoadingButton";

interface GeminiChatProps {
  projectId?: string;
  bug?: Bug | null;
  autofill?: boolean;
  isGlobal?: boolean;
  projectContext?: {
    id: string;
    name: string;
    description: string;
  } | null;
}

const GeminiChat: React.FC<GeminiChatProps> = ({
  projectId,
  bug,
  autofill = false,
  isGlobal = false,
  projectContext = null,
}) => {
  const [userMessage, setUserMessage] = useState<string>("");
  const [type, setType] = useState<"bug" | "feature">("bug");
  const [bugDetails, setBugDetails] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [aiResponse, setAiResponse] = useState<string>("");

  // Autofill bug details and suggested question
  useEffect(() => {
    if (bug && autofill) {
      setType(bug.type as "bug" | "feature");

      const details = `
Title: ${bug.title}
Status: ${bug.status}
Priority: ${bug.priority || "Not specified"}
Description: ${bug.description || "No description provided"}
Deadline: ${
        bug.deadline
          ? new Date(bug.deadline).toLocaleDateString()
          : "No deadline"
      }
Created by: ${bug.creator?.fullName || "Unknown"}
Assigned to: ${bug.developer?.fullName || "Unassigned"}
      `.trim();

      setBugDetails(details);

      if (bug.type === "bug") {
        if (bug.status === "new" || bug.status === "open") {
          setUserMessage(
            "What could be causing this bug and how can I debug it?"
          );
        } else if (bug.status === "in-progress" || bug.status === "started") {
          setUserMessage(
            "What are best practices for fixing this type of bug?"
          );
        }
      } else {
        setUserMessage(
          "Can you help me understand implementation approaches for this feature?"
        );
      }
    }
  }, [bug, autofill]);

  useEffect(() => {
    if (isGlobal && projectContext && !bug) {
      // If we have project context but no bug, set up project context
      const projectInfo = `
Project: ${projectContext.name}
Description: ${projectContext.description || "No description provided"}
      `.trim();

      setBugDetails(projectInfo);
      setUserMessage("How can I improve this project?");
    }
  }, [isGlobal, projectContext, bug]);

  // Submit message to Gemini API
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!userMessage) return;

    setLoading(true);
    setAiResponse("");

    try {
      const text = await generateGeminiResponse({
        userMessage,
        projectId,
        type,
        bugDetails,
        bugId: bug?._id,
        bugTitle: bug?.title,
        bugStatus: bug?.status,
        isGlobal,
        projectContext: projectContext || undefined,
      });
      setAiResponse(text);
    } catch (error) {
      console.error("Error generating AI response:", error);
      setAiResponse("Failed to get AI response.");
    } finally {
      setLoading(false);
    }
  };

  const typeButtons = [
    {
      label: "Bug",
      value: "bug",
      icon: BugIcon,
      activeColor: "bg-red-100 text-red-800",
    },
    {
      label: "Feature",
      value: "feature",
      icon: Zap,
      activeColor: "bg-blue-100 text-blue-800",
    },
  ] as const;

  return (
    <div
      className={`h-full flex flex-col ${
        isGlobal ? "" : "bg-base-200 rounded-xl border border-base-300"
      }`}
    >
      {/* Single scrollable container for all content */}
      <div className="h-full overflow-y-auto p-4">
        {/* Header - only show if not in global mode */}
        {!isGlobal && (
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            <h3 className="font-semibold">AI Assistant</h3>
            {bug && (
              <span className="text-xs bg-base-300 px-2 py-1 rounded-full">
                Using context from current {bug.type}
              </span>
            )}
          </div>
        )}

        {/* Context indicator for global mode */}
        {isGlobal && (projectContext || bug) && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1 text-xs">
              {projectContext && (
                <span className="badge badge-primary badge-sm">
                  Project: {projectContext.name}
                </span>
              )}
              {bug && (
                <span
                  className={`badge badge-sm ${
                    bug.type === "bug" ? "badge-error" : "badge-info"
                  }`}
                >
                  {bug.type}: {bug.title}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex p-1 bg-base-300 rounded-lg">
              {typeButtons.map(({ label, value, icon: Icon, activeColor }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setType(value)}
                  className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 text-sm hover:cursor-pointer ${
                    type === value
                      ? activeColor
                      : "text-base-content/70 hover:bg-base-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {bugDetails && (
            <div className="bg-base-100 rounded-lg p-3 text-sm">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium text-xs uppercase text-base-content/60">
                  Context
                </h4>
                <button
                  type="button"
                  onClick={() => setBugDetails("")}
                  className="text-xs text-base-content/60 hover:text-base-content"
                >
                  Clear
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-xs text-base-content/80 max-h-32 overflow-y-auto">
                {bugDetails}
              </pre>
            </div>
          )}

          <div>
            <textarea
              value={userMessage}
              onChange={(e) => setUserMessage(e.target.value)}
              className="w-full p-3 border rounded-lg bg-base-100 text-base-content min-h-[100px] resize-none"
              placeholder="Ask about this bug/feature..."
              required
            />
          </div>

          <div className="flex justify-end">
            <LoadingButton
              type="submit"
              loading={loading}
              className="px-4 py-2 !w-auto rounded-lg text-primary flex items-center gap-2 bg-base-300 hover:bg-primary/90 disabled:cursor-not-allowed"
            >
              {loading ? (
                "Generating..."
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate
                </>
              )}
            </LoadingButton>
          </div>
        </form>

        {/* AI Response */}
        {aiResponse && (
          <div className="mt-4 bg-base-200 border border-primary/20 rounded-lg p-4">
            <h3 className="font-medium mb-2 text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              AI Response
            </h3>
            <div className="prose prose-sm max-w-none text-base-content/80 whitespace-pre-wrap">
              {aiResponse}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeminiChat;

// ----------------------------------
// // import { useState, useEffect, type FormEvent } from "react";
// // import { Sparkles, BugIcon, Zap } from "lucide-react";
// // import type { Bug } from "../../interfaces";
// // import { generateGeminiResponse } from "../../api/AI/AiResponses";

// // interface GeminiChatProps {
// //   projectId?: string;
// //   bug?: Bug;
// //   autofill?: boolean;
// //   isGlobal?: boolean; // New prop
// // }

// // const GeminiChat: React.FC<GeminiChatProps> = ({
// //   projectId,
// //   bug,
// //   autofill = false,
// // }) => {
// //   const [userMessage, setUserMessage] = useState<string>("");
// //   const [type, setType] = useState<"bug" | "feature">("bug");
// //   const [bugDetails, setBugDetails] = useState<string>("");
// //   const [loading, setLoading] = useState<boolean>(false);
// //   const [aiResponse, setAiResponse] = useState<string>("");

// //   // Autofill bug details and suggested question
// //   useEffect(() => {
// //     if (bug && autofill) {
// //       setType(bug.type as "bug" | "feature");

// //       const details = `
// // Title: ${bug.title}
// // Status: ${bug.status}
// // Priority: ${bug.priority || "Not specified"}
// // Description: ${bug.description || "No description provided"}
// // Deadline: ${
// //         bug.deadline
// //           ? new Date(bug.deadline).toLocaleDateString()
// //           : "No deadline"
// //       }
// // Created by: ${bug.creator?.fullName || "Unknown"}
// // Assigned to: ${bug.developer?.fullName || "Unassigned"}
// //       `.trim();

// //       setBugDetails(details);

// //       if (bug.type === "bug") {
// //         if (bug.status === "new" || bug.status === "open") {
// //           setUserMessage(
// //             "What could be causing this bug and how can I debug it?"
// //           );
// //         } else if (bug.status === "in-progress" || bug.status === "started") {
// //           setUserMessage(
// //             "What are best practices for fixing this type of bug?"
// //           );
// //         }
// //       } else {
// //         setUserMessage(
// //           "Can you help me understand implementation approaches for this feature?"
// //         );
// //       }
// //     }
// //   }, [bug, autofill]);

// //   // Submit message to Gemini API
// //   const handleSubmit = async (e: FormEvent) => {
// //     e.preventDefault();
// //     if (!userMessage) return;

// //     setLoading(true);
// //     setAiResponse("");

// //     try {
// //       const text = await generateGeminiResponse({
// //         userMessage,
// //         projectId,
// //         type,
// //         bugDetails,
// //         bugId: bug?._id,
// //         bugTitle: bug?.title,
// //         bugStatus: bug?.status,
// //       });
// //       setAiResponse(text);
// //     } catch (error) {
// //       console.error("Error generating AI response:", error);
// //       setAiResponse("Failed to get AI response.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const typeButtons = [
// //     {
// //       label: "Bug",
// //       value: "bug",
// //       icon: BugIcon,
// //       activeColor: "bg-red-100 text-red-800",
// //     },
// //     {
// //       label: "Feature",
// //       value: "feature",
// //       icon: Zap,
// //       activeColor: "bg-blue-100 text-blue-800",
// //     },
// //   ] as const;

// //   return (
// //     <div className="bg-base-200 p-4 rounded-xl border border-base-300">
// //       <div className="flex items-center gap-2 mb-4">
// //         <Sparkles className="w-5 h-5 text-indigo-500" />
// //         <h3 className="font-semibold">AI Assistant</h3>
// //         {bug && (
// //           <span className="text-xs bg-base-300 px-2 py-1 rounded-full">
// //             Using context from current {bug.type}
// //           </span>
// //         )}
// //       </div>

// //       <form onSubmit={handleSubmit} className="space-y-4">
// //         <div className="flex items-center gap-2">
// //           <div className="flex p-1 bg-base-300 rounded-lg">
// //             {typeButtons.map(({ label, value, icon: Icon, activeColor }) => (
// //               <button
// //                 key={value}
// //                 type="button"
// //                 onClick={() => setType(value)}
// //                 className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 text-sm hover:cursor-pointer ${
// //                   type === value
// //                     ? activeColor
// //                     : "text-base-content/70 hover:bg-base-100"
// //                 }`}
// //               >
// //                 <Icon className="w-4 h-4" />
// //                 {label}
// //               </button>
// //             ))}
// //           </div>
// //         </div>

// //         {bugDetails && (
// //           <div className="bg-base-100 rounded-lg p-3 text-sm">
// //             <div className="flex justify-between items-center mb-2">
// //               <h4 className="font-medium text-xs uppercase text-base-content/60">
// //                 Context
// //               </h4>
// //               <button
// //                 type="button"
// //                 onClick={() => setBugDetails("")}
// //                 className="text-xs text-base-content/60 hover:text-base-content"
// //               >
// //                 Clear
// //               </button>
// //             </div>
// //             <pre className="whitespace-pre-wrap text-xs text-base-content/80 max-h-32 overflow-y-auto">
// //               {bugDetails}
// //             </pre>
// //           </div>
// //         )}

// //         <div>
// //           <textarea
// //             value={userMessage}
// //             onChange={(e) => setUserMessage(e.target.value)}
// //             className="w-full p-3 border rounded-lg bg-base-100 text-base-content min-h-[100px]"
// //             placeholder="Ask about this bug/feature..."
// //             required
// //           />
// //         </div>

// //         <div className="flex justify-end">
// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className={`px-4 py-2 rounded-lg text-white flex items-center gap-2 hover:cursor-pointer ${
// //               loading
// //                 ? "bg-base-300 text-base-content/50"
// //                 : "bg-primary hover:bg-primary/90"
// //             }`}
// //           >
// //             {loading ? (
// //               <>
// //                 <div className="w-4 h-4 border-2 border-t-transparent border-primary-content/30 rounded-full animate-spin"></div>
// //                 Generating...
// //               </>
// //             ) : (
// //               <>
// //                 <Sparkles className="w-4 h-4" />
// //                 Generate
// //               </>
// //             )}
// //           </button>
// //         </div>
// //       </form>

// //       {aiResponse && (
// //         <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
// //           <h3 className="font-medium mb-2 text-sm flex items-center gap-2">
// //             <Sparkles className="w-4 h-4 text-primary" />
// //             AI Response
// //           </h3>
// //           <div className="prose prose-sm max-w-none text-base-content/80 whitespace-pre-wrap">
// //             {aiResponse}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default GeminiChat;
// // ------------------------------------

// import { useState, useEffect, type FormEvent } from "react";
// import { Sparkles, BugIcon, Zap } from "lucide-react";
// import type { Bug } from "../../interfaces";
// import { generateGeminiResponse } from "../../api/AI/AiResponses";

// interface GeminiChatProps {
//   projectId?: string;
//   bug?: Bug | null;
//   autofill?: boolean;
//   isGlobal?: boolean;
//   projectContext?: {
//     id: string;
//     name: string;
//     description: string;
//   } | null;
// }
// const GeminiChat: React.FC<GeminiChatProps> = ({
//   projectId,
//   bug,
//   autofill = false,
//   isGlobal = false,
//   projectContext = null,
// }) => {
//   const [userMessage, setUserMessage] = useState<string>("");
//   const [type, setType] = useState<"bug" | "feature">("bug");
//   const [bugDetails, setBugDetails] = useState<string>("");
//   const [loading, setLoading] = useState<boolean>(false);
//   const [aiResponse, setAiResponse] = useState<string>("");

//   useEffect(() => {
//     if (isGlobal && projectContext && !bug) {
//       // If we have project context but no bug, set up project context
//       const projectInfo = `
// Project: ${projectContext.name}
// Description: ${projectContext.description || "No description provided"}
//       `.trim();

//       setBugDetails(projectInfo);
//       setUserMessage("How can I improve this project?");
//     }
//   }, [isGlobal, projectContext, bug]);

//   // Update handleSubmit to include the new parameters
//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!userMessage) return;

//     setLoading(true);
//     setAiResponse("");

//     try {
//       const text = await generateGeminiResponse({
//         userMessage,
//         projectId,
//         type,
//         bugDetails,
//         bugId: bug?._id,
//         bugTitle: bug?.title,
//         bugStatus: bug?.status,
//         isGlobal,
//         projectContext: projectContext || undefined,
//       });
//       setAiResponse(text);
//     } catch (error) {
//       console.error("Error generating AI response:", error);
//       setAiResponse("Failed to get AI response.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const typeButtons = [
//     {
//       label: "Bug",
//       value: "bug",
//       icon: BugIcon,
//       activeColor: "bg-red-100 text-red-800",
//     },
//     {
//       label: "Feature",
//       value: "feature",
//       icon: Zap,
//       activeColor: "bg-blue-100 text-blue-800",
//     },
//   ] as const;

//   return (
//     <div className="bg-base-200 p-4 rounded-xl border border-base-300">
//       <div className="flex items-center gap-2 mb-4">
//         <Sparkles className="w-5 h-5 text-indigo-500" />
//         <h3 className="font-semibold">AI Assistant</h3>
//         {bug && (
//           <span className="text-xs bg-base-300 px-2 py-1 rounded-full">
//             Using context from current {bug.type}
//           </span>
//         )}
//       </div>
//       <div
//         className={
//           isGlobal ? "" : "bg-base-200 p-4 rounded-xl border border-base-300"
//         }
//       >
//         {/* Context indicator for global mode */}
//         {isGlobal && (projectContext || bug) && (
//           <div className="mb-3">
//             <div className="flex flex-wrap gap-1 text-xs">
//               {projectContext && (
//                 <span className="badge badge-primary">
//                   Project: {projectContext.name}
//                 </span>
//               )}
//               {bug && (
//                 <span
//                   className={`badge ${
//                     bug.type === "bug" ? "badge-error" : "badge-info"
//                   }`}
//                 >
//                   {bug.type}: {bug.title}
//                 </span>
//               )}
//             </div>
//           </div>
//         )}
//         {/* Rest of your existing component */}
//         <div className={isGlobal ? "" : "flex items-center gap-2 mb-4"}>
//           <Sparkles className="w-5 h-5 text-indigo-500" />
//           <h3 className="font-semibold">AI Assistant</h3>
//           {bug && !isGlobal && (
//             <span className="text-xs bg-base-300 px-2 py-1 rounded-full">
//               Using context from current {bug.type}
//             </span>
//           )}
//         </div>
//       </div>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div className="flex items-center gap-2">
//           <div className="flex p-1 bg-base-300 rounded-lg">
//             {typeButtons.map(({ label, value, icon: Icon, activeColor }) => (
//               <button
//                 key={value}
//                 type="button"
//                 onClick={() => setType(value)}
//                 className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 text-sm hover:cursor-pointer ${
//                   type === value
//                     ? activeColor
//                     : "text-base-content/70 hover:bg-base-100"
//                 }`}
//               >
//                 <Icon className="w-4 h-4" />
//                 {label}
//               </button>
//             ))}
//           </div>
//         </div>

//         {bugDetails && (
//           <div className="bg-base-100 rounded-lg p-3 text-sm">
//             <div className="flex justify-between items-center mb-2">
//               <h4 className="font-medium text-xs uppercase text-base-content/60">
//                 Context
//               </h4>
//               <button
//                 type="button"
//                 onClick={() => setBugDetails("")}
//                 className="text-xs text-base-content/60 hover:text-base-content"
//               >
//                 Clear
//               </button>
//             </div>
//             <pre className="whitespace-pre-wrap text-xs text-base-content/80 max-h-32 overflow-y-auto">
//               {bugDetails}
//             </pre>
//           </div>
//         )}

//         <div>
//           <textarea
//             value={userMessage}
//             onChange={(e) => setUserMessage(e.target.value)}
//             className="w-full p-3 border rounded-lg bg-base-100 text-base-content min-h-[100px]"
//             placeholder="Ask about this bug/feature..."
//             required
//           />
//         </div>

//         <div className="flex justify-end">
//           <button
//             type="submit"
//             disabled={loading}
//             className={`px-4 py-2 rounded-lg text-white flex items-center gap-2 hover:cursor-pointer ${
//               loading
//                 ? "bg-base-300 text-base-content/50"
//                 : "bg-primary hover:bg-primary/90"
//             }`}
//           >
//             {loading ? (
//               <>
//                 <div className="w-4 h-4 border-2 border-t-transparent border-primary-content/30 rounded-full animate-spin"></div>
//                 Generating...
//               </>
//             ) : (
//               <>
//                 <Sparkles className="w-4 h-4" />
//                 Generate
//               </>
//             )}
//           </button>
//         </div>
//       </form>

//       {aiResponse && (
//         <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
//           <h3 className="font-medium mb-2 text-sm flex items-center gap-2">
//             <Sparkles className="w-4 h-4 text-primary" />
//             AI Response
//           </h3>
//           <div className="prose prose-sm max-w-none text-base-content/80 whitespace-pre-wrap">
//             {aiResponse}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default GeminiChat;
