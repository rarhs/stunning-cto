import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ hover = false, className = "", children, ...props }) => {
  const baseClasses = "bg-white dark:bg-gray-900 rounded-lg shadow-md border border-gray-200 dark:border-gray-800 p-6";
  const hoverClass = hover ? "hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200 cursor-pointer" : "";

  return (
    <div className={`${baseClasses} ${hoverClass} ${className}`} {...props}>
      {children}
    </div>
  );
};
