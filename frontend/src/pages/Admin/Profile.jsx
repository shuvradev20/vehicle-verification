import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

export default function Profile() {
  const [admin, setAdmin] = useState(null);
  const navigate = useNavigate();

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/100";

    if (imagePath.startsWith("http")) return imagePath;

    const path = imagePath.replace(/^public\//, "");
    const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";
    const cleanBaseUrl = baseUrl.replace(/\/api\/v\d+$/, "");
    return `${cleanBaseUrl}/${path}`;
  };

  useEffect(() => {
    const fetchCurrentAdmin = async () => {
      try {
        const res = await axiosInstance.get("/admin/current");
        setAdmin(res.data.data);
      } catch (error) {
        console.error("Failed to fetch profile", error);
        navigate("/");
      }
    };

    fetchCurrentAdmin();
  }, [navigate]);

  if (!admin) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-[75vh] ml-0 md:ml-[16.66%] flex items-center justify-center p-5">
      <div className="max-w-sm w-full bg-gradient-to-b from-[#132737] to-[#081e2d] rounded-lg shadow-lg p-5 min-h-[450px]">
        <h1 className="text-3xl text-center mb-8 text-gray-300">
          Admin Profile
        </h1>

        <div className="rounded-lg shadow p-8 flex items-center gap-4 border border-gray-700">
          <img
            src={getImageUrl(admin.image)}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover"
          />
          <div>
            <h2 className="text-xl font-base">{admin.userName}</h2>
            <p className="text-gray-400">{admin.role || "Admin"}</p>
          </div>
        </div>

        <div className="rounded-lg shadow mt-6 border border-gray-700 min-h-[200px]">
          <div className="grid grid-cols-2 gap-6 p-8">
            <div>
              <p className="text-gray-300 ">Full Name</p>
              <p className=" text-gray-400">{admin.fullName}</p>
            </div>

            <div className="text-right">
              <p className="text-gray-300 ">User Role</p>
              <p className=" text-gray-400">{admin.role}</p>
            </div>

            <div>
              <p className="text-gray-300 ">Email Address</p>
              <p className=" text-gray-400">{admin.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
