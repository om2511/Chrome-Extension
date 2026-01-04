// popup.js - Handles popup interactions and data management

document.addEventListener('DOMContentLoaded', function() {
    const autofillBtn = document.getElementById('autofillBtn');
    const saveDataBtn = document.getElementById('saveData');
    const statusDiv = document.getElementById('status');
    
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const skillsInput = document.getElementById('skills');

    // Load saved data when popup opens
    loadSavedData();

    // Save data to Chrome storage
    saveDataBtn.addEventListener('click', function() {
        const userData = {
            fullName: fullNameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            skills: skillsInput.value.trim()
        };

        // Validate required fields
        if (!userData.fullName || !userData.email) {
            showStatus('Please fill in at least your name and email', 'error');
            return;
        }

        // Save to Chrome storage
        chrome.storage.sync.set({ userFormData: userData }, function() {
            if (chrome.runtime.lastError) {
                showStatus('Error saving data', 'error');
            } else {
                showStatus('Data saved successfully!', 'success');
            }
        });
    });

    // Autofill button click handler
    autofillBtn.addEventListener('click', function() {
        // Get the current active tab
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            if (tabs[0]) {
                // Get saved user data
                chrome.storage.sync.get(['userFormData'], function(result) {
                    if (result.userFormData) {
                        // Send message to content script to fill the form
                        chrome.tabs.sendMessage(tabs[0].id, {
                            action: 'autofill',
                            data: result.userFormData
                        }, function(response) {
                            if (chrome.runtime.lastError) {
                                showStatus('Error: Make sure you are on a webpage with a form', 'error');
                            } else if (response && response.success) {
                                showStatus(`Form filled! Found ${response.fieldsFound} fields`, 'success');
                            } else {
                                showStatus('No form fields detected on this page', 'warning');
                            }
                        });
                    } else {
                        showStatus('Please save your data first', 'warning');
                    }
                });
            }
        });
    });

    // Load saved data from Chrome storage
    function loadSavedData() {
        chrome.storage.sync.get(['userFormData'], function(result) {
            if (result.userFormData) {
                const data = result.userFormData;
                fullNameInput.value = data.fullName || '';
                emailInput.value = data.email || '';
                phoneInput.value = data.phone || '';
                skillsInput.value = data.skills || '';
            }
        });
    }

    // Show status messages
    function showStatus(message, type) {
        statusDiv.textContent = message;
        statusDiv.className = `status-message ${type}`;
        
        // Clear message after 3 seconds
        setTimeout(() => {
            statusDiv.textContent = '';
            statusDiv.className = 'status-message';
        }, 3000);
    }

    // Auto-resize textarea
    skillsInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = this.scrollHeight + 'px';
    });
});