const LAYOUT_NAMES = {
  'en': 'English',
  'he': 'Hebrew',
  'ru': 'Russian',
  'ar': 'Arabic',
  'es': 'Spanish',
  'fr': 'French'
};

// Load saved settings
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.sync.get(['showNotifications', 'enabledLayouts', 'caseControl'], (result) => {
    // Load notification preference
    document.getElementById('showNotifications').checked =
      result.showNotifications !== false; // Default to true

    // Load case control preference
    const caseControl = result.caseControl || 'preserve';
    const caseRadio = document.getElementById(`case${caseControl.charAt(0).toUpperCase() + caseControl.slice(1)}`);
    if (caseRadio) {
      caseRadio.checked = true;
    }

    // Load enabled layouts
    const enabledLayouts = result.enabledLayouts || ['en', 'he'];

    // Check the enabled layouts
    enabledLayouts.forEach(layoutCode => {
      const checkbox = document.getElementById(`layout-${layoutCode}`);
      if (checkbox) {
        checkbox.checked = true;
      }
    });

    // Reorder the list to match the saved order
    const layoutList = document.getElementById('layoutList');
    const items = Array.from(layoutList.children);

    // Sort items based on enabledLayouts order
    items.sort((a, b) => {
      const aLayout = a.dataset.layout;
      const bLayout = b.dataset.layout;
      const aIndex = enabledLayouts.indexOf(aLayout);
      const bIndex = enabledLayouts.indexOf(bLayout);

      // Enabled layouts come first, in order
      if (aIndex !== -1 && bIndex !== -1) {
        return aIndex - bIndex;
      }
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      return 0;
    });

    // Re-append in new order
    items.forEach(item => layoutList.appendChild(item));

    updateCyclePreview();
  });

  // Setup event listeners
  setupLayoutCheckboxes();
  setupMoveButtons();
});

// Setup checkbox event listeners
function setupLayoutCheckboxes() {
  const checkboxes = document.querySelectorAll('.layout-item input[type="checkbox"]');
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', handleLayoutChange);
  });
}

// Setup move button event listeners
function setupMoveButtons() {
  const moveUpButtons = document.querySelectorAll('.move-up');
  const moveDownButtons = document.querySelectorAll('.move-down');

  moveUpButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const listItem = e.target.closest('.layout-item');
      const previousItem = listItem.previousElementSibling;
      if (previousItem) {
        listItem.parentNode.insertBefore(listItem, previousItem);
        saveLayoutOrder();
        updateCyclePreview();
      }
    });
  });

  moveDownButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const listItem = e.target.closest('.layout-item');
      const nextItem = listItem.nextElementSibling;
      if (nextItem) {
        listItem.parentNode.insertBefore(nextItem, listItem);
        saveLayoutOrder();
        updateCyclePreview();
      }
    });
  });
}

// Handle layout checkbox change
function handleLayoutChange() {
  const enabledLayouts = getEnabledLayouts();

  // Validate minimum 2 layouts
  if (enabledLayouts.length < 2) {
    showStatus('Please select at least 2 layouts', 'error');
    // Revert the change
    this.checked = true;
    return;
  }

  saveLayoutOrder();
  updateCyclePreview();
  showStatus('הגדרות נשמרו בהצלחה!', 'success');
}

// Get currently enabled layouts in order
function getEnabledLayouts() {
  const layoutList = document.getElementById('layoutList');
  const items = Array.from(layoutList.children);
  const enabled = [];

  items.forEach(item => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    if (checkbox && checkbox.checked) {
      enabled.push(item.dataset.layout);
    }
  });

  return enabled;
}

// Save the current layout order
function saveLayoutOrder() {
  const enabledLayouts = getEnabledLayouts();

  chrome.storage.sync.set({
    enabledLayouts: enabledLayouts
  }, () => {
    console.log('Enabled layouts saved:', enabledLayouts);
  });
}

// Update the cycle preview display
function updateCyclePreview() {
  const enabledLayouts = getEnabledLayouts();
  const previewText = document.getElementById('previewText');

  if (enabledLayouts.length < 2) {
    previewText.textContent = 'Select at least 2 layouts';
    previewText.style.color = '#999';
    return;
  }

  // Create cycle visualization
  const layoutNames = enabledLayouts.map(code => LAYOUT_NAMES[code]);
  const cycleText = layoutNames.join(' → ') + ' → ' + layoutNames[0];

  previewText.textContent = cycleText;
  previewText.style.color = '#2196f3';
}

// Save case control settings
document.querySelectorAll('input[name="caseControl"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    chrome.storage.sync.set({
      caseControl: e.target.value
    }, () => {
      showStatus('הגדרות נשמרו בהצלחה!', 'success');
    });
  });
});

// Save notification settings
document.getElementById('showNotifications').addEventListener('change', (e) => {
  chrome.storage.sync.set({
    showNotifications: e.target.checked
  }, () => {
    showStatus('הגדרות נשמרו בהצלחה!', 'success');
  });
});

// Open shortcuts page
document.getElementById('openShortcuts').addEventListener('click', () => {
  chrome.tabs.create({ url: 'chrome://extensions/shortcuts' });
});

// Show status message
function showStatus(message, type = 'success') {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = `status ${type} show`;

  setTimeout(() => {
    status.classList.remove('show');
  }, 3000);
}
