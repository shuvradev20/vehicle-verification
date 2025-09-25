import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLocation } from "react-router-dom";

function Header({ onMenuClick, fixed, isSidebarOpen }) {
  const location = useLocation();
  
  const isDashboard = location.pathname.startsWith("/admin-panel");

  return (
    <header
      className={`bg-white py-6 md:py-5 w-screen flex justify-between items-center px-5 sm:pl-10 md:pl-20 ${
        fixed ? "fixed top-0 left-0 z-50" : ""
      }`}
    >
      <p className="text-xl sm:text-2xl md:text-3xl font-bold text-[#326083]">
        JKKNIU CVAP
      </p>

      {isDashboard && (
        <button
          onClick={onMenuClick}
          className="md:hidden text-2xl text-[#326083] focus:outline-none"
        >
          <FontAwesomeIcon icon={isSidebarOpen ? faXmark : faBars} />
        </button>
      )}
    </header>
  );
}

export default Header;
