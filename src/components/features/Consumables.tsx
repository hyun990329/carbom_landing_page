import { motion } from 'framer-motion';
import { Wrench, CheckCircle2 } from 'lucide-react';

export default function Consumables() {
    return (
        <div className="py-24 relative overflow-hidden bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 space-y-8"
                    >
                        <div className="inline-flex items-center space-x-2 bg-secondary/10 border border-secondary/20 px-4 py-2 rounded-full">
                            <Wrench className="w-4 h-4 text-secondary" />
                            <span className="text-sm font-semibold text-secondary">소모품 관리</span>
                        </div>

                        <h3 className="text-3xl md:text-4xl font-bold text-deep-black leading-tight">
                            잊어버려도 괜찮습니다,<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600">알아서 챙겨주는 자동 알림 시스템</span>
                        </h3>

                        <p className="text-lg text-text-dim leading-relaxed">
                            차량 메뉴얼의 복잡한 교체 주기, 더 이상 스트레스 받지 마세요. Carbom은 누적 주행 거리와 과거 정비 데이터(스마트 차계부 연동)를 종합적으로 분석하여, 차량 부품별 최적의 점검 및 교체 타이밍을 예측합니다.
                        </p>

                        <ul className="space-y-4 pt-4">
                            {[
                                '최대 20여 종 핵심 소모품 개별 수명 트래킹',
                                '단순 기간이 아닌 운전자의 주행 패턴 기반 정밀 계산',
                                '교체 시기 임박 시 부품 가격 및 주변 정비소 동시 추천'
                            ].map((item, i) => (
                                <li key={i} className="flex items-start">
                                    <CheckCircle2 className="w-6 h-6 text-secondary mr-3 shrink-0" />
                                    <span className="text-slate-700 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 w-full"
                    >
                        {/* Visual Element representing Consumables Management */}
                        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-lg max-w-lg mx-auto">
                            <div className="flex justify-between items-center mb-6">
                                <h4 className="font-bold text-slate-800 text-lg">교체 필요 항목 <span className="text-error ml-1">2</span></h4>
                                <span className="text-xs text-slate-500">최근 업데이트: 오늘</span>
                            </div>

                            <div className="space-y-4">
                                {/* Item 1: Urgent */}
                                <div className="bg-white rounded-2xl p-4 shadow-sm border border-error/20 relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-error"></div>
                                    <div className="flex justify-between items-end mb-2">
                                        <div>
                                            <h5 className="font-bold text-slate-800">엔진오일 세트</h5>
                                            <p className="text-xs text-error font-medium mt-0.5">교체 시기 도달 (10,500km 주행)</p>
                                        </div>
                                        <span className="text-sm font-bold text-slate-900">0%</span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2 mb-3">
                                        <div className="bg-error h-2 rounded-full w-[98%]"></div>
                                    </div>
                                    <button className="w-full py-2 bg-error/10 hover:bg-error/20 text-error text-xs font-bold rounded-lg transition-colors">
                                        최저가 부품 확인 및 정비 예약
                                    </button>
                                </div>

                                {/* Item 2: Warning */}
                                <div className="bg-white rounded-2xl p-4 shadow-sm border border-warning/20 relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-warning"></div>
                                    <div className="flex justify-between items-end mb-2">
                                        <div>
                                            <h5 className="font-bold text-slate-800">브레이크 패드 (앞)</h5>
                                            <p className="text-xs text-warning font-medium mt-0.5">점검 요망</p>
                                        </div>
                                        <span className="text-sm font-bold text-slate-900">12%</span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2">
                                        <div className="bg-warning h-2 rounded-full w-[88%]"></div>
                                    </div>
                                </div>

                                {/* Item 3: Good */}
                                <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 relative overflow-hidden opacity-70">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-success"></div>
                                    <div className="flex justify-between items-end mb-2">
                                        <div>
                                            <h5 className="font-bold text-slate-800">에어컨 필터</h5>
                                            <p className="text-xs text-slate-500 font-medium mt-0.5">상태 양호</p>
                                        </div>
                                        <span className="text-sm font-bold text-slate-900">65%</span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2">
                                        <div className="bg-success h-2 rounded-full w-[35%]"></div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
