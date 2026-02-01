import React, { ReactNode } from "react";

interface LabelProps {
  children: ReactNode;
}

const Label: React.FC<LabelProps> = ({ children }) => {
  return <span className="text-md font-medium">{children}</span>;
};

export default Label;
