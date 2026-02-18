import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative h-screen min-h-[800px] flex items-center justify-center bg-black overflow-hidden">
            {/* Background Image Placeholder with Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black opacity-80 z-0"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-40 z-0"></div>
            <div className="absolute inset-0 bg-black/60 z-10"></div>

            <div className="container mx-auto px-4 z-20 relative pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                >
                    <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
                        지긋지긋한 빚 독촉, <span className="block">신청 즉시 멈춰드립니다.</span>
                    </h2>
                    <p className="text-xl text-gray-300 mb-12 max-w-2xl">
                        법원의 금지명령부터 인가결정까지, 복잡한 절차는 모두 저희에게 맡기세요. <br />
                        당신의 새로운 출발을 책임집니다.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-700 pt-8 mt-16">
                        <div className="flex flex-col">
                            <span className="text-4xl font-bold text-white mb-2">300억+</span>
                            <span className="text-gray-400">누적 탕감액</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-4xl font-bold text-white mb-2">2000건+</span>
                            <span className="text-gray-400">성공 사례</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-4xl font-bold text-white mb-2">25년+</span>
                            <span className="text-gray-400">경력</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
