import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Sidebar({ isOpen, onClose }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const sidebarRef = useRef();
  const dropdownRef = useRef();

  useEffect(() => {
  function handleClickOutside(event) {
    if (
      sidebarRef.current &&
      !sidebarRef.current.contains(event.target) &&
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target) &&
      isOpen
    ) {
      onClose();
    }
  }
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, [isOpen, onClose]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const links = [
    { to: "/admin-panel", label: "QR Scanner", end: true },
    { to: "/admin-panel/dashboard", label: "Admin Dashboard" },
    { to: "/admin-panel/vehicle-owners", label: "Approved Vehicles" },
  ];

  const linkClasses = ({ isActive }) =>
    `block p-2 rounded ${
      isActive ? "text-white border hover:bg-[#244e6a] border-gray-600" : "hover:text-white border border-transparent hover:bg-[#244e6a]"
    }`;

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      ></div>

      <div
        ref={sidebarRef}
        className={`fixed top-20 left-0 h-[calc(100vh-79px)] w-1/2 md:w-1/6 bg-[#1b303b] text-gray-300 pt-12 pb-4 px-4 flex flex-col justify-between z-50 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <nav className="space-y-4 flex-1 overflow-auto">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end || false}
              className={linkClasses}
              onClick={onClose}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-2 relative">
          <button
            onClick={() => setMenuOpen(prev => !prev)}
            className={`w-full text-left p-2 mb-4 rounded transition hover:bg-[#244e6a] ${
              menuOpen ? "border border-gray-600" : ""
            }`}
          >
            {user?.name || user?.fullName || "Profile"}
          </button>

          {menuOpen && (
            <div className="absolute bottom-16 left-0 border border-gray-600 w-full rounded shadow-lg z-50 bg-[#1b303b]">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/admin-panel/profile");
                }}
                className="block w-full text-left px-4 py-2 hover:bg-[#244e6a] transition"
              >
                View Profile
              </button>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 hover:bg-[#244e6a] text-red-600 transition"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
