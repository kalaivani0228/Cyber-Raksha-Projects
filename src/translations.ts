import { Language } from './types';

export const translations: Record<Language, any> = {
  en: {
    nav: {
      home: "Home",
      linkScanner: "Link Scanner",
      profileChecker: "Profile Checker",
      crimeReport: "Crime Report",
      panicButton: "Panic Button",
      counseling: "Counseling",
      settings: "Settings"
    },
    home: {
      title: "CyberShield – Women Safety & Phishing Protection",
      description: "Protecting women from phishing, fake profiles, and online threats with AI-powered security.",
      quickActions: "Quick Actions",
      awareness: "Safety Awareness",
      tips: [
        "Do not click unknown links",
        "Verify social media accounts",
        "Avoid sharing OTP",
        "Report cyber harassment immediately"
      ]
    },
    linkScanner: {
      title: "Phishing Link Detector",
      placeholder: "Enter URL to scan (e.g., https://example.com)",
      scanBtn: "Scan Link",
      results: "Analysis Results",
      riskLevels: {
        safe: "Safe",
        suspicious: "Suspicious",
        dangerous: "Dangerous"
      }
    },
    profileChecker: {
      title: "Fake Profile Checker",
      usernamePlaceholder: "Profile Link or Username",
      platformLabel: "Select Platform",
      checkBtn: "Check Authenticity",
      resultLevels: {
        genuine: "Genuine",
        suspicious: "Suspicious",
        fake: "Fake Profile"
      }
    },
    panic: {
      title: "Emergency Response",
      description: "Press the button below in case of immediate danger. Your location and evidence will be recorded.",
      button: "PANIC",
      recording: "Recording Evidence...",
      locationShared: "Location shared with nearest station."
    },
    settings: {
      title: "Settings",
      language: "Language",
      accessibility: "Accessibility",
      shakeDetection: "Emergency Shake Detection",
      autoScan: "Automatic Link Scanning"
    }
  },
  ta: {
    nav: {
      home: "முகப்பு",
      linkScanner: "இணைப்பு ஸ்கேனர்",
      profileChecker: "சுயவிவர சரிபார்ப்பு",
      crimeReport: "குற்ற அறிக்கை",
      panicButton: "அவசர பொத்தான்",
      counseling: "ஆலோசனை",
      settings: "அமைப்புகள்"
    },
    home: {
      title: "CyberShield – பெண்கள் பாதுகாப்பு மற்றும் ஃபிஷிங் பாதுகாப்பு",
      description: "AI-இயங்கும் பாதுகாப்புடன் ஃபிஷிங், போலி சுயவிவரங்கள் மற்றும் ஆன்லைன் அச்சுறுத்தல்களிலிருந்து பெண்களைப் பாதுகாத்தல்.",
      quickActions: "விரைவான செயல்கள்",
      awareness: "பாதுகாப்பு விழிப்புணர்வு",
      tips: [
        "தெரியாத இணைப்புகளைக் கிளிக் செய்ய வேண்டாம்",
        "சமூக ஊடக கணக்குகளை சரிபார்க்கவும்",
        "OTP பகிர்வதைத் தவிர்க்கவும்",
        "சைபர் துன்புறுத்தலை உடனடியாகப் புகாரளிக்கவும்"
      ]
    },
    linkScanner: {
      title: "ஃபிஷிங் இணைப்பு கண்டறிதல்",
      placeholder: "ஸ்கேன் செய்ய URL ஐ உள்ளிடவும்",
      scanBtn: "இணைப்பை ஸ்கேன் செய்",
      results: "பகுப்பாய்வு முடிவுகள்",
      riskLevels: {
        safe: "பாதுகாப்பானது",
        suspicious: "சந்தேகத்திற்குரியது",
        dangerous: "ஆபத்தானது"
      }
    },
    profileChecker: {
      title: "போலி சுயவிவர சரிபார்ப்பு",
      usernamePlaceholder: "சுயவிவர இணைப்பு அல்லது பயனர் பெயர்",
      platformLabel: "தளத்தைத் தேர்ந்தெடுக்கவும்",
      checkBtn: "உண்மையைச் சரிபார்க்கவும்",
      resultLevels: {
        genuine: "உண்மையானது",
        suspicious: "சந்தேகத்திற்குரியது",
        fake: "போலி சுயவிவரம்"
      }
    },
    panic: {
      title: "அவசரக்கால பதில்",
      description: "உடனடி ஆபத்து ஏற்பட்டால் கீழே உள்ள பொத்தானை அழுத்தவும். உங்கள் இருப்பிடம் மற்றும் சான்றுகள் பதிவு செய்யப்படும்.",
      button: "அவசரம்",
      recording: "சான்றுகள் பதிவு செய்யப்படுகின்றன...",
      locationShared: "இருப்பிடம் அருகிலுள்ள நிலையத்துடன் பகிரப்பட்டது."
    },
    settings: {
      title: "அமைப்புகள்",
      language: "மொழி",
      accessibility: "அணுகல்தன்மை",
      shakeDetection: "அவசர குலுக்கல் கண்டறிதல்",
      autoScan: "தானியங்கி இணைப்பு ஸ்கேனிங்"
    }
  },
  hi: {
    nav: {
      home: "होम",
      linkScanner: "लिंक स्कैनर",
      profileChecker: "प्रोफ़ाइल चेकर",
      crimeReport: "अपराध रिपोर्ट",
      panicButton: "पैनिक बटन",
      counseling: "परामर्श",
      settings: "सेटिंग्स"
    },
    home: {
      title: "CyberShield – महिला सुरक्षा और फ़िशिंग सुरक्षा",
      description: "AI-संचालित सुरक्षा के साथ महिलाओं को फ़िशिंग, नकली प्रोफ़ाइल और ऑनलाइन खतरों से बचाना।",
      quickActions: "त्वरित कार्रवाई",
      awareness: "सुरक्षा जागरूकता",
      tips: [
        "अज्ञात लिंक पर क्लिक न करें",
        "सोशल मीडिया खातों को सत्यापित करें",
        "OTP साझा करने से बचें",
        "साइबर उत्पीड़न की तुरंत रिपोर्ट करें"
      ]
    },
    linkScanner: {
      title: "फ़िशिंग लिंक डिटेक्टर",
      placeholder: "स्कैन करने के लिए URL दर्ज करें",
      scanBtn: "लिंक स्कैन करें",
      results: "विश्लेषण परिणाम",
      riskLevels: {
        safe: "सुरक्षित",
        suspicious: "संदिग्ध",
        dangerous: "खतरनाक"
      }
    },
    profileChecker: {
      title: "नकली प्रोफ़ाइल चेकर",
      usernamePlaceholder: "प्रोफ़ाइल लिंक या उपयोगकर्ता नाम",
      platformLabel: "प्लेटफ़ॉर्म चुनें",
      checkBtn: "प्रामाणिकता की जाँच करें",
      resultLevels: {
        genuine: "असली",
        suspicious: "संदिग्ध",
        fake: "नकली प्रोफ़ाइल"
      }
    },
    panic: {
      title: "आपातकालीन प्रतिक्रिया",
      description: "तत्काल खतरे की स्थिति में नीचे दिया गया बटन दबाएं। आपकी लोकेशन और सबूत रिकॉर्ड किए जाएंगे।",
      button: "पैनिक",
      recording: "सबूत रिकॉर्ड किए जा रहे हैं...",
      locationShared: "लोकेशन नजदीकी स्टेशन के साथ साझा की गई।"
    },
    settings: {
      title: "सेटिंग्स",
      language: "भाषा",
      accessibility: "अभिगम्यता",
      shakeDetection: "आपातकालीन शेक डिटेक्शन",
      autoScan: "स्वचालित लिंक स्कैनिंग"
    }
  }
};
