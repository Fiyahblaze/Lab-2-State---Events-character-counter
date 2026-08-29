import { useState, type ChangeEvent } from "react";
import type { TextInputProps } from "../../types";

export function TextInput({
  onTextChange,
  placeholder = "Start typing...",
  initialValue = "",
}: TextInputProps) {
  const [text, setText] = useState(initialValue);

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const newText = event.target.value;

    setText(newText);
    onTextChange(newText);
  }
  return (
    <div className="w-full">
      <label
        htmlFor="text-input"
        className="mb-2 block font-semibold text-gray-700"
      >
        Enter your text
      </label>

      <textarea
        id="text-input"
        className="min-h-48 w-full resize-y rounded-lg border border-gray-300 p-4 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        placeholder={placeholder}
        value={text}
        onChange={handleChange}
        rows={8}
      />
    </div>
  );
}