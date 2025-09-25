import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Html5Qrcode } from "html5-qrcode";
import axiosInstance from "../../api/axiosInstance";

export default function QrScanner() {
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");
  const [verifiedVehicleOwner, setVerifiedVehicleOwner] = useState(null);

  const html5QrCodeRef = useRef(null);
  const scannerRunningRef = useRef(false);
  const isStoppingRef = useRef(false);
  const location = useLocation();

  const stopScanner = async () => {

    if (!scannerRunningRef.current || isStoppingRef.current) return;

    isStoppingRef.current = true;
    try {
      if (html5QrCodeRef.current) {
        await html5QrCodeRef.current.stop();
        await html5QrCodeRef.current.clear();
      }
      scannerRunningRef.current = false;
    } catch (err) {
      console.warn("Error stopping scanner:", err);
    } finally {
      isStoppingRef.current = false;
    }
  };

  useEffect(() => {
    if (scanning) {
      html5QrCodeRef.current = new Html5Qrcode("reader");

      html5QrCodeRef.current
        .start(
          { facingMode: "environment" },
          { fps: 10, qrbox: window.innerWidth < 500 ? 200 : 250 },
          async (decodedText) => {
            try {
              const parsed = JSON.parse(decodedText);
              const response = await axiosInstance.post(
                "/vehicle-owners/verify",
                parsed
              );

              setVerifiedVehicleOwner(response.data.data);
              setError("");
              await stopScanner();
              setScanning(false);
            } catch (err) {
              setError(
                  (err.response?.data?.message || "Invalid QR or Server Error")
              );
              await stopScanner();
              setScanning(false);
            }
          },
          () => {}
        )
        .then(() => {
          scannerRunningRef.current = true;
        })
        .catch((err) => {
          setError("Camera access failed: " + err.message);
          setScanning(false);
        });
    } else {
      stopScanner();
    }

    return () => {
      stopScanner();
    };
  }, [scanning]);

  useEffect(() => {
    if (scanning) {
      stopScanner();
    }
  }, [location]);

 return (
  <div className="pt-20 ml-0 md:ml-[16.66%] text-center h-full flex flex-col items-center">
    <h2 className="text-2xl font-bold mb-4 text-gray-300">Scan QR Code</h2>

    {!scanning && (
      <button
        onClick={() => {
          setError("");
          setVerifiedVehicleOwner(null);
          setScanning(true);
        }}
        className="px-4 py-2 bg-[#3870e9] hover:bg-[#215ee0] text-white rounded"
      >
        Start Scanning
      </button>
    )}

    {scanning && (
      <div className="flex w-full px-5 flex-col items-center">
        <div
          id="reader"
          className="w-full md:w-[300px] border rounded shadow-md mx-auto"
        ></div>


        <button
          onClick={() => setScanning(false)}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Stop Scanning
        </button>
      </div>
    )}

    {error && <p className="mt-4 text-red-600 font-medium">{error}</p>}

    {verifiedVehicleOwner && (
      <div className="mt-12 w-full flex justify-center">
        <div className="flex flex-col justify-between shadow-2xl bg-gradient-to-b from-[#132737] to-[#081e2d] rounded-lg overflow-hidden w-full max-w-sm">
          <div className="m-5 p-5 flex items-start justify-between border border-gray-700 rounded-lg">
            <img
              src={verifiedVehicleOwner.image || "https://via.placeholder.com/80"}
              alt="Vehicle Owner"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div className="text-lg">{verifiedVehicleOwner.fullName}</div>
          </div>

          <div className="m-5 p-5 flex flex-col justify-start space-y-3 text-sm items-start border text-gray-400 border-gray-700 rounded-lg">
            <p><span className="text-gray-200">Email:</span> {verifiedVehicleOwner.email || "N/A"}</p>
            <p><span className="text-gray-200">NID:</span> {verifiedVehicleOwner.nid || "N/A"}</p>
            <p><span className="text-gray-200">Vehicle Type:</span> {verifiedVehicleOwner.vehicleType || "N/A"}</p>
            <p><span className="text-gray-200">Vehicle Plate Number:</span> {verifiedVehicleOwner.vehiclePlateNumber}</p>
            <p><span className="text-gray-200">Chassis No:</span> {verifiedVehicleOwner.chassisNumber}</p>
          </div>

          <div className="text-[#34aa65] text-center text-lg pt-1 pb-4">
            ✅ Verified Successfully
          </div>
        </div>
      </div>
    )}

  </div>
);

}
