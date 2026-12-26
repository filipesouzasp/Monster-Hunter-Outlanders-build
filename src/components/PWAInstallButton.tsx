import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        title="Instalar OutlandersBuilds como aplicativo"
        aria-label="Instalar app"
        className={`inline-flex items-center gap-1.5 rounded-lg border border-[#d96b27]/40 bg-[#d96b27]/10 text-[#b54d16] dark:text-[#f5975d] hover:bg-[#d96b27]/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          compact ? 'px-2.5 py-2 text-xs font-semibold' : 'px-3 py-2 text-xs font-semibold'
        }`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className={compact ? 'hidden sm:inline' : ''}>Instalar app</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          title="Como instalar no iPhone ou iPad"
          aria-label="Instalar app no iOS"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#d96b27]/40 bg-[#d96b27]/10 text-[#b54d16] dark:text-[#f5975d] hover:bg-[#d96b27]/20 px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span className={compact ? 'hidden sm:inline' : ''}>Instalar</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-xl bg-white dark:bg-[#15171b] border border-black/[0.1] dark:border-white/[0.12] p-6 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Instalar no iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Fechar"
                  className="p-1 rounded-md text-[#6f6960] dark:text-[#9d988f] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="text-sm text-[#4f4a42] dark:text-[#cfc9bf] space-y-2.5 list-decimal list-inside leading-relaxed">
                <li>
                  Toque no ícone{' '}
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                    <Share className="w-3.5 h-3.5" /> Compartilhar
                  </span>{' '}
                  na barra do Safari.
                </li>
                <li>
                  Role para baixo e toque em{' '}
                  <strong className="text-[#1a1815] dark:text-[#f2eee7]">
                    Adicionar à Tela de Início
                  </strong>
                  .
                </li>
                <li>
                  Confirme tocando em{' '}
                  <strong className="text-[#1a1815] dark:text-[#f2eee7]">Adicionar</strong>.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full rounded-lg bg-[#d96b27] py-2.5 text-sm font-semibold text-white hover:bg-[#c25d1f] transition-colors cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
