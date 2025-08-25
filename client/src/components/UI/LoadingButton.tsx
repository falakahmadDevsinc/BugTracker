import React from "react";
import clsx from "clsx";

interface LoadingButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading: boolean;
  children: React.ReactNode;
}

export const LoadingButton: React.FC<LoadingButtonProps> = ({
  loading,
  children,
  className,
  ...props
}) => {
  return (
    <button
      className={clsx(
        "w-full bg-primary text-primary-content rounded-lg py-3 px-4 font-semibold transition-colors hover:cursor-pointer",
        className
      )}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <div className="flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-primary-content border-t-transparent rounded-full animate-spin mr-2"></div>
          {children}
        </div>
      ) : (
        children
      )}
    </button>
  );
};
