# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Chrome Manifest V3 extension that switches keyboard layouts for selected text. The extension supports 6 keyboard layouts (English, Hebrew, Russian, Arabic, Spanish, French) with configurable cycling and smart memory. It solves the common problem of typing in the wrong keyboard layout by automatically detecting the source layout and converting to the appropriate target layout.

## Architecture

### Core Components

**background.js** (Service Worker)
- Listens for keyboard shortcut commands (`switch-keyboard`)
- Handles tab querying and content script injection
- Manages notification display based on user preferences
- Injects content script dynamically if not already loaded on the page

**content.js** (Content Script)
- Defines LAYOUTS object with 6 keyboard layouts (en, he, ru, ar, es, fr)
- Each layout contains: name, charSet (regex for detection), keys (character→physical key mapping)
- Detects source layout by analyzing character sets in selected text
- Uses cross-layout mapping via physical key positions (enables direct conversion between any layout pair)
- Implements smart memory: remembers last target layout for each source layout
- Handles text replacement in three contexts:
  - Input/textarea elements (using selectionStart/selectionEnd)
  - ContentEditable elements (using document.execCommand)
  - Regular text selections (using window.getSelection and Range API)
- Prevents double-loading with `window.keyboardSwitcherLoaded` flag
- Key functions:
  - `invertObject()` - Swaps keys and values in mapping objects
  - `getMapping(source, target)` - Generates character mapping between any two layouts
  - `applyMapping(text, mapping)` - Applies character-by-character conversion
  - `detectLayout(text, enabledLayouts)` - Identifies source layout by character frequency
  - `switchText(text)` - Async main function that orchestrates the conversion process

**options.html / options.js**
- Settings page for layout configuration and preferences
- Layout selection: checkboxes for all 6 supported layouts
- Reordering UI: up/down arrow buttons to change cycle order
- Cycle preview: visual display of the layout cycle (e.g., "English → Hebrew → Russian → English")
- Validation: ensures minimum 2 layouts are selected
- Case control: radio buttons to choose case behavior (preserve/lowercase/uppercase)
- Notification toggle: enable/disable conversion notifications
- Uses chrome.storage.sync for persistent settings (enabledLayouts, layoutMemory, showNotifications, caseControl)
- Provides UI to open Chrome's keyboard shortcuts settings page

### Key Workflows

1. **Text Switching Flow with Smart Memory:**
   - User presses keyboard shortcut (default: Ctrl+Shift+K)
   - background.js receives command and sends message to content script
   - content.js extracts selected text
   - Loads user's enabledLayouts and layoutMemory from chrome.storage.sync
   - Detects source layout using character frequency analysis across all enabled layouts
   - Determines target layout:
     - Check layoutMemory[sourceLayout] for remembered target
     - If no memory or invalid, use next layout in enabledLayouts cycle
   - Generates character mapping between source and target using physical key positions
   - Applies mapping to convert text
   - Applies case transformation based on user's caseControl setting:
     - 'preserve': Keep original case (default)
     - 'lowercase': Convert all to lowercase
     - 'uppercase': Convert all to UPPERCASE
   - Replaces text in the page
   - Copies converted text to clipboard using navigator.clipboard.writeText()
   - Updates layoutMemory with source→target mapping
   - Sends notification to background.js with conversion direction (includes "copied to clipboard" message)

2. **Layout Detection:**
   - For each enabled layout, counts characters matching its charSet regex
   - Returns layout with highest character count as source layout
   - Examples:
     - English: /[a-zA-Z]/
     - Hebrew: /[\u0590-\u05FF]/
     - Russian: /[\u0400-\u04FF]/
     - Arabic: /[\u0600-\u06FF]/
     - Spanish: /[a-záéíóúñü]/i
     - French: /[a-zàâäéèêëïîôùûüÿæœç]/i

