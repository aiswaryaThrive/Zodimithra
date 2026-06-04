import json
import os

locales_dir = 'src/locales'
en_path = os.path.join(locales_dir, 'en.json')

with open(en_path, 'r', encoding='utf-8') as f:
    en_data = json.load(f)

profile_keys = en_data.get('profile', {})

for file in os.listdir(locales_dir):
    if file.endswith('.json'):
        path = os.path.join(locales_dir, file)
        with open(path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        missing = []
        for key in profile_keys:
            if key not in data.get('profile', {}):
                missing.append(key)
        
        print(f"{file}: missing {missing}")
