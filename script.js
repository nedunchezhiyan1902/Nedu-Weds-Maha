const targetDate = new Date("2027-02-12T00:00:00").getTime();

const translations = {
    en: {
        languageLabel: "Language",
        pageTitle: "Nedunchezhiyan & Mahalakshmi | Wedding Invitation",
        metaDescription: "Wedding invitation for Nedunchezhiyan and Mahalakshmi on February 12, 2027.",
        photoDescription: "Wedding photograph",
        coupleNames: "Nedunchezhiyan and Mahalakshmi",
        withFamilies: "Together with our families",
        invitation: "We joyfully invite you to celebrate our wedding",
        groomName: "Nedunchezhiyan",
        brideName: "Mahalakshmi",
        weekday: "Friday",
        monthYear: "February 2027",
        venueName: "Sri Bhagavan Thirumana Mandapam",
        venuePlace: "Pallagacher, Kallakurichi",
        countdownDescription: "Wedding countdown",
        countdownIntro: "The celebration begins in",
        days: "Days",
        hours: "Hours",
        minutes: "Mins",
        seconds: "Secs",
        ceremony: "Wedding Ceremony",
        ceremonyHeading: "Join us in blessings",
        ceremonyMessage: "Your presence and blessings will make our wedding day special.",
        reception: "Wedding Reception",
        receptionHeading: "Celebrate with us",
        receptionMessage: "We look forward to celebrating this joyful occasion with you.",
        dateLabel: "Date",
        fullDate: "12 February 2027",
        timeLabel: "Time",
        timeTba: "Time to be announced",
        venueLabel: "Venue",
        findVenue: "Find the venue",
        presenceMessage: "We would be honored by your presence",
        viewMap: "View on Google Maps",
        closeMap: "Close map",
        mapTitle: "Venue location",
        marriageSong: "Marriage song",
        playMusic: "Play marriage song",
        pauseMusic: "Pause marriage song",
        welcomeDialog: "Wedding invitation welcome",
        closeWelcome: "Close welcome",
        specialInvitation: "A special invitation",
        welcomeMessage: "We cannot wait to celebrate this beautiful beginning with you.",
        openInvitation: "Open invitation"
    },
    ta: {
        languageLabel: "மொழி",
        pageTitle: "நெடுஞ்செழியன் & மகாலட்சுமி | திருமண அழைப்பிதழ்",
        metaDescription: "நெடுஞ்செழியன் மற்றும் மகாலட்சுமியின் திருமண அழைப்பிதழ் — 12 பிப்ரவரி 2027.",
        photoDescription: "திருமண புகைப்படம்",
        coupleNames: "நெடுஞ்செழியன் மற்றும் மகாலட்சுமி",
        withFamilies: "எங்கள் குடும்பத்தினருடன்",
        invitation: "எங்கள் திருமணத்தை மகிழ்ச்சியுடன் கொண்டாட உங்களை அன்புடன் அழைக்கிறோம்",
        groomName: "நெடுஞ்செழியன்",
        brideName: "மகாலட்சுமி",
        weekday: "வெள்ளிக்கிழமை",
        monthYear: "பிப்ரவரி 2027",
        venueName: "ஸ்ரீ பகவான் திருமண மண்டபம்",
        venuePlace: "பல்லகச்சேரி, கள்ளக்குறிச்சி",
        countdownDescription: "திருமணத்திற்கான கவுண்ட்டவுன்",
        countdownIntro: "திருமண விழா தொடங்க இன்னும்",
        days: "நாட்கள்",
        hours: "மணி நேரம்",
        minutes: "நிமிடங்கள்",
        seconds: "விநாடிகள்",
        ceremony: "திருமண விழா",
        ceremonyHeading: "எங்களை வாழ்த்தி ஆசீர்வதிக்க வாருங்கள்",
        ceremonyMessage: "திருமண நாளில் உங்கள் வருகையும் ஆசீர்வாதங்களும் எங்களுக்கு மகிழ்ச்சி தரும்.",
        reception: "திருமண வரவேற்பு",
        receptionHeading: "எங்களுடன் கொண்டாடுங்கள்",
        receptionMessage: "இந்த மகிழ்ச்சியான நிகழ்வை உங்களுடன் கொண்டாட ஆவலுடன் காத்திருக்கிறோம்.",
        dateLabel: "தேதி",
        fullDate: "12 பிப்ரவரி 2027",
        timeLabel: "நேரம்",
        timeTba: "நேரம் பின்னர் அறிவிக்கப்படும்",
        venueLabel: "இடம்",
        findVenue: "திருமண மண்டபத்தைக் கண்டறியுங்கள்",
        presenceMessage: "உங்கள் வருகை எங்களுக்கு பெருமகிழ்ச்சி அளிக்கும்",
        viewMap: "Google வரைபடத்தில் பார்க்கவும்",
        closeMap: "வரைபடத்தை மூடு",
        mapTitle: "திருமண மண்டபத்தின் இடம்",
        marriageSong: "திருமணப் பாடல்",
        playMusic: "திருமணப் பாடலை இயக்கவும்",
        pauseMusic: "திருமணப் பாடலை நிறுத்தவும்",
        welcomeDialog: "திருமண அழைப்பிதழ் வரவேற்பு",
        closeWelcome: "வரவேற்பை மூடு",
        specialInvitation: "அன்பான அழைப்பு",
        welcomeMessage: "இந்த இனிய தொடக்கத்தை உங்களுடன் கொண்டாட ஆவலுடன் காத்திருக்கிறோம்.",
        openInvitation: "அழைப்பிதழைத் திறக்கவும்"
    },
    kn: {
        languageLabel: "ಭಾಷೆ",
        pageTitle: "ನೆಡುಂಚೆಳಿಯನ್ & ಮಹಾಲಕ್ಷ್ಮಿ | ಮದುವೆಯ ಆಮಂತ್ರಣ",
        metaDescription: "ನೆಡುಂಚೆಳಿಯನ್ ಮತ್ತು ಮಹಾಲಕ್ಷ್ಮಿಯವರ ಮದುವೆಯ ಆಮಂತ್ರಣ — 12 ಫೆಬ್ರವರಿ 2027.",
        photoDescription: "ಮದುವೆಯ ಛಾಯಾಚಿತ್ರ",
        coupleNames: "ನೆಡುಂಚೆಳಿಯನ್ ಮತ್ತು ಮಹಾಲಕ್ಷ್ಮಿ",
        withFamilies: "ನಮ್ಮ ಕುಟುಂಬದವರೊಂದಿಗೆ",
        invitation: "ನಮ್ಮ ಮದುವೆಯ ಸಂಭ್ರಮದಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಲು ನಿಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತೇವೆ",
        groomName: "ನೆಡುಂಚೆಳಿಯನ್",
        brideName: "ಮಹಾಲಕ್ಷ್ಮಿ",
        weekday: "ಶುಕ್ರವಾರ",
        monthYear: "ಫೆಬ್ರವರಿ 2027",
        venueName: "ಶ್ರೀ ಭಗವಾನ್ ಕಲ್ಯಾಣ ಮಂಟಪ",
        venuePlace: "ಪಲ್ಲಗಚೇರಿ, ಕಲ್ಲಕುರಿಚಿ",
        countdownDescription: "ಮದುವೆಯ ಕೌಂಟ್‌ಡೌನ್",
        countdownIntro: "ಮದುವೆಯ ಸಂಭ್ರಮ ಆರಂಭವಾಗಲು ಇನ್ನು",
        days: "ದಿನಗಳು",
        hours: "ಗಂಟೆಗಳು",
        minutes: "ನಿಮಿಷ",
        seconds: "ಸೆಕೆಂಡು",
        ceremony: "ಮದುವೆ ಸಮಾರಂಭ",
        ceremonyHeading: "ನಮ್ಮನ್ನು ಹರಸಿ ಆಶೀರ್ವದಿಸಲು ಬನ್ನಿ",
        ceremonyMessage: "ನಮ್ಮ ಮದುವೆಯ ದಿನದಂದು ನಿಮ್ಮ ಉಪಸ್ಥಿತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳು ನಮಗೆ ಸಂತೋಷ ನೀಡುತ್ತವೆ.",
        reception: "ಮದುವೆಯ ಆರತಕ್ಷತೆ",
        receptionHeading: "ನಮ್ಮೊಂದಿಗೆ ಸಂಭ್ರಮಿಸಿ",
        receptionMessage: "ಈ ಸಂತೋಷದ ಸಂದರ್ಭವನ್ನು ನಿಮ್ಮೊಂದಿಗೆ ಆಚರಿಸಲು ನಾವು ಕಾತರರಾಗಿದ್ದೇವೆ.",
        dateLabel: "ದಿನಾಂಕ",
        fullDate: "12 ಫೆಬ್ರವರಿ 2027",
        timeLabel: "ಸಮಯ",
        timeTba: "ಸಮಯವನ್ನು ನಂತರ ತಿಳಿಸಲಾಗುವುದು",
        venueLabel: "ಸ್ಥಳ",
        findVenue: "ಮಂಟಪದ ಸ್ಥಳವನ್ನು ಕಂಡುಕೊಳ್ಳಿ",
        presenceMessage: "ನಿಮ್ಮ ಆಗಮನದಿಂದ ನಮಗೆ ಸಂತೋಷವಾಗುತ್ತದೆ",
        viewMap: "Google ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ",
        closeMap: "ನಕ್ಷೆಯನ್ನು ಮುಚ್ಚಿ",
        mapTitle: "ಮದುವೆ ಮಂಟಪದ ಸ್ಥಳ",
        marriageSong: "ಮದುವೆಯ ಹಾಡು",
        playMusic: "ಮದುವೆಯ ಹಾಡನ್ನು ಪ್ಲೇ ಮಾಡಿ",
        pauseMusic: "ಮದುವೆಯ ಹಾಡನ್ನು ವಿರಾಮಗೊಳಿಸಿ",
        welcomeDialog: "ಮದುವೆಯ ಆಮಂತ್ರಣದ ಸ್ವಾಗತ",
        closeWelcome: "ಸ್ವಾಗತವನ್ನು ಮುಚ್ಚಿ",
        specialInvitation: "ವಿಶೇಷ ಆಮಂತ್ರಣ",
        welcomeMessage: "ಈ ಸುಂದರ ಆರಂಭವನ್ನು ನಿಮ್ಮೊಂದಿಗೆ ಆಚರಿಸಲು ನಾವು ಕಾತರರಾಗಿದ್ದೇವೆ.",
        openInvitation: "ಆಮಂತ್ರಣವನ್ನು ತೆರೆಯಿರಿ"
    },
    te: {
        languageLabel: "భాష",
        pageTitle: "నెడుంచెళియన్ & మహాలక్ష్మి | వివాహ ఆహ్వానం",
        metaDescription: "నెడుంచెళియన్ మరియు మహాలక్ష్మి వివాహ ఆహ్వానం — 12 ఫిబ్రవరి 2027.",
        photoDescription: "వివాహ ఫోటో",
        coupleNames: "నెడుంచెళియన్ మరియు మహాలక్ష్మి",
        withFamilies: "మా కుటుంబ సభ్యులతో కలిసి",
        invitation: "మా వివాహ వేడుకలో పాల్గొని ఆనందించవలసిందిగా మిమ్మల్ని ఆహ్వానిస్తున్నాము",
        groomName: "నెడుంచెళియన్",
        brideName: "మహాలక్ష్మి",
        weekday: "శుక్రవారం",
        monthYear: "ఫిబ్రవరి 2027",
        venueName: "శ్రీ భగవాన్ కళ్యాణ మండపం",
        venuePlace: "పల్లగచేరి, కల్లకురిచ్చి",
        countdownDescription: "వివాహానికి కౌంట్‌డౌన్",
        countdownIntro: "వేడుక ప్రారంభానికి ఇంకా",
        days: "రోజులు",
        hours: "గంటలు",
        minutes: "నిమిషాలు",
        seconds: "సెకన్లు",
        ceremony: "వివాహ వేడుక",
        ceremonyHeading: "మమ్మల్ని ఆశీర్వదించడానికి రండి",
        ceremonyMessage: "మా వివాహ రోజున మీ రాక, ఆశీర్వాదాలు మాకు ఎంతో ఆనందాన్ని ఇస్తాయి.",
        reception: "వివాహ విందు",
        receptionHeading: "మాతో కలిసి వేడుక చేసుకోండి",
        receptionMessage: "ఈ ఆనందకరమైన సందర్భాన్ని మీతో కలిసి జరుపుకోవడానికి ఎదురుచూస్తున్నాము.",
        dateLabel: "తేదీ",
        fullDate: "12 ఫిబ్రవరి 2027",
        timeLabel: "సమయం",
        timeTba: "సమయం త్వరలో తెలియజేస్తాము",
        venueLabel: "వేదిక",
        findVenue: "వేదికను కనుగొనండి",
        presenceMessage: "మీ రాక మాకు గౌరవం, ఆనందం",
        viewMap: "Google మ్యాప్స్‌లో చూడండి",
        closeMap: "మ్యాప్‌ను మూసివేయండి",
        mapTitle: "వివాహ వేదిక స్థానం",
        marriageSong: "వివాహ గీతం",
        playMusic: "వివాహ గీతాన్ని ప్లే చేయండి",
        pauseMusic: "వివాహ గీతాన్ని పాజ్ చేయండి",
        welcomeDialog: "వివాహ ఆహ్వాన స్వాగతం",
        closeWelcome: "స్వాగతాన్ని మూసివేయండి",
        specialInvitation: "ప్రత్యేక ఆహ్వానం",
        welcomeMessage: "ఈ అందమైన కొత్త ప్రారంభాన్ని మీతో కలిసి జరుపుకోవడానికి ఎదురుచూస్తున్నాము.",
        openInvitation: "ఆహ్వానాన్ని తెరవండి"
    },
    hi: {
        languageLabel: "भाषा",
        pageTitle: "नेडुंचेझियन & महालक्ष्मी | विवाह निमंत्रण",
        metaDescription: "नेडुंचेझियन और महालक्ष्मी का विवाह निमंत्रण — 12 फरवरी 2027.",
        photoDescription: "विवाह का फोटो",
        coupleNames: "नेडुंचेझियन और महालक्ष्मी",
        withFamilies: "अपने परिवारों के साथ",
        invitation: "हमारे विवाह समारोह में शामिल होकर खुशियाँ बाँटने के लिए सादर आमंत्रित करते हैं",
        groomName: "नेडुंचेझियन",
        brideName: "महालक्ष्मी",
        weekday: "शुक्रवार",
        monthYear: "फरवरी 2027",
        venueName: "श्री भगवान विवाह मंडप",
        venuePlace: "पल्लगाचेर, कल्लाकुरिची",
        countdownDescription: "विवाह की उलटी गिनती",
        countdownIntro: "उत्सव शुरू होने में शेष",
        days: "दिन",
        hours: "घंटे",
        minutes: "मिनट",
        seconds: "सेकंड",
        ceremony: "विवाह समारोह",
        ceremonyHeading: "आशीर्वाद देने अवश्य आएँ",
        ceremonyMessage: "हमारे विवाह के दिन आपकी उपस्थिति और आशीर्वाद हमारे लिए अनमोल होंगे।",
        reception: "विवाह स्वागत समारोह",
        receptionHeading: "हमारे साथ जश्न मनाएँ",
        receptionMessage: "इस खुशी के अवसर को आपके साथ मनाने की हमें प्रतीक्षा है।",
        dateLabel: "तारीख",
        fullDate: "12 फरवरी 2027",
        timeLabel: "समय",
        timeTba: "समय की जानकारी जल्द दी जाएगी",
        venueLabel: "स्थान",
        findVenue: "विवाह स्थल का पता",
        presenceMessage: "आपकी उपस्थिति हमारे लिए सम्मान की बात होगी",
        viewMap: "Google Maps पर देखें",
        closeMap: "मैप बंद करें",
        mapTitle: "विवाह स्थल का स्थान",
        marriageSong: "शादी का गीत",
        playMusic: "शादी का गीत चलाएँ",
        pauseMusic: "शादी का गीत रोकें",
        welcomeDialog: "विवाह निमंत्रण स्वागत",
        closeWelcome: "स्वागत बंद करें",
        specialInvitation: "विशेष निमंत्रण",
        welcomeMessage: "इस खूबसूरत नई शुरुआत का जश्न आपके साथ मनाने की हमें प्रतीक्षा है।",
        openInvitation: "निमंत्रण खोलें"
    },
    ml: {
        languageLabel: "ഭാഷ",
        pageTitle: "നെഡുഞ്ചെഴിയൻ & മഹാലക്ഷ്മി | വിവാഹ ക്ഷണക്കത്ത്",
        metaDescription: "നെഡുഞ്ചെഴിയന്റെയും മഹാലക്ഷ്മിയുടെയും വിവാഹ ക്ഷണക്കത്ത് — 12 ഫെബ്രുവരി 2027.",
        photoDescription: "വിവാഹ ചിത്രം",
        coupleNames: "നെഡുഞ്ചെഴിയനും മഹാലക്ഷ്മിയും",
        withFamilies: "ഞങ്ങളുടെ കുടുംബാംഗങ്ങളോടൊപ്പം",
        invitation: "ഞങ്ങളുടെ വിവാഹാഘോഷത്തിൽ പങ്കുചേരാൻ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു",
        groomName: "നെഡുഞ്ചെഴിയൻ",
        brideName: "മഹാലക്ഷ്മി",
        weekday: "വെള്ളിയാഴ്ച",
        monthYear: "ഫെബ്രുവരി 2027",
        venueName: "ശ്രീ ഭഗവാൻ തിരുമണ മണ്ഡപം",
        venuePlace: "പല്ലഗച്ചേരി, കള്ളക്കുറിച്ചി",
        countdownDescription: "വിവാഹത്തിനായുള്ള കൗണ്ട്ഡൗൺ",
        countdownIntro: "വിവാഹാഘോഷത്തിന് ഇനി",
        days: "ദിവസങ്ങൾ",
        hours: "മണിക്കൂറുകൾ",
        minutes: "മിനിറ്റുകൾ",
        seconds: "സെക്കൻഡുകൾ",
        ceremony: "വിവാഹച്ചടങ്ങ്",
        ceremonyHeading: "ഞങ്ങളെ അനുഗ്രഹിക്കാൻ വരൂ",
        ceremonyMessage: "ഞങ്ങളുടെ വിവാഹദിനത്തിൽ നിങ്ങളുടെ സാന്നിധ്യവും അനുഗ്രഹവും ഞങ്ങൾക്ക് സന്തോഷം പകരും.",
        reception: "വിവാഹ സൽക്കാരം",
        receptionHeading: "ഞങ്ങളോടൊപ്പം ആഘോഷിക്കൂ",
        receptionMessage: "ഈ സന്തോഷകരമായ അവസരം നിങ്ങളോടൊപ്പം ആഘോഷിക്കാൻ കാത്തിരിക്കുന്നു.",
        dateLabel: "തീയതി",
        fullDate: "12 ഫെബ്രുവരി 2027",
        timeLabel: "സമയം",
        timeTba: "സമയം പിന്നീട് അറിയിക്കും",
        venueLabel: "വേദി",
        findVenue: "വേദി കണ്ടെത്തുക",
        presenceMessage: "നിങ്ങൾ സന്നിഹിതരാകുന്നത് ഞങ്ങൾക്ക് അഭിമാനമായിരിക്കും",
        viewMap: "Google മാപ്‌സിൽ കാണുക",
        closeMap: "മാപ്പ് അടയ്ക്കുക",
        mapTitle: "വിവാഹ വേദിയുടെ സ്ഥാനം",
        marriageSong: "വിവാഹ ഗാനം",
        playMusic: "വിവാഹ ഗാനം പ്ലേ ചെയ്യുക",
        pauseMusic: "വിവാഹ ഗാനം നിർത്തുക",
        welcomeDialog: "വിവാഹ ക്ഷണക്കത്ത് സ്വാഗതം",
        closeWelcome: "സ്വാഗതം അടയ്ക്കുക",
        specialInvitation: "പ്രത്യേക ക്ഷണം",
        welcomeMessage: "ഈ മനോഹരമായ പുതിയ തുടക്കം നിങ്ങളോടൊപ്പം ആഘോഷിക്കാൻ കാത്തിരിക്കുന്നു.",
        openInvitation: "ക്ഷണക്കത്ത് തുറക്കുക"
    }
};

