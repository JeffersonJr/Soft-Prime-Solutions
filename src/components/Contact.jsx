import React from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-primary-blue font-bold uppercase tracking-widest text-sm mb-3">Contato</h2>
                            <h3 className="text-4xl font-bold text-slate-900 mb-6">
                                Estamos prontos para <span className="text-primary-orange">atender</span> sua empresa.
                            </h3>
                            <p className="text-lg text-slate-600">
                                Fale com nossos consultores seniores e descubra como podemos otimizar seus custos com software.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {[
                                { icon: <Mail className="text-primary-blue" />, label: "E-mail Corporativo", value: "contato@softprime.com.br" },
                                { icon: <Phone className="text-primary-blue" />, label: "WhatsApp", value: "+55 (11) 99999-9999" },
                                { icon: <MapPin className="text-primary-blue" />, label: "Escritório", value: "São Paulo, SP - Edifício Corporate Center" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-4 items-center p-4 rounded-xl bg-slate-50 border border-slate-100">
                                    <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{item.label}</p>
                                        <p className="font-bold text-slate-900">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <a
                                href="https://wa.me/5511999999999"
                                target="_blank"
                                className="flex items-center gap-3 px-8 py-5 bg-[#25D366] text-white rounded-2xl font-bold text-xl hover:bg-[#128C7E] transition-all shadow-xl shadow-green-100 w-fit"
                            >
                                <MessageCircle size={24} />
                                Falar Agora no WhatsApp
                            </a>
                        </div>
                    </div>

                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative">
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Nome</label>
                                    <input
                                        type="text"
                                        placeholder="Seu nome"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Empresa</label>
                                    <input
                                        type="text"
                                        placeholder="Nome da empresa"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">E-mail</label>
                                <input
                                    type="email"
                                    placeholder="email@empresa.com.br"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Assunto</label>
                                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all bg-white">
                                    <option>Licenciamento Microsoft</option>
                                    <option>Azure & Cloud</option>
                                    <option>Conformidade (SAM)</option>
                                    <option>Outros</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Mensagem</label>
                                <textarea
                                    rows={4}
                                    placeholder="Como podemos ajudar?"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-4 bg-primary-blue text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                            >
                                <Send size={20} />
                                Enviar Mensagem
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
