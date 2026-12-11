
import React from 'react';
import LogoMark from './LogoMark';
import { Instagram, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
                <div className="flex flex-col mb-4">
                    <div className="flex items-center">
                        <LogoMark className="h-9 w-auto mr-3 text-white" />
                        <span className="text-xl font-serif font-semibold text-white">Clínica Franco</span>
                    </div>
                    <div className="flex flex-col text-xs text-teal-400 font-medium mt-1 ml-[3.8rem]">
                        <span>Dr. Rodrigo Franco - CRM-MS 10087 - MÉDICO</span>
                        <span>Dr. Lucas Duarte Franco - CRM-MS 7462 - MÉDICO</span>
                        <span>Dr. Guilherme Zandoná - CRM-MS 6347 - MÉDICO</span>
                        <span>Dr. Tiago Dantas Wizenfad - CRM-MS 16149 - MÉDICO</span>
                        <span>Dra. Giovanna Cristina Silva e Silva - CRM-MS 14686 - MÉDICA</span>
                    </div>
                </div>
                 <p className="text-sm leading-relaxed mb-6">
                    Exames de ultrassom (morfológico, Doppler e 3D) e consultas médicas em Nova Andradina, atendendo também pacientes de Batayporã, Bataguassu, Taquarussu, Ivinhema, Anaurilândia, Angélica, Deodápolis e Rosana (SP).
                </p>
                <div className="flex gap-4">
                    <a href="https://www.instagram.com/clinicafrancoo/" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Clínica Franco" className="bg-gray-800 p-3 rounded-full hover:bg-teal-600 hover:text-white transition-all">
                        <Instagram size={22} />
                    </a>
                    <a href="https://www.facebook.com/profile.php?id=61584404454201" target="_blank" rel="noopener noreferrer" aria-label="Facebook da Clínica Franco" className="bg-gray-800 p-3 rounded-full hover:bg-teal-600 hover:text-white transition-all">
                        <Facebook size={22} />
                    </a>
                    <a href="https://www.youtube.com/@Dr.Francos" target="_blank" rel="noopener noreferrer" aria-label="YouTube da Clínica Franco" className="bg-gray-800 p-3 rounded-full hover:bg-teal-600 hover:text-white transition-all">
                        <Youtube size={22} />
                    </a>
                    <a href="https://www.tiktok.com/@dr.rodrigofranco" target="_blank" rel="noopener noreferrer" aria-label="TikTok da Clínica Franco" className="bg-gray-800 p-3 rounded-full hover:bg-teal-600 hover:text-white transition-all">
                        <svg size={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
                            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                        </svg>
                    </a>
                </div>
            </div>

            {/* Links */}
            <div className="col-span-1">
                <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Links Rápidos</h3>
                <ul className="space-y-2">
                    <li><a href="/" onClick={(e) => goTo(e, '/')} className="hover:text-teal-400 transition-colors">Início</a></li>
                    <li><a href="#serviços" className="hover:text-teal-400 transition-colors">Exames</a></li>
                    <li><a href="http://lattes.cnpq.br/2901086695714310" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors">Currículo</a></li>
                    <li><a href="#contato" className="hover:text-teal-400 transition-colors">Agendamento</a></li>
                    <li>
                      <a 
                        href="/entenda-exames" 
                        onClick={(e) => {
                          e.preventDefault();
                          window.history.pushState({}, '', '/entenda-exames');
                          window.dispatchEvent(new PopStateEvent('popstate'));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-teal-400 transition-colors"
                      >
                        Entenda os Exames
                      </a>
                    </li>
                    <li>
                      <a 
                        href="/diretriz-primeiro-trimestre" 
                        onClick={(e) => {
                          e.preventDefault();
                          window.history.pushState({}, '', '/diretriz-primeiro-trimestre');
                          window.dispatchEvent(new PopStateEvent('popstate'));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-teal-400 transition-colors"
                      >
                        Diretriz AMB: 1º Trimestre
                      </a>
                    </li>
                    <li>
                      <a 
                        href="/exames-cardiorespiratorios" 
                        onClick={(e) => {
                          e.preventDefault();
                          window.history.pushState({}, '', '/exames-cardiorespiratorios');
                          window.dispatchEvent(new PopStateEvent('popstate'));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-teal-400 transition-colors"
                      >
                        Exames Cardiorrespiratórios
                      </a>
                    </li>
                    <li>
                      <a 
                        href="/dicas-gestantes" 
                        onClick={(e) => {
                          e.preventDefault();
                          window.history.pushState({}, '', '/dicas-gestantes');
                          window.dispatchEvent(new PopStateEvent('popstate'));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-teal-400 transition-colors"
                      >
                        Guia da Gestante
                      </a>
                    </li>
                    <li className="pt-2 border-t border-gray-800 mt-2">
                        <a href="/politica-de-privacidade.html" className="text-xs hover:text-teal-400 transition-colors block py-1">Política de Privacidade</a>
                    </li>
                    <li>
                        <a href="/termos-de-uso.html" className="text-xs hover:text-teal-400 transition-colors block py-1">Termos de Uso</a>
                    </li>
                </ul>
            </div>

            {/* Contact Info Mini */}
            <div className="col-span-1">
                <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Atendimentos</h3>
                <ul className="space-y-2 text-sm">
                    <li><a href="/exame/ecofetal" onClick={(e) => goTo(e, '/exame/ecofetal')} className="hover:text-teal-400 transition-colors">Ecocardiograma Fetal</a></li>
                    <li><a href="/exame/obstetrico_doppler" onClick={(e) => goTo(e, '/exame/obstetrico_doppler')} className="hover:text-teal-400 transition-colors">Obstétrico com Doppler</a></li>
                    <li><a href="/exame/obstetrico_sem_doppler" onClick={(e) => goTo(e, '/exame/obstetrico_sem_doppler')} className="hover:text-teal-400 transition-colors">Obstétrico sem Doppler</a></li>
                    <li><a href="/exame/morfologico1" onClick={(e) => goTo(e, '/exame/morfologico1')} className="hover:text-teal-400 transition-colors">Morfológico de 1º Trimestre</a></li>
                    <li><a href="/exame/morfologico2" onClick={(e) => goTo(e, '/exame/morfologico2')} className="hover:text-teal-400 transition-colors">Morfológico de 2º Trimestre</a></li>
                    <li><a href="/exame/abdometotal" onClick={(e) => goTo(e, '/exame/abdometotal')} className="hover:text-teal-400 transition-colors">Abdome Total</a></li>
                    <li><a href="/exame/pelvico" onClick={(e) => goTo(e, '/exame/pelvico')} className="hover:text-teal-400 transition-colors">Pélvico</a></li>
                    <li><a href="/exame/transvaginal" onClick={(e) => goTo(e, '/exame/transvaginal')} className="hover:text-teal-400 transition-colors">Transvaginal</a></li>
                    <li><a href="/exame/prostata" onClick={(e) => goTo(e, '/exame/prostata')} className="hover:text-teal-400 transition-colors">Próstata</a></li>
                    <li><a href="/exame/tireoide" onClick={(e) => goTo(e, '/exame/tireoide')} className="hover:text-teal-400 transition-colors">Tireoide</a></li>
                    <li><a href="/exame/mama" onClick={(e) => goTo(e, '/exame/mama')} className="hover:text-teal-400 transition-colors">Mama</a></li>
                    <li><a href="/exame/carotidas" onClick={(e) => goTo(e, '/exame/carotidas')} className="hover:text-teal-400 transition-colors">Carótidas</a></li>
                    <li><a href="/exame/vascular" onClick={(e) => goTo(e, '/exame/vascular')} className="hover:text-teal-400 transition-colors">Vascular com Doppler</a></li>
                    <li><a href="/exame/articulacao_ombro" onClick={(e) => goTo(e, '/exame/articulacao_ombro')} className="hover:text-teal-400 transition-colors">Articulação: Ombro</a></li>
                    <li><a href="/exame/articulacao_cotovelo" onClick={(e) => goTo(e, '/exame/articulacao_cotovelo')} className="hover:text-teal-400 transition-colors">Articulação: Cotovelo</a></li>
                    <li><a href="/exame/articulacao_punho" onClick={(e) => goTo(e, '/exame/articulacao_punho')} className="hover:text-teal-400 transition-colors">Articulação: Punho</a></li>
                    <li><a href="/exame/articulacao_joelho" onClick={(e) => goTo(e, '/exame/articulacao_joelho')} className="hover:text-teal-400 transition-colors">Articulação: Joelho</a></li>
                    <li><a href="/exame/articulacao_tornozelo" onClick={(e) => goTo(e, '/exame/articulacao_tornozelo')} className="hover:text-teal-400 transition-colors">Articulação: Tornozelo</a></li>
                    <li><a href="/exame/espirometria" onClick={(e) => goTo(e, '/exame/espirometria')} className="hover:text-teal-400 transition-colors">Espirometria</a></li>
                    <li><a href="/exame/holter" onClick={(e) => goTo(e, '/exame/holter')} className="hover:text-teal-400 transition-colors">Holter 24h</a></li>
                    <li><a href="/exame/mapa" onClick={(e) => goTo(e, '/exame/mapa')} className="hover:text-teal-400 transition-colors">MAPA 24h</a></li>
                    <li><a href="/exame/eletrocardiograma" onClick={(e) => goTo(e, '/exame/eletrocardiograma')} className="hover:text-teal-400 transition-colors">Eletrocardiograma (ECG)</a></li>
                    <li><a href="/pericia-medica" onClick={(e) => goTo(e, '/pericia-medica')} className="hover:text-teal-400 transition-colors">Perícia Médica</a></li>
                    <li><a href="/calculadoras" className="hover:text-teal-400 transition-colors">Calculadoras de gravidez e período fértil</a></li>
                    <li><a href="/mulher-mae" className="hover:text-teal-400 transition-colors">Aplicativo Mulher em Ciclos (controle menstrual, gestação e menopausa)</a></li>
                </ul>
            </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm">
            <p className="max-w-3xl mx-auto text-xs text-gray-300 leading-relaxed mb-6">
                As informações deste site têm caráter educativo e não substituem consulta, diagnóstico ou
                tratamento médico. Sempre procure orientação de um profissional de saúde qualificado para
                dúvidas sobre sua condição.
            </p>
            <p className="mb-4">
                <a href="/mulher-mae" className="inline-flex items-center gap-2 font-semibold text-teal-400 hover:text-teal-300 transition-colors">
                    Conheça o aplicativo Mulher em Ciclos: controle menstrual, gestação e menopausa →
                </a>
            </p>
            <p>&copy; {new Date().getFullYear()} Clínica Franco. Todos os direitos reservados.</p>
            <p className="mt-2 text-gray-300">Clínica inscrita no CRM-MS sob o nº 2570 (PJ). Diretor técnico: Dr. Rodrigo Duarte Franco — CRM-MS 10087 — MÉDICO</p>
            <p className="mt-2 text-gray-300">Razão social: RODRIGO DUARTE FRANCO LTDA — CNPJ 31.469.624/0001-86</p>
            <p className="mt-2 text-gray-300">R. Melvin Jones, 1243, Centro, Nova Andradina - MS, CEP 79750-061</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
