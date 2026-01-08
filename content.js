// Prevent double loading
if (window.keyboardSwitcherLoaded) {
  console.log('Keyboard Switcher already loaded, skipping...');
} else {
  window.keyboardSwitcherLoaded = true;

  // Keyboard layout mappings
  const EN_TO_HE = {
    'q': '/', 'w': "'", 'e': 'ק', 'r': 'ר', 't': 'א', 'y': 'ט', 'u': 'ו', 'i': 'ן', 'o': 'ם', 'p': 'פ',
    'a': 'ש', 's': 'ד', 'd': 'ג', 'f': 'כ', 'g': 'ע', 'h': 'י', 'j': 'ח', 'k': 'ל', 'l': 'ך', ';': 'ף', "'": ',',
    'z': 'ז', 'x': 'ס', 'c': 'ב', 'v': 'ה', 'b': 'נ', 'n': 'מ', 'm': 'צ', ',': 'ת', '.': 'ץ', '/': '.',
    'Q': 'Q', 'W': 'W', 'E': 'E', 'R': 'R', 'T': 'T', 'Y': 'Y', 'U': 'U', 'I': 'I', 'O': 'O', 'P': 'P',
    'A': 'A', 'S': 'S', 'D': 'D', 'F': 'F', 'G': 'G', 'H': 'H', 'J': 'J', 'K': 'K', 'L': 'L',
    'Z': 'Z', 'X': 'X', 'C': 'C', 'V': 'V', 'B': 'B', 'N': 'N', 'M': 'M'
  };

  const HE_TO_EN = Object.fromEntries(
    Object.entries(EN_TO_HE).map(([key, value]) => [value, key])
  );

  function switchText(text) {
    console.log('Original text:', text);
    
    const hebrewChars = text.match(/[\u0590-\u05FF]/g) || [];
    const isHebrew = hebrewChars.length > text.length / 3;
    
    console.log('Hebrew chars detected:', hebrewChars.length, 'isHebrew:', isHebrew);
    
    const map = isHebrew ? HE_TO_EN : EN_TO_HE;
    const direction = isHebrew ? 'Hebrew → English' : 'English → Hebrew';
    
    const switched = text.split('').map(char => map[char] || char).join('');
    console.log('Switched text:', switched);
    
    return {
      text: switched,
      direction: direction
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
        const result = switchText(selectedText);
        const success = replaceSelectedText(result.text);
        
        if (success) {
          console.log('Successfully replaced text');
          chrome.runtime.sendMessage({
            action: "showNotification",
            message: `Switched: ${result.direction}`
          }).catch(err => console.log('Notification error (OK):', err.message));
        }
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
