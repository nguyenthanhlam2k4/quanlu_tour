import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../services/firebase";

export const EditUserModal = ({ editUser, currentUid, userData, onClose, onSaved }) => {
    const [editName, setEditName] = useState(editUser.name);
    const [editRole, setEditRole] = useState(editUser.role);

    const handleSave = async () => {
        if (editUser.id === currentUid && editRole !== userData?.role) {
            return alert("Không thể tự đổi role của chính mình!");
        }
        await updateDoc(doc(db, "users", editUser.id), {
            name: editName,
            role: editRole,
        });
        onSaved();
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-80">
                <h3 className="text-lg font-bold mb-4 text-gray-700">Sửa User</h3>

                <label className="text-sm text-gray-500">Tên</label>
                <input
                    className="w-full border rounded-lg px-3 py-2 mb-3 mt-1 text-sm outline-none focus:ring-2 focus:ring-blue-300"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                />

                <label className="text-sm text-gray-500">Role</label>
                <select
                    className="w-full border rounded-lg px-3 py-2 mb-1 mt-1 text-sm outline-none disabled:bg-gray-100"
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    disabled={editUser.id === currentUid}
                >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>

                {editUser.id === currentUid && (
                    <p className="text-xs text-orange-400 mb-3">⚠️ Không thể đổi role của chính mình</p>
                )}

                <div className="flex gap-2 mt-3">
                    <button onClick={handleSave} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-2 text-sm transition">Lưu</button>
                    <button onClick={onClose} className="flex-1 border rounded-lg py-2 text-sm hover:bg-gray-50 transition">Hủy</button>
                </div>
            </div>
        </div>
    );
};  