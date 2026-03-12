import React from 'react';
import { Monitor, Cloud, Lock, BarChart3, HelpCircle, Layers } from 'lucide-react';

const Services = () => {
    const licenseTypes = [
        {
            icon: <Monitor className="text-primary-blue" size={32} />,
            title: "Licenciamento CSP",
            desc: "Cloud Solution Provider: Assinaturas flexíveis de Microsoft 365, Azure e Dynamics.",
            details: ["Faturamento mensal ou anual", "Escalabilidade imediata", "Suporte especializado"]
        },
        {
            icon: <Layers className="text-primary-blue" size={32} />,
            title: "Contratos por Volume",
            desc: "Soluções corporativas (MPSA, Enterprise Agreement) para grandes parques instalados.",
            details: ["Descontos por volume", "Gestão centralizada", "Direitos de downgrade"]
        },
        {
            icon: <Cloud className="text-primary-blue" size={32} />,
            title: "Azure Management",
            desc: "Consultoria técnica para otimização de custos e arquitetura na nuvem Microsoft.",
            details: ["Análise de consumo", "Migrações seguras", "Backup e Disaster Recovery"]
        },
        {
            icon: <Lock className="text-primary-blue" size={32} />,
            title: "Segurança e Conformidade",
            desc: "Auditoria e regularização de softwares para evitar multas e riscos de segurança.",
            details: ["Inventário de ativos", "SAM (Software Asset Mgmt)", "Políticas de segurança"]
        }
    ];

    return (
        <section id="services" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-primary-blue font-bold uppercase tracking-widest text-sm mb-3">Serviços & Licenciamento</h2>
                    <h3 className="text-4xl font-bold text-slate-900 mb-6">
                        Consultoria especializada para cada tipo de <span className="text-primary-orange">necessidade</span>.
                    </h3>
                    <p className="text-lg text-slate-600">
                        Não vendemos apenas licenças. Entregamos a estratégia correta para que sua empresa tenha o melhor custo-benefício tecnológico.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {licenseTypes.map((item, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all group flex flex-col h-full">
                            <div className="mb-6 p-4 bg-blue-50 rounded-xl inline-block group-hover:scale-110 transition-transform origin-left w-fit">
                                {item.icon}
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
                            <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">{item.desc}</p>

                            <ul className="space-y-3 pt-6 border-t border-slate-100">
                                {item.details.map((detail, dIdx) => (
                                    <li key={dIdx} className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary-orange" />
                                        {detail}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-slate-900 rounded-3xl p-8 md:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-blue/20 rounded-full blur-3xl -z-0" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="max-w-xl text-center md:text-left">
                            <h4 className="text-2xl font-bold text-white mb-4">Dúvidas sobre qual a melhor licença para sua equipe?</h4>
                            <p className="text-slate-400">Nossos consultores realizam uma análise sem compromisso do seu cenário atual.</p>
                        </div>
                        <a href="#contact" className="px-8 py-4 bg-primary-orange text-white rounded-xl font-bold hover:bg-orange-600 transition-all whitespace-nowrap shadow-xl shadow-orange-900/20">
                            Solicitar Análise Gratuita
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
