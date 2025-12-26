import { createContext, useContext, useState } from "react";

const FormContext = createContext(null);
export const useFormContext = () => useContext(FormContext);
type FormProps = {
    id: string
  values: Record<string, any>;
  onSubmit: (values: any) => void;
  formEls: (values: Pick<FormProps, "values">) => React.ReactNode;
};
export default function Form({ formEls, onSubmit, values }: FormProps) {
  const [formState, setFormState] = useState(values);
  const [errors, setErrors] = useState(values);

  function setValue(name: string, value: any) {
    setFormState({
      ...formState,
      [name]: value,
    });
  }

  function submit() {
		onSubmit && onSubmit(formState)
	}

  return (
    <FormContext.Provider value={{ setValue, values }}>
        <form onSubmit={(ev) => {
					ev.stopPropagation()
					ev.preventDefault()
					submit()
				}} >

      {formEls({ values })}
        </form>
    </FormContext.Provider>
  );
}
