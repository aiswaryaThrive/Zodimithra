
import json
import os

locales_dir = '/home/fayiz/Documents/zodimithra/src/locales'
languages = ['bn', 'en', 'gu', 'hi', 'ml', 'ta', 'te']

results = {}

for lang in languages:
    file_path = os.path.join(locales_dir, f'{lang}.json')
    try:
        with open(file_path, 'r') as f:
            data = json.load(f)
            tools_page = data.get('tools', {}).get('toolsPage', {})
            results[lang] = {
                'subtitle': tools_page.get('subtitle'),
                'promo': tools_page.get('promo', {}),
                'tabs': tools_page.get('tabs', {}),
                'tools': tools_page.get('tools', {})
            }
    except Exception as e:
        results[lang] = str(e)

# Check for missing keys compared to English
en_keys = {
    'tabs': list(results['en']['tabs'].keys()),
    'tools': list(results['en']['tools'].keys())
}

comparison = []
for lang in languages:
    if lang == 'en': continue
    if isinstance(results[lang], str):
        comparison.append(f"{lang}: Error {results[lang]}")
        continue
    
    missing_tabs = [k for k in en_keys['tabs'] if k not in results[lang]['tabs']]
    missing_tools = [k for k in en_keys['tools'] if k not in results[lang]['tools']]
    
    if missing_tabs or missing_tools:
        comparison.append(f"{lang}: Missing tabs: {missing_tabs}, Missing tools: {missing_tools}")
    else:
        comparison.append(f"{lang}: All keys present")

print("\n".join(comparison))
