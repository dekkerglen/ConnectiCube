import React, { Dispatch, SetStateAction, ChangeEvent } from "react";

interface CheckboxProps {
  name: string;
  id: string;
  checked?: boolean;
  setChecked?: Dispatch<SetStateAction<boolean>>;
  label?: string | React.ReactNode;
  [key: string]: any;
}

const Checkbox: React.FC<CheckboxProps> = ({
  name,
  id,
  checked = false,
  setChecked = () => {},
  label = "",
  ...props
}) => {
  return (
    <div className="flex items-center">
      <input
        className="form-checkbox"
        type="checkbox"
        name={name}
        id={id}
        checked={checked}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setChecked(e.target.checked)
        }
        {...props}
      />
      <span className="ml-2 text-sm">{label}</span>
    </div>
  );
};

export default Checkbox;