3. **Smart Memory System:**
   - layoutMemory is an object: { 'en': 'he', 'he': 'ru', 'ru': 'en' }
   - Each conversion updates the source→target mapping
   - Example with [English, Hebrew, Russian]:
     - First conversion: English text → no memory → next in cycle (Hebrew) → save en→he
     - Later: English text → memory says Hebrew → convert to Hebrew
     - User converts Hebrew text → no memory → next in cycle (Russian) → save he→ru
     - Now English always goes to Hebrew, Hebrew always goes to Russian (until changed)

4. **Dynamic Script Injection:**
   - If content script not loaded when shortcut pressed, background.js injects it
   - Waits 100ms for script initialization
   - Retries message sending after injection

## Storage Schema (chrome.storage.sync)

The extension stores the following settings:
```javascript
{
  enabledLayouts: ['en', 'he', 'ru'],  // Ordered list of enabled layouts
  layoutMemory: {                       // Smart memory for conversions
    'en': 'he',
    'he': 'ru',
    'ru': 'en'
  },
  showNotifications: true,              // Show/hide conversion notifications
  caseControl: 'preserve'               // Case behavior: 'preserve', 'lowercase', or 'uppercase'
}
```

## Loading the Extension

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right)
3. Click "Load unpacked"
4. Select the `/home/david/projects/keyboard-switcher-chrome` directory

## Testing

Manual testing approach:
1. Load extension in Chrome (reload if already loaded to get version 1.1)
2. Open options page to configure layouts
3. Test layout configuration:
   - Try selecting different layout combinations
   - Verify minimum 2 layouts validation works
   - Test reordering with up/down arrows
   - Confirm cycle preview updates correctly
   - Test case control options (preserve/lowercase/uppercase)
4. Test text conversion on web pages:
   - Navigate to any web page
   - Select text in different element types
   - Press Ctrl+Shift+K (or Command+Shift+K on Mac)
   - Verify correct layout detection and conversion
5. Test case control:
   - Set to "Preserve case" - convert "HeLLo" should preserve mixed case
   - Set to "Convert to lowercase" - convert "HeLLo" should become all lowercase
   - Set to "Convert to UPPERCASE" - convert "hello" should become all uppercase
   - Verify converted text in clipboard respects case setting
6. Test smart memory:
   - Convert English→Hebrew, then English→Hebrew again (should remember)
   - Convert Hebrew→Russian, then English→Hebrew (should still go to Hebrew)
   - Verify layoutMemory in chrome.storage.sync updates correctly
7. Test all layout pairs:
   - English ↔ Hebrew
   - English ↔ Russian
   - English ↔ Arabic
   - English ↔ Spanish
   - English ↔ French
   - And cross-pairs (Hebrew→Russian, etc.)

Test edge cases:
- Chrome internal pages (chrome://) - should show error notification
- Pages where content script isn't initially loaded
- Different element types (input, textarea, contentEditable, regular text)
- Mixed-language text (should detect dominant layout)
- Empty selections
- Very long text blocks

## Keyboard Layout Mapping

The extension uses a physical-key-based mapping system that enables direct conversion between any pair of layouts:

**Supported Layouts:**
- English (QWERTY)
- Hebrew (עברית)
- Russian (ЙЦУКЕН - JCUKEN)
- Arabic (العربية)
- Spanish (Español - QWERTY with special characters)
- French (Français - AZERTY)

**How Mapping Works:**
1. Each layout defines what character appears on each physical key position
2. To convert from Layout A → Layout B:
   - Look up which physical key the character is on in Layout A
   - Get the character on that same physical key in Layout B
   - This enables direct conversion without going through English as an intermediate

**Example:**
- Hebrew '/' is on physical key 'q'
- Russian 'й' is on physical key 'q'
- Therefore '/' → 'й' when converting Hebrew→Russian

**Storage:**
The LAYOUTS object in content.js contains all mappings. Each layout has:
- `name`: Display name
- `charSet`: Regular expression to detect characters
- `keys`: Object mapping each character to its physical key position
