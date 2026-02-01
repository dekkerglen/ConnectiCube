import React, { ChangeEvent, Dispatch, SetStateAction } from "react";
import classNames from "classnames";

interface InputProps {
  name: string;
  id: string;
  value: string;
  setValue: (value: string) => void;
  type: string;
  invalid?: boolean;
  valid?: boolean;
  [key: string]: any;
}

const Input: React.FC<InputProps> = ({
  name,
  id,
  value,
  setValue,
  type,
  invalid = false,
  valid = false,
  ...props
}) => {
  return (
    <input
      type={type}
      name={name}
      id={id}
      value={value}
      onChange={(event: ChangeEvent<HTMLInputElement>) =>
        setValue(event.target.value)
      }
      className={classNames({
        "w-full border rounded-md p-1 focus:outline-0 focus:bg-blue-50 transition-all duration-200":
          true,
        "border-red-500 bg-red-50 focus:bg-red-100 input-invalid": invalid,
        "border-green-500 bg-green-50 focus:bg-green-100 input-valid": valid,
      })}
      {...props}
    />
  );
};

export default Input;
