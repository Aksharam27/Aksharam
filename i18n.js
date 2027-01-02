/* Paste the web app URL of translate.gs between the quotes to translate typed messages. */
var TRANSLATE_URL="https://script.google.com/macros/s/AKfycbzh6judU9-LXIBwRScOWC7MP9UiD3KKzKI380k7THOG_Gco2mnY4ADO_zFIsnS9f62Ybw/exec";

/* Gujarati and Hindi. Screens are built in English, then translated here. Anything marked data-raw
   (names, messages, codes typed by people) is left as written. */
var GU={
"Jay Swaminarayan":"જય સ્વામિનારાયણ","Welcome to Akshardham Electrical Map":"અક્ષરધામ ઇલેક્ટ્રિકલ મેપમાં આપનું સ્વાગત છે","Powering Akshardham with Devotion":"ભક્તિથી અક્ષરધામની સેવા","Seva":"સેવા","Sanyam":"સંયમ","Suraksha":"સુરક્ષા",
"Login / Register":"લૉગિન / નોંધણી","Install app":"ઍપ ઇન્સ્ટોલ કરો","This browser cannot remember you. Open in Chrome normal tab.":"આ બ્રાઉઝર તમને યાદ રાખી શકતું નથી. Chrome ના સામાન્ય ટૅબમાં ખોલો.","Develop by TMD":"Develop by TMD",
"Staff Registration / Login":"સ્ટાફ નોંધણી / લૉગિન","Full Name":"પૂરું નામ","Mobile Number":"મોબાઇલ નંબર","Email Address":"ઇમેઇલ સરનામું","Enrollment Code":"નોંધણી કોડ","Enter your full name":"તમારું પૂરું નામ લખો","10-digit mobile number":"10 અંકનો મોબાઇલ નંબર","Code from your email":"ઇમેઇલમાં આવેલો કોડ",
"New member? Choose your details:":"નવા સભ્ય? તમારી વિગત પસંદ કરો:","Role":"ભૂમિકા","Department":"વિભાગ","Send Approval Request":"મંજૂરી માટે વિનંતી મોકલો","Verify Code":"કોડ ચકાસો","Verify & Continue":"ચકાસો અને આગળ વધો","← Back":"← પાછા","Enter a valid 10-digit mobile number":"સાચો 10 અંકનો મોબાઇલ નંબર લખો","Enter a valid email address":"સાચું ઇમેઇલ સરનામું લખો","Enter the code":"કોડ લખો","Checking your email...":"તમારું ઇમેઇલ તપાસી રહ્યાં છીએ...","Sending your verification code...":"ચકાસણી કોડ મોકલી રહ્યાં છીએ...","Sending your request...":"તમારી વિનંતી મોકલી રહ્યાં છીએ...","Choose your role and department, then tap Send Approval Request.":"ભૂમિકા અને વિભાગ પસંદ કરો, પછી વિનંતી મોકલો.","Your request was not approved.":"તમારી વિનંતી મંજૂર થઈ નથી.","No internet connection":"ઇન્ટરનેટ કનેક્શન નથી",
"Request sent":"વિનંતી મોકલાઈ","Your request is with the":"તમારી વિનંતી અહીં છે:","Once approved, you will move to the next step automatically.":"મંજૂરી મળતાં તમે આપમેળે આગળના પગલે જશો.","Checking status every 5 seconds...":"દર 5 સેકન્ડે સ્થિતિ તપાસાય છે...","Got a code by email? Enter it here":"ઇમેઇલમાં કોડ મળ્યો? અહીં લખો","← Go back":"← પાછા",
"Check your email":"તમારું ઇમેઇલ જુઓ","We sent a 6-digit verification code to":"6 અંકનો ચકાસણી કોડ અહીં મોકલ્યો છે","Paste code":"કોડ પેસ્ટ કરો","Resend OTP":"OTP ફરી મોકલો","← Edit details":"← વિગત સુધારો","Not there? Check Spam. Never share this code with anyone.":"ન મળે તો Spam જુઓ. આ કોડ કોઈને આપશો નહીં.","Enter the 6-digit code":"6 અંકનો કોડ લખો","Verifying OTP…":"OTP ચકાસી રહ્યાં છીએ…","Saving your profile…":"પ્રોફાઇલ સાચવી રહ્યાં છીએ…","Sending OTP…":"OTP મોકલી રહ્યાં છીએ…","OTP resent!":"OTP ફરી મોકલ્યો!",
"✔ Verified & saved":"✔ ચકાસાયું અને સચવાયું","Set 4-Digit PIN":"4 અંકનો PIN બનાવો","Next time use this PIN or Fingerprint directly.":"હવેથી આ PIN અથવા ફિંગરપ્રિન્ટ વાપરો.","Create 4-digit PIN":"4 અંકનો PIN લખો","Confirm 4-digit PIN":"PIN ફરી લખો","👆 Enable fingerprint (recommended)":"👆 ફિંગરપ્રિન્ટ ચાલુ કરો (ભલામણ)","✔ Fingerprint enabled":"✔ ફિંગરપ્રિન્ટ ચાલુ","Save PIN & Open App":"PIN સાચવો અને ઍપ ખોલો","Enter a 4-digit PIN":"4 અંકનો PIN લખો","PINs do not match":"PIN મેળ ખાતા નથી",
"Tap to unlock with fingerprint":"ફિંગરપ્રિન્ટથી ખોલવા ટૅપ કરો","Try Fingerprint Again":"ફિંગરપ્રિન્ટ ફરી અજમાવો","Use 4-digit PIN instead":"4 અંકનો PIN વાપરો","New Login / Forgot PIN":"નવું લૉગિન / PIN ભૂલી ગયા","4-Digit PIN":"4 અંકનો PIN","Unlock with PIN":"PIN થી ખોલો","👆 Try Fingerprint":"👆 ફિંગરપ્રિન્ટ અજમાવો","Enter your 4-digit PIN":"તમારો 4 અંકનો PIN લખો","Please enter your 4-digit PIN.":"તમારો 4 અંકનો PIN લખો.","Fingerprint not matched.":"ફિંગરપ્રિન્ટ મેળ ખાતી નથી.","5 wrong PINs. Log in again.":"5 વાર ખોટો PIN. ફરી લૉગિન કરો.","Your access has been removed.":"તમારી ઍક્સેસ દૂર કરવામાં આવી છે.","Please log in again.":"ફરી લૉગિન કરો.","Locked for security (5 min inactive)":"સુરક્ષા માટે લૉક થયું (5 મિનિટ નિષ્ક્રિય)",
"Home":"હોમ","Tasks":"કામ","Allow":"મંજૂરી","Team":"ટીમ","Profile":"પ્રોફાઇલ","Back":"પાછા",
"Main Committee":"મુખ્ય સમિતિ","Department Head":"વિભાગ વડા","Worker":"કાર્યકર","All departments":"બધા વિભાગ","Departments":"વિભાગો",
"Electrical":"ઇલેક્ટ્રિકલ","HR":"HR","Water":"પાણી","Pipeline":"પાઇપલાઇન","Kitchen":"રસોડું","Panels, shafts and MCBs":"પૅનલ, શાફ્ટ અને MCB","Staff and duty records":"સ્ટાફ અને ડ્યુટી રેકોર્ડ","Valves, pumps and tanks":"વાલ્વ, પંપ અને ટાંકી","Water and fire lines":"પાણી અને ફાયર લાઇન","Kitchen equipment":"રસોડાનાં સાધનો",
"Maintenance Tasks":"મેન્ટેનન્સ કામ","See all pending and completed work":"બાકી અને પૂરાં થયેલાં કામ જુઓ","+ New task":"+ નવું કામ","Search tasks":"કામ શોધો","All":"બધાં","Urgent":"તાત્કાલિક","Overdue":"મુદત વીતી","Pending":"બાકી","Done":"પૂર્ણ","Completed":"પૂરાં થયેલાં","No pending work":"કોઈ કામ બાકી નથી","Loading…":"લોડ થાય છે…","Download task report":"કામનો રિપોર્ટ ડાઉનલોડ કરો",
"Task":"કામ","Task not found":"કામ મળ્યું નથી","From":"કોના તરફથી","Sent":"મોકલ્યું","Due":"છેલ્લી તારીખ","Assigned to":"સોંપેલ","Done by":"પૂર્ણ કરનાર","Done at":"પૂર્ણ સમય","Remark":"નોંધ","Open MCB record":"MCB રેકોર્ડ ખોલો","Remark (optional)":"નોંધ (વૈકલ્પિક)","What did you fix?":"તમે શું રિપેર કર્યું?","✔ Maintenance Done":"✔ મેન્ટેનન્સ પૂર્ણ","Add photo of the repair":"રિપેરનો ફોટો ઉમેરો","Fault photo":"ખામીનો ફોટો","Repair photo":"રિપેરનો ફોટો","Connect to the internet to see photos.":"ફોટા જોવા ઇન્ટરનેટ જોડો.","Mark this maintenance as done?":"આ કામ પૂર્ણ થયું ગણવું?",
"New task":"નવું કામ","MCB or shaft code":"MCB અથવા શાફ્ટ કોડ","Code or place":"કોડ અથવા જગ્યા","Message":"સંદેશ","What needs to be done?":"શું કરવાનું છે?","Priority":"પ્રાથમિકતા","Normal":"સામાન્ય","Due date (optional)":"છેલ્લી તારીખ (વૈકલ્પિક)","Add photo of the fault":"ખામીનો ફોટો ઉમેરો","Select workers":"કાર્યકર પસંદ કરો","Select all":"બધા પસંદ કરો","No registered workers in this department yet.":"આ વિભાગમાં હજુ કોઈ કાર્યકર નોંધાયેલ નથી.","Send task":"કામ મોકલો","Write the message":"સંદેશ લખો","Select at least one worker":"ઓછામાં ઓછો એક કાર્યકર પસંદ કરો","Sending…":"મોકલાય છે…","Task sent, but priority, date and photo were not saved.":"કામ મોકલાયું, પણ પ્રાથમિકતા, તારીખ અને ફોટો સચવાયા નથી.",
"Select section":"વિભાગ પસંદ કરો","Mahamandir":"મહામંદિર","Sabha Mandap":"સભા મંડપ","Yatri Niwas":"યાત્રી નિવાસ","Staff Quarters":"સ્ટાફ ક્વાર્ટર્સ","Exhibition Domes":"પ્રદર્શન ડોમ","Sant Ashram":"સંત આશ્રમ",
"Select panel":"પૅનલ પસંદ કરો","Panel":"પૅનલ","Select floor":"માળ પસંદ કરો","Ground Floor":"ભોંયતળિયું","First Floor":"પહેલો માળ","Second Floor":"બીજો માળ","Floor":"માળ","Select shaft":"શાફ્ટ પસંદ કરો","Shaft":"શાફ્ટ","Select MCB":"MCB પસંદ કરો","Section":"વિભાગ","Code not found":"કોડ મળ્યો નથી",
"Near North Entry Gate":"ઉત્તર પ્રવેશદ્વાર પાસે","Corner Corridor Side":"ખૂણાની લૉબી બાજુ","Beside Main Staircase":"મુખ્ય દાદર પાસે","Middle Pillar Line":"વચ્ચેની થાંભલા હરોળ","Near Drinking Water Area":"પીવાના પાણી પાસે","Beside Back Corridor":"પાછળની લૉબી પાસે","Near Sound / Control Room":"સાઉન્ડ / કંટ્રોલ રૂમ પાસે","South Exit Corner":"દક્ષિણ નિકાસ ખૂણે","Indoor Panel Box":"અંદરનું પૅનલ બૉક્સ",
"Floor Map":"માળનો નકશો","Amps":"ઍમ્પિયર","Connected to":"જોડાણ","Status":"સ્થિતિ","Note":"નોંધ","Last updated":"છેલ્લો સુધારો","Operational":"ચાલુ","Faulty":"ખામીવાળું","Under repair":"રિપેરમાં","Off":"બંધ","No record saved for this MCB yet.":"આ MCB નો હજુ કોઈ રેકોર્ડ નથી.","Edit record":"રેકોર્ડ સુધારો","Add record":"રેકોર્ડ ઉમેરો","Create task for this MCB":"આ MCB માટે કામ બનાવો","MCB record":"MCB રેકોર્ડ","e.g. Hall lights, row 2":"દા.ત. હૉલની લાઇટ, હરોળ 2","Save":"સાચવો","Saving…":"સચવાય છે…","History":"ઇતિહાસ","Amps must be a number from 1 to 1000":"ઍમ્પિયર 1 થી 1000 વચ્ચેની સંખ્યા હોવી જોઈએ",
"MCB records":"MCB રેકોર્ડ","Download the sheet, fill it in Excel, save as CSV and import it.":"શીટ ડાઉનલોડ કરો, Excel માં ભરો, CSV તરીકે સાચવીને ઇમ્પોર્ટ કરો.","Download MCB sheet":"MCB શીટ ડાઉનલોડ કરો","Import filled sheet":"ભરેલી શીટ ઇમ્પોર્ટ કરો","No filled rows found in this file":"આ ફાઇલમાં ભરેલી હરોળ નથી","Run supabase_update.sql in Supabase to turn this on.":"આ ચાલુ કરવા Supabase માં supabase_update.sql ચલાવો.",
"Scan QR code":"QR કોડ સ્કૅન કરો","Point the camera at the label on the panel.":"પૅનલ પરના લેબલ સામે કૅમેરા રાખો.","Scan from a photo":"ફોટામાંથી સ્કૅન કરો","This QR code is not an Akshardham Tech label.":"આ QR કોડ અક્ષરધામ ટેકનું લેબલ નથી.","Camera not available. Allow camera access, or scan from a photo.":"કૅમેરા ઉપલબ્ધ નથી. કૅમેરાની પરવાનગી આપો અથવા ફોટામાંથી સ્કૅન કરો.","No QR code found in this photo.":"આ ફોટામાં QR કોડ મળ્યો નથી.","Only Electrical staff can open panel codes.":"પૅનલ કોડ ફક્ત ઇલેક્ટ્રિકલ સ્ટાફ ખોલી શકે છે.","QR labels":"QR લેબલ","Print QR labels":"QR લેબલ પ્રિન્ટ કરો","Print":"પ્રિન્ટ","Labels for this shaft and its MCBs":"આ શાફ્ટ અને તેના MCB નાં લેબલ","Labels for every shaft in this section":"આ વિભાગના દરેક શાફ્ટનાં લેબલ",
"Search code or name":"કોડ અથવા નામ શોધો","Nothing found":"કંઈ મળ્યું નથી",
"Change photo":"ફોટો બદલો","Add photo (optional)":"ફોટો ઉમેરો (વૈકલ્પિક)","Name":"નામ","Mobile":"મોબાઇલ","Change":"બદલો","Cancel":"રદ કરો","New name":"નવું નામ","New mobile":"નવો મોબાઇલ","Email":"ઇમેઇલ","Fingerprint":"ફિંગરપ્રિન્ટ","Enabled":"ચાલુ","Enable":"ચાલુ કરો","Disable":"બંધ કરો","Download Staff Excel (CSV)":"સ્ટાફ Excel (CSV) ડાઉનલોડ કરો","Logout":"લૉગઆઉટ",
"Allow Head / Worker":"વડા / કાર્યકરને મંજૂરી","Allow Worker":"કાર્યકરને મંજૂરી","Pending requests":"બાકી વિનંતીઓ","No pending requests":"કોઈ વિનંતી બાકી નથી","Send Enrollment Code":"નોંધણી કોડ મોકલો","A one-time code will be sent by email.":"એક વખતનો કોડ ઇમેઇલથી મોકલાશે.","Person full name":"વ્યક્તિનું પૂરું નામ","Generate Code & Send Email":"કોડ બનાવી ઇમેઇલ કરો","Approve":"મંજૂર","Reject":"નામંજૂર","Enter full name":"પૂરું નામ લખો","Enter valid email address":"સાચું ઇમેઇલ લખો",
"My team":"મારી ટીમ","Yes, move":"હા, ખસેડો","No team members left":"ટીમમાં કોઈ સભ્ય નથી","Move to another department…":"બીજા વિભાગમાં ખસેડો…",
"📴 Offline: showing saved information":"📴 ઑફલાઇન: સાચવેલી માહિતી દેખાય છે"
};
/* sentences with a changing part */
var GUP=[
[/^From ([^·]+)$/,"$1 તરફથી"],
[/^📍 (.+) — (.+)$/,function(_,a,b){return"📍 "+tr(a)+" — "+tr(b)}],[/^(Ground|First|Second) Floor \((.+)\)$/,function(_,f,d){return tr(f+" Floor")+" ("+d+")"}],
[/^(\w+) department$/,function(_,d){return tr(d)+" વિભાગ"}],
[/^Pending work \((\d+)\)$/,"બાકી કામ ($1)"],[/^Resend in (\d+)s$/,"$1 સેકન્ડ પછી ફરી મોકલો"],[/^Wrong PIN\. (\d+) tries left$/,"ખોટો PIN. $1 પ્રયાસ બાકી"],
[/^Due (.+)$/,"છેલ્લી તારીખ $1"],[/^Code ([A-Z]{2})$/,"કોડ $1"],[/^Panel (L|R|S1|S2)$/,"પૅનલ $1"],[/^Shaft ([1-8])$/,"શાફ્ટ $1"],
[/^Save (\d+) MCB records\?$/,"$1 MCB રેકોર્ડ સાચવવા?"],[/^✔ (\d+) records saved$/,"✔ $1 રેકોર્ડ સચવાયા"],[/^Enter code, e\.g\. (.+)$/,"કોડ લખો, દા.ત. $1"]
];
var HI={
"Jay Swaminarayan":"जय स्वामिनारायण","Welcome to Akshardham Electrical Map":"अक्षरधाम इलेक्ट्रिकल मैप में आपका स्वागत है","Powering Akshardham with Devotion":"भक्ति से अक्षरधाम की सेवा","Seva":"सेवा","Sanyam":"संयम","Suraksha":"सुरक्षा",
"Login / Register":"लॉगिन / पंजीकरण","Install app":"ऐप इंस्टॉल करें","This browser cannot remember you. Open in Chrome normal tab.":"यह ब्राउज़र आपको याद नहीं रख सकता। Chrome के सामान्य टैब में खोलें।","Develop by TMD":"Develop by TMD",
"Staff Registration / Login":"स्टाफ पंजीकरण / लॉगिन","Full Name":"पूरा नाम","Mobile Number":"मोबाइल नंबर","Email Address":"ईमेल पता","Enrollment Code":"पंजीकरण कोड","Enter your full name":"अपना पूरा नाम लिखें","10-digit mobile number":"10 अंकों का मोबाइल नंबर","Code from your email":"ईमेल में आया कोड",
"New member? Choose your details:":"नए सदस्य? अपनी जानकारी चुनें:","Role":"भूमिका","Department":"विभाग","Send Approval Request":"मंज़ूरी का अनुरोध भेजें","Verify Code":"कोड जाँचें","Verify & Continue":"जाँचें और आगे बढ़ें","← Back":"← वापस","Enter a valid 10-digit mobile number":"सही 10 अंकों का मोबाइल नंबर लिखें","Enter a valid email address":"सही ईमेल पता लिखें","Enter the code":"कोड लिखें","Checking your email...":"आपका ईमेल जाँच रहे हैं...","Sending your verification code...":"सत्यापन कोड भेज रहे हैं...","Sending your request...":"आपका अनुरोध भेज रहे हैं...","Choose your role and department, then tap Send Approval Request.":"भूमिका और विभाग चुनें, फिर अनुरोध भेजें।","Your request was not approved.":"आपका अनुरोध मंज़ूर नहीं हुआ।","No internet connection":"इंटरनेट कनेक्शन नहीं है",
"Request sent":"अनुरोध भेजा गया","Your request is with the":"आपका अनुरोध इनके पास है:","Once approved, you will move to the next step automatically.":"मंज़ूरी मिलते ही आप अपने आप अगले चरण पर जाएँगे।","Checking status every 5 seconds...":"हर 5 सेकंड में स्थिति जाँची जा रही है...","Got a code by email? Enter it here":"ईमेल में कोड मिला? यहाँ लिखें","← Go back":"← वापस",
"Check your email":"अपना ईमेल देखें","We sent a 6-digit verification code to":"6 अंकों का सत्यापन कोड यहाँ भेजा है","Paste code":"कोड पेस्ट करें","Resend OTP":"OTP फिर भेजें","← Edit details":"← जानकारी बदलें","Not there? Check Spam. Never share this code with anyone.":"न मिले तो Spam देखें। यह कोड किसी को न बताएँ।","Enter the 6-digit code":"6 अंकों का कोड लिखें","Verifying OTP…":"OTP जाँच रहे हैं…","Saving your profile…":"प्रोफ़ाइल सेव हो रही है…","Sending OTP…":"OTP भेज रहे हैं…","OTP resent!":"OTP फिर भेज दिया!",
"✔ Verified & saved":"✔ सत्यापित और सेव","Set 4-Digit PIN":"4 अंकों का PIN बनाएँ","Next time use this PIN or Fingerprint directly.":"अगली बार यह PIN या फ़िंगरप्रिंट इस्तेमाल करें।","Create 4-digit PIN":"4 अंकों का PIN लिखें","Confirm 4-digit PIN":"PIN दोबारा लिखें","👆 Enable fingerprint (recommended)":"👆 फ़िंगरप्रिंट चालू करें (सुझाव)","✔ Fingerprint enabled":"✔ फ़िंगरप्रिंट चालू","Save PIN & Open App":"PIN सेव करें और ऐप खोलें","Enter a 4-digit PIN":"4 अंकों का PIN लिखें","PINs do not match":"PIN मेल नहीं खाते",
"Tap to unlock with fingerprint":"फ़िंगरप्रिंट से खोलने के लिए टैप करें","Try Fingerprint Again":"फ़िंगरप्रिंट फिर आज़माएँ","Use 4-digit PIN instead":"4 अंकों का PIN इस्तेमाल करें","New Login / Forgot PIN":"नया लॉगिन / PIN भूल गए","4-Digit PIN":"4 अंकों का PIN","Unlock with PIN":"PIN से खोलें","👆 Try Fingerprint":"👆 फ़िंगरप्रिंट आज़माएँ","Enter your 4-digit PIN":"अपना 4 अंकों का PIN लिखें","Please enter your 4-digit PIN.":"अपना 4 अंकों का PIN लिखें।","Fingerprint not matched.":"फ़िंगरप्रिंट मेल नहीं खाया।","5 wrong PINs. Log in again.":"5 बार गलत PIN। फिर लॉगिन करें।","Your access has been removed.":"आपकी पहुँच हटा दी गई है।","Please log in again.":"फिर से लॉगिन करें।","Locked for security (5 min inactive)":"सुरक्षा के लिए लॉक (5 मिनट निष्क्रिय)",
"Home":"होम","Tasks":"काम","Allow":"मंज़ूरी","Team":"टीम","Profile":"प्रोफ़ाइल","Back":"वापस",
"Main Committee":"मुख्य समिति","Department Head":"विभाग प्रमुख","Worker":"कार्यकर्ता","All departments":"सभी विभाग","Departments":"विभाग",
"Electrical":"इलेक्ट्रिकल","HR":"HR","Water":"पानी","Pipeline":"पाइपलाइन","Kitchen":"रसोई","Panels, shafts and MCBs":"पैनल, शाफ़्ट और MCB","Staff and duty records":"स्टाफ और ड्यूटी रिकॉर्ड","Valves, pumps and tanks":"वाल्व, पंप और टंकी","Water and fire lines":"पानी और फ़ायर लाइन","Kitchen equipment":"रसोई के उपकरण",
"Maintenance Tasks":"मेंटेनेंस के काम","See all pending and completed work":"बाकी और पूरे हुए काम देखें","+ New task":"+ नया काम","Search tasks":"काम खोजें","All":"सभी","Urgent":"ज़रूरी","Overdue":"समय बीत गया","Pending":"बाकी","Done":"पूरा","Completed":"पूरे हुए","No pending work":"कोई काम बाकी नहीं","Loading…":"लोड हो रहा है…","Download task report":"काम की रिपोर्ट डाउनलोड करें",
"Task":"काम","Task not found":"काम नहीं मिला","From":"किसकी ओर से","Sent":"भेजा","Due":"अंतिम तारीख","Assigned to":"सौंपा गया","Done by":"पूरा करने वाले","Done at":"पूरा होने का समय","Remark":"टिप्पणी","Open MCB record":"MCB रिकॉर्ड खोलें","Remark (optional)":"टिप्पणी (वैकल्पिक)","What did you fix?":"आपने क्या ठीक किया?","✔ Maintenance Done":"✔ मेंटेनेंस पूरा","Add photo of the repair":"मरम्मत की फ़ोटो जोड़ें","Fault photo":"खराबी की फ़ोटो","Repair photo":"मरम्मत की फ़ोटो","Connect to the internet to see photos.":"फ़ोटो देखने के लिए इंटरनेट जोड़ें।","Mark this maintenance as done?":"इस काम को पूरा मानें?",
"New task":"नया काम","MCB or shaft code":"MCB या शाफ़्ट कोड","Code or place":"कोड या जगह","Message":"संदेश","What needs to be done?":"क्या करना है?","Priority":"प्राथमिकता","Normal":"सामान्य","Due date (optional)":"अंतिम तारीख (वैकल्पिक)","Add photo of the fault":"खराबी की फ़ोटो जोड़ें","Select workers":"कार्यकर्ता चुनें","Select all":"सभी चुनें","No registered workers in this department yet.":"इस विभाग में अभी कोई कार्यकर्ता दर्ज नहीं है।","Send task":"काम भेजें","Write the message":"संदेश लिखें","Select at least one worker":"कम से कम एक कार्यकर्ता चुनें","Sending…":"भेज रहे हैं…","Task sent, but priority, date and photo were not saved.":"काम भेज दिया, पर प्राथमिकता, तारीख और फ़ोटो सेव नहीं हुए।",
"Select section":"सेक्शन चुनें","Mahamandir":"महामंदिर","Sabha Mandap":"सभा मंडप","Yatri Niwas":"यात्री निवास","Staff Quarters":"स्टाफ क्वार्टर","Exhibition Domes":"प्रदर्शनी डोम","Sant Ashram":"संत आश्रम",
"Select panel":"पैनल चुनें","Panel":"पैनल","Select floor":"मंज़िल चुनें","Ground Floor":"भूतल","First Floor":"पहली मंज़िल","Second Floor":"दूसरी मंज़िल","Floor":"मंज़िल","Select shaft":"शाफ़्ट चुनें","Shaft":"शाफ़्ट","Select MCB":"MCB चुनें","Section":"सेक्शन","Code not found":"कोड नहीं मिला",
"Near North Entry Gate":"उत्तर प्रवेश द्वार के पास","Corner Corridor Side":"कोने के गलियारे की ओर","Beside Main Staircase":"मुख्य सीढ़ी के पास","Middle Pillar Line":"बीच की खंभा कतार","Near Drinking Water Area":"पीने के पानी के पास","Beside Back Corridor":"पीछे के गलियारे के पास","Near Sound / Control Room":"साउंड / कंट्रोल रूम के पास","South Exit Corner":"दक्षिण निकास कोने पर","Indoor Panel Box":"अंदर का पैनल बॉक्स",
"Floor Map":"मंज़िल का नक्शा","Amps":"एम्पियर","Connected to":"कनेक्शन","Status":"स्थिति","Note":"नोट","Last updated":"आखिरी बदलाव","Operational":"चालू","Faulty":"खराब","Under repair":"मरम्मत में","Off":"बंद","No record saved for this MCB yet.":"इस MCB का अभी कोई रिकॉर्ड नहीं है।","Edit record":"रिकॉर्ड बदलें","Add record":"रिकॉर्ड जोड़ें","Create task for this MCB":"इस MCB के लिए काम बनाएँ","MCB record":"MCB रिकॉर्ड","e.g. Hall lights, row 2":"जैसे हॉल की लाइट, कतार 2","Save":"सेव करें","Saving…":"सेव हो रहा है…","History":"इतिहास","Amps must be a number from 1 to 1000":"एम्पियर 1 से 1000 के बीच की संख्या होनी चाहिए",
"MCB records":"MCB रिकॉर्ड","Download the sheet, fill it in Excel, save as CSV and import it.":"शीट डाउनलोड करें, Excel में भरें, CSV में सेव करके इम्पोर्ट करें।","Download MCB sheet":"MCB शीट डाउनलोड करें","Import filled sheet":"भरी हुई शीट इम्पोर्ट करें","No filled rows found in this file":"इस फ़ाइल में कोई भरी पंक्ति नहीं है","Run supabase_update.sql in Supabase to turn this on.":"इसे चालू करने के लिए Supabase में supabase_update.sql चलाएँ।",
"Scan QR code":"QR कोड स्कैन करें","Point the camera at the label on the panel.":"पैनल के लेबल पर कैमरा रखें।","Scan from a photo":"फ़ोटो से स्कैन करें","This QR code is not an Akshardham Tech label.":"यह QR कोड अक्षरधाम टेक का लेबल नहीं है।","Camera not available. Allow camera access, or scan from a photo.":"कैमरा उपलब्ध नहीं। कैमरे की अनुमति दें या फ़ोटो से स्कैन करें।","No QR code found in this photo.":"इस फ़ोटो में QR कोड नहीं मिला।","Only Electrical staff can open panel codes.":"पैनल कोड केवल इलेक्ट्रिकल स्टाफ खोल सकता है।","QR labels":"QR लेबल","Print QR labels":"QR लेबल प्रिंट करें","Print":"प्रिंट","Labels for this shaft and its MCBs":"इस शाफ़्ट और उसके MCB के लेबल","Labels for every shaft in this section":"इस सेक्शन के हर शाफ़्ट के लेबल",
"Search code or name":"कोड या नाम खोजें","Nothing found":"कुछ नहीं मिला",
"Change photo":"फ़ोटो बदलें","Add photo (optional)":"फ़ोटो जोड़ें (वैकल्पिक)","Name":"नाम","Mobile":"मोबाइल","Change":"बदलें","Cancel":"रद्द करें","New name":"नया नाम","New mobile":"नया मोबाइल","Email":"ईमेल","Fingerprint":"फ़िंगरप्रिंट","Enabled":"चालू","Enable":"चालू करें","Disable":"बंद करें","Download Staff Excel (CSV)":"स्टाफ Excel (CSV) डाउनलोड करें","Logout":"लॉगआउट",
"Allow Head / Worker":"प्रमुख / कार्यकर्ता को मंज़ूरी","Allow Worker":"कार्यकर्ता को मंज़ूरी","Pending requests":"बाकी अनुरोध","No pending requests":"कोई अनुरोध बाकी नहीं","Send Enrollment Code":"पंजीकरण कोड भेजें","A one-time code will be sent by email.":"एक बार का कोड ईमेल से भेजा जाएगा।","Person full name":"व्यक्ति का पूरा नाम","Generate Code & Send Email":"कोड बनाकर ईमेल करें","Approve":"मंज़ूर","Reject":"नामंज़ूर","Enter full name":"पूरा नाम लिखें","Enter valid email address":"सही ईमेल लिखें",
"My team":"मेरी टीम","Yes, move":"हाँ, भेजें","No team members left":"टीम में कोई सदस्य नहीं","Move to another department…":"दूसरे विभाग में भेजें…",
"📴 Offline: showing saved information":"📴 ऑफ़लाइन: सेव की गई जानकारी दिख रही है"
};
/* sentences with a changing part */
var HIP=[
[/^From ([^·]+)$/,"$1 की ओर से"],
[/^📍 (.+) — (.+)$/,function(_,a,b){return"📍 "+tr(a)+" — "+tr(b)}],[/^(Ground|First|Second) Floor \((.+)\)$/,function(_,f,d){return tr(f+" Floor")+" ("+d+")"}],
[/^(\w+) department$/,function(_,d){return tr(d)+" विभाग"}],
[/^Pending work \((\d+)\)$/,"बाकी काम ($1)"],[/^Resend in (\d+)s$/,"$1 सेकंड बाद फिर भेजें"],[/^Wrong PIN\. (\d+) tries left$/,"गलत PIN। $1 कोशिश बाकी"],
[/^Due (.+)$/,"अंतिम तारीख $1"],[/^Code ([A-Z]{2})$/,"कोड $1"],[/^Panel (L|R|S1|S2)$/,"पैनल $1"],[/^Shaft ([1-8])$/,"शाफ़्ट $1"],
[/^Save (\d+) MCB records\?$/,"$1 MCB रिकॉर्ड सेव करें?"],[/^✔ (\d+) records saved$/,"✔ $1 रिकॉर्ड सेव हुए"],[/^Enter code, e\.g\. (.+)$/,"कोड लिखें, जैसे $1"]
];
var LANG="en";try{LANG=localStorage.getItem("ak_lang")||"en"}catch(e){}
function tr(s){
 var G=LANG=="gu"?GU:LANG=="hi"?HI:null,GP=LANG=="gu"?GUP:HIP;
 if(!G)return s;
 var k=s.trim();if(!k)return s;
 var out=G[k];
 if(out===undefined)for(var i=0;i<GP.length;i++)if(GP[i][0].test(k)){out=k.replace(GP[i][0],GP[i][1]);break}
 if(out===undefined&&k.indexOf(" · ")>-1)out=k.split(" · ").map(tr).join(" · ");
 return out===undefined?s:s.replace(k,function(){return out});
}
function trNode(n){
 if(n.nodeType==3){
  var p=n.parentElement;if(!p||p.closest("[data-raw],script,style,textarea"))return;
  /* options without a value would otherwise submit the translated text */
  if(p.tagName=="OPTION"&&!p.hasAttribute("value"))p.setAttribute("value",n.nodeValue);
  var t=tr(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t;
  return;
 }
 if(n.nodeType!=1)return;
 ["placeholder","aria-label","title"].forEach(function(a){var v=n.getAttribute(a);if(v){var t=tr(v);if(t!==v)n.setAttribute(a,t)}});
 for(var c=n.firstChild;c;c=c.nextSibling)trNode(c);
}
var _confirm=window.confirm.bind(window),_alert=window.alert.bind(window);
window.confirm=function(m){return _confirm(tr(m))};
window.alert=function(m){return _alert(tr(m))};
new MutationObserver(function(list){
 list.forEach(function(m){
  if(m.type=="characterData"){if(LANG!="en")trNode(m.target);return}
  m.addedNodes.forEach(function(n){
   if(LANG!="en")trNode(n);
   if(n.nodeType!=1)return;
   if(n.hasAttribute("data-tr"))queueMsg(n);
   n.querySelectorAll("[data-tr]").forEach(queueMsg);
  });
 });
}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});

