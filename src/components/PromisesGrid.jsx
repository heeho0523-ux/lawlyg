import React from 'react';
import { Ban, MessageCircle, RefreshCw, Calculator, Clock, Lock } from 'lucide-react';

const promises = [
    { icon: <Ban />, title: "추심 해방", desc: "독촉 전화 없는 일상 회복" },
    { icon: <MessageCircle />, title: "직접 소통", desc: "대표 법무사 전담 케어" },
    { icon: <RefreshCw />, title: "안심 환불", desc: "기각 시 수임료 100% 반환" },
    { icon: <Calculator />, title: "책임 변제", desc: "고객 맞춤형 최저 변제율" },
    { icon: <Clock />, title: "당일 접수", desc: "불필요한 대기 시간 제로" },
    { icon: <Lock />, title: "비밀 사수", desc: "가족도 모르는 비밀 보장" },
];

const PromisesGrid = () => {
    return (
        <section className="relative py-24 bg-gray-900 overflow-hidden">
            {/* Background Image Placeholder */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
            <div className="absolute inset-0 bg-primary-dark/80"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16 text-white">
                    <span className="text-primary-accent font-bold tracking-widest text-sm uppercase mb-2 block">PROMISES OF LEE YONG-GU</span>
                    <h2 className="text-3xl md:text-4xl font-bold">
                        이용구 법무사의 약속
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {promises.map((item, index) => (
                        <div key={index} className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-xl hover:bg-white/10 transition-colors duration-300 group">
                            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                                {React.cloneElement(item.icon, { size: 28 })}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                            <p className="text-gray-300 text-sm">
                                {item.desc}
                            </p>
                            <div className="mt-4 text-xs text-gray-400 font-light leading-relaxed">
                                {/* Detailed description simulated */}
                                의뢰인의 상황을 면밀히 분석하여 최적의 솔루션을 제공합니다.
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PromisesGrid;
