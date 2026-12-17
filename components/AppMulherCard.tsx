import React from 'react';
import { Smartphone, ChevronRight } from 'lucide-react';

// Chamada para o app Mulher em Ciclos. O link e um <a> comum de proposito:
// /mulher-mae e HTML estatico fora do React (nao usar navigateTo aqui).
export const APP_CARD_EXAM_IDS = ['morfologico1', 'morfologico2', 'morfologico3', 'ecofetal', 'obstetrico_doppler', 'obstetrico_sem_doppler'];

const AppMulherCard: React.FC = () => (
  <div className="bg-white rounded-lg border border-gray-200 p-6 text-left">
    <div className="flex items-start gap-3">
      <Smartphone className="w-6 h-6 text-brand flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="text-base font-semibold text-ink mb-1">Aplicativo Mulher em Ciclos</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-3">
          Aplicativo grátis para Android e iPhone: controle menstrual, gestação, crescimento e vacinas dos filhos e menopausa.
        </p>
        <a href="/mulher-mae" className="inline-flex items-center text-sm font-semibold text-brand hover:text-brand-hover">
          Conhecer o aplicativo <ChevronRight className="w-4 h-4 ml-1" />
        </a>
      </div>
    </div>
  </div>
);

export default AppMulherCard;
