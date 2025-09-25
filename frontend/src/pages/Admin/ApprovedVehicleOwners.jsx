import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

export default function ApprovedVehicleOwners() {
  const [approvedVehicleOwners, setApprovedVehicleOwners] = useState([]);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [buttonLoadingId, setButtonLoadingId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchApprovedVehicleOwners();
  }, [page]);

  const fetchApprovedVehicleOwners = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(
        `/vehicle-owners/approved?page=${page}&limit=10`
      );
      setApprovedVehicleOwners(res.data.data.approvedVehicleOwners);
      setPagination(res.data.data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const viewSticker = (vehicleOwnerId) => {
    setButtonLoadingId(vehicleOwnerId);
    setTimeout(() => {
      navigate(`/admin-panel/sticker/${vehicleOwnerId}`);
      setButtonLoadingId(null);
    }, 300);
  };

  const getFormattedDate = (dateString) => {
    const date = dateString ? new Date(dateString) : new Date();
    const options = { day: "2-digit", month: "short", year: "numeric" };
    return date.toLocaleDateString("en-US", options); 
  };

  return (
    <div className="admin-dashboard-content flex flex-col md:flex-row gap-6 ml-0 md:ml-[16.66%] py-5 px-5 md:px-16 justify-between rounded-md my-8">
      <div className="w-full md:w-[52rem] bg-[#243344] overflow-x-auto p-8 rounded-md">
        <h2 className="text-xl font-semibold text-gray-200 mb-8 text-center">
          List of Approved Vehicle Owners
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-600 text-gray-300 text-sm">
            <thead>
              <tr className="font-extralight text-left text-gray-300 bg-[#2e3b59]">
                <th className="px-2 md:px-6 py-4 whitespace-nowrap">ID</th>
                <th className="px-2 md:px-6 py-4 whitespace-nowrap">Issued Date</th>
                <th className="px-2 md:px-6 py-4 whitespace-nowrap">Name</th>
                <th className="px-2 md:px-6 py-4 whitespace-nowrap">Vehicle Type</th>
                <th className="px-2 md:px-6 py-4 whitespace-nowrap">Status</th>
                <th className="px-2 md:px-6 py-4 whitespace-nowrap">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-600">
              {loading
                ? Array(5).fill(0).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      {Array(6).fill(0).map((_, j) => (
                        <td key={j} className="px-2 md:px-6 py-4">
                          <div className="h-5 w-full bg-gray-500/50 rounded"></div>
                        </td>
                      ))}
                    </tr>
                  ))
                : approvedVehicleOwners.length > 0
                ? approvedVehicleOwners.map((vehicleOwner) => (
                    <tr
                      key={vehicleOwner._id}
                      className="hover:bg-[#5d758e66] transition"
                    >
                      <td className="px-2 md:px-6 py-4">
                        {vehicleOwner.customId}
                      </td>
                      <td className="px-2 md:px-6 py-4 whitespace-nowrap text-sm">
                        {getFormattedDate(vehicleOwner.updatedAt)}
                      </td>
                      <td className="px-2 md:px-6 py-4">{vehicleOwner.fullName}</td>
                      <td className="px-2 md:px-6 py-4">{vehicleOwner.vehicleType}</td>
                      <td className="px-2 md:px-6 py-4 capitalize">{vehicleOwner.status}</td>
                      <td className="px-2 md:px-6 py-4">
                        <button
                          className={`px-2 py-1 text-white whitespace-nowrap rounded-sm text-xs w-22 transition 
                            ${buttonLoadingId === vehicleOwner._id
                              ? "bg-[#1d4ed8] opacity-50 cursor-not-allowed"
                              : "bg-[#2563eb] hover:bg-[#1d4ed8]"}`}
                          onClick={() => viewSticker(vehicleOwner._id)}
                          disabled={buttonLoadingId === vehicleOwner._id}
                        >
                          View Sticker
                        </button>
                      </td>
                    </tr>
                  ))
                : (
                  <tr>
                    <td colSpan={6} className="text-gray-300 py-4 text-center">
                      No Approved Vehicles Found
                    </td>
                  </tr>
                )}
            </tbody>
          </table>
        </div>

        {!loading && approvedVehicleOwners.length > 0 && (
          <div className="flex justify-center items-center mt-4 mx-2 text-sm text-gray-300">
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="px-3 py-1 border mx-2 rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span>
              Page <strong>{pagination.currentPage}</strong> of{" "}
              <strong>{pagination.totalPages}</strong>
            </span>
            <button
              disabled={page === pagination.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="px-3 py-1 mx-2 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