/* ---------- Messages typed by people, shown in the reader's language ---------- */
var msgQueue=[],msgTimer=null;
var msgCache={};try{msgCache=JSON.parse(localStorage.getItem("aktr"))||{}}catch(e){}
function needsMsgTr(t){
 var gu=/[\u0a80-\u0aff]/.test(t),hi=/[\u0900-\u097f]/.test(t);
 /* English readers only need Gujarati or Hindi text translated */
 return LANG=="gu"?!gu:LANG=="hi"?!hi:gu||hi;
}
function showMsg(el,text){
 var orig=el.getAttribute("data-tr"),max=+el.getAttribute("data-max")||0;
 if(!text||text===orig)return;
 el.textContent=max?text.slice(0,max):text;
 /* on detail screens keep what was actually written, in case the translation is wrong */
 if(el.hasAttribute("data-orig")){var o=document.createElement("small");o.className="m orig";o.textContent=orig;el.appendChild(o)}
}
function queueMsg(el){
 var t=el.getAttribute("data-tr");
 if(!t||!needsMsgTr(t))return;
 var hit=msgCache[LANG+"|"+t];
 if(hit)return showMsg(el,hit);
 if(!TRANSLATE_URL)return;
 msgQueue.push(el);clearTimeout(msgTimer);msgTimer=setTimeout(sendMsgs,60);
}
async function sendMsgs(){
 var els=msgQueue.splice(0),lang=LANG,texts=[];
 els.forEach(function(e){var t=e.getAttribute("data-tr");if(texts.indexOf(t)<0&&t.length<=600)texts.push(t)});
 try{
  if(!st.at)await session();
  for(var i=0;i<texts.length;i+=25){
   var part=texts.slice(i,i+25),j;
   for(var go2=0;go2<2;go2++){
    /* a plain-text body avoids a browser preflight, which Apps Script cannot answer */
    var r=await fetch(TRANSLATE_URL,{method:"POST",body:JSON.stringify({token:st.at,target:lang,texts:part})});
    j=await r.json();
    if(j.error!="auth")break;
    await session();
   }
   if(!j.texts)return;
   part.forEach(function(t,n){if(j.texts[n])msgCache[lang+"|"+t]=j.texts[n]});
  }
  var keys=Object.keys(msgCache);keys.slice(0,Math.max(0,keys.length-400)).forEach(function(k){delete msgCache[k]});
  try{localStorage.setItem("aktr",JSON.stringify(msgCache))}catch(e){}
  if(lang!=LANG)return;
  els.forEach(function(e){var h=msgCache[lang+"|"+e.getAttribute("data-tr")];if(h&&e.isConnected)showMsg(e,h)});
 }catch(e){}
}
function clearMsgCache(){msgCache={};try{localStorage.removeItem("aktr")}catch(e){}}
function setLang(l){LANG=l;try{localStorage.setItem("ak_lang",l)}catch(e){}document.documentElement.lang=l;draw()}
function langBtn(){return'<div class="langs" data-raw>'+[["en","English"],["gu","ગુજરાતી"],["hi","हिन्दी"]].map(function(l){return'<button class="'+(LANG==l[0]?"on":"")+'" onclick="setLang(\''+l[0]+'\')">'+l[1]+'</button>'}).join("")+'</div>'}
document.documentElement.lang=LANG;
```[cite: 19]

---

### 2. `index.html` (આખો કોડ — `Akshardham Tech` બ્રાન્ડિંગ + `jsqr.js` Lazy Loading)

```html
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#FFF8EE" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1d1610" media="(prefers-color-scheme: dark)">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Akshardham Tech">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<title>Akshardham Tech</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'self' 'unsafe-inline' data: blob: https://ouidqnrokwjywdbswbht.supabase.co https://script.google.com https://script.googleusercontent.com; img-src 'self' data: blob:; connect-src 'self' https://ouidqnrokwjywdbswbht.supabase.co https://script.google.com https://script.googleusercontent.com;">
<style>
:root{--bg:#FFF8EE;--card:rgba(255,255,255,.92);--tx:#3a2412;--mut:#7a6552;--bd:#e8d5bb;--ac:#E8822A;--ok:#1a7f4b;--er:#c0392b}
@media(prefers-color-scheme:dark){:root{--bg:#1d1610;--card:rgba(42,32,25,.90);--tx:#f5e9d8;--mut:#b9a58f;--bd:#443526;--ac:#f09a4a;--ok:#4cc38a;--er:#ff7b6b}}
*{box-sizing:border-box}
html{background:var(--bg)}
body{margin:0;background:var(--bg);color:var(--tx);font:15px system-ui,sans-serif;-webkit-tap-highlight-color:transparent;overflow-x:hidden;position:relative;min-height:100vh;min-height:100dvh}

body::before{
 content:"";
 position:fixed;
 inset:0;
 z-index:0;
 background:url("mahant-swami.jpg") center 18%/cover no-repeat;
 opacity:.14;
 pointer-events:none;
 filter:sepia(.15) contrast(1.02);
}
@media(prefers-color-scheme:dark){
 body::before{opacity:.12;filter:brightness(.85) sepia(.2)}
}

#app{position:relative;z-index:1;max-width:480px;margin:0 auto;min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;padding:max(16px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom))}
.card{background:var(--card);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid var(--bd);border-radius:14px;padding:16px;margin-bottom:16px;animation:fadeUp .35s cubic-bezier(.22,.61,.36,1) backwards}
label{display:block;font-size:13px;color:var(--mut);margin-top:4px}
input,select{width:100%;height:40px;border:1px solid var(--bd);border-radius:10px;padding:0 10px;margin:4px 0 8px;background:var(--card);color:var(--tx);font-size:15px;transition:border-color .2s ease,box-shadow .2s ease}
input:focus,select:focus{outline:none;border-color:var(--ac);box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 18%,transparent)}
button{width:100%;height:42px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--tx);font-size:15px;margin-top:6px;cursor:pointer;transition:transform .14s ease,opacity .14s ease,background-color .2s ease,border-color .2s ease}
button.p{background:var(--ac);color:#fff;border:0;font-weight:600}
button:disabled{opacity:.55;cursor:default}
button:active{transform:scale(.97);opacity:.9}
.g{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:14px 0 18px}
.t{height:auto;aspect-ratio:1;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-weight:600;padding:6px;border-radius:14px;animation:popIn .32s cubic-bezier(.22,.61,.36,1) backwards}
.t b{font-size:26px;transition:transform .2s ease}
.t:active{transform:scale(.94)}
.m{color:var(--mut);font-size:13px}
.er{color:var(--er);font-size:13px;min-height:16px}
.ok{color:var(--ok)}
.bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;animation:fadeDown .28s ease backwards}
.bar button{width:auto;padding:0 10px;height:34px;margin:0;font-size:13px}
.back-btn{margin:4px 0 16px;position:relative;z-index:2;display:block}
.bar .av-btn{width:34px;height:34px;border-radius:50%;padding:0;margin:0;border:2px solid var(--ac);background:var(--ac);color:#fff;font-weight:700;font-size:15px;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}
.bar .av-btn img{width:100%;height:100%;object-fit:cover}
.res{border-left:4px solid var(--ac)}
.av{width:96px;height:96px;border-radius:50%;margin:0 auto 12px;background:var(--ac);color:#fff;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:700;overflow:hidden;animation:popIn .4s cubic-bezier(.22,.61,.36,1) backwards}
.av img{width:100%;height:100%;object-fit:cover}
.kv{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--bd);word-break:break-word}
.kv button{width:auto;height:30px;margin:0 0 0 8px;padding:0 10px;font-size:13px}
.sg div{padding:8px;border-bottom:1px solid var(--bd);cursor:pointer}
.otp{display:flex;gap:8px;margin:8px 0 4px}
.otp input{text-align:center;padding:0;font-size:22px;font-weight:700;letter-spacing:1px;height:50px}
.pin-mask{-webkit-text-security:disc;text-security:disc}
.pill{display:inline-block;padding:3px 9px;border-radius:999px;background:color-mix(in srgb,var(--ac) 16%,transparent);color:var(--ac);font-size:12px;font-weight:600;margin-bottom:8px}
.fp-btn{display:flex;align-items:center;justify-content:center;gap:8px}
.fp-btn.on{border-color:var(--ok);color:var(--ok);font-weight:600}
.fp-hero{width:78px;height:78px;border-radius:50%;margin:16px auto 12px;background:color-mix(in srgb,var(--ac) 14%,transparent);border:2px solid var(--ac);display:flex;align-items:center;justify-content:center;font-size:36px;cursor:pointer;animation:pulseRing 2s ease-in-out infinite}
.hello-card{text-align:center;padding:38px 16px;animation:helloZoom .48s cubic-bezier(.22,.61,.36,1) backwards}
.shake{animation:shake .32s ease}

.map-box{margin:12px 0 8px;padding:10px;border:1px solid var(--bd);border-radius:12px;background:var(--bg);text-align:center}
.img-map-wrap{position:relative;width:100%;border-radius:10px;overflow:hidden;border:1px solid var(--bd);background:#fff}
.img-map-wrap img{width:100%;display:block;height:auto}
.map-pin-wrap{position:absolute;transform:translate(-50%,-50%);pointer-events:none;z-index:3}
.map-pulse{position:absolute;left:50%;top:50%;width:28px;height:28px;border-radius:50%;background:rgba(231,76,60,.32);border:2px solid #e74c3c;transform:translate(-50%,-50%);animation:pinPulse 1.35s ease-out infinite}
.map-core{position:absolute;left:50%;top:50%;width:12px;height:12px;border-radius:50%;background:#e74c3c;border:2px solid #fff;transform:translate(-50%,-50%);box-shadow:0 1px 4px rgba(0,0,0,.4)}
.map-tag{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);background:#e74c3c;color:#fff;font-size:10px;font-weight:700;padding:3px 7px;border-radius:6px;white-space:nowrap}
@keyframes pinPulse{0%{transform:translate(-50%,-50%) scale(.65);opacity:1}100%{transform:translate(-50%,-50%) scale(1.9);opacity:0}}

.brand-wrap{display:flex;flex-direction:column;justify-content:center;min-height:calc(100dvh - 64px);gap:14px}
.brand-hero{text-align:center;padding:10px 8px 6px;animation:brandRise .75s cubic-bezier(.22,.61,.36,1) .35s both}
.brand-hero .om{font-size:44px}
.brand-hero h1{margin:6px 0 4px;font-size:30px;color:var(--ac);letter-spacing:.5px}
.brand-hero .slogan{font-size:13.5px;color:var(--mut);font-weight:500;line-height:1.45}
.slide-up-sheet{animation:sheetUp .55s cubic-bezier(.22,.61,.36,1) .55s both;margin-bottom:0}

@keyframes brandRise{from{transform:translateY(110px) scale(1.06);opacity:.95}to{transform:translateY(0) scale(1);opacity:1}}
@keyframes sheetUp{from{opacity:0;transform:translateY(42px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes fadeDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
@keyframes popIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}
@keyframes helloZoom{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:none}}
@keyframes pulseRing{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ac) 35%,transparent)}50%{box-shadow:0 0 0 12px transparent}}
@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}

/* Waiting for Approval Animation */
.wait-box { text-align: center; padding: 30px 16px; }
.pulse-ring {
  width: 76px; height: 76px; border-radius: 50%; margin: 0 auto 18px;
  background: color-mix(in srgb, var(--ac) 16%, transparent);
  border: 2px solid var(--ac); display: flex; align-items: center; justify-content: center;
  font-size: 32px; animation: waitPulse 1.5s ease-in-out infinite;
}
.dots::after {
  content: ""; animation: dotAnim 1.5s steps(4, end) infinite;
}
@keyframes waitPulse {
  0% { transform: scale(0.94); box-shadow: 0 0 0 0 color-mix(in srgb, var(--ac) 45%, transparent); }
  70% { transform: scale(1.04); box-shadow: 0 0 0 18px transparent; }
  100% { transform: scale(0.94); box-shadow: 0 0 0 0 transparent; }
}
@keyframes dotAnim {
  0%, 20% { content: ""; }
  40% { content: "."; }
  60% { content: ".."; }
  80%, 100% { content: "..."; }
}
/* ===== New design ===== */
:root{--ac2:#c85f12;--sh:0 1px 2px rgba(80,45,10,.06),0 8px 24px -12px rgba(80,45,10,.18)}
body{font:15px/1.45 system-ui,-apple-system,"Noto Sans Gujarati",sans-serif}
#app{padding-left:18px;padding-right:18px}
#app.has-nav{padding-bottom:calc(92px + env(safe-area-inset-bottom))}
.card{border-radius:20px;padding:20px;box-shadow:var(--sh)}
label{font-weight:600;font-size:12.5px}
input,select{height:48px;border-radius:14px;padding:0 14px;margin:6px 0 12px;font-weight:400}
button{height:48px;border-radius:14px;font-weight:600}
button.p{background:linear-gradient(135deg,var(--ac),var(--ac2));box-shadow:0 8px 18px -8px var(--ac2)}
.ic{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.top{display:flex;align-items:center;gap:12px;margin:4px 0 20px}
.top .ttl{flex:1;min-width:0}
.top h1{margin:0;font-size:21px;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.top .icon-btn,.top .av-btn{width:42px;height:42px;margin:0;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;overflow:hidden}
.top .av-btn{border:0;background:linear-gradient(135deg,var(--ac),var(--ac2));color:#fff;font-size:16px}
.av-btn img{width:100%;height:100%;object-fit:cover}
.hero{border-radius:24px;padding:22px;margin-bottom:22px;color:#fff;background:linear-gradient(135deg,#d96f14,#9c3f0c);box-shadow:0 14px 30px -16px #9c3f0c;position:relative;overflow:hidden}
.hero::after{content:"ૐ";position:absolute;right:10px;top:-14px;font-size:112px;opacity:.13}
.hero h2{margin:4px 0 6px;font-size:23px}
.hero div{font-size:13px;opacity:.92}
.sec-t{font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--mut);margin:0 2px 10px;text-transform:uppercase}
.list{display:flex;flex-direction:column;gap:10px;margin-bottom:16px}
.item{height:auto;min-height:68px;margin:0;display:flex;align-items:center;gap:14px;text-align:left;padding:12px 16px;border-radius:18px;box-shadow:var(--sh)}
.item .tx{flex:1;min-width:0}
.item small{display:block;color:var(--mut);font-weight:400;font-size:12.5px}
.badge{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--ac) 14%,transparent);color:var(--ac);flex:none;font-weight:700}
.chev{color:var(--mut)}
.g{gap:12px;margin:0 0 16px}
.g.c3{grid-template-columns:repeat(3,1fr)}.g.c4{grid-template-columns:repeat(4,1fr)}.g.c5{grid-template-columns:repeat(5,1fr)}
.t{aspect-ratio:auto;min-height:118px;border-radius:20px;box-shadow:var(--sh);line-height:1.25;text-align:center;gap:10px;padding:12px 8px}
.t small{color:var(--mut);font-weight:400;font-size:11.5px}
.c3 .t,.c4 .t,.c5 .t{min-height:58px;gap:2px;border-radius:14px;padding:6px 2px}
.c4 .t b,.c5 .t b{font-size:18px}
.crumbs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px}
.crumbs button{width:auto;height:30px;margin:0;padding:0 12px;border-radius:999px;font-size:12.5px;color:var(--ac);border-color:color-mix(in srgb,var(--ac) 45%,transparent)}
.search{position:relative;margin-bottom:16px}
.search .ic{position:absolute;left:15px;top:13px;color:var(--mut)}
.search input{padding-left:46px;margin:0;box-shadow:var(--sh)}
.sg{background:var(--card);border-radius:14px;overflow:hidden}
.sg div{padding:12px 16px}
.status{font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:999px;color:var(--ok);background:color-mix(in srgb,var(--ok) 13%,transparent);white-space:nowrap}
.status.warn{color:var(--er);background:color-mix(in srgb,var(--er) 12%,transparent)}
.res{border-left:0;border-top:5px solid var(--ac)}
.kv{padding:13px 0}.kv:last-of-type{border-bottom:0}
.nav{position:fixed;left:50%;transform:translateX(-50%);bottom:max(10px,env(safe-area-inset-bottom));width:min(calc(100% - 24px),456px);display:flex;padding:6px;gap:4px;border-radius:24px;border:1px solid var(--bd);background:var(--card);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:var(--sh);z-index:20}
.nav button{flex:1;height:54px;margin:0;border:0;background:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11.5px;color:var(--mut);border-radius:18px}
.nav button.on{color:var(--ac);background:color-mix(in srgb,var(--ac) 13%,transparent)}
.foot{text-align:center;margin:auto 0 0;padding-top:12px}
.brand-wrap{justify-content:flex-end}
.danger{color:var(--er)}
body.auth::before{opacity:.82;filter:none}
body.auth .brand-hero .om{display:none}
body.auth::after{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(to bottom,transparent 38%,color-mix(in srgb,var(--bg) 88%,transparent) 62%,var(--bg) 100%)}
@media(prefers-color-scheme:dark){body.auth::before{opacity:.7;filter:none}}
.nav button{position:relative}
.dot{position:absolute;top:4px;right:calc(50% - 24px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--er);color:#fff;font:700 11px/18px system-ui;font-style:normal}
.dot[hidden]{display:none}
.chk{display:flex;align-items:center;gap:12px;font-size:15px;color:var(--tx);font-weight:400;padding:8px 0;margin:0}
.chk input{width:22px;height:22px;margin:0;flex:none;accent-color:var(--ac)}
#net{position:fixed;top:0;left:0;right:0;z-index:30;background:var(--er);color:#fff;font-size:12px;font-weight:600;text-align:center;padding:3px}#net[hidden]{display:none}
.badges{display:flex;flex-direction:column;gap:4px;align-items:flex-end}.status.solid{background:var(--er);color:#fff}
.crumbs button.on{background:var(--ac);color:#fff}
.shot{display:block;width:100%;border-radius:12px;margin-top:8px}.shot[hidden]{display:none}
#cam{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;background:#000}
.labels{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}.label{background:#fff;color:#000;border:1px dashed #999;border-radius:10px;padding:8px;text-align:center;break-inside:avoid}.label svg{width:100%;height:auto;display:block}
@media print{body{background:#fff!important}body::before,body::after,.nav,.top,.foot,.np,#net{display:none!important}#app{max-width:none;padding:0!important;display:block;min-height:0}.labels{grid-template-columns:repeat(4,1fr);gap:4mm}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style></head>
<body><div id="net" hidden>📴 Offline: showing saved information</div><div id="app"></div>
<script src="i18n.js"></script>
<script src="qrcode.js"></script>
<script src="features.js"></script>
<script>
var D=["Electrical","HR","Water","Pipeline","Kitchen"];
var IC={Electrical:"⚡",HR:"👥",Water:"💧",Pipeline:"🛠️",Kitchen:"🍳"};
var S=["Mahamandir","Sabha Mandap","Yatri Niwas","Staff Quarters","Exhibition Domes","Sant Ashram"];
var PF={"Mahamandir":"MM","Sabha Mandap":"SM","Yatri Niwas":"YN","Staff Quarters":"SQ","Exhibition Domes":"ED","Sant Ashram":"SA"};
var SHAFT_DESC={1:"Near North Entry Gate",2:"Corner Corridor Side",3:"Beside Main Staircase",4:"Middle Pillar Line",5:"Near Drinking Water Area",6:"Beside Back Corridor",7:"Near Sound / Control Room",8:"South Exit Corner"};
var SM_MAPS={
 1:{img:"sm-floor-1.webp",title:"Ground Floor (50m × 30m)",shafts:{1:[24,27],2:[42,27],3:[50,27],4:[58,27],5:[24,78],6:[38,78],7:[46,78],8:[51,78]}},
 2:{img:"sm-floor-2.webp",title:"First Floor (50m × 30m)",shafts:{1:[20,26],2:[27,26],3:[42,26],4:[53,26],5:[27,78],6:[42,78],7:[53,78],8:[60,78]}},
 3:{img:"sm-floor-3.webp",title:"Second Floor (50m × 30m)",shafts:{1:[19,26],2:[42,26],3:[52,26],4:[42,82],5:[19,82],6:[30,82],7:[63,72],8:[63,40]}}
};
var O={
Water:[["WV-01","Main valve","North Gate","Open"],["WP-01","Pump 1","Pump house","Running"],["WP-02","Pump 2","Pump house","Standby"],["WT-01","Overhead tank","Tower","Full"]],
Pipeline:[["PL-01","Main line A","North Gate","Normal"],["PL-02","Main line B","Sabha Mandap","Normal"],["PL-03","Branch line","Yatri Niwas","Under repair"],["PL-04","Fire line","Mahamandir","Normal"]],
Kitchen:[["KT-01","Boiler","Main kitchen","Running"],["KT-02","Cold room","Store","Running"],["KT-03","Chapati machine","Main kitchen","Service due"],["KT-04","Exhaust fan","Main kitchen","Running"]],
HR:[["HR-01","Staff register","Office","Updated"],["HR-02","Duty roster","Office","Updated"],["HR-03","Quarter allotment","Staff Quarters","Pending"],["HR-04","Visitor pass desk","Gate 1","Open"]]};

var SB_URL="https://ouidqnrokwjywdbswbht.supabase.co";
var SB_KEY="sb_publishable_lf8hRyvO3IQJnNm5mDB8XA_LFCNsFdD";
var SHEET_WEBHOOK="https://script.google.com/macros/s/AKfycbzLY05qN9QkNcLqesXKhdA6oDqnkMY-i_CawhkWaRX84DAuc3GA_FWrbz60jJqqTAQo/exec";
var SHEET_SECRET="AKSH-SEC-2026";

var SOK=(function(){try{localStorage.setItem("akt","1");localStorage.removeItem("akt");return true}catch(e){return false}})();
var P={home:'<path d="M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6"/>',allow:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6"/>',team:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 010 8M18 15c3 .5 4 3 4 6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',back:'<path d="M15 5l-7 7 7 7"/>',chev:'<path d="M9 5l7 7-7 7"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',Electrical:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',HR:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 010 8M18 15c3 .5 4 3 4 6"/>',Water:'<path d="M12 3s7 7.5 7 12a7 7 0 01-14 0c0-4.500 7-12 7-12z"/>',Pipeline:'<path d="M3 5v8M21 11v8M3 9h9v6h9"/>',Kitchen:'<path d="M6 3v7a2 2 0 004 0V3M8 12v9M17 21V3c-3 2-3 8-3 11h3"/>',tasks:'<path d="M9 4h6v3H9zM7 5H5v16h14V5h-2M8 13l3 3 5-6"/>',bld:'<path d="M4 21V10l8-7 8 7v11M2 21h20M9 21v-7h6v7"/>'};
function ic(n){return'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+P[n]+'</svg>'}
var FL={1:"Ground Floor",2:"First Floor",3:"Second Floor"};
function item(icon,title,note,click){return'<button class="item" onclick="'+click+'"><span class="badge">'+ic(icon)+'</span><span class="tx">'+title+(note?'<small>'+note+'</small>':'')+'</span><span class="chev">'+ic("chev")+'</span></button>'}
function nav(){
 var mc=st.role=="Main Committee",hd=st.role=="Department Head";
 function b(on,i,l,c){return'<button class="'+(on?"on":"")+'" onclick="'+c+'">'+ic(i)+l+'</button>'}
 var n=openCount();
 return'<nav class="nav">'+b(/^(home|elec|sec|oth|mcb|qr|labels)$/.test(st.v),"home","Home","bk()")+b(/task/.test(st.v),"tasks",'Tasks<i class="dot" id="tdot"'+(n?'':' hidden')+'>'+n+'</i>',"go('tasks')")+(mc||hd?b(st.v=="invite","allow","Allow","go('invite')"):"")+(hd?b(st.v=="team","team","Team","go('team')"):"")+b(st.v=="me","user","Profile","openMe()")+'</nav>';
}
function init(){return{v:"welcome",role:"",dept:"",sec:"",p:"",f:"",sh:"",fp:"",em:"",name:"",mobile:"",code:"",rt:"",at:"",edit:"",ask:null,team:["Ravi Patel","Mehul Shah","Kiran Joshi","Amit Desai"],toast:"",otpLeft:0,fpFails:0,showPinFallback:false,needRole:false,reqId:""}}
var st=init(),otpTimer=null,pollTimer=null;
function $(i){return document.getElementById(i)}
function go(v,o){Object.assign(st,o||{});st.v=v;draw()}
function up(s){
 var v=s.v,to=function(o){return Object.assign({},s,o)},dv=s.dept=="Electrical"?"elec":"oth";
 if(v=="login")return to({v:"welcome"});
 if(v=="otp"||v=="setup"||v=="waiting")return to({v:"login"});
 if(v=="invite"||v=="tasks")return to({v:s.role=="Main Committee"?"home":dv});
 if(v=="task"||v=="newtask")return to({v:"tasks"});
 if(v=="me")return s.edit?to({edit:""}):to({v:s.from});
 if(v=="team")return s.ask?to({ask:null}):to({v:dv});
 if(v=="sec")return s.sh?to({sh:""}):s.f?to({f:""}):s.p?to({p:""}):to({v:"elec"});
 if((v=="elec"||v=="oth")&&s.role=="Main Committee")return to({v:"home"});
 if(v=="mcb")return to({v:"sec"});
 if(v=="labels")return to({v:"sec"});
 if(v=="qr")return to({v:s.role=="Main Committee"?"home":dv});
 return null;
}
function depth(){var n=0,s=st;while(s=up(s))n++;return n}
var skip=false;
function sync(){
 if(skip)return;
 var d=depth(),c=(history.state&&history.state.d)||0;
 if(d>c)for(var i=c+1;i<=d;i++)history.pushState({d:i},"");
 else if(d<c){skip=true;history.go(d-c)}
}
window.addEventListener("popstate",function(e){
 if(skip){skip=false;sync();return}
 var t=(e.state&&e.state.d)||0,s;
 while(depth()>t&&(s=up(st)))st=s;
 draw();
});
async function api(path,body,token,method,prefer){
 var r;
 try{r=await fetch(SB_URL+path,{method:method||(body?"POST":"GET"),headers:Object.assign({apikey:SB_KEY,"Content-Type":"application/json",Prefer:prefer||"return=representation"},token?{Authorization:"Bearer "+token}:{}),body:body?JSON.stringify(body):undefined})}
 catch(e){throw{offline:true,message:"No internet connection"}}
 var j=await r.json().catch(function(){return{}});
 if(!r.ok)throw{status:r.status,message:j.msg||j.error_description||j.message||"Server error "+r.status};
 return j;
}
async function myRow(){
 var a=await api("/rest/v1/staff?select=*&email=eq."+encodeURIComponent(st.em),null,st.at);
 return a[0];
}
function use(u){st.name=u.name;st.role=u.role;st.dept=u.role=="Main Committee"?"":u.dept||"";st.mobile=u.mobile||""}
function keep(){
 var d=load();if(!d)return;
 Object.assign(d,{role:st.role,dept:st.dept,name:st.name,mobile:st.mobile,em:st.em,rt:st.rt,fp:st.fp});
 localStorage.setItem("akm",JSON.stringify(d));
}
var sessionP=null;
function session(){
 if(!sessionP)sessionP=refreshSession().finally(function(){sessionP=null});
 return sessionP;
}
async function refreshSession(){
 var j=await api("/auth/v1/token?grant_type=refresh_token",{refresh_token:st.rt});
 st.at=j.access_token;st.rt=j.refresh_token;keep();
}
function esc(x){return String(x||"").replace(/[&<>"']/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
function photo(){try{return localStorage.getItem("akph:"+st.em)||""}catch(e){return""}}
function avatar(){var p=photo();return'<div class="av">'+(p?'<img alt="" src="'+esc(p)+'">':esc((st.name||"?").charAt(0).toUpperCase()))+'</div>'}
function miniAvatar(){var p=photo();return'<button class="av-btn" onclick="openMe()" title="Profile">'+(p?'<img alt="" src="'+esc(p)+'">':esc((st.name||"?").charAt(0).toUpperCase()))+'</button>'}
function openMe(){if(st.v!="me")go("me",{from:st.v,edit:""})}
var F={name:["Name",'maxlength="60"'],mobile:["Mobile",'inputmode="numeric" maxlength="10"']};
function field(k){
 if(st.edit!=k)return'<div class="kv"><span class="m">'+F[k][0]+'</span><span>'+esc(st[k]||"-")+'<button onclick="go(\'me\',{edit:\''+k+'\'})">Change</button></span></div>';
 return'<div class="kv" style="display:block"><label>New '+F[k][0].toLowerCase()+'<input id="ed" '+F[k][1]+' value="'+esc(st[k])+'"></label><div class="er" id="er"></div><button class="p" onclick="saveField()">Save</button><button onclick="go(\'me\',{edit:\'\'})">Cancel</button></div>';
}
function kv(k,v){return'<div class="kv"><span class="m">'+k+'</span><span>'+esc(v)+'</span></div>'}
function vMe(){
 var t=st.toast;st.toast="";
 return bar("Profile","history.back()")+'<div class="card">'+(t?'<div class="ok" style="margin-bottom:8px">'+t+'</div>':'')+avatar()
 +'<input id="ph" type="file" accept="image/*" hidden onchange="addPhoto(this.files[0])"><button onclick="$(\'ph\').click()">'+(photo()?"Change photo":"Add photo (optional)")+'</button>'
 +field("name")+field("mobile")+kv("Email",st.em)+kv("Role",st.role)+kv("Department",st.dept||"All departments")
 +'<div class="kv"><span class="m">Fingerprint</span><span>'+(st.fp?'<span class="ok">Enabled</span><button onclick="removeFP()">Disable</button>':'<span>Off</span><button onclick="enableFPFromProfile()">Enable</button>')+'</span></div>'
 +(st.role=="Main Committee"?'<button onclick="exportStaffCsv()">Download Staff Excel (CSV)</button>':'')
 +langBtn()+'<div class="er" id="er2"></div><button class="danger" onclick="out()">Logout</button></div>';
}
async function saveField(){
 var k=st.edit,v=$("ed").value.trim(),er=$("er");
 if(k=="name"&&!v)return er.textContent="Enter your name";
 if(k=="mobile"&&!/^[6-9]\d{9}$/.test(v))return er.textContent="Enter a valid 10-digit mobile number";
 er.textContent="Saving…";
 try{
  await session();
  var b={};b[k]=v;
  var a=await api("/rest/v1/staff?email=eq."+encodeURIComponent(st.em),b,st.at,"PATCH");
  if(!a.length)throw{message:"Not saved"};
  st[k]=v;keep();st.edit="";st.toast=F[k][0]+" saved";draw();
 }catch(e){er.textContent=e.message}
}
function addPhoto(f){
 if(!f)return;
 var url=URL.createObjectURL(f),im=new Image();
 im.onload=function(){
  var c=document.createElement("canvas"),z=Math.min(im.width,im.height);c.width=c.height=256;
  c.getContext("2d").drawImage(im,(im.width-z)/2,(im.height-z)/2,z,z,0,0,256,256);
  URL.revokeObjectURL(url);
  try{localStorage.setItem("akph:"+st.em,c.toDataURL("image/jpeg",.8));draw()}catch(e){$("er2").textContent="Could not save the photo"}
 };
 im.onerror=function(){URL.revokeObjectURL(url);$("er2").textContent="Could not read this photo"};
 im.src=url;
}
function load(){try{return JSON.parse(localStorage.getItem("akm"))}catch(e){return null}}
function out(){
 clearInterval(otpTimer);clearInterval(pollTimer);clearTimeout(ht);autoFpTried=false;
 try{sessionStorage.removeItem("ak_unlocked");sessionStorage.removeItem("ak_state")}catch(e){}
 taskList=null;taskAt=0;taskQ="";taskFilter="all";st=init();st.v=load()?"unlock":"welcome";draw();
}
function enter(){if(st.role=="Main Committee")go("home");else go(st.dept=="Electrical"?"elec":"oth")}
function bk(){if(st.role=="Main Committee")go("home",{dept:""});else go(st.dept=="Electrical"?"elec":"oth")}
function pick(k,v){st[k]=v;draw()}
function tl(l,c){return'<button class="t" onclick="'+c+'">'+l+'</button>'}
function bar(t,back){
 var sub=st.role=="Main Committee"?st.role:st.role+" · "+st.dept;
 return'<header class="top">'+(back?'<button class="icon-btn" aria-label="Back" onclick="'+back+'">'+ic("back")+'</button>':'')+'<div class="ttl"><h1>'+esc(t)+'</h1><div class="m">'+esc(sub)+'</div></div>'+miniAvatar()+'</header>';
}
function draw(){
 var v=st.v,h="";
 if(v=="welcome")h=vWelcome();else if(v=="login")h=vLogin();else if(v=="otp")h=vOtp();
 else if(v=="setup")h=vSetup();else if(v=="unlock")h=vUnlock();else if(v=="hello")h=vHello();
 else if(v=="home")h=vHome();else if(v=="team")h=vTeam();else if(v=="invite")h=vInvite();else if(v=="waiting")h=vWaiting();
 else if(v=="me")h=vMe();else if(v=="tasks")h=vTasks();else if(v=="task")h=vTask();else if(v=="newtask")h=vNewTask();else if(v=="elec")h=vElec();else if(v=="sec")h=vSec();else if(v=="oth")h=vOth();else if(v=="mcb")h=vMcb();else if(v=="qr")h=vQr();else if(v=="labels")h=vLabels();
 var hasNav=/^(home|elec|sec|oth|team|invite|me|tasks|task|newtask|mcb|qr|labels)$/.test(v);
 $("app").className=hasNav?"has-nav":"";
 document.body.className=/^(welcome|login|otp|unlock)$/.test(v)?"auth":"";
 $("app").innerHTML=h+'<p class="m foot">Develop by TMD</p>'+(hasNav?nav():"");
 if(v=="tasks"||v=="task")cachedTasks();
 if(v=="oth")oth();
 if(v=="newtask")loadWorkers();
 if(hasNav&&(v=="tasks"||Date.now()-taskAt>30000))loadTasks();
 if(v=="invite")loadPending();
 if(v=="otp"){saveOtpStep();bindOtp()}
 if(v=="unlock"&&$("unlockPin"))bindPinBoxes("unlockPin",true);
 if(v=="setup"){bindPinBoxes("setupPin1",false);bindPinBoxes("setupPin2",false)}
 try{if(sessionStorage.getItem("ak_unlocked")==="1"&&!/^(welcome|login|otp|setup|unlock|hello|waiting)$/.test(st.v)){sessionStorage.setItem("ak_state",JSON.stringify({v:st.v,dept:st.dept,sec:st.sec,p:st.p,f:st.f,sh:st.sh,from:st.from,edit:st.edit,tid:st.tid,mcode:st.mcode,tcode:st.tcode}))}}catch(e){}
 afterDraw();
 sync();
 var c=$("app").firstElementChild;if(c&&/^(login|otp|setup|hello|waiting)$/.test(v))c.style.margin=v=="login"?"auto 0 0":"auto 0";
}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.dp=e;if(st.v=="welcome")draw()});
function inst(){if(window.dp){window.dp.prompt();window.dp=null;draw()}}
window.onerror=function(m){var e=$("er");if(e)e.textContent="Error: "+m};
function b64(x){return btoa(String.fromCharCode.apply(null,new Uint8Array(x)))}
function unb64(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
async function hp(p,s){
 if(window.crypto&&crypto.subtle){var b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s+p));return b64(b)}
 var h=5381,x=s+p;for(var i=0;i<x.length;i++)h=((h<<5)+h+x.charCodeAt(i))|0;return"f"+h;
}

/* FINGERPRINT / BIOMETRIC AUTH */
async function canUseFP(){
 if(!window.PublicKeyCredential)return false;
 if(PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable){
  try{return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch(e){return false}
 }
 return true;
}
async function enrollFP(){
 var ok=await canUseFP();
 if(!ok)throw new Error("Biometric / Fingerprint is not available on this device.");
 var c=await navigator.credentials.create({
  publicKey:{
   challenge:crypto.getRandomValues(new Uint8Array(32)),
   rp:{name:"Akshardham Tech"},
   user:{id:new TextEncoder().encode(st.em||"akshardham-user"),name:st.em||"user",displayName:st.name||"Akshardham Tech user"},
   pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],
   authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"preferred"},
   timeout:60000
  }
 });
 return b64(c.rawId);
}
async function useFP(id){
 await navigator.credentials.get({
  publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:"public-key",id:unb64(id)}],userVerification:"required",timeout:60000}
 });
}
async function enableFPFromProfile(){
 var er=$("er2");if(er)er.textContent="Opening biometric prompt…";
 try{st.fp=await enrollFP();keep();st.toast="✔ Fingerprint enabled";draw()}
 catch(e){if(er)er.textContent=e.message||"Fingerprint setup cancelled."}
}
function removeFP(){st.fp="";keep();st.toast="Fingerprint disabled";draw()}

function brandHeaderHtml(){
 return'<div class="brand-hero"><div class="om">🕉️</div><h1>Akshardham Tech</h1><div class="slogan">Seva · Sanyam · Suraksha<br>Powering Akshardham with Devotion</div></div>';
}
function vWelcome(){
 return'<div class="brand-wrap">'+brandHeaderHtml()
 +'<div class="card slide-up-sheet" style="text-align:center;padding:22px 16px">'
 +'<div style="font-weight:600;margin-bottom:4px">Jay Swaminarayan</div>'
 +'<div class="m" style="margin-bottom:14px">Welcome to Akshardham Electrical Map</div>'
 +'<button class="p" onclick="go(\'login\',{hasCode:false})">Login / Register</button>'
 +(window.dp?'<button onclick="inst()">Install app</button>':'')+langBtn()
 +'<div class="er" style="margin-top:10px">'+(SOK?"":"This browser cannot remember you. Open in Chrome normal tab.")+'</div></div></div>';
}

/* CHAIN OF COMMAND: ALLOW HEAD / WORKER & SEND EMAIL CODE */
function vInvite(){
 var isMC=st.role=="Main Committee";
 var roleOpts=isMC?'<option value="Department Head">Department Head</option><option value="Worker">Worker</option>':'<option value="Worker">Worker</option>';
 var deptOpts=isMC?D.map(function(d){return'<option>'+d+'</option>'}).join(""):('<option>'+esc(st.dept)+'</option>');
 return bar(isMC?"Allow Head / Worker":"Allow Worker","bk()")
 +'<div class="sec-t">Pending requests</div><div id="pend"><div class="card m">Loading…</div></div>'
 +'<div class="card"><h3 style="margin:0 0 6px">Send Enrollment Code</h3>'
 +'<div class="m" style="margin-bottom:10px">A one-time code will be sent by email.</div>'
 +'<label>Full Name<input id="inm" placeholder="Person full name"></label>'
 +'<label>Email Address<input id="iem" type="email" placeholder="person@gmail.com"></label>'
 +'<label>Role<select id="irl">'+roleOpts+'</select></label>'
 +'<label>Department<select id="idp">'+deptOpts+'</select></label>'
 +'<div class="er" id="er"></div><div class="ok" id="ok" style="font-size:13px;margin-top:4px"></div>'
 +'<button class="p" id="ibtn" onclick="sendInvite()">Generate Code & Send Email</button>'
 +'</div>';
}
var pending=[];
async function authed(path,body){
 if(!st.at)await session();
 try{return await api(path,body,st.at)}
 catch(e){if(e.status!=401)throw e;await session();return api(path,body,st.at)}
}
async function loadPending(){
 var box;
 try{
  pending=await authed("/rest/v1/rpc/list_pending_requests",{});
  if(!(box=$("pend")))return;
  box.innerHTML=pending.length?pending.map(function(r,i){return'<div class="card"><b>'+esc(r.name)+'</b><div class="m">'+esc(r.role)+' · '+esc(r.dept)+'<br>'+esc(r.email)+' · '+esc(r.mobile)+'</div><div style="display:flex;gap:10px;margin-top:6px"><button class="p" onclick="decideReq('+i+',true)">Approve</button><button class="danger" onclick="decideReq('+i+',false)">Reject</button></div></div>'}).join(""):'<div class="card m">No pending requests</div>';
 }catch(e){if((box=$("pend")))box.innerHTML='<div class="card er">'+esc(e.message)+'</div>'}
}
async function decideReq(i,ok){
 var r=pending[i];if(!r||!confirm((ok?"Approve ":"Reject ")+r.name+"?"))return;
 try{await authed("/rest/v1/rpc/decide_request",{p_id:r.id,p_approve:ok})}catch(e){alert(e.message)}
 loadPending();
}
async function sendInvite(){
 var er=$("er"),ok=$("ok"),btn=$("ibtn");
 var nm=$("inm").value.trim(),em=$("iem").value.trim().toLowerCase(),rl=$("irl").value,dp=$("idp").value;
 er.textContent="";ok.textContent="";
 if(nm.length<2)return er.textContent="Enter full name";
 if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(em))return er.textContent="Enter valid email address";
 btn.disabled=true;er.textContent="Generating unique code…";
 try{
  await session();
  var code=await api("/rest/v1/rpc/create_invite_code",{p_email:em,p_role:rl,p_dept:dp},st.at);
  if(!code||typeof code!=="string")throw{message:"Could not generate code"};
  er.textContent="Sending email…";
  await fetch(SHEET_WEBHOOK,{
   method:"POST",mode:"no-cors",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({token:st.at,secret:SHEET_SECRET,action:"send_code",name:nm,email:em,role:rl,dept:dp,code:code})
  });
  er.textContent="";
  ok.textContent="✔ Code "+code+" emailed to "+em;
  $("inm").value="";$("iem").value="";
 }catch(e){
  er.textContent=e.message;
 }finally{
  btn.disabled=false;
 }
}

/* SMART LOGIN: MAIN COMMITTEE -> DIRECT OTP | OTHERS -> SHOW ROLE & DEPT */
function vLogin(){
 var t=st.toast;st.toast="";
 var showRole=st.needRole===true;
 return'<div class="card"><h3 style="margin:0 0 8px">Staff Registration / Login</h3>'+(t?'<div class="er">'+t+'</div>':'')
 +'<label>Full Name<input id="nm" maxlength="60" placeholder="Enter your full name" value="'+esc(st.name)+'"></label>'
 +'<label>Mobile Number<input id="mb" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number" value="'+esc(st.mobile)+'"></label>'
 +'<label>Email Address<input id="e" type="email" autocomplete="email" placeholder="example@gmail.com" value="'+esc(st.em)+'" oninput="if(st.needRole){st.needRole=false;draw()}"></label>'
 +(st.hasCode?'<label>Enrollment Code<input id="cd" autocomplete="off" placeholder="Code from your email" value="'+esc(st.code=="EMAIL-OTP"?"":st.code)+'"></label>':'')
 +(showRole?
   '<div id="roleBox" style="margin-top:6px;padding:12px;border:2px solid var(--ac);border-radius:12px;background:color-mix(in srgb,var(--ac) 6%,var(--card))">'
   +'<div class="m" style="margin-bottom:6px;color:var(--ac);font-weight:700">New member? Choose your details:</div>'
   +'<label>Role<select id="rl"><option value="Worker">Worker</option><option value="Department Head">Department Head</option></select></label>'
   +'<label>Department<select id="dp">'+D.map(function(d){return'<option>'+d+'</option>'}).join("")+'</select></label>'
   +'</div>'
 :'')
 +'<div class="er" id="er" style="margin-top:6px"></div>'
 +'<button class="p" id="sb" onclick="submitAccessRequest()">'+(showRole?'Send Approval Request':st.hasCode?'Verify Code':'Verify & Continue')+'</button>'
 +'<button onclick="st.needRole=false;st.hasCode=false;go(\'welcome\')">← Back</button></div>';
}

async function submitAccessRequest(){
 var er=$("er"),sb=$("sb");
 var nm=$("nm").value.trim(),mb=$("mb").value.trim(),em=$("e").value.trim().toLowerCase();

 if(nm.length<2)return er.textContent="Enter your full name";
 if(!/^[6-9]\d{9}$/.test(mb))return er.textContent="Enter a valid 10-digit mobile number";
 if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(em))return er.textContent="Enter a valid email address";

 st.name=nm;st.mobile=mb;st.em=em;
 sb.disabled=true;

 try{
  if(st.hasCode){
   var cd=$("cd").value.trim();
   if(!cd){er.textContent="Enter the code";return}
   st.code=cd;st.role="";st.dept="";
   er.textContent="Sending your verification code...";
   await api("/auth/v1/otp",{email:em,create_user:true});
   go("otp");startOtpTimer(60);
   return;
  }
  if(!st.needRole){
   er.textContent="Checking your email...";
   var isMC=false;
   try{
    isMC=await api("/rest/v1/rpc/is_main_committee",{p_email:em});
   }catch(err){
    er.textContent="Error checking email: "+(err.message||"Check Supabase SQL");
    return;
   }

   if(isMC===true){
    st.role="Main Committee";st.dept="";st.code="EMAIL-OTP";
    er.textContent="Main Committee confirmed. Sending your verification code...";
    await api("/auth/v1/otp",{email:em,create_user:true});
    go("otp");
    startOtpTimer(60);
    return;
   }else{
    st.needRole=true;
    draw();
    $("er").textContent="Choose your role and department, then tap Send Approval Request.";
    return;
   }
  }

  var rl=$("rl").value,dp=$("dp").value;
  er.textContent="Sending your request...";
  var reqId=await api("/rest/v1/rpc/submit_access_request",{
   p_name:nm,p_mobile:mb,p_email:em,p_role:rl,p_dept:dp
  });
  st.reqId=reqId;st.role=rl;st.dept=dp;st.needRole=false;

  fetch(SHEET_WEBHOOK,{
   method:"POST",mode:"no-cors",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({
    secret:SHEET_SECRET,action:"request_access",
    req_id:reqId,name:nm,mobile:mb,email:em,role:rl,dept:dp
   })
  }).catch(function(){});

  try{localStorage.setItem("ak_pending",JSON.stringify({reqId:reqId,em:em,name:nm,mobile:mb,role:rl,dept:dp}))}catch(e){}
  go("waiting");
  startApprovalPolling(reqId);
 }catch(e){
  er.textContent=e.message;
 }finally{
  if($("sb"))$("sb").disabled=false;
 }
}

function vWaiting(){
 return'<div class="card wait-box">'
 +'<div class="pulse-ring">⏳</div>'
 +'<h3 style="margin:0 0 8px;color:var(--ac)">Request sent<span class="dots"></span></h3>'
 +'<p class="m" style="line-height:1.6;font-size:14px;color:var(--tx)">'
 +'Your request is with the <b>'+(st.role==="Department Head"?"Main Committee":"Department Head")+'</b>.<br>'
 +'Once approved, you will move to the next step automatically.'
 +'</p>'
 +'<div class="m" style="margin-top:16px;font-size:12px">Checking status every 5 seconds...</div>'
 +'<button style="margin-top:18px" onclick="haveCode()">Got a code by email? Enter it here</button>'
 +'<button onclick="cancelWaiting()">← Go back</button>'
 +'</div>';
}

function startApprovalPolling(reqId){
 clearInterval(pollTimer);
 pollTimer=setInterval(async function(){
  try{
   var res=await api("/rest/v1/rpc/check_request_status",{p_id:reqId});
   if(res&&res[0]){
    if(res[0].status==="approved"){
     clearInterval(pollTimer);
     st.code=res[0].invite_code||"APPROVED";
     await api("/auth/v1/otp",{email:st.em,create_user:true});
     go("otp");
     startOtpTimer(60);
    }else if(res[0].status==="rejected"){
     clearInterval(pollTimer);dropPending();
     st.toast="Your request was not approved.";
     go("login");
    }
   }
  }catch(e){}
 },5000);
}

function haveCode(){
 clearInterval(pollTimer);
 go("login",{hasCode:true,needRole:false,code:""});
}

function dropPending(){try{localStorage.removeItem("ak_pending")}catch(e){}}
function cancelWaiting(){
 clearInterval(pollTimer);dropPending();
 go("login");
}

function startOtpTimer(sec){
 clearInterval(otpTimer);st.otpLeft=sec;
 var el=$("rt");if(el){el.disabled=true;el.textContent="Resend in "+st.otpLeft+"s"}
 otpTimer=setInterval(function(){
  st.otpLeft--;var b=$("rt");if(!b){clearInterval(otpTimer);return}
  if(st.otpLeft>0){b.disabled=true;b.textContent="Resend in "+st.otpLeft+"s"}
  else{clearInterval(otpTimer);b.disabled=false;b.textContent="Resend OTP"}
 },1000);
}

function vOtp(){
 var boxes="";
 for(var i=0;i<6;i++)boxes+='<input class="d" inputmode="numeric" pattern="[0-9]*" maxlength="6" aria-label="Digit '+(i+1)+'" autocomplete="'+(i===0?"one-time-code":"off")+'">';
 return'<div class="card" style="text-align:center"><div class="pill">'+esc(st.role||"Enrollment Code")+(st.dept?' · '+esc(st.dept):'')+'</div><h3 style="margin:0 0 6px;font-size:21px">Check your email</h3>'
 +'<div class="m">We sent a 6-digit verification code to<br><b>'+esc(st.em)+'</b></div>'
 +'<div class="otp" id="otpBoxes">'+boxes+'</div>'
 +'<div class="er" id="er"></div>'
 +'<button onclick="pasteOtp()">Paste code</button>'
 +'<button class="p" id="vb" onclick="ver()">Verify &amp; Continue</button>'
 +'<button id="rt" onclick="resendOtp()" disabled>Resend in 60s</button>'
 +'<button onclick="go(\'login\')">← Edit details</button>'
 +'<div class="m" style="margin-top:12px">Not there? Check Spam. Never share this code with anyone.</div></div>';
}
function fillOtp(code){
 var b=document.querySelectorAll("#otpBoxes .d");
 for(var i=0;i<b.length;i++)b[i].value=code[i]||"";
 ver();
}
async function pasteOtp(){
 var t="";try{t=await navigator.clipboard.readText()}catch(e){}
 var m=t.match(/\b\d{6}\b/);
 if(m)fillOtp(m[0]);else $("er").textContent="No 6-digit code found. Copy the code from the email first.";
}
/* The button in the OTP email opens the app as ...#otp=123456 */
function saveOtpStep(){try{localStorage.setItem("ak_otp",JSON.stringify({name:st.name,mobile:st.mobile,em:st.em,role:st.role,dept:st.dept,code:st.code,t:Date.now()}))}catch(e){}}
function otpFromLink(){
 var m=location.hash.match(/^#otp=(\d{6})$/);if(!m)return false;
 history.replaceState(history.state,"",location.pathname+location.search);
 var d=null;try{d=JSON.parse(localStorage.getItem("ak_otp")||"null")}catch(e){}
 if(!d||Date.now()-d.t>36e5)return false;
 delete d.t;clearInterval(pollTimer);Object.assign(st,d);go("otp");fillOtp(m[1]);return true;
}
window.addEventListener("hashchange",otpFromLink);
async function resendOtp(){
 var er=$("er");er.textContent="Sending OTP…";
 try{await api("/auth/v1/otp",{email:st.em,create_user:true});startOtpTimer(60);er.textContent="OTP resent!"}
 catch(e){er.textContent=e.message}
}
function bindOtp(){
 var inputs=[].slice.call(document.querySelectorAll("#otpBoxes .d"));
 if(!inputs.length)return;inputs[0].focus();
 inputs.forEach(function(inp,idx){
  inp.addEventListener("input",function(){
   var v=inp.value.replace(/\D/g,"");
   if(v.length>1){for(var i=0;i<inputs.length;i++)inputs[i].value=v[i]||"";inputs[Math.min(v.length,inputs.length)-1].focus();if(v.length>=6)ver();return}
   inp.value=v;if(v&&idx<inputs.length-1)inputs[idx+1].focus();
   if(inputs.map(function(x){return x.value}).join("").length===6)ver();
  });
  inp.addEventListener("keydown",function(e){if(e.key==="Backspace"&&!inp.value&&idx>0)inputs[idx-1].focus();if(e.key==="Enter")ver()});
 });
}
function readOtp(){return [].slice.call(document.querySelectorAll("#otpBoxes .d")).map(function(x){return x.value.trim()}).join("")}

function pinBoxesHtml(id){
 var b="";
 for(var i=0;i<4;i++)b+='<input class="d pin-mask" type="tel" inputmode="numeric" pattern="[0-9]*" maxlength="1" autocomplete="off" data-lpignore="true">';
 return'<div class="otp" id="'+id+'">'+b+'</div>';
}
function bindPinBoxes(id,autoSubmit){
 var box=$(id);if(!box)return;
 var inputs=[].slice.call(box.querySelectorAll(".d"));if(!inputs.length)return;
 if(autoSubmit)inputs[0].focus();
 inputs.forEach(function(inp,idx){
  inp.addEventListener("input",function(){
   inp.value=inp.value.replace(/\D/g,"").slice(-1);
   if(inp.value&&idx<inputs.length-1)inputs[idx+1].focus();
   if(autoSubmit&&readPinBoxes(id).length===4)pinIn();
  });
  inp.addEventListener("keydown",function(e){if(e.key==="Backspace"&&!inp.value&&idx>0)inputs[idx-1].focus();if(e.key==="Enter"&&autoSubmit)pinIn()});
 });
}
function readPinBoxes(id){return [].slice.call(document.querySelectorAll("#"+id+" .d")).map(function(x){return x.value.trim()}).join("")}
function clearPinBoxes(id){
 var box=$(id);if(box){box.classList.remove("shake");void box.offsetWidth;box.classList.add("shake")}
 [].slice.call(document.querySelectorAll("#"+id+" .d")).forEach(function(x){x.value=""});
 var first=document.querySelector("#"+id+" .d");if(first)first.focus();
}
async function saveToExcelSheet(payload){
 try{
  var list=JSON.parse(localStorage.getItem("ak_staff_log")||"[]");
  list=list.filter(function(x){return x.email!==payload.email});list.push(payload);
  localStorage.setItem("ak_staff_log",JSON.stringify(list));
 }catch(e){}
 if(SHEET_WEBHOOK){
  fetch(SHEET_WEBHOOK,{method:"POST",mode:"no-cors",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({token:st.at},payload))}).catch(function(){});
 }
}
function exportStaffCsv(){
 var list=[];try{list=JSON.parse(localStorage.getItem("ak_staff_log")||"[]")}catch(e){}
 if(!list.length){$("er2").textContent="No local staff records yet";return}
 var rows=[["Name","Mobile","Email","Role","Department","Code","SavedAt"]];
 list.forEach(function(r){rows.push([r.name,r.mobile,r.email,r.role,r.dept||"All",r.code,r.savedAt])});
 var csv=rows.map(function(r){return r.map(function(c){return'"'+String(c||"").replace(/"/g,'""')+'"'}).join(",")}).join("\n");
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8;"}));a.download="Akshardham_Tech_Staff_List.csv";a.click();
}
async function ver(){
 var er=$("er"),vb=$("vb"),c=readOtp();
 if(!/^\d{6,10}$/.test(c))return er.textContent="Enter the 6-digit code";
 if(vb)vb.disabled=true;er.textContent="Verifying OTP…";
 try{
  var j=await api("/auth/v1/verify",{type:"email",email:st.em,token:c});
  clearInterval(otpTimer);try{localStorage.removeItem("ak_otp")}catch(e){}st.at=j.access_token;st.rt=j.refresh_token;
  if(st.code==="EMAIL-OTP"){
   var u=await myRow();
   if(u)use(u);
  }else{
   er.textContent="Saving your profile…";
   var rows=await api("/rest/v1/rpc/register_staff",{p_name:st.name,p_mobile:st.mobile,p_code:st.code},st.at);
   if(rows&&rows[0])use(rows[0]);
   if(!st.role)throw{message:"This code is not valid"};
   dropPending();
  }
  await saveToExcelSheet({secret:SHEET_SECRET,name:st.name,mobile:st.mobile,email:st.em,role:st.role,dept:st.dept||"All",code:st.code,savedAt:new Date().toISOString()});
  go("setup");
 }catch(e){er.textContent=e.message}
 finally{if($("vb"))$("vb").disabled=false}
}

function vSetup(){
 return'<div class="card"><div class="ok" style="margin-bottom:6px">✔ Verified & saved</div><h3 style="margin:0 0 6px">Set 4-Digit PIN</h3><div class="m">Next time use this PIN or Fingerprint directly.</div>'
 +'<label style="margin-top:8px">Create 4-digit PIN</label>'+pinBoxesHtml("setupPin1")
 +'<label style="margin-top:6px">Confirm 4-digit PIN</label>'+pinBoxesHtml("setupPin2")
 +'<button id="fb" class="fp-btn'+(st.fp?' on':'')+'" onclick="addFP()">'+(st.fp?"✔ Fingerprint enabled":"👆 Enable fingerprint (recommended)")+'</button>'
 +'<div class="er" id="er"></div><button class="p" onclick="saveSetup()">Save PIN & Open App</button></div>';
}
async function addFP(){
 var fb=$("fb"),er=$("er");if(er)er.textContent="";
 try{st.fp=await enrollFP();if(fb){fb.textContent="✔ Fingerprint enabled";fb.classList.add("on")}}
 catch(e){if(er)er.textContent=e.message||"Fingerprint unavailable. PIN will still work."}
}
async function saveSetup(){
 var a=readPinBoxes("setupPin1"),b=readPinBoxes("setupPin2");
 if(!/^\d{4}$/.test(a))return $("er").textContent="Enter a 4-digit PIN";
 if(a!=b)return $("er").textContent="PINs do not match";
 $("er").textContent="Saving…";
 try{
  var s=b64(crypto.getRandomValues(new Uint8Array(16)));
  var d={role:st.role,dept:st.dept,name:st.name,mobile:st.mobile,salt:s,pin:await hp(a,s),fp:st.fp,em:st.em,rt:st.rt,tries:0};
  localStorage.setItem("akm",JSON.stringify(d));
  try{sessionStorage.setItem("ak_unlocked","1")}catch(e){}
 }catch(e){}
 greet();
}

var autoFpTried=false;
function vUnlock(){
 var p=load(),useFpFirst=p&&p.fp&&!st.showPinFallback&&st.fpFails<3;
 if(useFpFirst&&!autoFpTried){autoFpTried=true;setTimeout(function(){if(st.v==="unlock"&&!st.showPinFallback&&st.fpFails<3)fpIn()},1150)}
 var erMsg=st.toast||"";st.toast="";
 if(useFpFirst){
  return'<div class="brand-wrap">'+brandHeaderHtml()
  +'<div class="card slide-up-sheet" style="text-align:center">'
  +'<div class="m">'+esc(p.name)+' · '+p.role+(p.dept?" · "+p.dept:"")+'</div>'
  +'<div class="fp-hero" onclick="fpIn()">👆</div>'
  +'<div class="m" style="margin-bottom:8px">Tap to unlock with fingerprint</div>'
  +'<div class="er" id="er">'+esc(erMsg)+'</div>'
  +'<button class="p fp-btn" onclick="fpIn()">Try Fingerprint Again</button>'
  +'<button onclick="st.showPinFallback=true;draw()">Use 4-digit PIN instead</button>'
  +'<button onclick="forget()">New Login / Forgot PIN</button></div></div>';
 }
 return'<div class="brand-wrap">'+brandHeaderHtml()
 +'<div class="card slide-up-sheet"><div class="m">'+esc(p.name)+' · '+p.role+(p.dept?" · "+p.dept:"")+'</div>'
 +(erMsg?'<div class="er" style="margin-top:8px">'+esc(erMsg)+'</div>':'')
 +'<label style="margin-top:10px">4-Digit PIN</label>'+pinBoxesHtml("unlockPin")
 +'<div class="er" id="er"></div><button class="p" onclick="pinIn()">Unlock with PIN</button>'
 +(p.fp&&st.fpFails<3?'<button class="fp-btn" onclick="st.showPinFallback=false;draw()">👆 Try Fingerprint</button>':'')
 +'<button onclick="forget()">New Login / Forgot PIN</button></div></div>';
}
function resume(){
 var p=load();p.tries=0;localStorage.setItem("akm",JSON.stringify(p));
 try{sessionStorage.setItem("ak_unlocked","1")}catch(e){}
 st.fpFails=0;st.showPinFallback=false;autoFpTried=false;
 ["role","dept","name","mobile","em","rt","fp"].forEach(function(k){st[k]=p[k]||""});
 greet();
 (async function(){
  try{await session();var u=await myRow();if(!u)return forget("Your access has been removed.");use(u);keep()}
  catch(e){if(e.status>=400&&e.status<500&&e.status!=429)return forget("Please log in again.")}
 })();
}
var ht;
function greet(){go("hello");clearTimeout(ht);ht=setTimeout(cont,2000)}
function cont(){clearTimeout(ht);if(st.v=="hello")enter()}
function vHello(){return'<div class="card hello-card" onclick="cont()">'+avatar()+'<div class="m">Jay Swaminarayan</div><h2 style="color:var(--ac);margin:8px 0 4px">Welcome, '+esc(st.name)+'</h2><div class="m" style="margin-top:6px">Seva · Sanyam · Suraksha</div></div>'}
async function fpIn(){
 var p=load();if(!p||!p.fp||st.fpFails>=3){st.showPinFallback=true;draw();return}
 try{await useFP(p.fp);resume()}
 catch(e){st.fpFails++;if(st.fpFails>=3){st.showPinFallback=true;st.toast="Please enter your 4-digit PIN."}else{st.toast="Fingerprint not matched."}draw()}
}
async function pinIn(){
 var p=load(),v=readPinBoxes("unlockPin");
 if(!/^\d{4}$/.test(v))return $("er").textContent="Enter your 4-digit PIN";
 if(await hp(v,p.salt)!=p.pin){
  p.tries=(p.tries||0)+1;if(p.tries>=5)return forget("5 wrong PINs. Log in again.");
  localStorage.setItem("akm",JSON.stringify(p));clearPinBoxes("unlockPin");
  return $("er").textContent="Wrong PIN. "+(5-p.tries)+" tries left";
 }
 resume();
}
function forget(msg){
 autoFpTried=false;clearTimeout(ht);var d=load();clearData(d?d.em:st.em);
 try{localStorage.removeItem("akm");sessionStorage.removeItem("ak_unlocked");sessionStorage.removeItem("ak_state")}catch(e){}
 st=init();go("login",{em:d?d.em:"",name:d?d.name:"",mobile:d?d.mobile:"",toast:msg||""});
}
function vHome(){
 var N={Electrical:"Panels, shafts and MCBs",HR:"Staff and duty records",Water:"Valves, pumps and tanks",Pipeline:"Water and fire lines",Kitchen:"Kitchen equipment"};
 return bar("Akshardham Tech")+'<div class="hero"><div>Jay Swaminarayan</div><h2>'+esc(st.name)+'</h2><div>Seva · Sanyam · Suraksha</div></div><div class="list">'+item("tasks","Maintenance Tasks","See all pending and completed work","go('tasks')")+'</div><div class="sec-t">Departments</div><div class="list">'+D.map(function(d){return item(d,d,N[d],"openD('"+d+"')")}).join("")+'</div>';
}
function openD(d){go(d=="Electrical"?"elec":"oth",{dept:d})}
function vElec(){return bar("Electrical",st.role=="Main Committee"?"bk()":"")+elecTools()+'<div class="sec-t">Select section</div><div class="g">'+S.map(function(s){return tl('<span class="badge">'+ic("bld")+'</span><span>'+s+'<br><small>Code '+PF[s]+'</small></span>',"openS('"+s+"')")}).join("")+'</div>'+elecAdmin()}
function openS(s){go("sec",{sec:s,p:"",f:"",sh:""})}
function mk(p,f,h,m){return st.sec=="Sabha Mandap"?"SM-"+p+"-"+f+"-"+h+"-"+m:PF[st.sec]+"-"+p+"-"+h+"-"+m}
function codes(){
 var a=[],sm=st.sec=="Sabha Mandap";
 (sm?["L","R"]:["S1","S2"]).forEach(function(p){for(var f=sm?1:0;f<=(sm?3:0);f++)for(var h=1;h<=8;h++)for(var m=1;m<=(sm?20:10);m++)a.push(mk(p,f,h,m))});
 return a;
}
function floorMap(sec,p,f,sh,code){
 var n=parseInt(sh)||1,floorTxt=sec==="Sabha Mandap"&&f?" · "+FL[f]:"";
 var desc=sec+floorTxt+" · Panel "+p+" · Shaft "+n+" — "+(SHAFT_DESC[n]||"Indoor Panel Box");
 if(sec==="Sabha Mandap"&&SM_MAPS[f]){
  var fm=SM_MAPS[f],pt=fm.shafts[n]||[50,50];
  return'<div class="map-box"><div class="m" style="margin-bottom:6px;font-weight:600">Floor Map · '+fm.title+'</div><div class="img-map-wrap"><img src="'+fm.img+'" alt="'+fm.title+'"><div class="map-pin-wrap" style="left:'+pt[0]+'%;top:'+pt[1]+'%"><div class="map-pulse"></div><div class="map-core"></div><div class="map-tag">'+(code||("S"+n))+'</div></div></div><div class="m" style="margin-top:8px;color:var(--tx);font-weight:500">📍 '+desc+'</div></div>';
 }
 return'<div class="map-box"><div class="m" style="color:var(--tx);font-weight:500">📍 '+desc+'</div></div>';
}
function vSec(){
 shownCode="";
 var sm=st.sec=="Sabha Mandap",t,x="",i,cols="";
 if(!st.p){t="Select panel";(sm?["L","R"]:["S1","S2"]).forEach(function(p){x+=tl('<b>'+p+'</b><small>Panel</small>',"pick('p','"+p+"')")})}
 else if(sm&&!st.f){t="Select floor";cols="c3";for(i=1;i<=3;i++)x+=tl(FL[i],"pick('f',"+i+")")}
 else if(!st.sh){t="Select shaft";for(i=1;i<=8;i++)x+=tl('<b>'+i+'</b><small>'+SHAFT_DESC[i]+'</small>',"pick('sh',"+i+")")}
 else{t="Select MCB";cols="c5";for(i=1;i<=(sm?20:10);i++)x+=tl('<b>'+i+'</b>',"showR('"+mk(st.p,st.f,st.sh,i)+"')")}
 function c(l,o){return'<button onclick="go(\'sec\','+o+')">'+l+'</button>'}
 var cr=st.p?'<div class="crumbs">'+c("Panel "+st.p,"{p:'',f:'',sh:''}")+(st.f?c(FL[st.f],"{f:'',sh:''}"):"")+(st.sh?c("Shaft "+st.sh,"{sh:''}"):"")+'</div>':"";
 return bar(st.sec,"go('elec')")+'<div class="search">'+ic("search")+'<input id="q" oninput="sug()" autocomplete="off" aria-label="Enter the code" placeholder="Enter code, e.g. '+(sm?"SM-L-1-3-7":PF[st.sec]+"-S1-3-7")+'"><div class="sg" id="sg"></div></div><div id="res"></div>'+cr+'<div class="sec-t">'+t+'</div><div class="g '+cols+'">'+x+'</div><button onclick="go(\'labels\')">Print QR labels</button>';
}
function sug(){
 var v=$("q").value.trim().toUpperCase(),m=v?codes().filter(function(c){return c.indexOf(v)==0}).slice(0,8):[];
 $("res").innerHTML="";$("sg").innerHTML=m.map(function(c){return'<div onclick="showR(\''+c+'\')">'+c+'</div>'}).join("");
 if(m.length==1&&m[0]==v)showR(v);
}
function row(k,v){return'<div style="display:flex;justify-content:space-between;padding:3px 0"><span class="m">'+k+'</span><span>'+v+'</span></div>'}
function vOth(){return bar(st.dept,st.role=="Main Committee"?"bk()":"")+'<div class="search">'+ic("search")+'<input id="q" oninput="oth()" aria-label="Search" placeholder="Search code or name"></div><div class="list" id="ol"></div>'}
function oth(){
 var q=($("q").value||"").toLowerCase();
 $("ol").innerHTML=(O[st.dept]||[]).filter(function(r){return!q||r[0].toLowerCase().indexOf(q)>-1||r[1].toLowerCase().indexOf(q)>-1}).map(function(r){return'<div class="card item"><span class="badge">'+ic(st.dept)+'</span><span class="tx">'+r[1]+'<small>'+r[0]+' · '+r[2]+'</small></span><span class="status'+(/repair|due|Pending/i.test(r[3])?" warn":"")+'">'+r[3]+'</span></div>'}).join("")||'<div class="m">Nothing found</div>';
}
function vTeam(){
 var t=st.toast;st.toast="";
 return bar("My team","bk()")+(t?'<div class="card ok">'+t+'</div>':"")
 +(st.ask?'<div class="card"><b>Move '+st.team[st.ask.i]+' to '+st.ask.d+'?</b><button class="p" onclick="mvYes()">Yes, move</button><button onclick="st.ask=null;draw()">Cancel</button></div>':"")
 +(st.team.length?"":'<div class="card m">No team members left</div>')
 +st.team.map(function(n,i){return'<div class="card"><b>'+n+'</b><div class="m">'+st.dept+' department</div><select onchange="mv('+i+',this.value)"><option value="">Move to another department…</option>'+D.filter(function(d){return d!=st.dept}).map(function(d){return'<option>'+d+'</option>'}).join("")+'</select></div>'}).join("");
}
function mv(i,d){if(!d)return;st.ask={i:i,d:d};draw()}
function mvYes(){var a=st.ask;st.toast=st.team[a.i]+" moved to "+a.d;st.team.splice(a.i,1);st.ask=null;draw()}
var _d=load();
if(!otpFromLink()){
if(_d&&sessionStorage.getItem("ak_unlocked")==="1"){
 ["role","dept","name","mobile","em","rt","fp"].forEach(function(k){st[k]=_d[k]||""});
 var _s=null;try{_s=JSON.parse(sessionStorage.getItem("ak_state")||"null")}catch(e){}
 if(_s&&_s.v){Object.assign(st,_s);draw()}else{enter()}
}else{
 var _w=null;try{_w=JSON.parse(localStorage.getItem("ak_pending")||"null")}catch(e){}
 if(!_d&&_w){Object.assign(st,_w);st.v="waiting";draw();startApprovalPolling(_w.reqId)}
 else{st.v=_d?"unlock":"welcome";draw()}
}
}
var lockTimer;
function resetLockTimer(){
 clearTimeout(lockTimer);
 if(sessionStorage.getItem("ak_unlocked")==="1"){
  lockTimer=setTimeout(function(){if(sessionStorage.getItem("ak_unlocked")==="1"){out();st.toast="Locked for security (5 min inactive)";draw()}},5*60*1000);
 }
}
["touchstart","click","keydown","scroll"].forEach(function(ev){document.addEventListener(ev,resetLockTimer,{passive:true})});
resetLockTimer();
</script></body></html>
```[cite: 20]
