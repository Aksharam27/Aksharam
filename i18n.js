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
