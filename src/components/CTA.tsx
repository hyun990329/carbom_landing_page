import { motion } from 'framer-motion';

export default function CTA() {
    return (
        <section id="download" className="py-24 relative overflow-hidden bg-background-dark border-y border-border-dark">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-dark/20 rounded-full blur-[120px] opacity-60 mix-blend-screen" />
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center space-x-2 bg-surface-dark/80 backdrop-blur-md px-4 py-2 rounded-full border border-border-light/50 mb-8 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
                        <span className="flex h-2 w-2 rounded-full bg-primary-glow animate-pulse shadow-[0_0_8px_#00f0ff]"></span>
                        <span className="text-sm font-semibold text-primary-light">The Future of Car Care</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8 tracking-tight leading-tight drop-shadow-sm">
                        지금 바로 차봄과 함께 <br className="hidden md:block" />
                        스마트한 드라이빙을 준비하세요
                    </h2>

                    <p className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto font-medium">
                        복잡한 정기 점검, 이해하기 어려운 고장 코드, 불투명한 수리 비용까지. <br />차봄이 모든 것을 관리해 드립니다.
                    </p>

                </motion.div>
            </div>
        </section >
    );
}
