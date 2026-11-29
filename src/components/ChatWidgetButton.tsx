import { MessageCircle } from 'lucide-react';

declare global {
  interface Window {
    Tawk_API?: {
      hideWidget?: () => void;
      showWidget?: () => void;
      maximize?: () => void;
      onLoad?: () => void;
      onChatMinimized?: () => void;
      onChatEnded?: () => void;
    };
  }
}

export function ChatWidgetButton() {
  const handleOpenChat = () => {
    const tawk = window.Tawk_API;
    if (tawk && typeof tawk.showWidget === 'function' && typeof tawk.maximize === 'function') {
      tawk.showWidget();
      tawk.maximize();
      return;
    }
    const kontakt = document.getElementById('kontakt');
    if (kontakt) {
      kontakt.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <button
        type="button"
        onClick={handleOpenChat}
        aria-label="Live-Chat öffnen – Fragen? Schreiben Sie uns!"
        className="group flex items-center gap-2.5 rounded-full border border-[#0369A1]/20 bg-[#0284C7] py-2.5 pl-4 pr-3 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(2,132,199,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E40AF] hover:shadow-[0_16px_32px_-6px_rgba(30,64,175,0.55)]"
      >
        <span className="hidden sm:inline">Fragen? Schreiben Sie uns!</span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition-transform duration-200 group-hover:scale-105">
          <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
