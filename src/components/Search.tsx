import { debounce } from "@/utils/utils";
type SearchProps = {
  onChange: (val: string) => void;
  placeholder?: string
};
export default function Search({ placeholder, onChange }: SearchProps) {
  return (
    <input
      placeholder={placeholder}
      className="w-1/4 *:placeholder:text-sm border focus:outline-none rounded-lg h-10 px-3 border-gray-400"
      type="search"
      name="search"
      onChange={(ev) => onChange(ev.target.value)}
    />
  );
}
