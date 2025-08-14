import React from "react";

interface Props {
  value: string;
  onChange: (val: string) => void;
}
const SearchInput: React.FC<Props> = ({ value, onChange }) => (
  <div className="w-full sm:w-auto flex items-center">
    <input
      type="search"
      className="border px-3 py-1.5 rounded-full w-full sm:min-w-[250px] lg:min-w-[320px] text-sm"
      placeholder="What are you looking for?"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default SearchInput;
