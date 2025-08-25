export const validateProjectForm = (name: string) => {
  if (!name.trim()) return "Project name is required";
  return null;
};
