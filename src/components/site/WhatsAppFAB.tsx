import { whatsappLink } from "@/lib/contact";

export function WhatsAppFAB() {
  return (
    <a
      href={whatsappLink("Hi Big Tech Solar, I'd like a free solar quote for my home in Lahore.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Big Tech Solar on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      <span className="relative flex items-center justify-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-elegant hover:scale-110 transition-transform">
        {/* WhatsApp glyph */}
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d="M19.11 17.21c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.13-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.61-1.47-.83-2.01-.22-.53-.45-.46-.61-.46-.16 0-.34-.02-.52-.02-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.25 0 1.33.96 2.61 1.1 2.79.13.18 1.9 2.9 4.61 4.06.64.27 1.14.43 1.53.55.64.2 1.22.17 1.68.1.51-.07 1.6-.65 1.83-1.28.23-.63.23-1.18.16-1.28-.07-.11-.25-.18-.52-.31zM16.02 5.33c-5.85 0-10.6 4.74-10.6 10.59 0 1.87.49 3.69 1.41 5.3L5.33 26.67l5.59-1.46c1.55.85 3.31 1.31 5.1 1.31h.01c5.85 0 10.6-4.74 10.6-10.59 0-2.83-1.1-5.49-3.1-7.49-2-2-4.66-3.1-7.5-3.1zm0 19.4h-.01c-1.6 0-3.16-.43-4.52-1.24l-.32-.19-3.32.87.89-3.23-.21-.33c-.89-1.41-1.36-3.04-1.36-4.69 0-4.86 3.96-8.82 8.83-8.82 2.36 0 4.57.92 6.24 2.59 1.67 1.67 2.59 3.88 2.59 6.24 0 4.86-3.96 8.81-8.81 8.81z"/>
        </svg>
      </span>
    </a>
  );
}