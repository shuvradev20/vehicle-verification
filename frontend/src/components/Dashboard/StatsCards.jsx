export default function StatsCards({ stats, loading }) {
  const cards = [
    { label: "Admin Requests", value: stats.pendingAdmins },
    { label: "Vehicle Registrations", value: stats.pendingVehicleOwners },
    { label: "Admins", value: stats.approvedAminds },
    { label: "Vehicle Owners", value: stats.approvedVehicleOwners },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
      {loading
        ? Array(4).fill(0).map((_, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-[#2b3b4d] to-[#5d758e66] p-6 h-24
                         text-gray-200 rounded-lg shadow-xl flex flex-col 
                         justify-center items-center animate-pulse"
            >
              <div className="h-4 w-20 bg-gray-500/50 rounded mb-2"></div>
              <div className="h-6 w-12 bg-gray-500/50 rounded"></div>
            </div>
          ))
        : cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-[#2b3b4d] to-[#5d758e66] p-6 h-24
                         text-gray-200 rounded-lg shadow-xl flex flex-col 
                         justify-center items-center hover:scale-105 
                         transition-transform duration-300"
            >
              <span className="text-sm font-medium text-gray-400">
                {card.label}
              </span>
              <span className="text-2xl font-bold">{card.value}</span>
            </div>
          ))}
    </div>
  );
}
