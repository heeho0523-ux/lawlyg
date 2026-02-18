import React, { useState } from 'react';
import { X } from 'lucide-react';

const FloatingBanner = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
            <div className="bg-[#3E1A1A] text-white p-4 rounded-t-xl rounded-bl-xl shadow-2xl w-80 mb-4 relative animate-bounce-slow">
                <button
                    onClick={() => setIsVisible(false)}
                    className="absolute top-2 right-2 text-white/50 hover:text-white"
                >
                    <X size={16} />
                </button>
                <h4 className="font-bold text-lg mb-2">무료 상담 신청</h4>
                <p className="text-sm text-gray-300 mb-4">24시간 이내 즉시 답변</p>
                <form className="space-y-2">
                    <input type="text" placeholder="이름" className="w-full px-3 py-2 rounded text-gray-900 text-sm" />
                    <input type="text" placeholder="연락처" className="w-full px-3 py-2 rounded text-gray-900 text-sm" />
                    <button type="button" className="w-full bg-[#A68A64] py-2 rounded font-bold hover:bg-[#8e7452] transition-colors">
                        상담 신청하기
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FloatingBanner;
