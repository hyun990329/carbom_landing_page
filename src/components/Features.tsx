
import AiDiagnosis from './features/AiDiagnosis';
import SmartLedger from './features/SmartLedger';
import Consumables from './features/Consumables';
import RealtimeAlert from './features/RealtimeAlert';

export default function Features() {
    return (
        <section id="features" className="bg-background-light relative overflow-hidden flex flex-col">
            {/* Background decoration for light section */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/40 skew-x-12 translate-x-32 -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 pb-8">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-sm font-bold text-primary tracking-wider uppercase mb-3">
                        Core Features
                    </h2>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-deep-black mb-6">
                        차량을 이해하는 완전히 새로운 방법
                    </h3>
                    <p className="text-lg text-text-dim">
                        차봄은 첨단 AI 기술을 통해 운전자가 차량 상태를 가장 쉽고 정확하게 파악할 수 있도록 돕습니다.
                    </p>
                </div>
            </div>

            {/* Feature Sections */}
            <div className="flex flex-col w-full relative z-10">
                <AiDiagnosis />
                <SmartLedger />
                <Consumables />
                <RealtimeAlert />
            </div>
        </section>
    );
}
