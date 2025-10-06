// Script to update all back button colors to #1e40af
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

htmlFiles.forEach(filename => {
    const filePath = path.join(__dirname, filename);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Replace back button styling with new color
        content = content.replace(
            /class="w-12 h-12 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"/g,
            'class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl" style="background-color: #1e40af; color: white;"'
        );
        
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${filename}`);
    }
});