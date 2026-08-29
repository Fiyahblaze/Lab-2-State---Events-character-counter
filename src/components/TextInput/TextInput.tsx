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