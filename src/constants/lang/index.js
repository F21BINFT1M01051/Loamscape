import {I18nManager} from 'react-native';
import {getLocales} from 'react-native-localize';
import {appIds} from '../../utils/constants/DynamicAppKeys';
import DeviceInfo, {getBundleId} from 'react-native-device-info';

import ar from './ar';
import de from './de';
import en from './en';
import es from './es';
import fr from './fr';
import heb from './heb';
import ne from './ne';
import pr from './pr';
import ptBr from './ptBr';
import ru from './ru';
import sv from './sv';
import swa from './swa';
import tr from './tr';
import vi from './vi';
import zh from './zh';
import ger from './ger';
import tel from './tel';
import ta from './ta';
import am from './am';
import uk from './uk';

const arbicFile = () => {
  return ar;
};

// Simple localization implementation
class LocalizedStrings {
  constructor(languages) {
    this.languages = languages;
    this.currentLanguage = 'en'; // default language
  }

  setLanguage(languageKey) {
    if (this.languages[languageKey]) {
      this.currentLanguage = languageKey;
    }
  }

  getLanguage() {
    return this.currentLanguage;
  }

  // Proxy to access current language strings
  get currentStrings() {
    return this.languages[this.currentLanguage] || this.languages['en'];
  }
}

// Create strings object with all language data
const localizedStrings = new LocalizedStrings({
  en: en,
  ar: arbicFile(),
  es: es,
  de: de,
  fr: fr,
  tr: tr,
  zh: zh,
  ru: ru,
  ptBr: ptBr,
  sv: sv,
  pr: pr,
  vi: vi,
  ne: ne,
  swa: swa,
  he: heb,
  ger: ger,
  tel: tel,
  ta: ta,
  am: am,
  uk,
});

// Create a proxy to make strings accessible like the original LocalizedStrings
const strings = new Proxy(localizedStrings, {
  get(target, prop) {
    // If the property exists on the LocalizedStrings instance, return it
    if (prop in target) {
      return target[prop];
    }
    // Otherwise, try to get it from the current language strings
    if (target.currentStrings && prop in target.currentStrings) {
      return target.currentStrings[prop];
    }
    // Fallback to English if not found
    if (target.languages['en'] && prop in target.languages['en']) {
      return target.languages['en'][prop];
    }
    // Return undefined if not found anywhere
    return undefined;
  }
});

// Add language switching functionality
export const changeLaguage = languageKey => {
  strings.setLanguage(languageKey);
};

export default strings;
