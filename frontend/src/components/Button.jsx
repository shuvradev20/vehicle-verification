export default function Button({
    children,
    type = "button",
    bgColor = "",
    textColor = "text-black",
    className = "",
    ...props
}) {
    return (
        <button
            type={type}
            className={`px-4 py-2 w-1/2 rounded-lg ${bgColor} ${textColor} ${className}`}
            {...props}
        >
            {children}
       </button>
    );
}
