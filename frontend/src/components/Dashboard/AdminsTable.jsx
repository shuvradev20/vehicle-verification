import { useState } from "react";

export default function AdminsTable({
  pendingAdmins,
  handleApproveAdmin,
  handleRejectAdmin,
  setSelectedPendingAdmin,
  page,
  totalPages,
  setPage,
  loading
}) {
  const [buttonLoadingId, setButtonLoadingId] = useState(null);

  // date formatter
  const getFormattedDate = (dateString) => {
    const date = dateString ? new Date(dateString) : new Date();
    const options = { day: "2-digit", month: "short", year: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  // async fix for button loading
  const handleButtonClick = async (type, id) => {
    setButtonLoadingId(id);
    try {
      if (type === "approve") {
        await handleApproveAdmin(id);
      } else if (type === "reject") {
        await handleRejectAdmin(id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setButtonLoadingId(null);
    }
  };

  return (
    <div className="flex-1 bg-[#243344] p-6 rounded-lg sm:w-150 md:w-208 shadow-lg my-8">
      <h2 className="text-xl font-semibold text-gray-200 text-center mb-8">
         Admin Approval Requests
      </h2>

      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full divide-y divide-gray-600 text-gray-300 text-sm">
          <thead className="bg-[#2e3b59]">
            <tr className="font-extralight">
              <th className="px-2 md:px-5 py-3 text-left whitespace-nowrap">ID</th>
              <th className="px-2 md:px-5 py-3 text-left whitespace-nowrap">Issued Date</th>
              <th className="px-2 md:px-5 py-3 text-left whitespace-nowrap">Name</th>
              <th className="px-2 md:px-5 py-3 text-left whitespace-nowrap">Email</th>
              <th className="px-2 md:px-5 py-3 text-left whitespace-nowrap">Status</th>
              <th className="px-2 md:px-5 py-3 text-left whitespace-nowrap">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-600">
            {loading
              ? Array(5).fill(0).map((_, i) => (
                   <tr key={i} className="animate-pulse">
                      {Array(6).fill(0).map((_, j) => (
                        <td key={j} className="px-2 md:px-5 py-4">
                          <div className="h-5 w-full bg-gray-500/50 rounded"></div>
                        </td>
                      ))}
                    </tr>
                ))
              : Array.isArray(pendingAdmins) && pendingAdmins.length > 0
              ? pendingAdmins.map((admin) => (
                  <tr
                    key={admin._id}
                    className="hover:bg-[#5d758e66] transition cursor-pointer"
                    onClick={() => setSelectedPendingAdmin(admin)}
                  >
                    <td className="px-2 md:px-5 py-4 whitespace-nowrap">{admin._id.slice(-6)}</td>
                    <td className="px-2 md:px-5 py-4 whitespace-nowrap text-sm">
                      {getFormattedDate(admin.createdAt)}
                    </td>
                    <td className="px-2 md:px-5 py-4">{admin.fullName}</td>
                    <td className="px-2 md:px-5 py-4">{admin.email}</td>
                    <td className="px-2 md:px-5 py-4 capitalize">{admin.status}</td>
                    <td className="px-2 md:px-5 py-4 flex gap-2" onClick={(e) => e.stopPropagation()}>
                      {admin.status === "approved" ? (
                        <span></span>
                      ) : (
                        <>
                          <button
                            onClick={() => handleButtonClick("approve", admin._id)}
                            disabled={buttonLoadingId === admin._id}
                            className={`px-3 py-1 rounded-sm text-xs whitespace-nowrap text-white transition
                              ${buttonLoadingId === admin._id
                                ? "bg-[#0f8b43] opacity-50 cursor-not-allowed"
                                : "bg-[#34aa65] hover:bg-[#0f8b43]"}`}
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleButtonClick("reject", admin._id)}
                            disabled={buttonLoadingId === admin._id}
                            className={`px-3 py-1 rounded-sm text-xs whitespace-nowrap text-white transition
                              ${buttonLoadingId === admin._id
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
