// Comprehensive language update script for all HTML files
// This script adds the language retrieval system to HTML files

const languageUpdateCode = `
        // Language retrieval and application
        function applyLanguage() {
            const savedLanguage = localStorage.getItem('techSathiLanguage') || 'en';
            document.querySelectorAll('[data-en]').forEach(el => {
                const text = el.getAttribute(\`data-\${savedLanguage}\`);
                if (text) {
                    el.textContent = text;
                }
            });
            
            // Update placeholders
            document.querySelectorAll('input[type="text"]').forEach(input => {
                const placeholder = input.getAttribute(\`data-\${savedLanguage}-placeholder\`);
                if (placeholder) {
                    input.placeholder = placeholder;
                }
            });
            
            // Update title if it has language attributes
            const titleElement = document.querySelector('title[data-en]');
            if (titleElement) {
                const titleTranslation = titleElement.getAttribute(\`data-\${savedLanguage}\`);
                if (titleTranslation) {
                    document.title = titleTranslation;
                }
            }
        }
        
        // Apply language on page load
        document.addEventListener('DOMContentLoaded', applyLanguage);
        window.addEventListener('load', applyLanguage);
        applyLanguage();
`;

// Standard Tech Sathi branding with language attributes
const techSathiBranding = `
              <h1 class="text-2xl" style="color: #de3163; font-family: 'Pacifico', cursive;" data-en="Tech Sathi" data-hi="टेक साथी" data-mr="टेक साथी">Tech Sathi</h1>
              <p class="text-sm" style="color: #1D3557;" data-en="Easy Tech for Everyone" data-hi="सबके लिए आसान तकनीक" data-mr="सर्वांसाठी सोपे तंत्रज्ञान">Easy Tech for Everyone</p>
`;

// Standard footer with language attributes
const footerText = `© 2024 Tech Sathi. Made with ❤️ for our beloved seniors.`;

console.log('Language update system ready for implementation');
console.log('Use this code to update HTML files with language retrieval functionality');