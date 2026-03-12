import React from 'react';
import { Award, Users, Briefcase } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="absolute -left-12 -top-12 w-64 h-64 bg-primary-blue/5 rounded-full blur-3xl" />
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div className="h-64 rounded-2xl overflow-hidden shadow-lg">
                                    <img
                                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600"
                                        alt="Team meeting"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="h-40 bg-primary-blue rounded-2xl flex items-center justify-center p-6 text-white text-center">
                                    <div>
                                        <p className="text-4xl font-bold mb-1">20+</p>
                                        <p className="text-sm opacity-80 uppercase tracking-wider font-semibold">Anos de Experiência</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4 pt-8">
                                <div className="h-40 bg-slate-900 rounded-2xl flex items-center justify-center p-6 text-white text-center">
                                    <div>
                                        <Users className="mx-auto mb-2 opacity-60" size={32} />
                                        <p className="text-sm font-medium">Equipe Técnica Especializada</p>
                                    </div>
                                </div>
                                <div className="h-64 rounded-2xl overflow-hidden shadow-lg">
                                    <img
                                        src="https://images.unsplash.com/photo-1573161158521-1143505779c8?auto=format&fit=crop&q=80&w=600"
                                        alt="Workspace"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h2 className="text-primary-blue font-bold uppercase tracking-widest text-sm mb-3">Nossa História</h2>
                            <h3 className="text-4xl font-bold text-slate-900 leading-tight">
                                Fundada por quem entende de <span className="text-primary-orange">licenciamento</span> a fundo.
                            </h3>
                        </div>

                        <p className="text-lg text-slate-600 leading-relaxed">
                            A Soft Prime Solutions nasceu da união de ex-gerentes da Brasoftware, com a missão de trazer uma abordagem mais próxima, consultiva e estratégica para o licenciamento de software no Brasil.
                        </p>

                        <div className="space-y-6">
                            {[
                                {
                                    icon: <Award className="text-primary-blue" />,
                                    title: "Expertise Garantida",
                                    desc: "Conhecimento profundo das regras de licenciamento Microsoft e outros fabricantes."
                                },
                                {
                                    icon: <Briefcase className="text-primary-blue" />,
                                    title: "Foco em Consultoria",
                                    desc: "Não somos apenas revendedores. Somos parceiros na otimização de sua infraestrutura."
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-4 p-4 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all group">
                                    <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                                        <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all">
                                Saiba mais sobre nós
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
