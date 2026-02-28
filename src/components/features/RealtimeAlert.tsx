import { motion } from 'framer-motion';
import { BellRing, AlertTriangle, Info } from 'lucide-react';

export default function RealtimeAlert() {
    return (
        <div className="py-24 relative overflow-hidden bg-background-light">
            {/* Background Effect */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-warning/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 space-y-8"
                    >
                        <div className="inline-flex items-center space-x-2 bg-warning/10 border border-warning/20 px-4 py-2 rounded-full">
                            <BellRing className="w-4 h-4 text-warning" />
                            <span className="text-sm font-semibold text-warning">실시간 이상 알림</span>
                        </div>

                        <h3 className="text-3xl md:text-4xl font-bold text-deep-black leading-tight">
                            주행 중 발생하는 위험 요소,<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">놓치기 전에 먼저 알려드립니다</span>
                        </h3>

                        <p className="text-lg text-text-dim leading-relaxed">
                            갑작스러운 경고등 점등에 당황하지 마세요. 타이어 공기압 저하, 배터리 잔량 부족 등 주행 안전과 직결된 중요한 이슈 발생 시 즉각적으로 원인을 파악하여 운전자에게 푸시 알림을 제공합니다.
                        </p>

                        <ul className="space-y-6 pt-4">
                            <li className="flex gap-4 items-start p-4 bg-white rounded-2xl border border-border-light/20 shadow-sm transition-transform hover:-translate-y-1">
                                <div className="bg-error/10 p-3 rounded-full shrink-0">
                                    <AlertTriangle className="w-6 h-6 text-error" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-slate-800">긴급 안전 경고</h5>
                                    <p className="text-sm text-text-secondary mt-1">즉각적인 조치가 필요한 심각한 고장이나 안전 위험 요소를 최우선으로 알립니다.</p>
                                </div>
                            </li>
                            <li className="flex gap-4 items-start p-4 bg-white rounded-2xl border border-border-light/20 shadow-sm transition-transform hover:-translate-y-1">
                                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                                    <Info className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-slate-800">상태 모니터링 안내</h5>
                                    <p className="text-sm text-text-secondary mt-1">배터리 전압 변화, 냉각수 온도 상승 등 놓치기 쉬운 주요 센서 데이터를 정기적으로 체크합니다.</p>
                                </div>
                            </li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 w-full max-w-sm mx-auto relative"
                    >
                        {/* Visual Element representing Smart Watch / Push Notifications */}
                        <div className="space-y-4">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="bg-surface-dark border border-border-dark p-4 rounded-3xl shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-2 h-full bg-error"></div>
                                <div className="flex items-start gap-4 pb-2 border-b border-border-dark mb-3">
                                    <div className="w-10 h-10 rounded-full bg-error/20 flex items-center justify-center shrink-0">
                                        <AlertTriangle className="w-5 h-5 text-error" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <h5 className="font-bold text-white text-sm">Carbom AI</h5>
                                            <span className="text-xs text-text-muted">방금 전</span>
                                        </div>
                                        <p className="text-xs text-text-secondary mt-1 line-clamp-2">타이어 공기압 (TPMS) 경고 감지. 운전석 앞 타이어 공기압이 정상치보다 낮습니다. 차량을 멈추고 확인하세요.</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="flex-1 bg-surface-card hover:bg-surface-highlight text-white text-xs font-bold py-2 rounded-xl transition-colors">자세히 보기</button>
                                    <button className="flex-1 bg-error/10 hover:bg-error/20 text-error text-xs font-bold py-2 rounded-xl transition-colors">가까운 정비소 탐색</button>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="bg-surface-dark/80 backdrop-blur-sm border border-border-dark p-4 rounded-3xl shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-2 h-full bg-warning"></div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
                                        <Info className="w-5 h-5 text-warning" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between">
                                            <h5 className="font-bold text-white text-sm">Carbom AI 알림</h5>
                                            <span className="text-xs text-text-muted">2시간 전</span>
                                        </div>
                                        <p className="text-xs text-text-secondary mt-1">블랙박스 상시 전원 사용 빈도가 높아 메인 배터리 잔량이 줄어들고 있습니다.</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
