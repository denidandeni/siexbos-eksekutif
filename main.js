/* SI ExBos - Shared JavaScript Functions */

// --- GEMINI API INTEGRATION ---
const GEMINI_API_KEY = ""; // NOTE: API Key is handled by the environment.
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${GEMINI_API_KEY}`;

const dashboardDataContext = `
    - Realisasi Keuangan 2025: 89%
    - Realisasi Kegiatan 2025: 21%
    - Perencanaan Anggaran 2026: Rp 694,8 Miliar
    - Perencanaan Kegiatan 2026: 348 kegiatan
    - Realisasi Keuangan per unit (%): Dinas 95, Sudin Jaksel 90, PPOP 88, Sudin Jakut 85, Sudin Jaktim 82, Sudin Jakpus 80, Sudin Jakbar 78, GR 75.
    - Realisasi Kegiatan per unit (%): Dinas 70, GR 65, PPOP 58, Sudin Jakbar 60, Sudin Jaksel 55, Sudin Jakpus 50, Sudin Jakut 45, Sudin Jaktim 40.
`;

const callGeminiAPI = async (prompt) => {
    const systemPrompt = `Anda adalah "Asisten AI SI ExBos", chatbot ahli untuk dasbor eksekutif DISPORA DKI Jakarta. Tugas Anda adalah menjawab pertanyaan pimpinan berdasarkan data yang tersedia. Selalu jawab dalam Bahasa Indonesia yang ringkas dan profesional. Konteks data saat ini adalah: ${dashboardDataContext}`;
    const payload = {
        contents: [{ parts: [{ text: prompt }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
    };

    try {
        const response = await fetch(GEMINI_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`);
        }
        const result = await response.json();
        return result.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, saya tidak dapat memproses permintaan Anda saat ini.";
    } catch (error) {
        console.error("Gemini API call failed:", error);
        return "Terjadi kesalahan. Silakan coba lagi nanti.";
    }
};

// --- Shared Chatbot Logic ---
const initializeChatbot = () => {
    const chatBubble = document.getElementById('chat-bubble');
    const chatWindow = document.getElementById('chat-window');
    const closeChatBtn = document.getElementById('close-chat');
    const chatBody = document.getElementById('chat-body');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');

    if (!chatBubble || !chatWindow) return; // Exit if chatbot elements don't exist

    const addMessage = (message, sender) => {
        const messageId = `msg-${Date.now()}`;
        const messageWrapper = document.createElement('div');
        messageWrapper.className = `flex ${sender === 'user' ? 'justify-end' : ''}`;
        messageWrapper.id = messageId;
        
        const messageBubble = document.createElement('div');
        messageBubble.className = `chat-message p-3 rounded-lg text-sm ${sender === 'user' ? 'bg-teal-500 text-white' : 'bg-gray-200'}`;
        
        if (sender === 'loading') {
            messageBubble.innerHTML = `<div class="typing-indicator"><span></span><span></span><span></span></div>`;
        } else {
            messageBubble.innerHTML = `<p>${message}</p>`;
        }
        
        messageWrapper.appendChild(messageBubble);
        chatBody.appendChild(messageWrapper);
        chatBody.scrollTop = chatBody.scrollHeight;
        return messageId;
    };

    const handleSendMessage = async () => {
        const userMessage = chatInput.value.trim();
        if (userMessage) {
            addMessage(userMessage, 'user');
            chatInput.value = '';
            chatInput.disabled = true;
            sendBtn.disabled = true;

        const loadingId = addMessage('', 'loading');
        let aiReply = 'Maaf, saya tidak dapat memproses saat ini.';
        if (typeof callGeminiAPI === 'function') {
            aiReply = await callGeminiAPI(userMessage);
        }            document.getElementById(loadingId)?.remove();
            addMessage(aiReply, 'ai');
            
            chatInput.disabled = false;
            sendBtn.disabled = false;
            chatInput.focus();
        }
    };
    
    chatBubble.addEventListener('click', () => { 
        chatWindow.classList.toggle('hidden'); 
        if (!chatWindow.classList.contains('hidden')) { 
            chatInput.focus(); 
        } 
    });
    closeChatBtn.addEventListener('click', () => { 
        chatWindow.classList.add('hidden'); 
    });
    sendBtn.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keypress', (e) => { 
        if (e.key === 'Enter') { 
            handleSendMessage(); 
        } 
    });
    addMessage('Selamat datang! Ada yang bisa saya bantu terkait data di dasbor ini?', 'ai');
};

// --- Shared Utility Functions ---
const fmtRp = (v) => {
    return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: 'IDR', 
        maximumFractionDigits: 0 
    }).format(v);
};

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeChatbot();
});
