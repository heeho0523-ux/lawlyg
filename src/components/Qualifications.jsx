import React, { useState } from 'react';
import { Wallet, Scale, Calculator, AlertCircle } from 'lucide-react';

const Qualifications = () => {
    const [activeTab, setActiveTab] = useState('rehab'); // rehab or bankruptcy

    const rehabItems = [
        { icon: <Wallet size={28} />, title: "소득 필수", desc: "급여소득자 또는 영업소득자 (4대보험 미가입자, 아르바이트 가능)" },
        { icon: <Scale size={28} />, title: "채무 초과", desc: "소유한 재산(부동산, 예금 등)보다 갚아야 할 빚이 더 많아야 합니다." },
        { icon: <Calculator size={28} />, title: "부채 한도", desc: "무담보 채무 10억 원 이하, 담보부 채무 15억 원 이하." },
        { icon: <AlertCircle size={28} />, title: "지급 불능", desc: "현재 빚을 갚기 어려운 상태이거나 지급 불능이 예상되어야 합니다." },
    ];

    const bankruptcyItems = [
        { icon: <Wallet size={28} />, title: "소득 무관", desc: "소득이 없거나, 최저생계비 미만의 소득만 있어야 합니다." },
        { icon: <Scale size={28} />, title: "채무 초과", desc: "채무가 재산보다 현저히 많아야 합니다." },
        { icon: <Calculator size={28} />, title: "채무 액수", desc: "채무 액수에 대한 특별한 제한은 없습니다." },
        { icon: <AlertCircle size={28} />, title: "지급 불능", desc: "모든 채무를 변제할 수 없는 지급불능 상태여야 합니다." },
    ];

    const items = activeTab === 'rehab' ? rehabItems : bankruptcyItems;

    return (
        <section id="자격요건" className="py-20 bg-bg-beige">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <span className="text-primary-accent font-bold tracking-widest text-sm uppercase mb-2 block">QUALIFICATIONS</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
                        신청 자격 요건
                    </h2>
                    <p className="text-gray-600 mb-8">
                        개인회생과 개인파산, 나에게 맞는 제도를 확인해보세요.
                    </p>

                    {/* Toggle Switch */}
                    <div className="inline-flex bg-white rounded-full p-1 shadow-md mb-12">
                        <button
                            onClick={() => setActiveTab('rehab')}
                            className={`px-8 py-3 rounded-full text-lg font-bold transition-colors duration-300 ${activeTab === 'rehab' ? 'bg-primary-dark text-white' : 'text-gray-500 hover:text-primary-dark'}`}
                        >
                            개인회생
                        </button>
                        <button
                            onClick={() => setActiveTab('bankruptcy')}
                            className={`px-8 py-3 rounded-full text-lg font-bold transition-colors duration-300 ${activeTab === 'bankruptcy' ? 'bg-primary-dark text-white' : 'text-gray-500 hover:text-primary-dark'}`}
                        >
                            개인파산
                        </button>
                    </div>

                    <h3 className="text-2xl font-bold text-primary-dark mb-4">
                        {activeTab === 'rehab' ? '개인회생이란?' : '개인파산이란?'}
                    </h3>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                        {activeTab === 'rehab'
                            ? "일정한 소득이 있는 채무자가 3년~5년간 원금의 일부를 변제하면 나머지를 탕감받는 제도입니다."
                            : "채무자가 모든 재산으로도 채무를 변제할 수 없을 때, 법원의 선고로 모든 채무에 대한 책임을 면제받는 제도입니다."}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {items.map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-lg flex items-start space-x-6 hover:-translate-y-1 transition-transform">
                            <div className="bg-primary-dark text-white p-4 rounded-full flex-shrink-0">
                                {item.icon}
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                                <p className="text-gray-600 leading-snug">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Qualifications;
