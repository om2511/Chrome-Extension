// content.js - Handles form detection and autofilling on web pages

(function() {
    'use strict';

    // Field selectors for different types of form fields
    const FIELD_SELECTORS = {
        fullName: [
            'input[name*="name"]:not([name*="username"]):not([name*="company"])',
            'input[id*="name"]:not([id*="username"]):not([id*="company"])',
            'input[placeholder*="name"]:not([placeholder*="username"]):not([placeholder*="company"])',
            'input[name*="fullname"]',
            'input[id*="fullname"]',
            'input[name*="full_name"]',
            'input[id*="full_name"]',
            'input[name*="applicant_name"]',
            'input[id*="applicant_name"]'
        ],
        email: [
            'input[type="email"]',
            'input[name*="email"]',
            'input[id*="email"]',
            'input[placeholder*="email"]'
        ],
        phone: [
            'input[type="tel"]',
            'input[name*="phone"]',
            'input[id*="phone"]',
            'input[name*="mobile"]',
            'input[id*="mobile"]',
            'input[placeholder*="phone"]',
            'input[placeholder*="mobile"]',
            'input[name*="contact"]',
            'input[id*="contact"]'
        ],
        skills: [
            'textarea[name*="skill"]',
            'textarea[id*="skill"]',
            'textarea[placeholder*="skill"]',
            'textarea[name*="experience"]',
            'textarea[id*="experience"]',
            'textarea[placeholder*="experience"]',
            'textarea[name*="qualification"]',
            'textarea[id*="qualification"]',
            'textarea[name*="background"]',
            'textarea[id*="background"]',
            'textarea[name*="summary"]',
            'textarea[id*="summary"]',
            'textarea[name*="bio"]',
            'textarea[id*="bio"]',
            'input[name*="skill"]:not([type="checkbox"]):not([type="radio"])',
            'input[id*="skill"]:not([type="checkbox"]):not([type="radio"])',
            'input[name*="experience"]:not([type="checkbox"]):not([type="radio"])',
            'input[id*="experience"]:not([type="checkbox"]):not([type="radio"])'
        ]
    };

    // Listen for messages from popup
    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
        if (request.action === 'autofill') {
            const result = autofillForm(request.data);
            sendResponse({ success: true, fieldsFound: result.fieldsFound });
        }
    });

    // Main autofill function
    function autofillForm(userData) {
        let fieldsFound = 0;

        try {
            // Find and fill full name field
            const nameField = findField(FIELD_SELECTORS.fullName);
            if (nameField && userData.fullName) {
                fillField(nameField, userData.fullName);
                fieldsFound++;
            }

            // Find and fill email field
            const emailField = findField(FIELD_SELECTORS.email);
            if (emailField && userData.email) {
                fillField(emailField, userData.email);
                fieldsFound++;
            }

            // Find and fill phone field
            const phoneField = findField(FIELD_SELECTORS.phone);
            if (phoneField && userData.phone) {
                fillField(phoneField, userData.phone);
                fieldsFound++;
            }

            // Find and fill skills/experience field
            const skillsField = findField(FIELD_SELECTORS.skills);
            if (skillsField && userData.skills) {
                fillField(skillsField, userData.skills);
                fieldsFound++;
            }

            // Highlight filled fields briefly
            highlightFilledFields();

        } catch (error) {
            console.error('Autofill error:', error);
        }

        return { fieldsFound };
    }

    // Find the first matching field from an array of selectors
    function findField(selectors) {
        for (const selector of selectors) {
            const elements = document.querySelectorAll(selector);
            for (const element of elements) {
                // Check if the field is visible and not disabled
                if (isFieldUsable(element)) {
                    return element;
                }
            }
        }
        return null;
    }

    // Check if a field is usable (visible and not disabled)
    function isFieldUsable(element) {
        const style = window.getComputedStyle(element);
        return (
            element.offsetParent !== null && // element is visible
            style.display !== 'none' &&
            style.visibility !== 'hidden' &&
            !element.disabled &&
            !element.readOnly &&
            element.type !== 'hidden'
        );
    }

    // Fill a field with data and trigger appropriate events
    function fillField(field, value) {
        // Set the value
        field.value = value;

        // Trigger events that frameworks and validation might listen for
        const events = ['input', 'change', 'keyup', 'blur'];
        events.forEach(eventType => {
            const event = new Event(eventType, { bubbles: true, cancelable: true });
            field.dispatchEvent(event);
        });

        // For React and other frameworks that might use custom setters
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
            window.HTMLInputElement.prototype, "value"
        )?.set;
        const nativeTextAreaValueSetter = Object.getOwnPropertyDescriptor(
            window.HTMLTextAreaElement.prototype, "value"
        )?.set;

        if (field.tagName === 'INPUT' && nativeInputValueSetter) {
            nativeInputValueSetter.call(field, value);
        } else if (field.tagName === 'TEXTAREA' && nativeTextAreaValueSetter) {
            nativeTextAreaValueSetter.call(field, value);
        }

        // Trigger a React-style change event
        field.dispatchEvent(new Event('input', { bubbles: true }));
    }

    // Highlight filled fields temporarily
    function highlightFilledFields() {
        const allFields = document.querySelectorAll('input, textarea');
        const filledFields = Array.from(allFields).filter(field => 
            field.value && field.style.outline !== '2px solid #4CAF50'
        );

        filledFields.forEach(field => {
            const originalOutline = field.style.outline;
            field.style.outline = '2px solid #4CAF50';
            field.style.transition = 'outline 0.3s ease';

            // Remove highlight after 2 seconds
            setTimeout(() => {
                field.style.outline = originalOutline;
            }, 2000);
        });
    }

    // Debug function to log detected form fields
    function debugFormFields() {
        console.log('Job Autofill Extension - Detected form fields:');
        Object.entries(FIELD_SELECTORS).forEach(([fieldType, selectors]) => {
            const field = findField(selectors);
            console.log(`${fieldType}:`, field ? field.outerHTML.substring(0, 100) + '...' : 'Not found');
        });
    }

    // Add debug function to window for testing
    window.debugJobAutofill = debugFormFields;

})();