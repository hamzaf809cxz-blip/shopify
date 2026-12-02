import { useState } from 'react';
import { MessageCircle, X, Send, CheckCircle2 } from 'lucide-react';

interface WhatsAppChatProps {
  phoneNumber?: string;
}

import { getStoreName } from '../data';

export default function WhatsAppChat({ phoneNumber = '923001234567' }: WhatsAppChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const storeName = getStoreName();
  const [customMessage, setCustomMessage] = useState(`Hello ${storeName} Support! I would like to inquire about your products and Cash On Delivery service.`);

  const quickMessages = [
    'Hello! I want to place an order via Cash On Delivery.',
    'Hi! Can you share live pictures/videos of the Earbuds?',
    'I need help tracking my order.',
    'Are these items available with 3 Days Replacement Warranty?'
  ];

  const handleOpenWhatsApp = (msgToSet?: string) => {
    const message = msgToSet || customMessage;
    const url = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Floating WhatsApp Navigation Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        {/* Subtle Online Badge Tooltip */}
        {!isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            className="bg-white text-black px-3.5 py-1.5 rounded-full shadow-lg border border-gray-200 text-xs font-semibold flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition-all animate-bounce"
          >
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></span>
            <span>Chat on WhatsApp</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Contact on WhatsApp"
          className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center"
        >
          {isOpen ? <X className="h-7 w-7" /> : <MessageCircle className="h-7 w-7" />}
        </button>
      </div>

      {/* WhatsApp Custom Message Modal Card */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-[60] flex items-end sm:items-center justify-center sm:justify-end p-4 sm:pr-8">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl border border-gray-100 animate-in slide-in-from-bottom duration-200">
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white p-4 flex justify-between items-center shadow-sm">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center font-oswald text-xl font-bold tracking-wider text-white border border-white/30">
                    A
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-[#075E54] rounded-full"></span>
                </div>
                <div>
                  <div className="font-bold text-base leading-tight flex items-center gap-1">
                    {storeName} <CheckCircle2 className="h-4 w-4 text-green-400 fill-current" />
                  </div>
                  <div className="text-[11px] text-green-100 opacity-90">Usually replies in a few minutes</div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="bg-[#E5DDD5] p-4 space-y-3 max-h-[70vh] overflow-y-auto">
              {/* WhatsApp Chat Bubble Mockup */}
              <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm text-xs text-gray-800 space-y-1 max-w-[90%] border border-gray-200">
                <p className="font-semibold text-[#075E54]">{storeName} Support Team</p>
                <p>Assalam-o-Alaikum! 👋 Welcome to {storeName} Pakistan.</p>
                <p className="text-gray-600 pt-1">Select a quick message below or enter your custom message to open WhatsApp directly!</p>
                <span className="text-[9px] text-gray-400 block text-right pt-0.5">Just now</span>
              </div>

              {/* Quick Message Chips */}
              <div className="pt-2">
                <p className="text-[11px] font-bold text-gray-700 uppercase mb-2 tracking-wide">Quick Messages:</p>
                <div className="flex flex-col gap-1.5">
                  {quickMessages.map((msg, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCustomMessage(msg);
                        handleOpenWhatsApp(msg);
                      }}
                      className="text-left bg-white/90 hover:bg-white text-gray-800 border border-gray-300 hover:border-[#25D366] px-3 py-2 rounded-lg text-xs transition-all shadow-sm hover:shadow flex justify-between items-center group"
                    >
                      <span>{msg}</span>
                      <Send className="h-3 w-3 text-[#075E54] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Message Textarea */}
              <div className="pt-2">
                <label className="text-[11px] font-bold text-gray-700 uppercase mb-1 block tracking-wide">Custom Message:</label>
                <textarea
                  rows={3}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Type your custom message..."
                  className="w-full bg-white border border-gray-300 rounded-lg p-2.5 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#25D366] shadow-sm resize-none"
                />
              </div>
            </div>

            {/* Action Bar */}
            <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
              <button
                onClick={() => handleOpenWhatsApp()}
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5 fill-current" />
                <span>Open WhatsApp Chat</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
