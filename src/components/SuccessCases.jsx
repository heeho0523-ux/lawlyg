import React from 'react';
import { ArrowDown } from 'lucide-react';

const SuccessCases = () => {
    const cases = [
        {
            category: "주식/코인",
            rate: "92% 탕감",
            original: "1억 8,000만 원",
            final: "1440만원",
            monthly: "43만 원",
            period: "36개월"
        },
        {
            category: "도박",
            rate: "90% 탕감",
            original: "9,500만 원",
            final: "950만원",
            monthly: "29만 원",
            period: "36개월"
        },
        {
            category: "사업실패",
            rate: "80% 탕감",
            original: "3억 2,000만 원",
            final: "3840만원",
            monthly: "64만 원",
            period: "60개월"
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-primary-accent font-bold tracking-widest text-sm uppercase mb-2 block">SUCCESS CASES</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
                        결과로 증명합니다. <br />
                        <span className="text-primary-accent">압도적인 탕감 사례</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cases.map((item, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                            <div className="bg-primary-dark p-4 text-center">
                                <span className="inline-block px-3 py-1 bg-primary-accent text-white text-xs font-bold rounded-full mb-1">
                                    {item.category}
                                </span>
                                <h3 className="text-2xl font-bold text-white">{item.rate}</h3>
                            </div>

                            <div className="p-8 text-center">
                                <div className="mb-6">
                                    <p className="text-gray-400 text-sm line-through mb-1">{item.original}</p>
                                    <ArrowDown className="mx-auto text-gray-300 mb-1" size={20} />
                                    <p className="text-3xl font-extrabold text-btn-red">{item.final}</p>
                                </div>

                                <div className="flex justify-between items-center border-t border-gray-100 pt-6 text-sm">
                                    <div>
                                        <span className="text-gray-500 block">월 변제금</span>
                                        <strong className="text-primary-dark text-lg">{item.monthly}</strong>
                                    </div>
                                    <div>
                                        <span className="text-gray-500 block">변제 기간</span>
                                        <strong className="text-gray-700">{item.period}</strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SuccessCases;
