import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

export default function ApprovedAdminsList({ setSelectedApprovedAdmin }) {
  const [admin, setAdmin] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApprovedAdmins = async () => {
      try {
        setLoading(true);

        const res = await axiosInstance.get("/admin/approved");
        setAdmin(res.data.data);
      } catch (error) {
        console.error("Error fetching approved admins:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedAdmins();
  }, []);

  return (
    <div className="flex-1 lg:flex-none rounded-lg shadow bg-gradient-to-br from-[#2b3b4d] to-[#5d758e66] max-h-full">
      <div className="bg-[#2e3b59] rounded-t-lg">
        <h2 className="text-lg px-4 py-2 text-gray-200">Admins List</h2>
      </div>

      <div className="px-4 py-3 overflow-y-auto max-h-[400px]">
        {loading ? (
          <ul className="space-y-2">
            {Array(6)
              .fill(0)
              .map((_, idx) => (
                <li
                  key={idx}
                  className="p-3 bg-[#5d758e33] gap-2 animate-pulse"
                >
                  <div className="h-4 w-32 bg-gray-500/40"></div>
                </li>
              ))}
          </ul>
        ) : admin.length > 0 ? (
          <ul className="space-y-1">
            {admin.map((a) => (
              <li
                key={a._id}
                className="cursor-pointer text-base text-left p-2 transition hover:bg-[#5d758e66] text-gray-300"
                onClick={() => setSelectedApprovedAdmin(a)}
              >
                {a.fullName}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-300">No approved admins found.</p>
        )}
      </div>
    </div>
  );
}
