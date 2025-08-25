import { User, Mail } from "lucide-react";
import type { Member } from "../../../interfaces";
import { getInitials } from "../../../utils/ProfileInitials";

const MemberCard: React.FC<{ member: Member }> = ({ member }) => (
  <div className="flex items-center gap-3 p-2 bg-base-100 rounded-lg">
    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
      <span className="text-xs text-primary-content font-medium">
        {getInitials(member.fullName || "NA")}
      </span>
    </div>
    <div className="min-w-0 flex-1">
      <p className="flex items-center gap-2 px-3 py-1 text-sm">
        <User className="w-4 h-4 text-primary" />
        <span className="truncate">{member.fullName}</span>
      </p>
      <p className="flex items-center gap-2 px-3 py-1 text-sm">
        <Mail className="w-4 h-4 text-primary" />
        <span className="truncate">{member.email}</span>
      </p>
    </div>
  </div>
);

export default MemberCard;
