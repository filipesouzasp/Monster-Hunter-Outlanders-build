import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Ocorreu um erro inesperado na interface.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('UI ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f4f1ec] dark:bg-[#0e0f11] text-[#1a1815] dark:text-[#f2eee7] flex items-center justify-center p-6">
          <div className="max-w-md w-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#15171b] p-8 rounded-xl space-y-4">
            <div className="flex items-center gap-3 text-[#c25d1f] dark:text-[#f08b49]">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h1 className="font-display text-2xl font-bold tracking-wide">
                Falha ao carregar a página
              </h1>
            </div>
            <p className="text-sm text-[#5d574e] dark:text-[#b5b0a6] leading-relaxed">
              Não foi possível concluir a operação agora. Verifique sua conexão e recarregue para continuar explorando o OutlandersBuilds.
            </p>
            {this.state.message && (
              <p className="text-xs font-mono text-[#7a7368] dark:text-[#8f897e] break-words">
                {this.state.message}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                if (typeof window.__obRecoverApp === 'function') {
                  window.__obRecoverApp();
                } else {
                  window.location.reload();
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Recarregar página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
