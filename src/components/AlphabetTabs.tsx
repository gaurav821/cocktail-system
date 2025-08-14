import React from "react";

interface Props {
  selected: string;
  onSelect: (letter: string) => void;
  children: React.ReactNode;
  searchSlot?: React.ReactNode;
}

const letters = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");

const AlphabetTabs: React.FC<Props> = ({
  selected,
  onSelect,
  children,
  searchSlot,
}) => {
  return (
    <div className="bg-white w-full">
      <div className="flex items-center justify-between border-b border-gray-300 gap-2">
        <div className="overflow-x-auto flex-1 -mb-[0.45rem]">
          <div className="flex whitespace-nowrap">
            {letters.map((letter) => {
              const isActive = selected === letter;
              return (
                <button
                  key={letter}
                  onClick={() => onSelect(letter)}
                  className={`px-4 py-2 text-sm font-medium
                  ${
                    isActive
                      ? "text-gray-800 bg-white border border-gray-300 border-b-0 rounded-t"
                      : "text-blue-700 hover:text-blue-800 border-b border-transparent"
                  }
                `}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>

        {searchSlot && (
          <div className="flex-shrink-0 w-auto mb-2">{searchSlot}</div>
        )}
      </div>

      <div className="border border-gray-300 p-4 -mt-[1px]">{children}</div>
    </div>
  );
};

export default AlphabetTabs;
