export default function VehicleOwnerModal({ vehicleOwner, onClose }) {
  if (!vehicleOwner) return null;

  return (
    <div className="fixed inset-0 z-50 flex px-5 items-center justify-center backdrop-blur-sm bg-black/30">
      <div className="bg-gradient-to-b from-[#132737] to-[#081e2d] text-gray-300 p-4 rounded-lg shadow-lg w-full md:w-[450px] relative  max-h-[98vh]">
        
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-red-700 text-xl"
          aria-label="Close vehicleOwner details modal"
        >
          ✕
        </button>

        <h2 className="text-2xl font-medium mb-4 text-center">
          Vehicle Owner details
        </h2>

          <div className="rounded-lg shadow py-4 px-4 md:px-8 flex justify-between items-center gap-4 border border-gray-700">
          <div className="flex justify-start">
             <img
              src={vehicleOwner.image}
              alt={`${vehicleOwner.fullName || "vehicleOwner"} Profile`}
              onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://via.placeholder.com/64";
              }}
              className="w-20 h-20 rounded-full object-cover border"
            />
            <div className="pl-4 md:pl-6 pt-2">
              <h2 className="">{vehicleOwner.fullName}</h2>
              <p className="text-gray-400 text-sm pt-2">{vehicleOwner.email || "Admin"}</p>
            </div>
          </div>

          <div className="pb-3 h-full">
            <h2 className="w-full text-sm mb-2 text-right">Status</h2>
            <h3 className="text-sm text-gray-400 text-right">{vehicleOwner.status}</h3>
          </div>
        </div>

        <div className="rounded-lg shadow mt-6 py-4 px-4 border border-gray-700 min-h-[200px]">
          <div className="grid grid-cols-2 gap-5 p-4">
            <div>
              <p className="text-gray-300 text-sm">NID</p>
              <p className="text-gray-400 text-sm">{vehicleOwner.nid}</p>
            </div>
           
            <div className="text-right">
              <p className="text-gray-300 text-sm">Vehicle Type</p>
              <p className="text-sm text-gray-400">{vehicleOwner.vehicleType}</p>
            </div>

            <div className="">
              <p className="text-gray-300 text-sm">Phone Number</p>
              <p className="text-sm text-gray-400">{vehicleOwner.phoneNumber}</p>
            </div>

            <div className="text-right">
              <p className="text-gray-300 text-sm">Vehicle Plate number</p>
              <p className="text-sm text-gray-400">{vehicleOwner.vehiclePlateNumber}</p>
            </div>

            <div className="">
              <p className="text-gray-300 text-sm">Address</p>
              <p className="text-sm text-gray-400">{vehicleOwner.address}</p>
            </div>

            <div className="text-right">
              <p className="text-gray-300 text-sm">Chassis Number</p>
              <p className="text-sm text-gray-400">{vehicleOwner.chassisNumber}</p>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-1 md:grid-cols-2">
              {vehicleOwner.licenseImage && (
                <div className="flex flex-col justify-center items-center">
                  <h3 className="text-sm mb-2 text-gray-300">Vehicle Reg. Certificate</h3>
                  <img
                    src={vehicleOwner.licenseImage}
                    alt="Admin Document"
                    className="w-[90%] max-w-[350px] max-h-48 object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/350";
                    }}
                  />
                </div>
              )}

              {vehicleOwner.documentImage && (
                <div className="flex flex-col justify-center items-center">
                  <h3 className="text-sm mb-2 text-gray-300">University ID Card</h3>
                  <img
                    src={vehicleOwner.documentImage}
                    alt="Admin Document"
                    className="w-[90%] max-w-[350px] max-h-48 object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/350";
                    }}
                  />
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}
