import React from 'react';
import { Linkedin, Mail, Shield } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-400 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1 border-b border-slate-800 md:border-none pb-8 md:pb-0">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center text-white font-bold text-lg">
                                S
                            </div>
                            <span className="text-xl font-bold text-white">
                                Soft<span className="text-primary-orange">Prime</span>
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed mb-6">
                            Consultoria especializada em licenciamento de software e soluções cloud para empresas que buscam eficiência e conformidade.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-blue hover:text-white transition-all">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-blue hover:text-white transition-all">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Navegação</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#home" className="hover:text-primary-blue transition-colors">Home</a></li>
                            <li><a href="#about" className="hover:text-primary-blue transition-colors">Sobre Nós</a></li>
                            <li><a href="#services" className="hover:text-primary-blue transition-colors">Licenciamento</a></li>
                            <li><a href="#contact" className="hover:text-primary-blue transition-colors">Contato</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Soluções</h4>
                        <ul className="space-y-4 text-sm">
                            <li><a href="#" className="hover:text-primary-blue transition-colors">Microsoft 365</a></li>
                            <li><a href="#" className="hover:text-primary-blue transition-colors">Azure Cloud</a></li>
                            <li><a href="#" className="hover:text-primary-blue transition-colors">SQL Server</a></li>
                            <li><a href="#" className="hover:text-primary-blue transition-colors">SAM & Compliance</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Compliance</h4>
                        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                            <div className="flex items-center gap-3 mb-3">
                                <Shield className="text-primary-orange" size={24} />
                                <span className="text-white font-bold text-xs uppercase tracking-widest">Parceiro Certificado</span>
                            </div>
                            <p className="text-xs leading-relaxed">
                                Seguimos as melhores práticas globais de conformidade e licenciamento de software.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm">
                        © {new Date().getFullYear()} Soft Prime Solutions. Todos os direitos reservados.
                    </p>
                    <div className="flex gap-8 text-xs font-medium uppercase tracking-widest">
                        <a href="#" className="hover:text-white transition-colors">Privacidade</a>
                        <a href="#" className="hover:text-white transition-colors">Termos</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
