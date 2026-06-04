import json
import os

locales_dir = 'src/locales'

translations = {
    'ml': {
        'rateUs': 'ഞങ്ങളെ റേറ്റുചെയ്യുക',
        'followUs': 'ഞങ്ങളെ പിന്തുടരുക',
        'notification': 'അറിയിപ്പുകൾ',
        'fontSize': 'ഫോണ്ട് സൈസ്',
        'medium': 'മീഡിയം'
    },
    'hi': {
        'rateUs': 'हमें रेट करें',
        'followUs': 'हमें फॉलो करें',
        'notification': 'अधिसूचना',
        'fontSize': 'फ़ॉन्ट आकार',
        'medium': 'मध्यम'
    },
    'ta': {
        'rateUs': 'எங்களை மதிப்பிடவும்',
        'followUs': 'எங்களைப் பின்தொடரவும்',
        'notification': 'அறிவிப்பு',
        'fontSize': 'எழுத்துரு அளவு',
        'medium': 'நடுத்தரம்'
    },
    'te': {
        'rateUs': 'మమ్మల్ని రేట్ చేయండి',
        'followUs': 'మమ్మల్ని అనుసరించండి',
        'notification': 'నోటిఫికేషన్',
        'fontSize': 'ఫాంట్ పరిమాణం',
        'medium': 'మధ్యస్థం'
    },
    'gu': {
        'rateUs': 'અમને રેટ કરો',
        'followUs': 'અમને અનુસરો',
        'notification': 'સૂચના',
        'fontSize': 'ફોન્ટ કદ',
        'medium': 'મધ્યમ'
    },
    'bn': {
        'rateUs': 'আমাদের রেট দিন',
        'followUs': 'আমাদের অনুসরণ করুন',
        'notification': 'বিজ্ঞপ্তি',
        'fontSize': 'ফন্ট সাইজ',
        'medium': 'মাঝারি'
    }
}

en_translations = {
    'rateUs': 'Rate us',
    'followUs': 'Follow us',
    'notification': 'Notification',
    'fontSize': 'Font Size',
    'medium': 'Medium'
}

for lang in os.listdir(locales_dir):
    if not lang.endswith('.json'): continue
    lang_code = lang.replace('.json', '')
    if lang_code == 'en': continue

    path = os.path.join(locales_dir, lang)
    with open(path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    if 'profile' not in data:
        data['profile'] = {}
        
    for k, v in en_translations.items():
        if lang_code in translations and k in translations[lang_code]:
            data['profile'][k] = translations[lang_code][k]
        else:
            data['profile'][k] = v

    with open(path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=4)
        
print("Locales patched successfully.")
