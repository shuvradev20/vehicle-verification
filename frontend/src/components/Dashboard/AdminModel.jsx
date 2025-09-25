export default function AdminModal({ admin, onClose }) {
  if (!admin) return null;

  return (
    <div className="fixed inset-0 z-50 flex px-5 items-center justify-center backdrop-blur-sm bg-black/30">
      <div className="bg-gradient-to-b from-[#132737] to-[#081e2d] text-gray-300 p-4 rounded-lg shadow-lg w-full md:w-[450px] relative  max-h-[92vh]">
        
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-red-700 text-xl"
          aria-label="Close admin details modal"
        >
          ✕
        </button>

        <p className="text-2xl font-medium mb-4 text-center">
          Admin Details
        </p>

        <div className="rounded-lg shadow py-4 px-8 flex justify-between items-center gap-4 border border-gray-700">
          <div className="flex justify-start">
             <img
              src={admin.image}
              alt={`${admin.fullName || admin.userName || "Admin"} Profile`}
              onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://via.placeholder.com/64";
              }}
              className="w-20 h-20 rounded-full object-cover border"
            />
            <div className="pl-4 md:pl-6 pt-2">
              <h2 className="">{admin.userName}</h2>
              <p className="text-gray-400 text-sm pt-2">{admin.roll || "Admin"}</p>
            </div>
          </div>

          <div className="pb-3 h-full">
            <h2 className="w-full text-sm mb-2 text-right">Status</h2>
            <h3 className="text-sm text-gray-400 text-right">{admin.status}</h3>
          </div>
        </div>

        <div className="rounded-lg shadow mt-6 py-4 px-4 border border-gray-700 min-h-[200px]">
          <div className="grid grid-cols-2 gap-4 p-4">
            <div>
              <p className="text-gray-300 text-sm">Full Name</p>
              <p className=" text-gray-400 text-sm">{admin.fullName}</p>
            </div>
           
            <div className="text-right">
              <p className="text-gray-300 text-sm">Created On</p>
              <p className="text-sm text-gray-400">
                {admin.createdAt
                  ? new Date(admin.createdAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                  : "N/A"}
              </p>
            </div>

            <div>
              <p className="text-gray-300 text-sm">Email Address</p>
              <p className="text-sm text-gray-400">{admin.email}</p>
            </div>
          </div>

          {admin.documentImage && (
            <div className="flex flex-col justify-center items-center">
              <h3 className="text-sm mb-2 text-gray-300">University ID Card</h3>
              <img
                src={admin.documentImage}
                alt="Admin Document"
                className="w-[90%] max-w-[350px] max-h-48 object-contain "
                onError={(e) => {
                  e.target.onError = null;
                  e.target.src = "https://via.placeholder.com/350";
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
