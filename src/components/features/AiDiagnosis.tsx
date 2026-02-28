import { motion } from 'framer-motion';
import { Camera, CheckCircle2 } from 'lucide-react';

export default function AiDiagnosis() {
    return (
        <div className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 space-y-8"
                    >
                        <div className="inline-flex items-center space-x-2 bg-primary-glow/10 border border-primary-glow/20 px-4 py-2 rounded-full">
                            <Camera className="w-4 h-4 text-primary-glow" />
                            <span className="text-sm font-semibold text-primary-glow">AI 멀티모달 진단</span>
                        </div>

                        <h3 className="text-3xl md:text-4xl font-bold text-deep-black leading-tight">
                            소리, 이미지, 데이터를 넘어선<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary">가장 정확한 진단 경험</span>
                        </h3>

                        <p className="text-lg text-text-dim leading-relaxed">
                            Carbom의 AI는 단일 데이터에 의존하지 않습니다. 스마트폰 마이크로 녹음한 엔진 소리의 미세한 파동 변화, 계기판에 점등된 경고등 이미지, 그리고 제조사 연동을 통해 수집한 딥 차량 센서 데이터를 종합 분석합니다.
                        </p>

                        <ul className="space-y-4 pt-4">
                            {[
                                '수만 건의 정비 사례 학습 엔진 탑재',
                                '초보 운전자도 이해하기 쉬운 직관적인 결과 리포트',
                                '고장 발생 전 미세한 이상 징후 조기 포착'
                            ].map((item, i) => (
                                <li key={i} className="flex items-start">
                                    <CheckCircle2 className="w-6 h-6 text-primary-light mr-3 shrink-0" />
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
                        {/* Visual Element representing AI Multimodal Diagnosis */}
                        <div className="relative rounded-3xl bg-surface-dark border border-border-dark p-6 shadow-2xl overflow-hidden aspect-square sm:aspect-video lg:aspect-[4/3]">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-glow/20 rounded-full blur-[80px]"></div>

                            <div className="h-full flex flex-col justify-between relative z-10">
                                <div className="flex justify-between items-start">
                                    <div className="bg-background-dark/80 backdrop-blur-md px-4 py-2 rounded-xl border border-border-light/30">
                                        <p className="text-xs text-text-secondary">진단 모드</p>
                                        <p className="text-sm font-bold text-white">엔진음 분석 중...</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full bg-error animate-pulse"></span>
                                    </div>
                                </div>

                                <div className="flex-1 flex items-center justify-center my-8">
                                    {/* Fake Audio Waveform */}
                                    <div className="flex items-center gap-1.5 h-16">
                                        {[40, 60, 30, 80, 50, 90, 40, 70, 30, 50, 80, 60].map((h, i) => (
                                            <motion.div
                                                key={i}
                                                animate={{ height: [`${h}%`, '20%', `${h}%`] }}
                                                transition={{ repeat: Infinity, duration: 1 + (i % 3) * 0.2, ease: "easeInOut" }}
                                                className="w-2 bg-gradient-to-t from-primary to-primary-glow rounded-full"
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-background-dark/90 backdrop-blur-md p-4 rounded-2xl border border-border-light/30 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center border border-success/30 shrink-0">
                                        <span className="text-xl">🛠️</span>
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-white text-sm">진단 결과: 스파크 플러그 이상 감지</h5>
                                        <p className="text-xs text-text-secondary mt-1 line-clamp-2">미세한 실화(Misfire) 패턴이 감지되었습니다. 연비 저하의 원인이 될 수 있습니다.</p>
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
