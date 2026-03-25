
"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/1234567890?text=Hi Ascend Digital, I'd like to inquire about your services.", "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <div className="absolute -top-12 right-0 bg-background border px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-xl">
        Chat with us on WhatsApp
      </div>
      <Button
        onClick={handleWhatsAppClick}
        className="h-14 w-14 rounded-full shadow-2xl bg-[#25D366] hover:bg-[#128C7E] text-white p-0 transition-transform hover:scale-110 active:scale-95"
      >
        <MessageCircle className="h-7 w-7 fill-current" />
      </Button>
    </div>
  );
}
