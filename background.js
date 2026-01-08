// Listen for the keyboard shortcut
chrome.commands.onCommand.addListener(async (command) => {
  console.log('Command received:', command);
  
  if (command === "switch-keyboard") {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab) {
        console.error('No active tab found');
        return;
      }
      
      // Check if we can inject scripts on this page
      if (tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
        console.log('Cannot run on Chrome internal pages');
        chrome.notifications.create({
          type: 'basic',
          iconUrl: 'icons/icon48.png',
          title: 'Keyboard Switcher',
          message: 'Cannot run on Chrome internal pages',
          priority: 0
        });
        return;
      }
      
      console.log('Sending message to tab:', tab.id);
      
      // Try to send message
      try {
        await chrome.tabs.sendMessage(tab.id, { action: "switchKeyboard" });
      } catch (err) {
        // If content script is not loaded, inject it first
        console.log('Content script not loaded, injecting...');
        
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js']
        });
        
        // Wait a bit for the script to load
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Try again
        await chrome.tabs.sendMessage(tab.id, { action: "switchKeyboard" });
      }
      
    } catch (err) {
      console.error('Error:', err);
    }
  }
});

// Listen for notification requests from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Background received message:', request);
  
  if (request.action === "showNotification") {
    chrome.storage.sync.get(['showNotifications'], (result) => {
      if (result.showNotifications !== false) {
        chrome.notifications.create({
          type: 'basic',
          iconUrl: 'icons/icon48.png',
          title: 'Keyboard Switcher',
          message: request.message,
          priority: 0
        }, (notificationId) => {
          console.log('Notification created:', notificationId);
        });
      }
    });
    
    sendResponse({ success: true });
    return true;
  }
});

// Initialize default settings on install
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    chrome.storage.sync.set({
      showNotifications: true,
      enabledLayouts: ['en', 'he'],
      layoutMemory: {},
      caseControl: 'preserve'
    }, () => {
      console.log('Default settings initialized');
    });
  }
});

console.log('Keyboard Switcher background script loaded');
