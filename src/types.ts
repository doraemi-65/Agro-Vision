export type Language = 'en' | 'hi' | 'mr';

export interface Translation {
  appName: string;
  home: string;
  chat: string;
  detect: string;
  schemes: string;
  support: string;
  profile: string;
  welcome: string;
  selectLanguage: string;
  diseaseDetection: string;
  uploadImage: string;
  analyzing: string;
  diseaseName: string;
  causes: string;
  treatment: string;
  askChatbot: string;
  typeMessage: string;
  governmentSchemes: string;
  expertConsultants: string;
  tollFree: string;
  voiceAssistant: string;
  call: string;
  videoCall: string;
  chatNow: string;
  eligibility: string;
  benefits: string;
  howToApply: string;
  farmDetails: string;
  consultationHistory: string;
  appliedSchemes: string;
  location: string;
  farmSize: string;
  crops: string;
  save: string;
  edit: string;
  login: string;
  logout: string;
  signInWithGoogle: string;
  applyNow: string;
  voiceErrorNoSpeech: string;
  voiceErrorNotAllowed: string;
  voiceErrorNotSupported: string;
  voiceErrorAudioCapture: string;
  voiceErrorNetwork: string;
  voiceErrorDefault: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  farmLocation?: string;
  farmSize?: string;
  cropsGrown?: string[];
  createdAt: string;
}

export interface Consultation {
  id: string;
  userId: string;
  date: string;
  crop: string;
  issue: string;
  diagnosis: string;
  recommendations: string;
  imageUrl?: string;
}

