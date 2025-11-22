// Internationalization (i18n) Service
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Language = 'en' | 'hi' | 'kn' | 'ta' | 'te';

export interface Translations {
  [key: string]: string;
}

// English Translations
const en: Translations = {
  // Common
  'common.loading': 'Loading...',
  'common.search': 'Search',
  'common.cancel': 'Cancel',
  'common.ok': 'OK',
  'common.yes': 'Yes',
  'common.no': 'No',
  'common.save': 'Save',
  'common.delete': 'Delete',
  'common.edit': 'Edit',
  'common.back': 'Back',
  'common.next': 'Next',
  'common.submit': 'Submit',
  'common.close': 'Close',
  
  // Auth
  'auth.login': 'Login',
  'auth.signup': 'Sign Up',
  'auth.logout': 'Logout',
  'auth.email': 'Email',
  'auth.password': 'Password',
  'auth.confirmPassword': 'Confirm Password',
  'auth.fullName': 'Full Name',
  'auth.phoneNumber': 'Phone Number',
  'auth.currentClass': 'Current Class',
  'auth.forgotPassword': 'Forgot Password?',
  'auth.createAccount': 'Create Account',
  'auth.alreadyHaveAccount': 'Already have an account?',
  'auth.dontHaveAccount': "Don't have an account?",
  'auth.yourFutureStarts': 'Your future starts here',
  
  // Courses
  'courses.title': 'All Courses',
  'courses.lessons': 'lessons',
  'courses.duration': 'Duration',
  
  // Dashboard
  'dashboard.hello': 'Hello',
  'dashboard.readyToExplore': 'Ready to explore your future?',
  'dashboard.aptitudeTest': 'Aptitude Test',
  'dashboard.discoverStrengths': 'Discover your strengths',
  'dashboard.learningHub': 'Learning Hub',
  'dashboard.personalizedLessons': 'Personalized lessons',
  'dashboard.quickActions': 'Quick Actions',
  'dashboard.recommendedForYou': 'Recommended for You',
  'dashboard.seeAll': 'See All',
  'dashboard.yourProgress': 'Your Progress',
  'dashboard.lessons': 'Lessons',
  'dashboard.average': 'Average',
  'dashboard.streak': 'Streak',
  
  // Colleges
  'colleges.title': 'Nearby Government Colleges',
  'colleges.searchCollege': 'Search college or course',
  'colleges.searchByCity': 'Search by city (Bangalore, Mumbai, Delhi)',
  'colleges.filters': 'Filters',
  'colleges.nearby': 'Nearby',
  'colleges.collegeType': 'College Type:',
  'colleges.government': 'Government',
  'colleges.private': 'Private',
  'colleges.all': 'All',
  'colleges.found': 'colleges found',
  'colleges.viewDetails': 'View Details',
  'colleges.noCollegesFound': 'No Colleges Found Nearby',
  'colleges.tryDifferentLocation': 'Try searching for a different location or course',
  'colleges.findingColleges': 'Finding Colleges Near You',
  'colleges.searchingBest': "We're searching for the best government colleges in your area...",
  
  // Quick Actions
  'quickActions.colleges': 'Colleges',
  'quickActions.scholarships': 'Scholarships',
  'quickActions.careerGuide': 'Career Guide',
  'quickActions.resources': 'Resources',
  
  // Learning Hub
  'learning.title': 'Learning Hub',
  'learning.myLessons': 'My Lessons',
  'learning.continue': 'Continue Learning',
  'learning.start': 'Start Lesson',
  'learning.completed': 'Completed',
  'learning.inProgress': 'In Progress',
  
  // Aptitude Test
  'aptitude.title': 'Aptitude Test',
  'aptitude.start': 'Start Test',
  'aptitude.question': 'Question',
  'aptitude.next': 'Next',
  'aptitude.previous': 'Previous',
  'aptitude.finish': 'Finish Test',
  'aptitude.results': 'Your Results',
  
  // Career Guide
  'career.title': 'Career Guide',
  'career.explore': 'Explore Careers',
  'career.salary': 'Salary Range',
  'career.skills': 'Required Skills',
  
  // Scholarships
  'scholarships.title': 'Scholarships',
  'scholarships.apply': 'Apply Now',
  'scholarships.deadline': 'Deadline',
  'scholarships.amount': 'Amount',
  
  // Resources
  'resources.title': 'Resources',
  'resources.videos': 'Videos',
  'resources.books': 'Books',
  'resources.websites': 'Websites',
  
  // Notifications
  'notifications.title': 'Notifications',
  'notifications.markRead': 'Mark as Read',
  'notifications.clear': 'Clear All',
};

