// background.js - Service worker for Chrome Extension

// Extension installation/update handler
chrome.runtime.onInstalled.addListener(function(details) {
    if (details.reason === 'install') {
        console.log('Job Application Autofill Extension installed');
        
        // Set default user data structure
        chrome.storage.sync.set({
            userFormData: {
                fullName: '',
                email: '',
                phone: '',
                skills: ''
            }
        });
        
        // Open the popup to let user set up their data
        chrome.tabs.create({
            url: chrome.runtime.getURL('popup.html')
        });
        
    } else if (details.reason === 'update') {
        console.log('Job Application Autofill Extension updated to version', chrome.runtime.getManifest().version);
    }
});

// Handle extension icon click (optional additional functionality)
chrome.action.onClicked.addListener(function(tab) {
    // This would only trigger if no popup is defined
    // Since we have a popup, this won't normally execute
    console.log('Extension icon clicked for tab:', tab.url);
});

// Listen for messages from content scripts or popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'getTabInfo') {
        // Return current tab information
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            sendResponse({ 
                url: tabs[0]?.url || '', 
                title: tabs[0]?.title || '' 
            });
        });
        return true; // Keep message channel open for async response
    }
    
    if (request.action === 'logEvent') {
        // Log events for analytics (if needed)
        console.log('Extension Event:', request.event, request.data);
    }
});

// Handle storage changes (optional monitoring)
chrome.storage.onChanged.addListener(function(changes, namespace) {
    if (changes.userFormData) {
        console.log('User form data updated:', changes.userFormData.newValue);
    }
});

// Context menu integration (optional feature)
chrome.runtime.onInstalled.addListener(function() {
    chrome.contextMenus.create({
        id: "autofillForm",
        title: "Autofill this form",
        contexts: ["editable"],
        documentUrlPatterns: ["http://*/*", "https://*/*"]
    });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener(function(info, tab) {
    if (info.menuItemId === "autofillForm") {
        // Get saved data and send to content script
        chrome.storage.sync.get(['userFormData'], function(result) {
            if (result.userFormData) {
                chrome.tabs.sendMessage(tab.id, {
                    action: 'autofill',
                    data: result.userFormData
                });
            }
        });
    }
});

// Keep service worker alive (important for Manifest V3)
chrome.runtime.onConnect.addListener(function(port) {
    console.log('Connection established');
});

// Handle errors
chrome.runtime.onStartup.addListener(function() {
    console.log('Job Application Autofill Extension started');
});