// Load saved settings
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.sync.get(['showNotifications'], (result) => {
    document.getElementById('showNotifications').checked = 
      result.showNotifications !== false; // Default to true
  });
});

// Save settings
document.getElementById('showNotifications').addEventListener('change', (e) => {
  chrome.storage.sync.set({
    showNotifications: e.target.checked
  }, () => {
    showStatus('ההגדרות נשמרו בהצלחה!');
  });
});

// Open shortcuts page
document.getElementById('openShortcuts').addEventListener('click', () => {
  chrome.tabs.create({ url: 'chrome://extensions/shortcuts' });
});

// Show status message
function showStatus(message) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = 'status success show';
  
  setTimeout(() => {
    status.classList.remove('show');
  }, 3000);
}

