import React, { useState } from "react";


const Input = ({
  value = "",
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
  clearable = false,
  passwordToggle = false,
  loading = false,
  theme = "light",
}) => {
  const [showPassword, setShowPassword] = useState(false);


  const sizeClasses = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-4 py-3 text-lg",
  };


  const variantClasses = {
    filled: "bg-gray-100 border border-transparent focus:border-blue-500",
    outlined: "border border-gray-300 focus:border-blue-500",
    ghost: "border-b border-gray-300 focus:border-blue-500 bg-transparent",
  };


  const themeClasses = {
    light: "bg-white text-black placeholder-gray-400",
    dark: "bg-gray-800 text-white placeholder-gray-400 border-gray-600",
  };

  return (
    <div className="flex flex-col w-full mb-4">
  
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}


      <div className="relative flex items-center">
        <input
          type={passwordToggle && !showPassword ? "password" : "text"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full rounded-lg outline-none transition
            ${sizeClasses[size]}
            ${variantClasses[variant]}
            ${themeClasses[theme]}
            ${invalid ? "border-red-500 focus:border-red-500" : ""}
            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
            ${loading ? "pr-10" : ""}
          `}
        />


        {loading && (
          <div className="absolute right-2 animate-spin border-2 border-gray-400 border-t-transparent rounded-full w-4 h-4"></div>
        )}

     
        {clearable && value && !loading && (
          <button
            type="button"
            className="absolute right-2 text-gray-500 hover:text-gray-700"
            onClick={() => onChange({ target: { value: "" } })}
          >
            ✕
          </button>
        )}


        {passwordToggle && !loading && (
          <button
            type="button"
            className={`absolute ${
              clearable ? "right-8" : "right-2"
            } text-gray-500 hover:text-gray-700`}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>

      {helperText && !errorMessage && (
        <p className="mt-1 text-xs text-gray-500">{helperText}</p>
      )}
      {errorMessage && (
        <p className="mt-1 text-xs text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};

export default Input;
