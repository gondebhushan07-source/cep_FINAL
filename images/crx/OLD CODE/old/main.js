// Senior Helper - Main JavaScript File
// Global variables
let currentLang = 'en';
let seniorMode = false;
let speechSynthesis = window.speechSynthesis;
let isListening = false;
let isSpeaking = false;

// Category page mappings
const categoryPages = {
    'phone': 'phone-basics.html',
    'devices': 'connect-devices.html',
    'tools': 'everyday-tools.html',
    'security': 'secure-account.html',
    'payments': 'payments.html',
    'social': 'stay-connected.html',
    'safety': 'online-safety.html',
    'entertainment': 'entertainment.html'
};

// Initialize the application when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    loadUserPreferences();
    
    // Set default focus for accessibility
    if (document.getElementById('search-input')) {
        document.getElementById('search-input').focus();
    }
}

function setupEventListeners() {
    // Senior Mode Toggle
    const seniorModeBtn = document.getElementById('toggle-senior-mode');
    if (seniorModeBtn) {
        seniorModeBtn.addEventListener('click', toggleSeniorMode);
    }

    // Voice Assistant
    const voiceBtn = document.getElementById('voice-assistant-btn');
    if (voiceBtn) {
        voiceBtn.addEventListener('click', toggleVoiceAssistant);
    }

    // Language Selection
    document.querySelectorAll('.language-option').forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            currentLang = this.getAttribute('data-lang');
            document.getElementById('current-language').textContent = this.textContent.trim();
            translatePage();
            saveLanguagePreference();
        });
    });

    // Category Cards - Navigation to different pages
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            navigateToCategory(category);
        });
    });

    // Search Functionality
    const searchBtn = document.getElementById('search-button');
    const searchInput = document.getElementById('search-input');
    
    if (searchBtn) searchBtn.addEventListener('click', performSearch);
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.which === 13) performSearch();
        });
    }
}

function toggleSeniorMode() {
    seniorMode = !seniorMode;
    const body = document.body;
    const toggleBtn = document.getElementById('toggle-senior-mode');
    
    if (seniorMode) {
        body.classList.add('senior-mode', 'high-contrast');
        toggleBtn.innerHTML = '<i class="fas fa-eye text-2xl"></i>';
        toggleBtn.title = 'Exit Senior Mode';
        
        // Announce the change
        speak("Senior Mode activated. Larger text and high contrast enabled.", currentLang);
        
        // Store preference
        localStorage.setItem('seniorMode', 'true');
    } else {
        body.classList.remove('senior-mode', 'high-contrast');
        toggleBtn.innerHTML = '<i class="fas fa-universal-access text-2xl"></i>';
        toggleBtn.title = 'Enable Senior Mode';
        
        speak("Senior Mode deactivated. Regular view restored.", currentLang);
        localStorage.setItem('seniorMode', 'false');
    }
}

function toggleVoiceAssistant() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert('Voice assistant is not supported in your browser. Please use Chrome or Edge.');
        return;
    }

    const voiceBtn = document.getElementById('voice-assistant-btn');
    const voiceWaves = document.getElementById('voice-waves');
    
    if (!isListening) {
        startListening(voiceBtn, voiceWaves);
    } else {
        stopListening(voiceBtn, voiceWaves);
    }
}

function startListening(btn, waves) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = currentLang === 'hi' ? 'hi-IN' : currentLang === 'mr' ? 'mr-IN' : 'en-IN';
    
    recognition.start();
    isListening = true;
    
    btn.classList.add('speaking-indicator');
    waves.classList.remove('hidden');
    
    const messages = {
        en: 'Listening... Please speak your question',
        hi: 'सुन रहा है... कृपया अपना प्रश्न बोलें',
        mr: 'ऐकत आहे... कृपया तुमचा प्रश्न बोला'
    };
    
    updateVoiceStatus(messages[currentLang] || messages.en);
    
    recognition.onresult = function(event) {
        const query = event.results[0][0].transcript;
        document.getElementById('search-input').value = query;
        
        // Process the voice command
        processVoiceCommand(query.toLowerCase());
        
        stopListening(btn, waves);
    };
    
    recognition.onerror = function() {
        stopListening(btn, waves);
        updateVoiceStatus('Voice recognition error. Please try again.');
    };
    
    recognition.onend = function() {
        stopListening(btn, waves);
    };
}

function stopListening(btn, waves) {
    isListening = false;
    btn.classList.remove('speaking-indicator');
    waves.classList.add('hidden');
    updateVoiceStatus('');
}

