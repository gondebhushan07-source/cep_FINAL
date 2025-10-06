const fs = require('fs');
const path = require('path');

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

const htmlFiles = [
    'alarm.html', 'avoidpopup.html', 'blockCalls.html', 'bluetooth.html',
    'connectdevices.html', 'everydayTool.html', 'forgottenpassword.html',
    'google account.html', 'googlemaps.html', 'googletranslate.html',
    'learnYourpn.html', 'location_whatsapp.html', 'notification.html',
    'online-shopping.html', 'otherdevice.html', 'payandshop.html',
    'pin pattern password.html', 'Profilep.html', 'qr-code-payment.html',
    'reminders.html', 'ringtone.html', 'scamcalls.html', 'Screenshot.html',
    'secureacc.html', 'shopping-tutorial.html', 'stay_safe_online.html',
    'stayconnected.html', 'staysafe.html', 'tv.html', 'unknown.html',
    'upi-id-payment.html', 'Voice Typing.html', 'voice_typing.html',
    'whatsapp_group.html', 'whatsapp_profile.html', 'Wifi.html'
];

htmlFiles.forEach(file => {
    try {
        let content = fs.readFileSync(file, 'utf8');
        
        // Remove goBack function from Tailwind script tag if present
        content = content.replace(/<script src="https:\/\/cdn\.tailwindcss\.com">\s*\/\/\s*Robust back navigation[\s\S]*?window\.location\.href\s*=\s*['"]index\.html['"];\s*}\s*<\/script>/g, 
            '<script src="https://cdn.tailwindcss.com"></script>');
        
        // Check if goBack function already exists in proper location
        const hasGoBackInScript = content.includes('function goBack()') && 
                                   content.lastIndexOf('function goBack()') > content.lastIndexOf('</header>');
        
        if (!hasGoBackInScript) {
            // Add goBack function before closing </script> tag at the end
            const lastScriptIndex = content.lastIndexOf('</script>');
            if (lastScriptIndex !== -1) {
                content = content.substring(0, lastScriptIndex) + goBackFunction + '\n    ' + content.substring(lastScriptIndex);
            }
        }
        
        fs.writeFileSync(file, content, 'utf8');
        console.log(`✓ Fixed ${file}`);
    } catch (err) {
        console.error(`✗ Error processing ${file}:`, err.message);
    }
});

console.log('\nAll back buttons have been fixed!');
