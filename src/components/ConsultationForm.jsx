import React from 'react';

const ConsultationForm = () => {
    return (
        <section id="consultation" className="bg-primary-dark py-20">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-12 items-start">
                    {/* Left Side: Text */}
                    <div className="lg:w-1/2 text-white">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            여러분의 고민,<br />
                            <span className="text-primary-accent">이용구 법무사</span>가<br />
                            해결해 드리겠습니다.
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-8">
                            당신의 아픔, 이제 저희가 짊어지고 해결해드리겠습니다.<br />
                            당신의 재기를 위한 가장 든든한 법률 조력자가 되겠습니다.
                        </p>
                    </div>

                    {/* Right Side: Form */}
                    <div className="lg:w-1/2 w-full bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                        <h3 className="text-xl text-white font-bold mb-6">무료 상담 신청</h3>
                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="이름"
                                    className="w-full bg-white rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary-accent text-gray-900"
                                />
                                <select className="w-full bg-white rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary-accent text-gray-900">
                                    <option value="">상담내용 선택</option>
                                    <option value="개인회생">개인회생</option>
                                    <option value="개인파산">개인파산</option>
                                    <option value="기타">기타</option>
                                </select>
                            </div>
                            <input
                                type="text"
                                placeholder="연락처"
                                className="w-full bg-white rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary-accent text-gray-900"
                            />
                            <select className="w-full bg-white rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary-accent text-gray-900">
                                <option value="">지역 선택</option>
                                <option value="서울">서울</option>
                                <option value="경기">경기</option>
                                <option value="대전">대전</option>
                                <option value="기타">기타</option>
                            </select>
                            <textarea
                                placeholder="간단한 상담 내용을 입력해주세요."
                                rows="4"
                                className="w-full bg-white rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary-accent text-gray-900 resize-none"
                            ></textarea>

                            <div className="flex items-center space-x-2 text-white text-sm">
                                <input type="checkbox" id="privacy" className="rounded text-primary-accent focus:ring-primary-accent" />
                                <label htmlFor="privacy">개인정보 수집 및 이용 동의</label>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary-accent text-white font-bold py-4 rounded-lg hover:bg-[#8e7452] transition-colors"
                            >
                                실시간 상담 신청하기
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ConsultationForm;
