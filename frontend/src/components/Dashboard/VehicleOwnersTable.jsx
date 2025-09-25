import { useState } from "react";

export default function VehicleOwnersTable({
  pendingVehicleOwners,
  handleApprove,
  handleReject,
  setSelectedVehicleOwner,
  viewSticker,
  page,
  totalPages,
  setPage,
  loading
}) {
  const [buttonLoadingId, setButtonLoadingId] = useState(null);

  const getFormattedDate = (dateString) => {
    const date = dateString ? new Date(dateString) : new Date();
    const options = { day: "2-digit", month: "short", year: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  const handleButtonClick = async (type, id) => {
    setButtonLoadingId(id);

    try {
      if (type === "view") {
        await viewSticker(id);
      } else if (type === "approve") {
        await handleApprove(id);
      } else if (type === "reject") {
        await handleReject(id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setButtonLoadingId(null);
    }
  };

  return (
    <div className="bg-[#243344] p-6 rounded-lg sm:w-150 md:w-208 shadow-lg my-8">
      <h2 className="text-xl font-semibold text-gray-200 text-center mb-8">
        Vehicle Approval Requests
      </h2>

      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full divide-y divide-gray-600 text-gray-300 text-sm">
          <thead className="bg-[#2e3b59]">
            <tr className="font-extralight">
              <th className="px-2 md:px-6 py-3 text-left whitespace-nowrap">ID</th>
              <th className="px-2 md:px-6 py-3 text-left whitespace-nowrap">Issued Date</th>
              <th className="px-2 md:px-6 py-3 text-left whitespace-nowrap">Name</th>
              <th className="px-2 md:px-6 py-3 text-left whitespace-nowrap">Vehicle Type</th>
              <th className="px-2 md:px-6 py-3 text-left whitespace-nowrap">Status</th>
              <th className="px-2 md:px-6 py-3 text-left whitespace-nowrap">Action</th>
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
              : Array.isArray(pendingVehicleOwners) && pendingVehicleOwners.length > 0
              ? pendingVehicleOwners.map((vehicleOwner) => ( 
                  <tr
                    key={vehicleOwner._id}
                    className="hover:bg-[#5d758e66] transition cursor-pointer"
                    onClick={() => setSelectedVehicleOwner(vehicleOwner)}
                  >
                    <td className="px-2 md:px-6 py-4 whitespace-nowrap">{vehicleOwner.customId}</td>
                    <td className="px-2 md:px-6 py-4 whitespace-nowrap text-sm">
                      {getFormattedDate(vehicleOwner.createdAt)}
                    </td>
                    <td className="px-2 md:px-6 py-4">{vehicleOwner.fullName}</td>
                    <td className="px-2 md:px-6 py-4">{vehicleOwner.vehicleType}</td>
                    <td className="px-2 md:px-6 py-4 capitalize">{vehicleOwner.status}</td>
                    <td className="px-2 md:px-6 py-4 flex gap-2" onClick={(e) => e.stopPropagation()}>
                      {vehicleOwner.status === "approved" ? (
                        <button
                          className={`px-2 py-1 rounded-sm text-xs w-22 whitespace-nowrap text-white transition
                            ${buttonLoadingId === vehicleOwner._id
                              ? "bg-[#1d4ed8] opacity-50 cursor-not-allowed"
                              : "bg-[#2563eb] hover:bg-[#1d4ed8]"}`}
                          disabled={buttonLoadingId === vehicleOwner._id}
                          onClick={() => handleButtonClick("view", vehicleOwner._id)}
                        >
                          View Sticker
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={() => handleButtonClick("approve", vehicleOwner._id)}
                            disabled={buttonLoadingId === vehicleOwner._id}
                            className={`px-3 py-1 rounded-sm text-xs w-full whitespace-nowrap text-white transition
                              ${buttonLoadingId === vehicleOwner._id
                                ? "bg-[#0f8b43] opacity-50 cursor-not-allowed"
                                : "bg-[#34aa65] hover:bg-[#0f8b43]"}`}
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleButtonClick("reject", vehicleOwner._id)}
                            disabled={buttonLoadingId === vehicleOwner._id}
                            className={`px-3 py-1 rounded-sm text-xs w-full whitespace-nowrap text-white transition
                              ${buttonLoadingId === vehicleOwner._id
                                ? "bg-red-700 opacity-50 cursor-not-allowed"
                                : "bg-red-500 hover:bg-red-700"}`}
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              : (
                <tr>
                  <td colSpan={6} className="text-gray-300 py-4 text-center">
                    No Approval Requests Found
                  </td>
                </tr>
              )}
          </tbody>
        </table>
      </div>

      {!loading && (
        <div className="flex justify-center items-center mt-4 mx-2 text-sm text-gray-300">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 border mx-2 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span>
            Page <strong>{page}</strong> of <strong>{totalPages}</strong>
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 mx-2 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
