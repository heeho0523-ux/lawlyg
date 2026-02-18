import React from 'react';
import { User, DollarSign, Clock, TrendingUp } from 'lucide-react';

const features = [
    {
        icon: <User size={32} className="text-white" />,
        title: "1:1 비공개 상담",
        description: "사무장이 아닌 법무사가 직접 상담하고 관리합니다."
    },
    {
        icon: <DollarSign size={32} className="text-white" />,
        title: "합리적인 비용",
        description: "거품 없는 수임료와 분납 시스템으로 부담을 덜어드립니다."
    },
    {
        icon: <Clock size={32} className="text-white" />,
        title: "신속한 금지명령",
        description: "접수 후 평균 3~5일 내 금지명령으로 독촉을 차단합니다."
    },
    {
        icon: <TrendingUp size={32} className="text-white" />,
        title: "확실한 탕감",
        description: "차별화된 전략을 통해 확실한 탕감을 약속합니다."
    }
];

const WhyUs = () => {
    return (
        <section id="소개" className="py-20 bg-bg-beige">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-primary-accent font-bold tracking-widest text-sm uppercase mb-2 block">WHY US</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">
                        왜 '이용구 법무사'여야 할까요?
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-primary-dark p-8 rounded-xl shadow-lg hover:-translate-y-2 transition-transform duration-300">
                            <div className="mb-6 bg-white/10 w-16 h-16 rounded-full flex items-center justify-center">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                            <p className="text-gray-300 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
