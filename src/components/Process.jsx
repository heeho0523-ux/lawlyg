import React from 'react';
import { FileText, Edit3, ShieldCheck, Gavel, CheckCircle } from 'lucide-react';

const Process = () => {
    const steps = [
        { icon: <FileText size={24} />, title: "서류준비", desc: "기본 서류 안내 및 발급" },
        { icon: <Edit3 size={24} />, title: "신청서 작성", desc: "법원 접수 서류 작성" },
        { icon: <ShieldCheck size={24} />, title: "금지명령", desc: "독촉/추심 즉시 중단" },
        { icon: <Gavel size={24} />, title: "법원심사", desc: "보정권고 및 개시결정" },
        { icon: <CheckCircle size={24} />, title: "인가결정", desc: "최종 변제계획 인가" },
    ];

    return (
        <section id="진행절차" className="py-20 bg-bg-beige border-t border-gray-200">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-primary-accent font-bold tracking-widest text-sm uppercase mb-2 block">PROCESS</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">
                        진행 절차
                    </h2>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 -translate-y-1/2 z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="relative z-10 flex flex-col items-center text-center bg-bg-beige lg:bg-transparent p-4">
                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-4 border-2 border-primary-dark text-primary-dark">
                                    {step.icon}
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                                <p className="text-sm text-gray-500">{step.desc}</p>

                                {/* Mobile Connectors */}
                                {index < steps.length - 1 && (
                                    <div className="lg:hidden h-8 w-0.5 bg-gray-300 my-4"></div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
