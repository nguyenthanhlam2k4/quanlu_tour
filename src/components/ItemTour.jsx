import React, { useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";

export const ItemTour = ({ db }) => {
    const [liked, setLiked] = useState(false);
    return (
        <div className="tour-item rounded-2xl shadow-md overflow-hidden w-70">
            <div className="relative overflow-hidden" style={{ aspectRatio: "9/13" }}>
                {/* Ảnh scale */}
                <div
                    className="absolute inset-0 transition-transform duration-300 hover:scale-110 "
                    style={{
                        backgroundImage: `url(${db.images})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 10%, transparent 100%)",
                    }}
                />
                {/* Nội dung */}
                <div className="absolute bottom-0 left-0 p-3 text-white">
                    <div className="bg-gray-500/60 rounded-full px-2 py-0.5 inline-block mb-1">
                        <p className="text-xs">{db.location}</p>
                    </div>
                    <h3 className="px-2 mb-1 text-xl font-semibold">{db.title}</h3>
                    <div className="px-2 flex items-center justify-between mt-4">
                        <p className="text-xl text-white font-bold">
                            {Number(db.price).toLocaleString("vi-VN")} VNĐ
                        </p>
                        <button className="border hover:bg-white hover:text-black transition-colors duration-200 text-white text-xs rounded-full px-3 py-1 cursor-pointer">
                            Đặt Ngay
                        </button>
                    </div>
                </div>
                {/* yêu thích */}
                <div className="absolute top-3 right-3 bg-white rounded-full w-10 h-10 flex items-center justify-center cursor-pointer transition-colors duration-200 hover:text-red-400"
                    onClick={() => setLiked(!liked)}>
                    {liked
                        ? <FaHeart className="text-red-400 text-lg" />
                        : <FaRegHeart className="text-gray-400 text-lg" />
                    }
                </div>
            </div>
        </div>
    );
};