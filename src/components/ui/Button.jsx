import React from "react";

const Button = ({
  children,
  hiddenOnMobile = false,
  onClick,
  className = "",
  type = "primary", // 'primary' or 'secondary'
}) => {
  // Control visibility (hide on mobile if needed)
  const visibilityClass = hiddenOnMobile ? "hidden md:block" : "";

  // Button style variants
  const typeClass =
    type === "secondary"
      ? "bg-transparent border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
      : "bg-amber-600 text-white hover:bg-amber-800";

  return (
    <button
      onClick={onClick}
      className={`
        ${visibilityClass}
        ${typeClass}
        px-5 py-2 rounded-md font-medium transition
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