function processVoiceCommand(command) {
    // Check if it's a category navigation
    const categoryKeywords = {
        'phone': ['phone', 'mobile', 'फोन', 'मोबाइल'],
        'payments': ['payment', 'money', 'upi', 'pay', 'भुगतान', 'पैसे'],
        'safety': ['safety', 'secure', 'scam', 'सुरक्षा', 'धोखा'],
        'social': ['whatsapp', 'video call', 'व्हाट्सऐप'],
        'tools': ['maps', 'calendar', 'alarm', 'नक्शा', 'कैलेंडर']
    };
    
    for (const [category, keywords] of Object.entries(categoryKeywords)) {
        if (keywords.some(keyword => command.includes(keyword))) {
            navigateToCategory(category);
            return;
        }
    }
    
    // Default: perform search
    performSearch();
}

function updateVoiceStatus(message) {
    const statusElement = document.getElementById('voice-status');
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.classList.toggle('hidden', !message);
    }
}

function navigateToCategory(category) {
    // Store current language and senior mode preferences
    localStorage.setItem('preferredLanguage', currentLang);
    localStorage.setItem('seniorMode', seniorMode);
    
    // Navigate to the category page
    if (categoryPages[category]) {
        window.location.href = categoryPages[category];
    } else {
        // Fallback - create a generic page
        console.error('Page not found for category:', category);
        alert('This section is coming soon!');
    }
}

function performSearch() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    
    if (!query) {
        speak("Please enter what you want to search for", currentLang);
        return;
    }
    
    // Search through categories and redirect to appropriate page
    const searchTerms = {
        'phone': ['phone', 'mobile', 'call', 'message', 'फोन', 'मोबाइल', 'कॉल'],
        'payments': ['payment', 'money', 'upi', 'pay', 'bank', 'भुगतान', 'पैसे', 'बैंक'],
        'safety': ['safety', 'secure', 'scam', 'fraud', 'सुरक्षा', 'धोखा', 'स्कैम'],
        'social': ['whatsapp', 'video', 'call', 'chat', 'व्हाट्सऐप', 'वीडियो'],
        'tools': ['maps', 'calendar', 'alarm', 'time', 'नक्शा', 'कैलेंडर', 'अलार्म'],
        'devices': ['wifi', 'bluetooth', 'connect', 'tv', 'ac', 'वाई-फाई', 'ब्लूटूथ'],
        'security': ['password', 'account', 'google', 'lock', 'पासवर्ड', 'खाता'],
        'entertainment': ['youtube', 'music', 'video', 'movie', 'यूट्यूब', 'संगीत']
    };
    
    for (const [category, terms] of Object.entries(searchTerms)) {
        if (terms.some(term => query.includes(term))) {
            speak(`Navigating to ${category} section`, currentLang);
            navigateToCategory(category);
            return;
        }
    }
    
    // If no specific category found, show search results message
    speak("No specific tutorials found. Please try selecting a category.", currentLang);
    alert("No specific tutorials found. Please try selecting a category from the main menu.");
}

function speak(text, lang) {
    if (!speechSynthesis) return;
    
    speechSynthesis.cancel(); // Stop any ongoing speech
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'mr' ? 'mr-IN' : 'en-IN';
    utterance.rate = 0.7; // Slower rate for seniors
    utterance.pitch = 1;
    utterance.volume = 0.8;
    
    utterance.onend = function() {
        isSpeaking = false;
    };
    
    speechSynthesis.speak(utterance);
    isSpeaking = true;
}

function translatePage() {
    document.querySelectorAll('[data-en]').forEach(element => {
        const text = element.getAttribute(`data-${currentLang}`);
        if (text) {
            if (element.tagName === 'INPUT') {
                element.placeholder = text;
            } else {
                element.textContent = text;
            }
        }
    });
}

function loadUserPreferences() {
    // Load senior mode preference
    const savedSeniorMode = localStorage.getItem('seniorMode');
    if (savedSeniorMode === 'true') {
        toggleSeniorMode();
    }
    
    // Load language preference
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang && ['en', 'hi', 'mr'].includes(savedLang)) {
        currentLang = savedLang;
        
        // Update language display
        const langNames = {
            'en': 'English',
            'hi': 'Hindi (हिंदी)',
            'mr': 'Marathi (मराठी)'
        };
        
        document.getElementById('current-language').textContent = langNames[currentLang];
        translatePage();
    }
}

function saveLanguagePreference() {
    localStorage.setItem('preferredLanguage', currentLang);
}

// Add CSS for speaking indicator
const style = document.createElement('style');
style.textContent = `
    .speaking-indicator {
        animation: speaking 1s ease-in-out infinite alternate;
        background-color: #ef4444 !important;
    }
    
    @keyframes speaking {
        from { background-color: #ef4444; }
        to { background-color: #dc2626; }
    }
`;
document.head.appendChild(style);