import React from "react";

import classnames from "classnames";

import { XIcon } from "@primer/octicons-react";

interface MessageProps {
  message: {
    type: "success" | "danger" | "warning";
    message: string;
    uuid?: string;
  };
  dismiss?: (uuid: string) => void;
}

const Message: React.FC<MessageProps> = ({ message, dismiss }) => {
  return (
    <div
      key={message.message}
      className={classnames({
        "p-3 border rounded-lg": true,
        "alert-danger bg-red-100 border-red-600 border text-red-700":
          message.type === "danger",
        "alert-success bg-green-100 border-green-600 text-green-700":
          message.type === "success",
        "bg-yellow-100 border-yellow-600 text-yellow-700":
          message.type === "warning",
      })}
    >
      {message.message}
      {dismiss && (
        <button
          className="float-right"
          onClick={() => dismiss(message.uuid || "")}
        >
          <XIcon />
        </button>
      )}
    </div>
  );
};

export default Message;
