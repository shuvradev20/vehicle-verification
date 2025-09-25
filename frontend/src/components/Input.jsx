import React, { useId } from 'react';

const Input = React.forwardRef(function Input({
  label,
  type = "text",
  className = "",
  error,
  ...props
}, ref) {
  const id = useId();

  return (
    <div className="w-full flex flex-col mb-4">
      {label && (
        <label htmlFor={id} className="inline-block text-sm text-gray-400 mb-1 pl-1">
          {label}
        </label>
      )}
      {type === "textarea" ? (
        <textarea
          id={id}
          ref={ref}
          {...props}
          className={`pl-2 pr-1 pt-2 text-sm rounded-md text-gray-500 border border-gray-700 outline-none focus:ring-1 focus:ring-gray-300 ${className}`}
        />
      ) : (
        <input
          id={id}
          type={type}
          ref={ref}
          {...props}
          className={`pl-2 pr-1 py-1 text-sm rounded-md text-gray-500 border border-gray-700 outline-none focus:ring-1 focus:ring-gray-300 ${className}`}
        />
      )}
      {error && <p className="text-red-700 text-sm font-light mt-1">{error}</p>}
    </div>
  );
});

export default Input;
