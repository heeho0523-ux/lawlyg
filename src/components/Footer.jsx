import React from 'react';
import { MapPin, Phone, Bus, Train } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="오시는 길" className="bg-white">
            {/* Contact & Location Section - Win & Winners Reference Style */}
            <section className="py-24 bg-[#F9F9F9]">
                <div className="container mx-auto px-4 max-w-6xl">
                    {/* [Top] Center Header */}
                    <div className="text-center mb-16">
                        <span className="text-sm font-medium text-gray-500 tracking-[0.2em] uppercase mb-4 block">Contact Us</span>
                        <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a1a] mb-6">
                            오시는 길
                        </h2>
                        <p className="text-gray-500 leading-relaxed font-light text-lg">
                            의뢰인의 새로운 출발을 위해 언제나 열려있습니다.<br />
                            마음 편히 방문해주세요.
                        </p>
                    </div>

                    {/* [Bottom] Grid Layout (Form : Map = 4 : 6) */}
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 lg:gap-12 min-h-[500px]">

                        {/* [Left] Consultation Form (col-span-2) */}
                        <div className="lg:col-span-2 flex flex-col justify-center mb-12 lg:mb-0">
                            <div className="pl-5 border-l-4 border-[#5D1818] mb-10">
                                <h3 className="text-2xl font-bold text-[#1a1a1a]">24시간 법률상담 상담신청</h3>
                                <p className="text-gray-500 text-sm mt-2 font-light">
                                    여러분의 고민, 편하게 남겨만 주세요.<br />
                                    내 가족의 일처럼 해결해드리겠습니다.
                                </p>
                            </div>

                            <form className="space-y-8">
                                {/* Category Radio Group */}
                                <div className="space-y-3">
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                        {['개인회생 문의', '개인파산 문의', '법인회생파산 문의', '일반회생 문의'].map((item, idx) => (
                                            <label key={idx} className="flex items-center cursor-pointer hover:text-[#5D1818] transition-colors">
                                                <div className="w-4 h-4 rounded-full border border-gray-300 mr-2 flex items-center justify-center">
                                                    <div className="w-2 h-2 rounded-full bg-[#5D1818] opacity-0 radio-check transition-opacity"></div>
                                                </div>
                                                {item}
                                                <input type="radio" name="category" className="hidden peer" />
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Phone Input (Underline Style) */}
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="연락처를 남겨주세요"
                                        className="w-full bg-transparent border-b border-gray-300 py-3 text-lg outline-none focus:border-[#5D1818] transition-colors placeholder-gray-300 text-gray-800"
                                    />
                                </div>

                                {/* Submit Button */}
                                <button className="w-full bg-[#2a2a2a] text-white py-4 font-bold hover:bg-[#5D1818] transition-colors duration-300 shadow-md">
                                    상담 신청하기
                                </button>

                                {/* Privacy Checkbox */}
                                <div className="flex items-center justify-center text-xs text-gray-400">
                                    <input type="checkbox" id="privacy-policy" className="mr-2 accent-[#5D1818]" />
                                    <label htmlFor="privacy-policy">개인정보 수집 및 이용 동의</label>
                                </div>
                            </form>
                        </div>

                        {/* [Right] Map Visualization (col-span-3) */}
                        <a
                            href="https://map.naver.com/p/search/이용구법무사사무소"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="lg:col-span-3 relative h-[400px] lg:h-auto min-h-[450px] bg-gray-100 block group overflow-hidden"
                        >
                            {/* Background Map Image */}
                            <img
                                src="/daejeon-map.png"
                                alt="대전 지도 배경"
                                className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 transition-transform duration-1000 group-hover:scale-105 group-hover:opacity-80 group-hover:grayscale-0"
                            />

                            {/* Overlay Layout */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="relative">
                                    {/* Black Info Box */}
                                    <div className="bg-[#1a1a1a] text-white px-10 py-6 shadow-2xl relative z-20 text-center min-w-[240px]">
                                        <h3 className="text-xl font-bold">이용구 법무사 사무소</h3>
                                        <span className="text-xs text-gray-400 tracking-wider block mt-1">오시는 길 자세히보기</span>
                                    </div>

                                    {/* L-Shape Line Animation */}
                                    <div className="absolute top-full right-1/2 w-px h-16 bg-[#1a1a1a] z-10 origin-top animate-[growDown_1s_ease-out_forwards]"></div>
                                    <div className="absolute top-[calc(100%+4rem)] right-1/2 w-16 h-px bg-[#1a1a1a] z-10 origin-right animate-[growRight_1s_ease-out_0.5s_forwards]"></div>

                                    {/* Dot */}
                                    <div className="absolute top-[calc(100%+4rem)] right-[calc(50%-4rem)] w-3 h-3 bg-[#5D1818] rounded-full -translate-y-1/2 shadow-lg z-20 animate-[fadeIn_0.5s_ease-out_1.5s_forwards] opacity-0">
                                        <div className="absolute inset-0 rounded-full bg-[#5D1818] animate-ping opacity-75"></div>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            </section>

            {/* Bottom Footer */}
            <div className="bg-[#111111] py-12 text-gray-500 text-sm">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start">
                    <div className="mb-8 md:mb-0">
                        <h2 className="text-2xl font-bold text-white mb-4">
                            이용구 <span className="text-[#A68A64]">법무사 사무소</span>
                        </h2>
                        <p className="max-w-xs leading-relaxed">
                            25년 경력의 노하우로 의뢰인의 새로운 출발을 든든하게 지원합니다.
                        </p>
                    </div>

                    <div className="mb-8 md:mb-0">
                        <h3 className="text-white font-bold mb-4">Business Hour</h3>
                        <ul className="space-y-2">
                            <li>평일 09:00 ~ 18:00</li>
                            <li>토요일 09:00 ~ 12:00</li>
                            <li>일요일/공휴일 휴무</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4">Contact Info</h3>
                        <ul className="space-y-2">
                            <li>대전광역시 서구 둔산중로 66 매트로팰리스 405호</li>
                            <li>0507-1337-8460</li>
                        </ul>
                    </div>
                </div>
                <div className="container mx-auto px-4 pt-8 mt-8 border-t border-gray-800 text-xs text-gray-600">
                    상호명: 이용구 법무사 사무소 | 대표: 이용구 | 사업자등록번호: 217-03-49354 <br />
                    주소: 대전광역시 서구 둔산중로 66 | 개인정보관리책임자: 이용구
                </div>
            </div>
        </footer>
    );
};

export default Footer;
