import { motion } from 'framer-motion';
import { Bell, Activity, ShieldCheck } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-background-dark text-white">
            {/* Background Gradients */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[100px] opacity-70 mix-blend-screen" />
                <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-secondary/15 rounded-full blur-[100px] opacity-70 mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <div className="inline-flex items-center space-x-2 bg-surface-dark/80 backdrop-blur-md px-4 py-2 rounded-full border border-border-light/30 mb-8 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
                            <span className="flex h-2 w-2 rounded-full bg-primary-glow animate-pulse shadow-[0_0_8px_#00f0ff]"></span>
                            <span className="text-sm font-semibold text-primary-light">AI 자동차 건강 관리 시스템</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6 drop-shadow-sm">
                            내 차의 이상 신호,<br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary">
                                AI가 미리 듣고 <br /> 진단합니다.
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                            센서 데이터와 엔진 소리로 고장을 사전 예측하고, <br /> 실시간 알림부터 맞춤형 건강 리포트까지. <br /> 차봄으로 가장 스마트한 차량 관리를 시작하세요.
                        </p>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-text-secondary font-semibold">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-success" />
                                제조사 연동 지원
                            </div>
                            <div className="flex items-center gap-2">
                                <Activity className="w-5 h-5 text-primary-light" />
                                실시간 진단
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 relative w-full max-w-md lg:max-w-none mx-auto lg:pl-10"
                    >
                        {/* Phone Mockup Frame */}
                        <div className="relative rounded-[3rem] bg-deep-black p-3 shadow-2xl border-4 border-surface-highlight aspect-[9/19] max-w-[320px] mx-auto overflow-hidden">
                            <div className="absolute top-0 inset-x-0 h-6 bg-deep-black rounded-t-[2.5rem] flex justify-center pt-2 z-20">
                                <div className="w-16 h-1.5 bg-border-dark rounded-full"></div>
                            </div>

                            {/* Dummy App Screen */}
                            <div className="bg-background-dark w-full h-full rounded-[2.5rem] overflow-hidden relative flex flex-col border border-border-dark">
                                <div className="pt-12 px-5 pb-6 bg-gradient-to-b from-primary-dark to-background-dark text-white rounded-b-3xl border-b border-border-light/30">
                                    <p className="text-sm text-text-muted mb-1 font-medium">안전 운전하세요, 지훈님</p>
                                    <h3 className="text-2xl font-bold text-white">내 차량 건강 현황</h3>
                                    <div className="mt-4 flex items-center gap-3">
                                        <div className="w-16 h-16 bg-surface-dark/50 rounded-full flex items-center justify-center backdrop-blur-sm border border-primary/30 shadow-[0_0_15px_rgba(13,127,242,0.2)]">
                                            <span className="text-xl font-bold text-primary-light">98</span>
                                            <span className="text-xs ml-0.5 text-text-muted">점</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white">상태가 매우 좋습니다!</p>
                                            <p className="text-xs text-text-secondary mt-1">마지막 진단: 방금 전</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1 p-5 overflow-y-auto space-y-4 hide-scrollbar">
                                    <div className="bg-surface-card rounded-2xl p-4 border border-border-dark flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center shrink-0 border border-success/20">
                                            <Activity className="w-5 h-5 text-success" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-sm">엔진 소리 분석</h4>
                                            <p className="text-xs text-text-secondary mt-0.5">고장 징후 없음 (정상 수치)</p>
                                        </div>
                                    </div>

                                    <div className="bg-surface-card rounded-2xl p-4 border border-border-dark">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="font-bold text-white text-sm">소모품 관리</span>
                                            <span className="text-xs font-semibold text-warning bg-warning/10 px-2 py-1 rounded-full border border-warning/20">2개 항목 점검 필요</span>
                                        </div>
                                        <div className="space-y-3">
                                            <div>
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span className="text-text-muted font-medium">엔진오일</span>
                                                    <span className="text-error font-bold">교체 임박</span>
                                                </div>
                                                <div className="w-full bg-input-dark rounded-full h-1.5 overflow-hidden">
                                                    <div className="bg-error h-1.5 rounded-full w-[95%] shadow-[0_0_8px_rgba(255,107,107,0.6)]"></div>
                                                </div>
                                            </div>
                                            <div>
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span className="text-text-muted font-medium">브레이크 패드</span>
                                                    <span className="text-success font-bold">양호</span>
                                                </div>
                                                <div className="w-full bg-input-dark rounded-full h-1.5 overflow-hidden">
                                                    <div className="bg-success h-1.5 rounded-full w-[40%] shadow-[0_0_8px_rgba(11,218,91,0.4)]"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* Floating Notification */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1, y: [-5, 5, -5] }}
                            transition={{
                                opacity: { duration: 0.5, delay: 1 },
                                scale: { duration: 0.5, delay: 1, type: "spring", stiffness: 200 },
                                y: { repeat: Infinity, duration: 4, ease: "easeInOut" }
                            }}
                            className="absolute top-1/3 -right-6 sm:-right-12 bg-surface-dark/95 backdrop-blur-md p-4 rounded-2xl border border-border-light shadow-2xl z-20"
                        >
                            <div className="flex items-start gap-3">
                                <div className="bg-warning/10 p-2.5 rounded-full shrink-0 border border-warning/20">
                                    <Bell className="w-5 h-5 text-warning" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">실시간 이상 감지</p>
                                    <p className="text-xs text-text-secondary mt-1 max-w-[150px] leading-relaxed">
                                        타이어 공기압이 낮습니다. 가까운 정비소를 방문하세요.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
