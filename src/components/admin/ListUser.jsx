const formatDate = (timestamp) => {
    if (!timestamp) return "—";
    return new Date(timestamp.seconds * 1000).toLocaleDateString("vi-VN");
};

export const ListUser = ({ users, currentUid, isDeleted, onEdit, onDelete, onRestore, onHardDelete }) => {
    if (isDeleted) {
        if (users.length === 0) return (
            <p className="text-center text-gray-400 py-6">Thùng rác trống</p>
        );
        return (
            <table className="w-full text-sm">
                <thead>
                    <tr className="text-gray-400 text-left border-b">
                        <th className="pb-3">User</th>
                        <th className="pb-3">Email</th>
                        <th className="pb-3">Role</th>
                        <th className="pb-3"></th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id} className="border-b hover:bg-gray-50 transition opacity-60">
                            <td className="py-3 flex items-center gap-3">
                                <img src={user.image || `https://ui-avatars.com/api/?name=${user.name}`} alt={user.name} className="w-9 h-9 rounded-full object-cover grayscale" />
                                <span className="font-medium text-gray-500 line-through">{user.name}</span>
                            </td>
                            <td className="py-3 text-gray-400">{user.email}</td>
                            <td className="py-3">
                                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-400">
                                    {user.role}
                                </span>
                            </td>
                            <td className="py-3">
                                <div className="flex gap-2">
                                    <button onClick={() => onRestore(user)} className="border rounded-lg px-3 py-1 text-xs hover:bg-green-50 hover:text-green-600 hover:border-green-300 transition">
                                        Khôi phục
                                    </button>
                                    <button onClick={() => onHardDelete(user)} className="border border-red-200 rounded-lg px-3 py-1 text-xs text-red-400 hover:bg-red-50 hover:text-red-600 transition">
                                        Xóa vĩnh viễn
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        );
    }

    const canDelete = (user) => user.id !== currentUid && user.role !== "admin";

    return (
        <table className="w-full text-sm">
            <thead>
                <tr className="text-gray-400 text-left border-b">
                    <th className="pb-3">User</th>
                    <th className="pb-3">Email</th>
                    <th className="pb-3">Role</th>
                    <th className="pb-3">Ngày tạo</th>
                    <th className="pb-3"></th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-gray-50 transition">
                        <td className="py-3 flex items-center gap-3">
                            <img src={user.image || `https://ui-avatars.com/api/?name=${user.name}`} alt={user.name} className="w-9 h-9 rounded-full object-cover" />
                            <span className="font-medium text-gray-700">{user.name}</span>
                        </td>
                        <td className="py-3 text-gray-500">{user.email}</td>
                        <td className="py-3">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${user.role === "admin" ? "bg-purple-100 text-purple-600" : "bg-green-100 text-green-600"}`}>
                                {user.role}
                            </span>
                        </td>
                        <td className="py-3 text-gray-500">{formatDate(user.createdAt)}</td>
                        <td className="py-3">
                            <div className="flex gap-2">
                                <button onClick={() => onEdit(user)} className="border rounded-lg px-3 py-1 text-xs hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition">
                                    Sửa
                                </button>
                                <button
                                    onClick={() => onDelete(user)}
                                    disabled={!canDelete(user)}
                                    className={`border rounded-lg px-3 py-1 text-xs transition ${!canDelete(user) ? "opacity-30 cursor-not-allowed" : "hover:bg-red-50 hover:text-red-500 hover:border-red-300"}`}
                                >
                                    Xóa
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                {users.length === 0 && (
                    <tr><td colSpan={5} className="text-center text-gray-400 py-6">Không tìm thấy user nào</td></tr>
                )}
            </tbody>
        </table>
    );
};