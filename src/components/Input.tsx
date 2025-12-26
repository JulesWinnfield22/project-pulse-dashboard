import { HTMLAttributes, useEffect } from "react";
import { useFormContext } from "./MyForm";

type InputProps = {
  name: string;
  validations: Record<string, (value: any, args: any) => boolean>;
  attributes?: React.InputHTMLAttributes<HTMLInputElement>;
};
export default function Input({ attributes, validations, name, ...props }: InputProps) {
  const formContext = useFormContext();

  function validate() {
    const isValid = Object.values(validations)
  }
  return (
    <input
      data-valid="false"
      {...props}
      {...attributes}
      className="h-10 px-3 rounded-lg border text-sm"
      name={name}
      onChange={(ev) => {
        formContext.setValue(name, ev.target.value);
      }}
    />
  );
}
