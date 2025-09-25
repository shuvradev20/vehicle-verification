import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";
import StatsCards from "../../components/Dashboard/StatsCards"
import AdminsTable from "../../components/Dashboard/AdminsTable";
import ApprovedAdminsList from "../../components/Dashboard/ApprovedAdminsList";
import VehicleOwnerModal from "../../components/Dashboard/VehicleOwnerModel";
import AdminModal from "../../components/Dashboard/AdminModel";
import VehicleOwnersTable from "../../components/Dashboard/VehicleOwnersTable";
export default function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    approvedVehicleOwners: 0,
    pendingVehicleOwners: 0,
    pendingAdmins: 0,
    approvedAdmins: 0
  }); 

  const [pendingVehicleOwners, setPendingVehicleOwners] = useState([]);
  const [vehicleOwnersPage, setVehicleOwnersPage] = useState(1);
  const [vehicleOwnerTotalPages, setVehicleOwnerTotalPages] = useState(1);

  const [pendingAdmins, setPendingAdmins] = useState([]);
  const [adminsPage, setAdminsPage] = useState(1);
  const [adminTotalPages, setAdminTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedVehicleOwner, setSelectedVehicleOwner] = useState(null);
  const [selectedApprovedAdmin, setSelectedApprovedAdmin] = useState(null);
  const [selectedPendingAdmin, setSelectedPendingAdmin] = useState(null);

  async function fetchStats() {
    try {
      const res = await axiosInstance.get("/admin/dashboard-stats");
      if (res.data?.data) setStats(res.data.data);
    } catch {
      setError("Failed to load dashboard stats");
    }
  }

  async function fetchPendingVehicleOwners(page = 1) {
    try {
      const res = await axiosInstance.get(`/vehicle-owners/pending?page=${page}&limit=10`);
      if (res.data?.data) {
        setPendingVehicleOwners(res.data.data.pendingVehicleOwners);
        setVehicleOwnerTotalPages(res.data.data.pagination.totalPages);
      }
    } catch {
      setError("Failed to load pending bikers");
    }
  }

  async function fetchPendingAdmins(page = 1) {
    try {
      const res = await axiosInstance.get(`/admin/pending?page=${page}&limit=10`);
      if (res.data?.data) {
        setPendingAdmins(res.data.data.pendingAdmins || []);
        setAdminTotalPages(res.data.data.pagination.totalPages);
      }
    } catch {
      setError("Failed to load pending admins");
    }
  }

  async function handleApprove(vehicleOwnerId) {
    try {
      await axiosInstance.patch(`/vehicle-owners/${vehicleOwnerId}/approve`);
      setPendingVehicleOwners((prev) =>
        prev.map((b) => (b._id === vehicleOwnerId ? { ...b, status: "approved" } : b))
      )

      setStats((prev) => ({
        ...prev,
        approvedVehicleOwners: prev.approvedVehicleOwners + 1,
        pendingVehicleOwners: prev.pendingVehicleOwners - 1,
      }));

      setTimeout(() => {
        setPendingVehicleOwners((prev) => prev.filter((b) => b._id !== vehicleOwnerId));
      }, 60000);

    } catch {
      setError("Failed to approve biker");
    }
  }

  async function handleReject(vehicleOwnerId) {
    try {
      await axiosInstance.delete(`/vehicle-owners/${vehicleOwnerId}/reject`);
      setPendingVehicleOwners((prev) => prev.filter((b) => b._id !== vehicleOwnerId));
      setStats((prev) => ({
        ...prev,
        pendingVehicleOwners: prev.pendingVehicleOwners - 1,
      }));
    } catch {
      setError("Failed to reject biker");
    }
  }

  async function handleApproveAdmin(adminId) {
    try {
      await axiosInstance.patch(`/admin/${adminId}/approve`);
      setPendingAdmins((prev) =>
        prev.map((a) => (a._id === adminId ? { ...a, status: "approved" } : a))
      )

      setStats((prev) => ({
        ...prev,
        approvedAdmins: prev.approvedAdmins + 1,
        pendingAdmins: prev.pendingAdmins - 1,
      }))

      setTimeout(() => {
        setPendingAdmins((prev) => prev.filter((a) => a._id !== adminId));
      }, 60000);

    } catch {
      setError("Failed to approve admin");
    }
  }

  async function handleRejectAdmin(adminId) {
    try {
      await axiosInstance.delete(`/admin/${adminId}/reject`);
      setPendingAdmins((prev) => prev.filter((a) => a._id !== adminId));
      setStats((prev) => ({
        ...prev,
        pendingAdmins: prev.pendingAdmins - 1,
      }));
    } catch {
      setError("Failed to reject admin");
    }
  }

  const viewSticker = (vehicleOwnerId) => {
    navigate(`/admin-panel/sticker/${vehicleOwnerId}`);
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      await fetchStats();
      await fetchPendingVehicleOwners(vehicleOwnersPage);
      await fetchPendingAdmins(adminsPage);
      setLoading(false);
    })();
  }, [vehicleOwnersPage, adminsPage]);

  if (error) return <div className="p-6 text-red-700">{error}</div>;

  return (
    <div className=" flex flex-col ml-0 md:ml-[16.66%] px-5 md:px-12 py-12 gap-4">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex flex-col lg:w-4/5 gap-4">
          <div className="flex flex-row gap-4 lg:flex-col">
            <div className="flex-1">
              <StatsCards stats={stats} loading={loading}/>
            </div>
            <div className="flex-1 lg:hidden">
              <ApprovedAdminsList setSelectedApprovedAdmin={setSelectedApprovedAdmin} loading={loading} />
            </div>
          </div>

          <div className="w-full">
            <AdminsTable
              pendingAdmins={pendingAdmins}
              handleApproveAdmin={handleApproveAdmin}
              handleRejectAdmin={handleRejectAdmin}
              setSelectedPendingAdmin={setSelectedPendingAdmin}
              page={adminsPage}
              totalPages={adminTotalPages}
              setPage={setAdminsPage}
              loading={loading}
            />
          </div>
        </div>

        <div className="hidden lg:block lg:w-1/5">
            <ApprovedAdminsList setSelectedApprovedAdmin={setSelectedApprovedAdmin} loading={loading}/>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mt-6">
        <div className="w-full md:flex-1">
          <VehicleOwnersTable
            pendingVehicleOwners={pendingVehicleOwners}
            handleApprove={handleApprove}
            handleReject={handleReject}
            setSelectedVehicleOwner={setSelectedVehicleOwner}
            viewSticker={viewSticker}
            page={vehicleOwnersPage}
            totalPages={vehicleOwnerTotalPages}
            setPage={setVehicleOwnersPage}
            loading={loading}
          />
        </div>
      </div>

      <VehicleOwnerModal vehicleOwner={selectedVehicleOwner} onClose={() => setSelectedVehicleOwner(null)} />
      <AdminModal
        admin={selectedPendingAdmin}
        onClose={() => setSelectedPendingAdmin(null)}
      />
      <AdminModal
        admin={selectedApprovedAdmin}
        onClose={() => setSelectedApprovedAdmin(null)}
      />
    </div>
  );
}
