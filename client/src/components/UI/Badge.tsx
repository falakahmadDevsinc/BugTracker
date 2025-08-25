type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export const Badge: React.FC<BadgeProps> = ({ children, className }) => (
  <span
    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${className}`}
  >
    {children}
  </span>
);