export interface AppliedScheme {
  id: string;
  userId: string;
  schemeId: string;
  schemeName: string;
  appliedDate: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ChatMessage {
  id?: string;
  userId: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export const translations: Record<Language, Translation> = {
  en: {
    appName: "Smart Crop Care",
    home: "Home",
    chat: "AI Chat",
    detect: "Disease",
    schemes: "Schemes",
    support: "Support",
    profile: "Profile",
    welcome: "Welcome Farmer",
    selectLanguage: "Select Language",
    diseaseDetection: "Crop Disease Detection",
    uploadImage: "Upload or Capture Leaf Image",
    analyzing: "Analyzing image...",
    diseaseName: "Disease Name",
    causes: "Possible Causes",
    treatment: "Treatment Suggestions",
    askChatbot: "Ask our AI Assistant",
    typeMessage: "Type your question here...",
    governmentSchemes: "Government Schemes",
    expertConsultants: "Expert Consultants",
    tollFree: "Toll-Free Support",
    voiceAssistant: "Voice Assistant",
    call: "Call",
    videoCall: "Video Call",
    chatNow: "Chat Now",
    eligibility: "Eligibility",
    benefits: "Benefits",
    howToApply: "How to Apply",
    farmDetails: "Farm Details",
    consultationHistory: "Consultation History",
    appliedSchemes: "Applied Schemes",
    location: "Location",
    farmSize: "Farm Size",
    crops: "Crops",
    save: "Save",
    edit: "Edit",
    login: "Login",
    logout: "Logout",
    signInWithGoogle: "Sign in with Google",
    applyNow: "Apply Now",
    voiceErrorNoSpeech: "No speech was detected. Please try again.",
    voiceErrorNotAllowed: "Microphone permission was denied. Please enable it in settings.",
    voiceErrorNotSupported: "Voice features are not supported in this browser.",
    voiceErrorAudioCapture: "Could not access your microphone. Please check your connection.",
    voiceErrorNetwork: "Network error occurred during speech recognition.",
    voiceErrorDefault: "An error occurred with the voice assistant. Please try again.",
  },
  hi: {
    appName: "स्मार्ट क्रॉप केयर",
    home: "होम",
    chat: "AI चैट",
    detect: "बीमारी",
    schemes: "योजनाएं",
    support: "सहायता",
    profile: "प्रोफ़ाइल",
    welcome: "किसान भाई का स्वागत है",
    selectLanguage: "भाषा चुनें",
    diseaseDetection: "फसल रोग पहचान",
    uploadImage: "पत्ते की फोटो अपलोड करें",
    analyzing: "फोटो की जांच हो रही है...",
    diseaseName: "बीमारी का नाम",
    causes: "संभावित कारण",
    treatment: "उपचार के सुझाव",
    askChatbot: "हमारे AI सहायक से पूछें",
    typeMessage: "अपना प्रश्न यहाँ लिखें...",
    governmentSchemes: "सरकारी योजनाएं",
    expertConsultants: "विशेषज्ञ सलाहकार",
    tollFree: "टोल-फ्री सहायता",
    voiceAssistant: "आवाज सहायक",
    call: "कॉल करें",
    videoCall: "वीडियो कॉल",
    chatNow: "चैट करें",
    eligibility: "पात्रता",
    benefits: "लाभ",
    howToApply: "आवेदन कैसे करें",
    farmDetails: "खेत का विवरण",
    consultationHistory: "परामर्श इतिहास",
    appliedSchemes: "लागू योजनाएं",
    location: "स्थान",
    farmSize: "खेत का आकार",
    crops: "फसलें",
    save: "सहेजें",
    edit: "संपादित करें",
    login: "लॉगिन",
    logout: "लॉगआउट",
    signInWithGoogle: "गूगल के साथ साइन इन करें",
    applyNow: "अभी आवेदन करें",
    voiceErrorNoSpeech: "कोई आवाज़ नहीं मिली। कृपया फिर से प्रयास करें।",
    voiceErrorNotAllowed: "माइक्रोफ़ोन की अनुमति नहीं दी गई। कृपया सेटिंग्स में इसे सक्षम करें।",
    voiceErrorNotSupported: "इस ब्राउज़र में वॉयस सुविधाएं समर्थित नहीं हैं।",
    voiceErrorAudioCapture: "आपके माइक्रोफ़ोन तक नहीं पहुँच सके। कृपया अपना कनेक्शन जांचें।",
    voiceErrorNetwork: "आवाज़ पहचान के दौरान नेटवर्क त्रुटि हुई।",
    voiceErrorDefault: "वॉयस असिस्टेंट के साथ एक त्रुटि हुई। कृपया फिर से प्रयास करें।",
  },
  mr: {
    appName: "स्मार्ट क्रॉप केअर",
    home: "होम",
    chat: "AI चॅट",
    detect: "आजार",
    schemes: "योजना",
    support: "मदत",
    profile: "प्रोफाइल",
    welcome: "शेतकरी बांधवांचे स्वागत आहे",
    selectLanguage: "भाषा निवडा",
    diseaseDetection: "पीक रोग ओळख",
    uploadImage: "पानाचे छायाचित्र अपलोड करा",
    analyzing: "तपासणी सुरू आहे...",
    diseaseName: "रोगाचे नाव",
    causes: "संभाव्य कारणे",
    treatment: "उपचाराचे उपाय",
    askChatbot: "आमच्या AI सहाय्यकाला विचारा",
    typeMessage: "तुमचा प्रश्न येथे लिहा...",
    governmentSchemes: "सरकारी योजना",
    expertConsultants: "तज्ञ सल्लागार",
    tollFree: "टोल-फ्री मदत",
    voiceAssistant: "आवाज सहाय्यक",
    call: "कॉल करा",
    videoCall: "व्हिडिओ कॉल",
    chatNow: "चॅट करा",
    eligibility: "पात्रता",
    benefits: "फायदे",
    howToApply: "अर्ज कसा करावा",
    farmDetails: "शेतीचा तपशील",
    consultationHistory: "सल्ला इतिहास",
    appliedSchemes: "अर्ज केलेल्या योजना",
    location: "ठिकाण",
    farmSize: "शेतीचा आकार",
    crops: "पिके",
    save: "जतन करा",
    edit: "संपादन करा",
    login: "लॉगिन",
    logout: "लॉगआउट",
    signInWithGoogle: "गुगलने साइन इन करा",
    applyNow: "आता अर्ज करा",
    voiceErrorNoSpeech: "कोणताही आवाज आढळला नाही. कृपया पुन्हा प्रयत्न करा.",
    voiceErrorNotAllowed: "मायक्रोफोनची परवानगी नाकारली गेली. कृपया सेटिंग्जमध्ये ती सक्षम करा.",
    voiceErrorNotSupported: "या ब्राउझरमध्ये व्हॉइस वैशिष्ट्ये समर्थित नाहीत.",
    voiceErrorAudioCapture: "तुमच्या मायक्रोफोनमध्ये प्रवेश करू शकलो नाही. कृपया तुमचे कनेक्शन तपासा.",
    voiceErrorNetwork: "आवाज ओळखताना नेटवर्क त्रुटी आली.",
    voiceErrorDefault: "व्हॉइस असिस्टंटमध्ये त्रुटी आली. कृपया पुन्हा प्रयत्न करा.",
  }
};
