// Prevent double loading
if (window.keyboardSwitcherLoaded) {
  console.log('Keyboard Switcher already loaded, skipping...');
} else {
  window.keyboardSwitcherLoaded = true;

  // Keyboard layout definitions
  const LAYOUTS = {
    'en': {
      name: 'English',
      charSet: /[a-zA-Z]/,
      keys: {
        // Row 1
        '`': '`', '~': '~',
        '1': '1', '!': '!',
        '2': '2', '@': '@',
        '3': '3', '#': '#',
        '4': '4', '$': '$',
        '5': '5', '%': '%',
        '6': '6', '^': '^',
        '7': '7', '&': '&',
        '8': '8', '*': '*',
        '9': '9', '(': '(',
        '0': '0', ')': ')',
        '-': '-', '_': '_',
        '=': '=', '+': '+',
        // Row 2 (QWERTY)
        'q': 'q', 'Q': 'Q',
        'w': 'w', 'W': 'W',
        'e': 'e', 'E': 'E',
        'r': 'r', 'R': 'R',
        't': 't', 'T': 'T',
        'y': 'y', 'Y': 'Y',
        'u': 'u', 'U': 'U',
        'i': 'i', 'I': 'I',
        'o': 'o', 'O': 'O',
        'p': 'p', 'P': 'P',
        '[': '[', '{': '{',
        ']': ']', '}': '}',
        '\\': '\\', '|': '|',
        // Row 3 (ASDF)
        'a': 'a', 'A': 'A',
        's': 's', 'S': 'S',
        'd': 'd', 'D': 'D',
        'f': 'f', 'F': 'F',
        'g': 'g', 'G': 'G',
        'h': 'h', 'H': 'H',
        'j': 'j', 'J': 'J',
        'k': 'k', 'K': 'K',
        'l': 'l', 'L': 'L',
        ';': ';', ':': ':',
        "'": "'", '"': '"',
        // Row 4 (ZXCV)
        'z': 'z', 'Z': 'Z',
        'x': 'x', 'X': 'X',
        'c': 'c', 'C': 'C',
        'v': 'v', 'V': 'V',
        'b': 'b', 'B': 'B',
        'n': 'n', 'N': 'N',
        'm': 'm', 'M': 'M',
        ',': ',', '<': '<',
        '.': '.', '>': '>',
        '/': '/', '?': '?'
      }
    },
    'he': {
      name: 'עברית',
      charSet: /[\u0590-\u05FF]/,
      keys: {
        // Row 1
        ';': '`', '~': '~',
        '1': '1', '!': '!',
        '2': '2', '@': '@',
        '3': '3', '#': '#',
        '4': '4', '$': '$',
        '5': '5', '%': '%',
        '6': '6', '^': '^',
        '7': '7', '&': '&',
        '8': '8', '*': '*',
        '9': '9', ')': '(',
        '0': '0', '(': ')',
        '-': '-', '_': '_',
        '=': '=', '+': '+',
        // Row 2
        '/': 'q', 'Q': 'Q',
        "'": 'w', 'W': 'W',
        'ק': 'e', 'E': 'E',
        'ר': 'r', 'R': 'R',
        'א': 't', 'T': 'T',
        'ט': 'y', 'Y': 'Y',
        'ו': 'u', 'U': 'U',
        'ן': 'i', 'I': 'I',
        'ם': 'o', 'O': 'O',
        'פ': 'p', 'P': 'P',
        ']': '[', '}': '{',
        '[': ']', '{': '}',
        '\\': '\\', '|': '|',
        // Row 3
        'ש': 'a', 'A': 'A',
        'ד': 's', 'S': 'S',
        'ג': 'd', 'D': 'D',
        'כ': 'f', 'F': 'F',
        'ע': 'g', 'G': 'G',
        'י': 'h', 'H': 'H',
        'ח': 'j', 'J': 'J',
        'ל': 'k', 'K': 'K',
        'ך': 'l', 'L': 'L',
        'ף': ';', ':': ':',
        ',': "'", '"': '"',
        // Row 4
        'ז': 'z', 'Z': 'Z',
        'ס': 'x', 'X': 'X',
        'ב': 'c', 'C': 'C',
        'ה': 'v', 'V': 'V',
        'נ': 'b', 'B': 'B',
        'מ': 'n', 'N': 'N',
        'צ': 'm', 'M': 'M',
        'ת': ',', '<': '<',
        'ץ': '.', '>': '>',
        '.': '/', '?': '?'
      }
    },
    'ru': {
      name: 'Русский',
      charSet: /[\u0400-\u04FF]/,
      keys: {
        // Row 1
        'ё': '`', 'Ё': '~',
        '1': '1', '!': '!',
        '2': '2', '"': '@',
        '3': '3', '№': '#',
        '4': '4', ';': '$',
        '5': '5', '%': '%',
        '6': '6', ':': '^',
        '7': '7', '?': '&',
        '8': '8', '*': '*',
        '9': '9', '(': '(',
        '0': '0', ')': ')',
        '-': '-', '_': '_',
        '=': '=', '+': '+',
        // Row 2 (ЙЦУКЕН)
        'й': 'q', 'Й': 'Q',
        'ц': 'w', 'Ц': 'W',
        'у': 'e', 'У': 'E',
        'к': 'r', 'К': 'R',
        'е': 't', 'Е': 'T',
        'н': 'y', 'Н': 'Y',
        'г': 'u', 'Г': 'U',
        'ш': 'i', 'Ш': 'I',
        'щ': 'o', 'Щ': 'O',
        'з': 'p', 'З': 'P',
        'х': '[', 'Х': '{',
        'ъ': ']', 'Ъ': '}',
        '\\': '\\', '/': '|',
        // Row 3 (ФЫВАПРОЛДЖ)
        'ф': 'a', 'Ф': 'A',
        'ы': 's', 'Ы': 'S',
        'в': 'd', 'В': 'D',
        'а': 'f', 'А': 'F',
        'п': 'g', 'П': 'G',
        'р': 'h', 'Р': 'H',
        'о': 'j', 'О': 'J',
        'л': 'k', 'Л': 'K',
        'д': 'l', 'Д': 'L',
        'ж': ';', 'Ж': ':',
        'э': "'", 'Э': '"',
        // Row 4 (ЯЧСМИТЬБЮ)
        'я': 'z', 'Я': 'Z',
        'ч': 'x', 'Ч': 'X',
        'с': 'c', 'С': 'C',
        'м': 'v', 'М': 'V',
        'и': 'b', 'И': 'B',
        'т': 'n', 'Т': 'N',
        'ь': 'm', 'Ь': 'M',
        'б': ',', 'Б': '<',
        'ю': '.', 'Ю': '>',
        '.': '/', ',': '?'
      }
    },
    'ar': {
      name: 'العربية',
      charSet: /[\u0600-\u06FF]/,
      keys: {
        // Row 1
        'ذ': '`', 'ّ': '~',
        '1': '1', '!': '!',
        '2': '2', '@': '@',
        '3': '3', '#': '#',
        '4': '4', '$': '$',
        '5': '5', '٪': '%',
        '6': '6', '^': '^',
        '7': '7', '&': '&',
        '8': '8', '*': '*',
        '9': '9', ')': '(',
        '0': '0', '(': ')',
        '-': '-', '_': '_',
        '=': '=', '+': '+',
        // Row 2
        'ض': 'q', 'َ': 'Q',
        'ص': 'w', 'ً': 'W',
        'ث': 'e', 'ُ': 'E',
        'ق': 'r', 'ٌ': 'R',
        'ف': 't', 'لإ': 'T',
        'غ': 'y', 'إ': 'Y',
        'ع': 'u', "'": 'U',
        'ه': 'i', '÷': 'I',
        'خ': 'o', '×': 'O',
        'ح': 'p', '؛': 'P',
        'ج': '[', '<': '{',
        'د': ']', '>': '}',
        '\\': '\\', '|': '|',
        // Row 3
        'ش': 'a', 'ِ': 'A',
        'س': 's', 'ٍ': 'S',
        'ي': 'd', ']': 'D',
        'ب': 'f', '[': 'F',
        'ل': 'g', 'لأ': 'G',
        'ا': 'h', 'أ': 'H',
        'ت': 'j', 'ـ': 'J',
        'ن': 'k', '،': 'K',
        'م': 'l', '/': 'L',
        'ك': ';', ':': ':',
        'ط': "'", '"': '"',
        // Row 4
        'ئ': 'z', '~': 'Z',
        'ء': 'x', 'ْ': 'X',
        'ؤ': 'c', '}': 'C',
        'ر': 'v', '{': 'V',
        'لا': 'b', 'لآ': 'B',
        'ى': 'n', 'آ': 'N',
        'ة': 'm', "'": 'M',
        'و': ',', ',': '<',
        'ز': '.', '.': '>',
        'ظ': '/', '؟': '?'
      }
    },
    'es': {
      name: 'Español',
      charSet: /[a-záéíóúñü]/i,
      keys: {
        // Row 1
        'º': '`', 'ª': '~',
        '1': '1', '!': '!',
        '2': '2', '"': '@',
        '3': '3', '·': '#',
        '4': '4', '$': '$',
        '5': '5', '%': '%',
        '6': '6', '&': '^',
        '7': '7', '/': '&',
        '8': '8', '(': '*',
        '9': '9', ')': '(',
        '0': '0', '=': ')',
        "'": '-', '?': '_',
        '¡': '=', '¿': '+',
        // Row 2
        'q': 'q', 'Q': 'Q',
        'w': 'w', 'W': 'W',
        'e': 'e', 'E': 'E',
        'r': 'r', 'R': 'R',
        't': 't', 'T': 'T',
        'y': 'y', 'Y': 'Y',
        'u': 'u', 'U': 'U',
        'i': 'i', 'I': 'I',
        'o': 'o', 'O': 'O',
        'p': 'p', 'P': 'P',
        '`': '[', '^': '{',
        '+': ']', '*': '}',
        'ç': '\\', 'Ç': '|',
        // Row 3
        'a': 'a', 'A': 'A',
        's': 's', 'S': 'S',
        'd': 'd', 'D': 'D',
        'f': 'f', 'F': 'F',
        'g': 'g', 'G': 'G',
        'h': 'h', 'H': 'H',
        'j': 'j', 'J': 'J',
        'k': 'k', 'K': 'K',
        'l': 'l', 'L': 'L',
        'ñ': ';', 'Ñ': ':',
        '´': "'", '¨': '"',
        // Row 4
        'z': 'z', 'Z': 'Z',
        'x': 'x', 'X': 'X',
        'c': 'c', 'C': 'C',
        'v': 'v', 'V': 'V',
        'b': 'b', 'B': 'B',
        'n': 'n', 'N': 'N',
        'm': 'm', 'M': 'M',
        ',': ',', ';': '<',
        '.': '.', ':': '>',
        '-': '/', '_': '?'
      }
    },
    'fr': {
      name: 'Français',
      charSet: /[a-zàâäéèêëïîôùûüÿæœç]/i,
      keys: {
        // Row 1
        '²': '`', '³': '~',
        '&': '1', '1': '!',
        'é': '2', '2': '@',
        '"': '3', '3': '#',
        "'": '4', '4': '$',
        '(': '5', '5': '%',
        '-': '6', '6': '^',
        'è': '7', '7': '&',
        '_': '8', '8': '*',
        'ç': '9', '9': '(',
        'à': '0', '0': ')',
        ')': '-', '°': '_',
        '=': '=', '+': '+',
        // Row 2 (AZERTY)
        'a': 'q', 'A': 'Q',
        'z': 'w', 'Z': 'W',
        'e': 'e', 'E': 'E',
        'r': 'r', 'R': 'R',
        't': 't', 'T': 'T',
        'y': 'y', 'Y': 'Y',
        'u': 'u', 'U': 'U',
        'i': 'i', 'I': 'I',
        'o': 'o', 'O': 'O',
        'p': 'p', 'P': 'P',
        '^': '[', '¨': '{',
        '$': ']', '£': '}',
        '*': '\\', 'µ': '|',
        // Row 3 (QSDF)
        'q': 'a', 'Q': 'A',
        's': 's', 'S': 'S',
        'd': 'd', 'D': 'D',
        'f': 'f', 'F': 'F',
        'g': 'g', 'G': 'G',
        'h': 'h', 'H': 'H',
        'j': 'j', 'J': 'J',
        'k': 'k', 'K': 'K',
        'l': 'l', 'L': 'L',
        'm': ';', 'M': ':',
        'ù': "'", '%': '"',
        // Row 4 (WXCV)
        'w': 'z', 'W': 'Z',
        'x': 'x', 'X': 'X',
        'c': 'c', 'C': 'C',
        'v': 'v', 'V': 'V',
        'b': 'b', 'B': 'B',
        'n': 'n', 'N': 'N',
        ',': 'm', '?': 'M',
        ';': ',', '.': '<',
        ':': '.', '/': '>',
        '!': '/', '§': '?'
      }
    }
  };

  // Helper function to invert an object (swap keys and values)
  function invertObject(obj) {
    const inverted = {};
    for (const [key, value] of Object.entries(obj)) {
      inverted[value] = key;
    }
    return inverted;
  }

  // Get mapping from source layout to target layout
  function getMapping(sourceLayout, targetLayout) {
    const sourceKeys = LAYOUTS[sourceLayout].keys;
    const targetKeys = LAYOUTS[targetLayout].keys;

    // Invert target to get physical key → character
    const targetPhysical = invertObject(targetKeys);

    // Build mapping: source char → physical key → target char
    const mapping = {};
    for (const [sourceChar, physicalKey] of Object.entries(sourceKeys)) {
      const targetChar = targetPhysical[physicalKey];
      if (targetChar) {
        mapping[sourceChar] = targetChar;
      }
    }

    return mapping;
  }

  // Apply character mapping to text
  function applyMapping(text, mapping) {
    return text.split('').map(char => mapping[char] || char).join('');
  }

  // Detect which layout the text is in
  function detectLayout(text, enabledLayouts) {
    const scores = {};

    for (const layoutCode of enabledLayouts) {
      const layout = LAYOUTS[layoutCode];
      const matches = text.match(new RegExp(layout.charSet, 'g')) || [];
      scores[layoutCode] = matches.length;
    }

    // Return layout with highest character count
    return Object.keys(scores).reduce((a, b) =>
      scores[a] > scores[b] ? a : b
    );
  }

  // Main text switching function (async to load settings)
  async function switchText(text) {
    console.log('Original text:', text);

    // Load settings
    const result = await chrome.storage.sync.get(['enabledLayouts', 'layoutMemory', 'caseControl']);
    const enabledLayouts = result.enabledLayouts || ['en', 'he'];
    const layoutMemory = result.layoutMemory || {};
    const caseControl = result.caseControl || 'preserve';

    // Detect current layout
    const sourceLayout = detectLayout(text, enabledLayouts);
    console.log('Detected source layout:', sourceLayout, LAYOUTS[sourceLayout].name);

    // Determine target layout (memory or next in cycle)
    let targetLayout = layoutMemory[sourceLayout];
    if (!targetLayout || !enabledLayouts.includes(targetLayout)) {
      // No memory or invalid, use next in cycle
      const currentIndex = enabledLayouts.indexOf(sourceLayout);
      const nextIndex = (currentIndex + 1) % enabledLayouts.length;
      targetLayout = enabledLayouts[nextIndex];
    }

    console.log('Target layout:', targetLayout, LAYOUTS[targetLayout].name);

    // Convert text
    const mapping = getMapping(sourceLayout, targetLayout);
    let converted = applyMapping(text, mapping);

    // Apply case transformation based on setting
    if (caseControl === 'lowercase') {
      converted = converted.toLowerCase();
    } else if (caseControl === 'uppercase') {
      converted = converted.toUpperCase();
    }
    // If caseControl === 'preserve', do nothing (keep as-is)

    console.log('Converted text:', converted);

    // Update memory
    const updatedMemory = { ...layoutMemory, [sourceLayout]: targetLayout };
    await chrome.storage.sync.set({ layoutMemory: updatedMemory });

    return {
      text: converted,
      direction: `${LAYOUTS[sourceLayout].name} → ${LAYOUTS[targetLayout].name}`
    };
  }

  function replaceSelectedText(newText) {
    const activeElement = document.activeElement;

    console.log('Active element:', activeElement?.tagName);

    if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA')) {
      const start = activeElement.selectionStart;
      const end = activeElement.selectionEnd;
      const value = activeElement.value;

      console.log('Replacing in input/textarea, selection:', start, '-', end);

      activeElement.value = value.substring(0, start) + newText + value.substring(end);
      activeElement.selectionStart = activeElement.selectionEnd = start + newText.length;

      activeElement.dispatchEvent(new Event('input', { bubbles: true }));
      activeElement.focus();
      return true;
    }

    if (activeElement && activeElement.isContentEditable) {
      console.log('Replacing in contenteditable');
      document.execCommand('insertText', false, newText);
      return true;
    }

    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      console.log('Replacing in regular selection');
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(document.createTextNode(newText));
      return true;
    }

    console.log('Could not replace text - no suitable element found');
    return false;
  }

  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('Message received:', request);

    if (request.action === "switchKeyboard") {
      let selectedText = window.getSelection().toString();

      const activeElement = document.activeElement;

      if (!selectedText && activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA')) {
        const start = activeElement.selectionStart;
        const end = activeElement.selectionEnd;
        selectedText = activeElement.value.substring(start, end);
      }

      console.log('Selected text:', selectedText);

      if (selectedText) {
        // Use async/await for switchText
        switchText(selectedText).then(result => {
          const success = replaceSelectedText(result.text);

          if (success) {
            console.log('Successfully replaced text');

            // Copy converted text to clipboard
            navigator.clipboard.writeText(result.text).then(() => {
              console.log('Copied to clipboard:', result.text);
              chrome.runtime.sendMessage({
                action: "showNotification",
                message: `Switched: ${result.direction} (copied to clipboard)`
              }).catch(err => console.log('Notification error (OK):', err.message));
            }).catch(err => {
              console.log('Clipboard copy failed:', err.message);
              // Show notification without clipboard mention if copy fails
              chrome.runtime.sendMessage({
                action: "showNotification",
                message: `Switched: ${result.direction}`
              }).catch(err => console.log('Notification error (OK):', err.message));
            });
          }
        }).catch(err => {
          console.error('Error switching text:', err);
        });
      } else {
        console.log('No text selected');
        chrome.runtime.sendMessage({
          action: "showNotification",
          message: "No text selected"
        }).catch(err => console.log('Notification error (OK):', err.message));
      }

      sendResponse({ success: true });
    }

    return true;
  });

  console.log('Keyboard Switcher content script loaded on:', window.location.href);
}
