import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { Navbar } from '../components/admin/Navbar';
import { ManageUsers } from './ManageUsers';
import { ManageTours } from './ManageTours';
import { ManageBookings } from './ManageBookings';
import { onAuthStateChanged } from "firebase/auth";
const pages = {
    "Users": <ManageUsers />,
    "Tours": <ManageTours />,
    "Bookings": <ManageBookings />,
};

export const Dashboard = () => {
    const [active, setActive] = useState(null);
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            console.log("firebaseUser:", firebaseUser);
            if (firebaseUser) {
                const snap = await getDoc(doc(db, "users", firebaseUser.uid));
                setUserData({ id: firebaseUser.uid, ...snap.data() });
            }
        });
        return () => unsubscribe();
    }, []);
    const currentUid = userData?.id;
    console.log("currentUid:", currentUid); // xem có giá trị không
    console.log("userData:", userData);

    return (
        <div className="flex h-screen">
            <Navbar active={active} setActive={setActive} />
            <div className="flex-1 flex flex-col bg-gray-100">
                <div className="flex px-5 py-6 items-center justify-between">
                    <h1 className="text-xl font-semibold text-gray-700">
                        Admin, <span className="text-blue-600 text-2xl font-bold">{userData?.name}</span>
                    </h1>
                    <img
                        src={userData?.image}
                        alt="avatar"
                        className="rounded-full w-10 h-10 object-cover"
                        onError={(e) => console.log("ảnh lỗi:", e)}
                    />
                </div>
                <div className="flex-1 p-6 overflow-auto">
                    {active ? React.cloneElement(pages[active], { userData }) : (
                        <p className="text-gray-400">Chọn menu để xem nội dung</p>
                    )}
                </div>
            </div>
        </div>
    );
};