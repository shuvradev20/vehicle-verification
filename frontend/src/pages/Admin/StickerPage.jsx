import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";
import jsPDF from "jspdf";
import varsityLogo from '/src/assets/logo3.png';

export default function StickerPage() {
  const { vehicleOwnerId } = useParams();
  const [vehicleOwner, setVehicleOwner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const stickerRef = useRef(null);

  useEffect(() => {
    async function fetchVehicleOwner() {
      try {
        const res = await axiosInstance.get(`/vehicle-owners/${vehicleOwnerId}`);
        setVehicleOwner(res.data.data);
      } catch (err) {
        setError("Failed to load vehicleOwner data");
      } finally {
        setLoading(false);
      }
    }
    fetchVehicleOwner();
  }, [vehicleOwnerId]);

  const handlePrint = () => {
    window.print();
  }

 const handleOpenPDF = async () => {
  if (!vehicleOwner) return;

  const pdf = new jsPDF("portrait", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();

  // Sticker size
  const stickerWidth = 70;    // mm
  const stickerHeight = 93.33; // mm
  const x = (pageWidth - stickerWidth) / 2; // center horizontally
  const y = 10; // top margin

  // Background
  const padding = -1; // mm

  pdf.setFillColor(246, 246, 246);
  
  pdf.rect(
    x + padding,
    y + padding,
    stickerWidth - padding * 2,
    stickerHeight - padding * 2,
    "F"
  );


  // Inner border with border-radius
  const innerPadding = 2;
  const borderRadius = 1;
  pdf.setDrawColor(209, 213, 219);
  pdf.setLineWidth(0.3);
  pdf.roundedRect(
    x + innerPadding,
    y + innerPadding,
    stickerWidth - innerPadding * 2,
    stickerHeight - innerPadding * 2,
    borderRadius,
    borderRadius,
    "S"
  );

  // Header: ID & Date
  pdf.setFont("helvetica");
  pdf.setFontSize(11);
  pdf.setTextColor(75, 85, 99);

  pdf.text(`ID: ${vehicleOwner.customId}`, x + 5, y + 9);

  const dateText = formatDate(vehicleOwner.updatedAt);
  const dateWidth = pdf.getTextWidth(dateText);
  pdf.text(dateText, x + stickerWidth - 5 - dateWidth, y + 9);

  // QR code centered
  const qrSize = 58;
  const qrX = x + (stickerWidth - qrSize) / 2;
  const qrY = y + 16;
  pdf.addImage(vehicleOwner.qrImageUrl, "PNG", qrX, qrY, qrSize, qrSize);

  // Footer: Logo + Divider + Text
  const footerY = y + stickerHeight - 8;
  const logoImg = await loadImage(varsityLogo);
  const logoW = 12;
  const logoH = 13;
  const gap = 3;
  const dividerThickness = 0.2;
  const dividerHeight = 7.8;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(17);
  const footerText = "JKKNIU CVAP";
  const textWidth = pdf.getTextWidth(footerText);

  // Center the whole group
  const groupWidth = logoW + gap + dividerThickness + gap + textWidth;
  const groupStartX = x + (stickerWidth - groupWidth) / 2;

  // Logo
  const logoX = groupStartX;
  const logoY = footerY - logoH / 2 - 4;
  pdf.addImage(logoImg, "PNG", logoX, logoY, logoW, logoH);

  // Divider
  const dividerX = logoX + logoW + gap;
  const dividerY = logoY + logoH / 2 - dividerHeight / 2;
  pdf.setDrawColor(209, 213, 219);
  pdf.setLineWidth(dividerThickness);
  pdf.line(dividerX, dividerY, dividerX, dividerY + dividerHeight);

  // Footer text
  const textX = dividerX + gap;
  const textY = footerY - 1.5;
  pdf.setTextColor(50, 96, 131);
  pdf.text(footerText, textX, textY);

  // Open PDF in new tab (preview)
  const blob = pdf.output("blob");
  const url = URL.createObjectURL(blob);
  window.open(url, "_blank");
};

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
  });
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const day = date.getDate(); 
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${month} ${day}, ${year}`; 
}


  if (loading) return <div style={{ padding: "16px", color: "#9ca3af" }}>Loading...</div>;
  if (error) return <div style={{ padding: "16px", color: "#dc2626" }}>{error}</div>;
  if (!vehicleOwner) return <div style={{ padding: "16px", color: "#9ca3af" }}>No vehicleOwner found</div>;

  return (
    <div className="ml-0 md:ml-[16.66%]" style={{ paddingTop: "40px", display: "flex", flexDirection: "column", gap: "16px", justifyContent: "flex-start", alignItems: "center", textAlign: "center", minHeight: "100vh" }}>
      <div>
        <div 
          style={{ 
            display: "flex", 
            gap: "8px" 
          }}> 
            <button 
              onClick={handlePrint} 
              style={{ 
                padding: "4px 16px", 
                backgroundColor: "#3870e9", 
                color: "#ffffff", 
                borderRadius: "4px", 
                boxShadow: "0 1px 2px rgba(0,0,0,0.1)", 
                cursor: "pointer" }} 
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#215ee0"} 
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#3870e9"} 
            > 
              Print Sticker 
            </button> 
            <button 
              onClick={handleOpenPDF} 
              style={{ 
                padding: "4px 16px", 
                color: "#e5e7eb", 
                cursor: "pointer", 
                textUnderlineOffset: "4px" 
              }} 
              onMouseOver={(e) => e.currentTarget.style.textDecoration = "underline"} 
              onMouseOut={(e) => e.currentTarget.style.textDecoration = "none"} 
            >
               Open PDF 
            </button>
          </div>

      </div>
      <div 
          id="sticker-print"
          ref={stickerRef}
          style={{
            backgroundColor: "rgb(246, 246, 246)",
            padding: "10px",            
            display: "inline-block"
          }}
        >
          <div
            style={{
              width: "220px",           
              aspectRatio: "3 / 4",     
              border: "1px solid #d1d5db",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "8px",
              borderRadius: "4px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", color: "#4b5563" }}>
              <span>ID: {vehicleOwner.customId}</span>
              <span>{formatDate(vehicleOwner.updatedAt)}</span>
            </div>

            <div style={{ flex: 1, display: "flex", backgroundColor: "#f6f6f6", justifyContent: "center", alignItems: "center", padding: "4px" }}>
              <img 
                src={vehicleOwner.qrImageUrl} 
                alt="QR Code" 
                style={{ width: "180px", backgroundColor: "#f6f6f6", height: "180px", objectFit: "contain" }} 
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "#4b5563" }}>
              <img src={varsityLogo} alt="Varsity Logo" style={{ width: "26px", height: "29px", objectFit: "cover" }} />
              <div className="border-l-[#d1d5db] border-l-1 h-6 ml-0.5"></div> 
              <p className="text-[#326083] text-lg font-semibold">JKKNIU CVAP</p>
            </div>
          </div>
      </div>

    </div>
  );
}
