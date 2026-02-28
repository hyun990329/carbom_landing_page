import { motion } from 'framer-motion';
import { Receipt, CheckCircle2, ChevronRight } from 'lucide-react';

export default function SmartLedger() {
    return (
        <div className="py-24 relative overflow-hidden bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 space-y-8"
                    >
                        <div className="inline-flex items-center space-x-2 bg-success/10 border border-success/20 px-4 py-2 rounded-full">
                            <Receipt className="w-4 h-4 text-success" />
                            <span className="text-sm font-semibold text-success">스마트 차계부</span>
                        </div>

                        <h3 className="text-3xl md:text-4xl font-bold text-deep-black leading-tight">
                            번거로운 입력은 그만,<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-green-600">사진 한 장으로 끝나는 지출 기록</span>
                        </h3>

                        <p className="text-lg text-text-dim leading-relaxed">
                            주유소 영수증이나 정비소 견적서를 받을 때마다 일일이 스마트폰에 입력하시나요? 이제 Carbom 카메라로 영수증을 찍기만 하세요. AI 영수증 인식(OCR) 기술이 항목, 금액, 날짜를 1초 만에 자동 분류해 줍니다.
                        </p>

                        <ul className="space-y-4 pt-4">
                            {[
                                '주유, 정비, 세차 등 카테고리별 자동 지출 분류',
                                '월별/연도별 유지비 통계 그래프 제공',
                                '부품별 상세 가격 스캔 및 과다 청구 비용 비교'
                            ].map((item, i) => (
                                <li key={i} className="flex items-start">
                                    <CheckCircle2 className="w-6 h-6 text-success mr-3 shrink-0" />
                                    <span className="text-slate-700 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 w-full relative"
                    >
                        {/* Visual Element representing Smart Ledger */}
                        <div className="relative w-full max-w-md mx-auto aspect-[4/5]">
                            {/* Receipt Background Card */}
                            <motion.div
                                initial={{ y: 20, rotate: -5 }}
                                whileInView={{ y: 0, rotate: -3 }}
                                transition={{ duration: 0.8 }}
                                className="absolute inset-0 bg-white shadow-xl rounded-2xl border border-slate-200 p-6 z-0"
                            >
                                <div className="border-b-2 border-dashed border-slate-200 pb-4 mb-4 text-center">
                                    <h4 className="font-bold text-xl text-slate-800">Carbom 오토큐</h4>
                                    <p className="text-xs text-slate-500">2026. 02. 14 14:30</p>
                                </div>
                                <div className="space-y-3 blur-[2px] opacity-60">
                                    <div className="flex justify-between text-sm"><span className="text-slate-600">엔진오일 교체</span><span className="font-medium text-slate-800">85,000</span></div>
                                    <div className="flex justify-between text-sm"><span className="text-slate-600">에어컨 필터</span><span className="font-medium text-slate-800">30,000</span></div>
                                    <div className="flex justify-between text-sm"><span className="text-slate-600">공임비</span><span className="font-medium text-slate-800">25,000</span></div>
                                </div>
                            </motion.div>

                            {/* Scanning Overlay Mockup */}
                            <motion.div
                                initial={{ y: 40, opacity: 0 }}
                                whileInView={{ y: 20, opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="absolute bottom-4 -right-4 -left-4 bg-background-dark p-5 rounded-2xl shadow-2xl border border-border-dark z-10"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <span className="relative flex h-3 w-3">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-3 w-3 bg-success"></span>
                                        </span>
                                        <span className="text-sm font-bold text-white">AI 스캔 완료</span>
                                    </div>
                                    <span className="text-xs bg-surface-highlight text-text-secondary px-2 py-1 rounded-md">정비/수리</span>
                                </div>

                                <div className="bg-surface-card rounded-xl p-4 border border-border-dark">
                                    <div className="flex justify-between items-end mb-1">
                                        <span className="text-text-secondary text-sm">총 결제 금액</span>
                                        <span className="text-2xl font-bold text-white">140,000<span className="text-sm font-normal text-text-muted ml-1">원</span></span>
                                    </div>
                                    <div className="w-full h-px bg-border-dark my-3"></div>
                                    <button className="w-full py-2 bg-primary/20 hover:bg-primary/30 text-primary-light text-sm font-bold rounded-lg transition-colors flex items-center justify-center group">
                                        차계부에 저장하기
                                        <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
