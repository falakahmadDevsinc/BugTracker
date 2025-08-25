// Request payload for assigning bug
export interface AssignBugPayload {
  bugId: string;
  developerId: string;
}
// Response from assign bug API
export interface AssignBugResponse {
  message: string;
  bug: Bug;
}

export interface Project {
  _id: string;
  name: string;
  description?: string;
  createdBy?: {
    _id: string;
    fullName: string;
    email: string;
  };
  members: User[];
}

export interface Member {
  _id: string;
  fullName: string;
  email: string;
  role?: string;
}

export interface CreateProjectPayload {
  name: string;
  description?: string;
  members?: string[];
  status?: "active" | "on-hold" | "completed";
  startDate: string;
  expectedEndDate: string;
}

export interface ProfileData {
  fullName: string;
  email: string;
  role: string;
}

export interface User {
  _id: string;
  fullName: string;
  email: string;
  role?: string;
}

export interface AssignButtonProps {
  token: string;
  bugId: string;
  projectDevelopers: User[];
  onAssigned?: () => void;
  disabled?: boolean;
  currentDeveloper?: User | null;
}
export interface DeveloperProjectsProps {
  token: string;
}

export interface StatusUpdateButtonProps {
  token: string;
  bugId: string;
  currentStatus: string;
  role: "Developer" | "QualityAssurance" | "Manager"; // user role
  onStatusUpdated?: () => void;
}

export interface ManagerProject {
  _id: string;
  name: string;
  description?: string;
  createdBy?: {
    _id: string;
    fullName: string;
    email: string;
  };
  members?: Member[];
  createdAt?: string;
  status?: "active" | "completed" | "on-hold";
  startDate?: string;
  expectedEndDate?: string;
}

export interface ProjectListProps {
  projects: ManagerProject[];
  token: string;
  setProjects: React.Dispatch<React.SetStateAction<ManagerProject[]>>;
}

export interface ProjectFilterProps {
  projects: ManagerProject[];
  onFilter: (filtered: ManagerProject[]) => void;
}

export interface BugReportFormProps {
  token: string;
  projectId: string;
  onClose: () => void;
  onBugReported?: () => void | Promise<void>;
}

export interface Bug {
  _id: string;
  title: string;
  description?: string;
  status: string;
  type: string;
  priority?: "High" | "Medium" | "Low";
  deadline?: string;
  screenshot?: string;
  creator?: {
    _id: string;
    fullName: string;
    email: string;
    role?: string;
  };
  developer?: User | null;
  project?: Project;
}

export interface QAProjectListProps {
  token: string;
  onSelectProject: (project: QAProject) => void;
  onCancel?: () => void;
}

export interface QAProject {
  _id: string;
  name: string;
  description?: string;
  members?: User[];
  createdBy?: User;
  startDate?: string;
  expectedEndDate?: string;
  status?: string;
}
// Auth Context File Interfaces
export interface AuthContextType {
  token: string | null;
  user: AuthContextUser | null;
  login: (token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export interface AuthContextUser {
  _id: string;
  email: string;
  fullName: string;
  role: "Manager" | "Developer" | "QualityAssurance";
}

// Login Form
export interface LoginFormData {
  email: string;
  password: string;
}
export interface LoginErrors {
  email?: string;
  password?: string;
}

// Register Form
export interface RegisterFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
}

export interface RegisterErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export interface ProjectFormProps {
  token: string;
  onProjectCreated: (newProject: ManagerProject) => void;
  onCancel: () => void;
}
// Manager Interfaces
export interface EditProjectPayload {
  name: string;
  description: string;
  status: "active" | "on-hold" | "completed";
  startDate: string;
  expectedEndDate: string;
}

export interface ManageTeamModalProps {
  selectedProject: ManagerProject | null;
  availableMembers: Member[];
  loadingMembers: boolean;
  onClose: () => void;
  onAssign: (userId: string) => void;
  onUnassign: (userId: string) => void;
  addingMembers: Set<string>;
  removingMembers: Set<string>;
}

export interface DeleteProjectModalProps {
  project: ManagerProject | null;
  onClose: () => void;
  onConfirm: () => void;
}

export interface ProjectCardProps {
  project: ManagerProject;
  editingProjectId: string | null;
  editFormData: any;
  startEditing: (project: ManagerProject) => void;
  cancelEditing: () => void;
  submitEdit: (projectId: string) => void;
  openManageTeam: (project: ManagerProject) => void;
  setProjectToDelete: (project: ManagerProject) => void;
}
export interface Recipient {
  userId: string;
  isRead: boolean;
}

export interface Notification {
  _id: string;
  title: string;
  message: string;
  createdAt: string;
  recipients: Recipient[];
}

export interface GeminiAPIResponse {
  candidates: {
    content: {
      parts: { text: string }[];
      role: string;
    };
    finishReason: string;
  }[];
}

export interface GenerateParams {
  userMessage: string;
  projectId?: string;
  type: "bug" | "feature";
  bugDetails?: string;
  bugId?: string;
  bugTitle?: string;
  bugStatus?: string;
  isGlobal?: boolean;
  projectContext?: {
    id: string;
    name: string;
    description: string;
  } | null;
}
