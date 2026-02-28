import { useState } from "react";

const FloatingLabelInput = ({
  label,
  type = "text",
  value,
  onChange,
  error,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = (e) => {
    if (e.target.value === "") {
      setIsFocused(false);
    }
  };
  const onValueChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className="input-container">
      <input
        type={type}
        value={value}
        onChange={type === "file" ? onChange : onValueChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`floating-input ${isFocused || value ? "focused" : ""} ${
          error ? "errorInput" : ""
        }`} // Add 'focused' class if input is focused or has value
      />
      <label
        className={`floating-label ${isFocused || value ? "focused" : ""}`}
      >
        {label}
      </label>
    </div>
  );
};

export default FloatingLabelInput;
