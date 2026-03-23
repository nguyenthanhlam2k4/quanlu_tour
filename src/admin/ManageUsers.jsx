import { useEffect, useState } from "react";
import { collection, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { ListUser } from "../components/admin/ListUser";
import { AddUser } from "../components/admin/AddUser";
import { EditUserModal } from "../components/admin/EditUserModal";
import Swal from "sweetalert2";

export const ManageUsers = ({ userData }) => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [editUser, setEditUser] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [showDeleted, setShowDeleted] = useState(false);
  const currentUid = userData?.id;

  const fetchUsers = async () => {
    const snap = await getDocs(collection(db, "users"));
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setUsers(data);
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSoftDelete = async (user) => {
    if (user.id === currentUid) {
      return Swal.fire({ icon: "error", title: "Không thể xóa chính mình!", confirmButtonColor: "#3b82f6" });
    }
    if (user.role === "admin") {
      return Swal.fire({ icon: "error", title: "Không thể xóa tài khoản Admin!", confirmButtonColor: "#3b82f6" });
    }
    const result = await Swal.fire({
      title: `Ẩn ${user.name}?`,
      text: "Bạn có thể khôi phục lại sau.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
    });
    if (!result.isConfirmed) return;
    await updateDoc(doc(db, "users", user.id), { deleted: true });
    fetchUsers();
    Swal.fire({ icon: "success", title: "Đã ẩn user!", timer: 1500, showConfirmButton: false });
  };

  const handleHardDelete = async (user) => {
    const result = await Swal.fire({
      title: `Xóa vĩnh viễn ${user.name}?`,
      text: "Không thể khôi phục sau khi xóa!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Xóa vĩnh viễn",
      cancelButtonText: "Hủy",
    });
    if (!result.isConfirmed) return;
    await deleteDoc(doc(db, "users", user.id));
    fetchUsers();
    Swal.fire({ icon: "success", title: "Đã xóa vĩnh viễn!", timer: 1500, showConfirmButton: false });
  };

  const handleRestore = async (user) => {
    await updateDoc(doc(db, "users", user.id), { deleted: false });
    fetchUsers();
    Swal.fire({ icon: "success", title: "Đã khôi phục!", timer: 1500, showConfirmButton: false });
  };

  const filtered = users
    .filter((u) => {
      const matchSearch =
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase());
      const matchRole = filterRole === "all" || u.role === filterRole;
      return matchSearch && matchRole;
    })
    .sort((a, b) => {
      const aTime = a.createdAt?.seconds || 0;
      const bTime = b.createdAt?.seconds || 0;
      return sortOrder === "newest" ? bTime - aTime : aTime - bTime;
    });

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white rounded-2xl shadow p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-700">
            {showDeleted ? "🗑 Thùng rác" : "Danh sách Users"}
          </h2>
          <div className="flex gap-3">
            {!showDeleted && (
              <>
                <input
                  type="text"
                  placeholder="🔍 Tìm kiếm..."
                  className="border rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-300"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button
                  onClick={() => setShowAdd(true)}
                  className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-1.5 rounded-lg transition"
                >
                  + Thêm User
                </button>
              </>
            )}
            <button
              onClick={() => setShowDeleted(!showDeleted)}
              className={`text-sm px-4 py-1.5 rounded-lg transition border ${showDeleted
                  ? "bg-gray-100 text-gray-600 border-gray-200"
                  : "text-red-400 border-red-200 hover:bg-red-50"
                }`}
            >
              {showDeleted ? "← Quay lại" : "🗑 Thùng rác"}
            </button>
          </div>
        </div>

        {/* Filter & Sort - chỉ hiện khi không ở thùng rác */}
        {!showDeleted && (
          <div className="flex gap-3 mb-4">
            <select className="border rounded-lg px-3 py-1.5 text-sm outline-none" value={filterRole} onChange={(e) => setFilterRole(e.target.value)}>
              <option value="all">Tất cả Role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
            <select className="border rounded-lg px-3 py-1.5 text-sm outline-none" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="newest">Mới nhất</option>
              <option value="oldest">Cũ nhất</option>
            </select>
          </div>
        )}

        {/* Table */}
        {showDeleted ? (
          <ListUser
            users={filtered.filter((u) => u.deleted)}
            isDeleted
            onRestore={handleRestore}
            onHardDelete={handleHardDelete}
          />
        ) : (
          <ListUser
            users={filtered.filter((u) => !u.deleted)}
            currentUid={currentUid}
            onEdit={setEditUser}
            onDelete={handleSoftDelete}
          />
        )}
      </div>

      {editUser && (
        <EditUserModal
          editUser={editUser}
          currentUid={currentUid}
          userData={userData}
          onClose={() => setEditUser(null)}
          onSaved={fetchUsers}
        />
      )}

      {showAdd && <AddUser onClose={() => setShowAdd(false)} onAdded={fetchUsers} />}
    </div>
  );
};