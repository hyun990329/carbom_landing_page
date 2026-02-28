import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-deep-black pt-16 pb-8 border-t border-border-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
                    <div className="max-w-md">
                        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-light to-primary mb-6 block">
                            차봄
                        </span>
                        <p className="text-text-muted text-sm leading-relaxed mb-6">
                            AI 기술로 운전자와 자동차를 가장 완벽하게 연결합니다. <br /> 복잡한 차량 관리를 더 쉽고 스마트하게 만들어가는 모빌리티 플랫폼.
                        </p>
                    </div>
                </div>

                <div className="pt-8 border-t border-border-dark flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-text-muted">
                    <p>© 2026 차봄 Inc. All rights reserved.</p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-white transition-colors">이용약관</a>
                        <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
                        <a href="#" className="hover:text-white transition-colors">운영정책</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
