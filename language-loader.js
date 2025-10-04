// Language retrieval and application system for Tech Sathi
// This script loads the saved language preference and applies it to the page

(function() {
    'use strict';
    
    // Get saved language from localStorage (set by index.html)
    const savedLanguage = localStorage.getItem('techSathiLanguage') || 'en';
    
    // Function to update all elements with language data attributes
    function updateLanguage(lang) {
        // Update all elements with data attributes
        const elements = document.querySelectorAll('[data-en]');
        elements.forEach(element => {
            const translation = element.getAttribute(`data-${lang}`);
            if (translation) {
                element.textContent = translation;
            }
        });

        // Update placeholder for search inputs
        const searchInputs = document.querySelectorAll('input[type="text"]');
        searchInputs.forEach(input => {
            const placeholder = input.getAttribute(`data-${lang}-placeholder`);
            if (placeholder) {
                input.placeholder = placeholder;
            }
        });

        // Update title if it has language attributes
        const titleElement = document.querySelector('title[data-en]');
        if (titleElement) {
            const titleTranslation = titleElement.getAttribute(`data-${lang}`);
            if (titleTranslation) {
                document.title = titleTranslation;
            }
        }
    }
    
    // Apply language immediately when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            updateLanguage(savedLanguage);
        });
    } else {
        updateLanguage(savedLanguage);
    }
    
    // Also apply when page loads completely
    window.addEventListener('load', function() {
        updateLanguage(savedLanguage);
    });
    
})();