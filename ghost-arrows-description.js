(() => {
  'use strict';

  const pickerRow = document.getElementById('arrows-description-language');
  const picker = document.getElementById('arrows-language');
  const label = pickerRow.querySelector('label');
  const short = document.getElementById('arrows-short');
  const details = document.getElementById('arrows-details');
  const summary = details.querySelector('summary');
  const full = document.getElementById('arrows-full');

  function findLocale(value, descriptions) {
    if (!value) return undefined;
    const code = value.toLowerCase();
    const codes = Object.keys(descriptions);
    const preferred = codes.find(locale => locale.toLowerCase() === code);
    if (preferred) return preferred;

    const base = code.split('-')[0];
    if (base === 'zh') return /hant|(?:^|-)(?:tw|hk|mo)(?:-|$)/.test(code) ? 'zh-TW' : 'zh-CN';
    if (base === 'he' || base === 'iw') return 'iw-IL';
    if (base === 'no' || base === 'nb' || base === 'nn') return 'no-NO';
    if (base === 'tl') return 'fil';
    if (base === 'in') return 'id';
    return codes.find(locale => locale.split('-')[0] === base);
  }

  function descriptionNodes(text) {
    const [intro, ...sections] = text.split('\n\n');
    const content = document.createDocumentFragment();
    const introduction = document.createElement('p');
    introduction.textContent = intro;
    content.append(introduction);

    for (const section of sections) {
      const [heading, ...lines] = section.split('\n');
      const title = document.createElement('h3');
      title.textContent = heading;
      content.append(title);
      if (lines[0].startsWith('• ')) {
        const list = document.createElement('ul');
        for (const item of lines) {
          const li = document.createElement('li');
          li.textContent = item.slice(2);
          list.append(li);
        }
        content.append(list);
      } else {
        const paragraph = document.createElement('p');
        paragraph.textContent = lines.join('\n');
        content.append(paragraph);
      }
    }
    return content;
  }

  function updateDescription(descriptions) {
    const code = picker.value;
    const entry = descriptions[code];
    const lang = { 'iw-IL': 'he-IL', 'no-NO': 'nb-NO' }[code] || code;
    const dir = code === 'ar' || code === 'iw-IL' ? 'rtl' : 'ltr';

    for (const element of [pickerRow, short, details]) {
      element.lang = lang;
      element.dir = dir;
    }
    label.textContent = entry.languageLabel;
    short.textContent = entry.short;
    summary.textContent = entry.aboutLabel;
    full.replaceChildren(descriptionNodes(entry.full));
  }

  async function addTranslations() {
    const response = await fetch('translations/ghost-arrows-descriptions.json');
    if (!response.ok) return;
    const descriptions = await response.json();
    for (const [code, entry] of Object.entries(descriptions)) {
      const option = new Option(entry.name, code);
      option.lang = { 'iw-IL': 'he-IL', 'no-NO': 'nb-NO' }[code] || code;
      picker.add(option);
    }

    const url = new URL(location.href);
    const requested = findLocale(url.searchParams.get('lang'), descriptions);
    const detected = navigator.languages.map(code => findLocale(code, descriptions)).find(Boolean);
    picker.value = requested || detected || 'en-US';
    updateDescription(descriptions);
    pickerRow.hidden = false;

    picker.addEventListener('change', () => {
      updateDescription(descriptions);
      const current = new URL(location.href);
      current.searchParams.set('lang', picker.value);
      history.replaceState(history.state, '', current);
    });
  }

  addTranslations().catch(error => console.warn('Could not load game descriptions', error));
})();
