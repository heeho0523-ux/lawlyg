import React from 'react';

const PromiseLetter = () => {
    return (
        <section className="py-24 bg-[#1a1a1a]">
            <div className="container mx-auto px-4 flex justify-center">
                <div className="bg-white max-w-3xl w-full p-12 md:p-16 shadow-2xl relative">
                    <div className="absolute top-0 left-0 w-full h-2 bg-primary-dark"></div>

                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 border-b pb-8 border-gray-200">
                        이용구 법무사는 약속드립니다
                    </h2>

                    <div className="space-y-8 text-gray-700 leading-loose font-serif text-lg">
                        <p>
                            '무조건 가능하다'는 말로 고객을 속여 사건을 수임하는 곳들이 있습니다.
                            개인회생을 알아보는 분들은 경제적으로 힘든 상황 때문에 누구보다 절박하신 분들입니다.
                            그런데 사건이 늘어나면서 면허만 빌려 불법적으로 운영하는 소위 '공장형 사무실'이 기하급수적으로 늘어났습니다.
                        </p>
                        <div className="border-l-4 border-primary-dark pl-6 py-2 bg-gray-50 my-8">
                            <p className="font-bold text-xl text-primary-dark">
                                저희 사무소는 실익이 없는 사건은 절대 맡지 않습니다.
                            </p>
                        </div>
                        <p>
                            인터넷에 떠도는 정보만으로는 정확한 진단이 불가능합니다. 준비해야 할 자료만 수십, 수백 가지이며 진단해야 할 사항도 많습니다.
                            그렇기에 저희는 <strong className="text-black bg-yellow-100 px-1">정확한 진단을 위해 직접 대면 상담을 원칙</strong>으로 합니다.
                            이 과정에서 의뢰인의 의사를 묻고, 솔직하게 가능 여부를 말씀드립니다.
                        </p>
                        <p>
                            개인회생에서 가장 중요한 것은 바로 '변제계획안의 기획'입니다.
                            변제계획안을 어떻게 작성하느냐에 따라 탕감액이 몇 백, 몇 천만 원 더 줄어들고, 매달 납부해야 할 월 변제액도 훨씬 더 많이 줄어들게 됩니다.
                        </p>
                        <p>
                            25년의 전문 경력과 다양한 실무 경험, 그리고 수많은 성공 사례가 증명합니다. 저 이용구 법무사가 여러분의 든든한 버팀목이 되어드리겠습니다.
                        </p>
                    </div>

                    <div className="mt-16 text-right">
                        <p className="text-gray-500 mb-2">이용구 법무사 사무소</p>
                        <div className="text-3xl font-serif font-bold text-primary-dark">
                            이 용 구
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PromiseLetter;
