import React from "react";

function Button({ children, className, ...props }) {
  return (
    <button
      className={className}
      {...props} // This "spreads" data-testid, onClick, etc. onto the HTML button
    >
      {children}
    </button>
  );
}

export default Button;
