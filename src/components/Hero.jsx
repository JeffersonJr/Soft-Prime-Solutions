import React from 'react';
import { Shield, ArrowRight, MousePointer2 } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent -z-10" />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-orange/5 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-primary-blue font-semibold text-sm">
                        <Shield size={18} />
                        <span>Consultoria Especializada Microsoft</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
                        Licenciamento <br />
                        <span className="gradient-text">Inteligente</span> para <br />
                        sua Empresa.
                    </h1>

                    <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
                        Otimize seus custos com software através de uma consultoria técnica qualificada e focada em resultados reais.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href="#contact"
                            className="px-8 py-4 bg-primary-blue text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200"
                        >
                            Falar com Especialista
                            <ArrowRight size={20} />
                        </a>
                        <a
                            href="#services"
                            className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                        >
                            Ver Soluções
                        </a>
                    </div>

                    <div className="flex items-center gap-6 pt-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-slate-500">
                            <span className="font-bold text-slate-900">+500</span> empresas atendidas <br /> com excelência.
                        </p>
                    </div>
                </div>

                <div className="relative">
                    <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/50">
                        <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
                        <img
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
                            alt="Soft Prime Office"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Floating Card */}
                    <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl shadow-xl max-w-xs animate-bounce-slow">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="p-3 bg-orange-100 text-primary-orange rounded-xl">
                                <MousePointer2 size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900">Suporte Ativo</h4>
                                <p className="text-xs text-slate-500">Pronto para te ajudar</p>
                            </div>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full w-3/4 bg-primary-orange" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
