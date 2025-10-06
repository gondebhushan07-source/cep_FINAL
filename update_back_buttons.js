// Script to update all HTML files with round back buttons
const fs = require('fs');
const path = require('path');

const htmlFiles = [
    'alarm.html', 'avoidpopup.html', 'blockCalls.html', 'bluetooth.html', 
    'connectdevices.html', 'everydayTool.html', 'forgottenpassword.html', 
    'google account.html', 'googlemaps.html', 'googletranslate.html', 
    'learnYourpn.html', 'location_whatsapp.html', 'notification.html', 
    'online-shopping.html', 'otherdevice.html', 'payandshop.html', 
    'pin pattern password.html', 'Profilep.html', 'qr-code-payment.html', 
    'reminders.html', 'ringtone.html', 'scamcalls.html', 'Screenshot.html', 
    'secureacc.html', 'shopping-tutorial.html', 'stayconnected.html', 
    'staysafe.html', 'stay_safe_online.html', 'tv.html', 'unknown.html', 
    'upi-id-payment.html', 'Voice Typing.html', 'voice_typing.html', 
    'whatsapp_group.html', 'whatsapp_profile.html', 'Wifi.html'
];

const oldBackButton = /onclick="window\.history\.back\(\)"\s+class="[^"]*large-button[^"]*"[^>]*>\s*<i class="fas fa-arrow-left[^"]*"><\/i>\s*<\/button>/g;
const newBackButton = `onclick="goBack()" class="w-12 h-12 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl">
            <i class="fas fa-arrow-left text-lg"></i>
          </button>`;

const goBackFunction = `
        // Robust back navigation
        function goBack() {
            try {
                const url = new URL(document.referrer);
                const sameOrigin = url.origin === window.location.origin;
                if (document.referrer && sameOrigin) {
                    window.history.back();
                    return;
                }
            } catch (e) {
                // ignore URL parsing errors
            }
            window.location.href = 'index.html';
        }`;

htmlFiles.forEach(filename => {
    const filePath = path.join(__dirname, filename);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Replace back button
        content = content.replace(oldBackButton, newBackButton);
        
        // Add goBack function before closing script tag
        if (!content.includes('function goBack()')) {
            content = content.replace('</script>', goBackFunction + '\n    </script>');
        }
        
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${filename}`);
    }
});