const languageSelect = document.getElementById("languageSelect");
const playButton = document.getElementById("playButton");
const musicIcon = document.getElementById("musicIcon");
const audio = new Audio("Marriage Song.mpeg");
audio.loop = true;

function applyLanguage(language) {
    const text = translations[language];
    if (!text) {
        return;
    }

    document.documentElement.lang = language;
    document.body.dataset.language = language;
    document.title = text.pageTitle;
    document.querySelector('meta[name="description"]').content = text.metaDescription;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        element.textContent = text[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
        const key = element.dataset.i18nAria;
        element.setAttribute("aria-label", text[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const key = element.dataset.i18nAlt;
        element.setAttribute("alt", text[key]);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
        const key = element.dataset.i18nTitle;
        element.setAttribute("title", text[key]);
    });

    playButton.setAttribute("aria-label", audio.paused ? text.playMusic : text.pauseMusic);
}

languageSelect.addEventListener("change", (event) => {
    applyLanguage(event.target.value);
});

applyLanguage(languageSelect.value);

function updateCountdown() {
    const distance = targetDate - Date.now();

    if (distance <= 0) {
        document.getElementById("days").textContent = "—";
        document.getElementById("hours").textContent = "—";
        document.getElementById("minutes").textContent = "—";
        document.getElementById("seconds").textContent = "—";
        return;
    }

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

playButton.addEventListener("click", async () => {
    if (audio.paused) {
        try {
            await audio.play();
            musicIcon.textContent = "Ⅱ";
            playButton.setAttribute("aria-label", translations[languageSelect.value].pauseMusic);
        } catch (error) {
            console.warn("Music playback was blocked:", error);
        }
    } else {
        audio.pause();
        musicIcon.textContent = "♪";
        playButton.setAttribute("aria-label", translations[languageSelect.value].playMusic);
    }
});

const popup = document.getElementById("popup");

document.querySelector(".close-button").addEventListener("click", () => {
    popup.classList.add("hidden");
});

popup.addEventListener("click", (event) => {
    if (event.target === popup) {
        popup.classList.add("hidden");
    }
});

document.getElementById("popupButton").addEventListener("click", async () => {
    popup.classList.add("hidden");
    triggerConfetti();

    try {
        await audio.play();
        musicIcon.textContent = "Ⅱ";
        playButton.setAttribute("aria-label", translations[languageSelect.value].pauseMusic);
    } catch (error) {
        console.warn("Music autoplay was blocked:", error);
    }
});

const map = document.getElementById("map");

document.getElementById("showMapButton").addEventListener("click", () => {
    map.classList.add("open");
    map.setAttribute("aria-hidden", "false");
});

document.getElementById("closeMapButton").addEventListener("click", () => {
    map.classList.remove("open");
    map.setAttribute("aria-hidden", "true");
});

map.addEventListener("click", (event) => {
    if (event.target === map) {
        map.classList.remove("open");
        map.setAttribute("aria-hidden", "true");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        popup.classList.add("hidden");
        map.classList.remove("open");
        map.setAttribute("aria-hidden", "true");
    }
});

const canvas = document.getElementById("confettiCanvas");
const context = canvas.getContext("2d");
let animationFrame;
let pieces = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function triggerConfetti() {
    const colors = ["#c89b5a", "#741a35", "#f0c98a", "#fff5dd", "#9f2d4c"];
    pieces = Array.from({ length: 180 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.4,
        size: 4 + Math.random() * 7,
        speed: 2 + Math.random() * 4,
        drift: -1.5 + Math.random() * 3,
        rotation: Math.random() * Math.PI,
        rotationSpeed: -0.12 + Math.random() * 0.24,
        color: colors[Math.floor(Math.random() * colors.length)]
    }));

    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }
    animateConfetti();
}

function animateConfetti() {
    context.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((piece) => {
        piece.y += piece.speed;
        piece.x += piece.drift;
        piece.rotation += piece.rotationSpeed;

        context.save();
        context.translate(piece.x, piece.y);
        context.rotate(piece.rotation);
        context.fillStyle = piece.color;
        context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.55);
        context.restore();
    });

    pieces = pieces.filter((piece) => piece.y < canvas.height + 30);

    if (pieces.length > 0) {
        animationFrame = requestAnimationFrame(animateConfetti);
    } else {
        context.clearRect(0, 0, canvas.width, canvas.height);
    }
}