// Hindi Translations (हिंदी)
const hi: Translations = {
  // Common
  'common.loading': 'लोड हो रहा है...',
  'common.search': 'खोजें',
  'common.cancel': 'रद्द करें',
  'common.ok': 'ठीक है',
  'common.yes': 'हाँ',
  'common.no': 'नहीं',
  'common.save': 'सहेजें',
  'common.delete': 'हटाएं',
  'common.edit': 'संपादित करें',
  'common.back': 'वापस',
  'common.next': 'अगला',
  'common.submit': 'जमा करें',
  'common.close': 'बंद करें',
  
  // Auth
  'auth.login': 'लॉगिन',
  'auth.signup': 'साइन अप',
  'auth.logout': 'लॉगआउट',
  'auth.email': 'ईमेल',
  'auth.password': 'पासवर्ड',
  'auth.confirmPassword': 'पासवर्ड की पुष्टि करें',
  'auth.fullName': 'पूरा नाम',
  'auth.phoneNumber': 'फोन नंबर',
  'auth.currentClass': 'वर्तमान कक्षा',
  'auth.forgotPassword': 'पासवर्ड भूल गए?',
  'auth.createAccount': 'खाता बनाएं',
  'auth.alreadyHaveAccount': 'पहले से खाता है?',
  'auth.dontHaveAccount': 'खाता नहीं है?',
  
  // Dashboard
  'dashboard.hello': 'नमस्ते',
  'dashboard.readyToExplore': 'अपने भविष्य का पता लगाने के लिए तैयार हैं?',
  'dashboard.aptitudeTest': 'योग्यता परीक्षण',
  'dashboard.discoverStrengths': 'अपनी ताकत खोजें',
  'dashboard.learningHub': 'शिक्षा केंद्र',
  'dashboard.personalizedLessons': 'व्यक्तिगत पाठ',
  'dashboard.quickActions': 'त्वरित कार्य',
  'dashboard.recommendedForYou': 'आपके लिए अनुशंसित',
  'dashboard.seeAll': 'सभी देखें',
  'dashboard.yourProgress': 'आपकी प्रगति',
  'dashboard.lessons': 'पाठ',
  'dashboard.average': 'औसत',
  'dashboard.streak': 'लगातार',
  
  // Colleges
  'colleges.title': 'नजदीकी सरकारी कॉलेज',
  'colleges.searchCollege': 'कॉलेज या कोर्स खोजें',
  'colleges.searchByCity': 'शहर से खोजें (बैंगलोर, मुंबई, दिल्ली)',
  'colleges.filters': 'फ़िल्टर',
  'colleges.nearby': 'नजदीकी',
  'colleges.collegeType': 'कॉलेज प्रकार:',
  'colleges.government': 'सरकारी',
  'colleges.private': 'निजी',
  'colleges.all': 'सभी',
  'colleges.found': 'कॉलेज मिले',
  'colleges.viewDetails': 'विवरण देखें',
  'colleges.noCollegesFound': 'कोई कॉलेज नहीं मिला',
  'colleges.tryDifferentLocation': 'कृपया दूसरा स्थान या कोर्स खोजें',
  'colleges.findingColleges': 'आपके पास कॉलेज खोज रहे हैं',
  'colleges.searchingBest': 'हम आपके क्षेत्र में सर्वश्रेष्ठ सरकारी कॉलेज खोज रहे हैं...',
  
  // Quick Actions
  'quickActions.colleges': 'कॉलेज',
  'quickActions.scholarships': 'छात्रवृत्ति',
  'quickActions.careerGuide': 'करियर गाइड',
  'quickActions.resources': 'संसाधन',
  
  // Learning Hub
  'learning.title': 'शिक्षा केंद्र',
  'learning.myLessons': 'मेरे पाठ',
  'learning.continue': 'सीखना जारी रखें',
  'learning.start': 'पाठ शुरू करें',
  'learning.completed': 'पूर्ण',
  'learning.inProgress': 'प्रगति में',
  
  // Aptitude Test
  'aptitude.title': 'योग्यता परीक्षण',
  'aptitude.start': 'परीक्षण शुरू करें',
  'aptitude.question': 'प्रश्न',
  'aptitude.next': 'अगला',
  'aptitude.previous': 'पिछला',
  'aptitude.finish': 'परीक्षण समाप्त करें',
  'aptitude.results': 'आपके परिणाम',
  
  // Career Guide
  'career.title': 'करियर गाइड',
  'career.explore': 'करियर खोजें',
  'career.salary': 'वेतन सीमा',
  'career.skills': 'आवश्यक कौशल',
  
  // Scholarships
  'scholarships.title': 'छात्रवृत्ति',
  'scholarships.apply': 'अभी आवेदन करें',
  'scholarships.deadline': 'अंतिम तिथि',
  'scholarships.amount': 'राशि',
  
  // Resources
  'resources.title': 'संसाधन',
  'resources.videos': 'वीडियो',
  'resources.books': 'पुस्तकें',
  'resources.websites': 'वेबसाइट',
  
  // Notifications
  'notifications.title': 'सूचनाएं',
  'notifications.markRead': 'पढ़ा हुआ चिह्नित करें',
  'notifications.clear': 'सभी साफ़ करें',
};

