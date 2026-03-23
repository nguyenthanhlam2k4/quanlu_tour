// AddUser.jsx
import { useState } from "react";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../services/firebase";
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import Swal from "sweetalert2";

// Firebase config - copy từ firebase.js
const firebaseConfig = {
    apiKey: "AIzaSyD30QgRwelVVj4mzHV0ICpLh86u1a9HGsQ",
    authDomain: "quanly-tour.firebaseapp.com",
    projectId: "quanly-tour",
    storageBucket: "quanly-tour.appspot.com",
    messagingSenderId: "1346211253",
    appId: "1:1346211253:web:2cd97c4f89a75a909e5dfc",
};

// Tạo app phụ để không ảnh hưởng session admin
const secondaryApp = initializeApp(firebaseConfig, "secondary");
const secondaryAuth = getAuth(secondaryApp);

export const AddUser = ({ onClose, onAdded }) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("user");
    const [loading, setLoading] = useState(false);

    const handleAdd = async () => {
        if (!name || !email || !password) {
            return Swal.fire({ icon: "warning", title: "Vui lòng điền đầy đủ!", confirmButtonColor: "#3b82f6" });
        }
        setLoading(true);
        try {
            // Dùng secondaryAuth thay vì auth chính
            const cred = await createUserWithEmailAndPassword(secondaryAuth, email, password);
            await setDoc(doc(db, "users", cred.user.uid), {
                name, email, role,
                createdAt: serverTimestamp(),
                deleted: false,
            });
            // Đăng xuất khỏi app phụ
            await secondaryAuth.signOut();
            onAdded();
            onClose();
            Swal.fire({ icon: "success", title: "Thêm user thành công!", timer: 1500, showConfirmButton: false });
        } catch (error) {
            Swal.fire({ icon: "error", title: "Lỗi!", text: error.message, confirmButtonColor: "#3b82f6" });
        }
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-80">
                <h3 className="text-lg font-bold mb-4 text-gray-700">Thêm User</h3>

                <label className="text-sm text-gray-500">Tên</label>
                <input className="w-full border rounded-lg px-3 py-2 mb-3 mt-1 text-sm outline-none focus:ring-2 focus:ring-blue-300" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nguyễn Văn A" />

                <label className="text-sm text-gray-500">Email</label>
                <input type="email" className="w-full border rounded-lg px-3 py-2 mb-3 mt-1 text-sm outline-none focus:ring-2 focus:ring-blue-300" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@gmail.com" />

                <label className="text-sm text-gray-500">Mật khẩu</label>
                <input type="password" className="w-full border rounded-lg px-3 py-2 mb-3 mt-1 text-sm outline-none focus:ring-2 focus:ring-blue-300" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />

                <label className="text-sm text-gray-500">Role</label>
                <select className="w-full border rounded-lg px-3 py-2 mb-4 mt-1 text-sm outline-none" value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>

                <div className="flex gap-2">
                    <button onClick={handleAdd} disabled={loading} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-2 text-sm transition disabled:opacity-50">
                        {loading ? "Đang thêm..." : "Thêm"}
                    </button>
                    <button onClick={onClose} className="flex-1 border rounded-lg py-2 text-sm hover:bg-gray-50 transition">Hủy</button>
                </div>
            </div>
        </div>
    );
};