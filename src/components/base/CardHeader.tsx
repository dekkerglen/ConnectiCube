import React, { ReactNode } from "react";

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className = "",
}) => {
  return (
    <div
      className={`bg-neutral-150 text-neutral-700 rounded-t-md font-medium text-lg p-2 border-b border-neutral-300 ${className}`}
    >
      {children}
    </div>
  );
};

export default CardHeader;
