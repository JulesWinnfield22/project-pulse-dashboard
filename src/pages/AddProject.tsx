import Input from "@/components/Input";
import MyForm from "@/components/MyForm";
import { requried } from "@/utils/validations";

export default function AddProject() {
  function submit(values) {
    console.log(values)
  }
  return (
    <MyForm
      id="project-form"
      onSubmit={submit}
      values={{
        name: ''
      }}
      formEls={() => {
        return (
            <div className="flex flex-col gap-4" >
                <Input
                  attributes={{
                      placeholder: 'Project Name'
                  }}
                  validations={{
                    required: requried,
                  }}
                  name="name"
                />
                <button>submit</button>
            </div>
        );
      }}
    />
  );
}
