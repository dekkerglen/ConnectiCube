import React from "react";

const Copyright = () => {
  const currentDate = new Date().getFullYear();

  return <span>© {currentDate} ConnectiCube. All rights reserved.</span>;
};

export default Copyright;