// Kannada Translations (ಕನ್ನಡ)
const kn: Translations = {
  // Common
  'common.loading': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
  'common.search': 'ಹುಡುಕಿ',
  'common.cancel': 'ರದ್ದುಮಾಡಿ',
  'common.ok': 'ಸರಿ',
  'common.yes': 'ಹೌದು',
  'common.no': 'ಇಲ್ಲ',
  'common.save': 'ಉಳಿಸಿ',
  'common.delete': 'ಅಳಿಸಿ',
  'common.edit': 'ಸಂಪಾದಿಸಿ',
  'common.back': 'ಹಿಂದೆ',
  'common.next': 'ಮುಂದೆ',
  'common.submit': 'ಸಲ್ಲಿಸಿ',
  'common.close': 'ಮುಚ್ಚಿ',
  
  // Auth
  'auth.login': 'ಲಾಗಿನ್',
  'auth.signup': 'ಸೈನ್ ಅಪ್',
  'auth.logout': 'ಲಾಗ್ಔಟ್',
  'auth.email': 'ಇಮೇಲ್',
  'auth.password': 'ಪಾಸ್ವರ್ಡ್',
  'auth.confirmPassword': 'ಪಾಸ್ವರ್ಡ್ ದೃಢೀಕರಿಸಿ',
  'auth.fullName': 'ಪೂರ್ಣ ಹೆಸರು',
  'auth.phoneNumber': 'ಫೋನ್ ಸಂಖ್ಯೆ',
  'auth.currentClass': 'ಪ್ರಸ್ತುತ ತರಗತಿ',
  'auth.forgotPassword': 'ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರುವಿರಾ?',
  'auth.createAccount': 'ಖಾತೆ ರಚಿಸಿ',
  'auth.alreadyHaveAccount': 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?',
  'auth.dontHaveAccount': 'ಖಾತೆ ಇಲ್ಲವೇ?',
  
  // Dashboard
  'dashboard.hello': 'ನಮಸ್ಕಾರ',
  'dashboard.readyToExplore': 'ನಿಮ್ಮ ಭವಿಷ್ಯವನ್ನು ಅನ್ವೇಷಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
  'dashboard.aptitudeTest': 'ಯೋಗ್ಯತಾ ಪರೀಕ್ಷೆ',
  'dashboard.discoverStrengths': 'ನಿಮ್ಮ ಸಾಮರ್ಥ್ಯಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ',
  'dashboard.learningHub': 'ಕಲಿಕಾ ಕೇಂದ್ರ',
  'dashboard.personalizedLessons': 'ವೈಯಕ್ತಿಕ ಪಾಠಗಳು',
  'dashboard.quickActions': 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು',
  'dashboard.recommendedForYou': 'ನಿಮಗಾಗಿ ಶಿಫಾರಸು',
  'dashboard.seeAll': 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ',
  'dashboard.yourProgress': 'ನಿಮ್ಮ ಪ್ರಗತಿ',
  'dashboard.lessons': 'ಪಾಠಗಳು',
  'dashboard.average': 'ಸರಾಸರಿ',
  'dashboard.streak': 'ಸತತ',
  
  // Colleges
  'colleges.title': 'ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಕಾಲೇಜುಗಳು',
  'colleges.searchCollege': 'ಕಾಲೇಜು ಅಥವಾ ಕೋರ್ಸ್ ಹುಡುಕಿ',
  'colleges.searchByCity': 'ನಗರದಿಂದ ಹುಡುಕಿ (ಬೆಂಗಳೂರು, ಮುಂಬೈ, ದೆಹಲಿ)',
  'colleges.filters': 'ಫಿಲ್ಟರ್‌ಗಳು',
  'colleges.nearby': 'ಹತ್ತಿರದ',
  'colleges.collegeType': 'ಕಾಲೇಜು ಪ್ರಕಾರ:',
  'colleges.government': 'ಸರ್ಕಾರಿ',
  'colleges.private': 'ಖಾಸಗಿ',
  'colleges.all': 'ಎಲ್ಲಾ',
  'colleges.found': 'ಕಾಲೇಜುಗಳು ಸಿಕ್ಕಿವೆ',
  'colleges.viewDetails': 'ವಿವರಗಳನ್ನು ನೋಡಿ',
  'colleges.noCollegesFound': 'ಯಾವುದೇ ಕಾಲೇಜುಗಳು ಸಿಗಲಿಲ್ಲ',
  'colleges.tryDifferentLocation': 'ದಯವಿಟ್ಟು ಬೇರೆ ಸ್ಥಳ ಅಥವಾ ಕೋರ್ಸ್ ಹುಡುಕಿ',
  'colleges.findingColleges': 'ನಿಮ್ಮ ಹತ್ತಿರ ಕಾಲೇಜುಗಳನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇವೆ',
  'colleges.searchingBest': 'ನಾವು ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಉತ್ತಮ ಸರ್ಕಾರಿ ಕಾಲೇಜುಗಳನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇವೆ...',
  
  // Quick Actions
  'quickActions.colleges': 'ಕಾಲೇಜುಗಳು',
  'quickActions.scholarships': 'ವಿದ್ಯಾರ್ಥಿವೇತನ',
  'quickActions.careerGuide': 'ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶಿ',
  'quickActions.resources': 'ಸಂಪನ್ಮೂಲಗಳು',
  
  // Learning Hub
  'learning.title': 'ಕಲಿಕಾ ಕೇಂದ್ರ',
  'learning.myLessons': 'ನನ್ನ ಪಾಠಗಳು',
  'learning.continue': 'ಕಲಿಕೆ ಮುಂದುವರಿಸಿ',
  'learning.start': 'ಪಾಠ ಪ್ರಾರಂಭಿಸಿ',
  'learning.completed': 'ಪೂರ್ಣಗೊಂಡಿದೆ',
  'learning.inProgress': 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
  
  // Aptitude Test
  'aptitude.title': 'ಯೋಗ್ಯತಾ ಪರೀಕ್ಷೆ',
  'aptitude.start': 'ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ',
  'aptitude.question': 'ಪ್ರಶ್ನೆ',
  'aptitude.next': 'ಮುಂದೆ',
  'aptitude.previous': 'ಹಿಂದೆ',
  'aptitude.finish': 'ಪರೀಕ್ಷೆ ಮುಗಿಸಿ',
  'aptitude.results': 'ನಿಮ್ಮ ಫಲಿತಾಂಶಗಳು',
  
  // Career Guide
  'career.title': 'ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶಿ',
  'career.explore': 'ವೃತ್ತಿಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
  'career.salary': 'ಸಂಬಳ ವ್ಯಾಪ್ತಿ',
  'career.skills': 'ಅಗತ್ಯ ಕೌಶಲ್ಯಗಳು',
  
  // Scholarships
  'scholarships.title': 'ವಿದ್ಯಾರ್ಥಿವೇತನ',
  'scholarships.apply': 'ಈಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
  'scholarships.deadline': 'ಅಂತಿಮ ದಿನಾಂಕ',
  'scholarships.amount': 'ಮೊತ್ತ',
  
  // Resources
  'resources.title': 'ಸಂಪನ್ಮೂಲಗಳು',
  'resources.videos': 'ವೀಡಿಯೊಗಳು',
  'resources.books': 'ಪುಸ್ತಕಗಳು',
  'resources.websites': 'ವೆಬ್‌ಸೈಟ್‌ಗಳು',
  
  // Notifications
  'notifications.title': 'ಅಧಿಸೂಚನೆಗಳು',
  'notifications.markRead': 'ಓದಿದ್ದು ಎಂದು ಗುರುತಿಸಿ',
  'notifications.clear': 'ಎಲ್ಲವನ್ನೂ ತೆರವುಗೊಳಿಸಿ',
};

const translations: Record<Language, Translations> = {
  en,
  hi,
  kn,
  ta: en, // Tamil - will add later
  te: en, // Telugu - will add later
};

class I18nService {
  private currentLanguage: Language = 'en';
  private listeners: Array<() => void> = [];

  async init() {
    try {
      const savedLanguage = await AsyncStorage.getItem('appLanguage');
      if (savedLanguage && this.isValidLanguage(savedLanguage)) {
        this.currentLanguage = savedLanguage as Language;
      }
    } catch (error) {
      console.error('Error loading language:', error);
    }
  }

  private isValidLanguage(lang: string): boolean {
    return ['en', 'hi', 'kn', 'ta', 'te'].includes(lang);
  }

  async setLanguage(language: Language) {
    this.currentLanguage = language;
    await AsyncStorage.setItem('appLanguage', language);
    this.notifyListeners();
  }

  getLanguage(): Language {
    return this.currentLanguage;
  }

  t(key: string): string {
    const translation = translations[this.currentLanguage][key];
    return translation || key;
  }

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener());
  }
}

export const i18n = new I18nService();
export default i18n;
