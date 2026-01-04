# Job Application Autofill Chrome Extension

A Chrome extension that automatically fills common job application form fields with one click, saving time and effort during the job application process.

## 🚀 Features

- **One-Click Autofill**: Fill multiple form fields instantly
- **Smart Field Detection**: Automatically detects name, email, phone, and skills fields
- **Data Storage**: Securely stores your information using Chrome's storage API
- **Context Menu Integration**: Right-click on form fields to autofill
- **Visual Feedback**: Highlights filled fields for confirmation
- **Framework Compatible**: Works with React, Vue, Angular, and vanilla HTML forms

## 📋 Supported Fields

The extension can automatically detect and fill:

- **Full Name**: Various name field variations
- **Email Address**: Email input fields
- **Phone Number**: Phone/mobile number fields  
- **Skills/Experience**: Text areas for skills, experience, qualifications, etc.

## 🔧 Installation

### Method 1: Load Unpacked Extension (Development)

1. **Download or Clone** this repository to your local machine

2. **Open Chrome** and navigate to `chrome://extensions/`

3. **Enable Developer Mode** by clicking the toggle in the top right corner

4. **Click "Load unpacked"** and select the folder containing the extension files

5. **Pin the Extension** (optional): Click the puzzle piece icon in Chrome's toolbar and pin the "Job Application Autofill" extension for easy access

### Method 2: Install from Chrome Web Store (Not Available Yet)

*This extension is currently in development and not yet published to the Chrome Web Store.*

## 📖 How to Use

### Initial Setup

1. **Click the extension icon** in your Chrome toolbar
2. **Fill in your information** in the popup form:
   - Enter your full name
   - Add your email address
   - Include your phone number
   - Write your skills and experience
3. **Click "Save Data"** to store your information

### Using the Autofill Feature

1. **Navigate to any job application form** on the web
2. **Click the extension icon** or use the context menu
3. **Click "Autofill Form"** button
4. **Watch as the form fields are automatically filled**
5. **Review and adjust** any fields as needed before submitting

### Alternative Methods

- **Right-click method**: Right-click on any form field and select "Autofill this form"
- **Keyboard shortcut**: The extension supports quick access through the extensions menu

## 🔧 Technical Details

### File Structure

```
chrome-extension/
├── manifest.json          # Extension configuration (Manifest V3)
├── popup.html            # Extension popup interface
├── popup.css             # Popup styling
├── popup.js              # Popup functionality and storage
├── content.js            # Form detection and autofill logic
├── background.js         # Service worker for background tasks
└── README.md            # This documentation file
```

### Technology Stack

- **JavaScript (ES6+)**: Core functionality
- **Chrome Extensions API**: Manifest V3
- **Chrome Storage API**: Data persistence
- **DOM Manipulation**: Form field detection and filling
- **CSS3**: Modern styling and animations

### Browser Compatibility

- **Chrome**: Version 88+ (Manifest V3 support)
- **Edge**: Version 88+ (Chromium-based)
- **Other Chromium browsers**: Should work with recent versions

## 🔍 Troubleshooting

### Extension Not Working?

1. **Check if the extension is enabled** in `chrome://extensions/`
2. **Refresh the page** you're trying to use it on
3. **Make sure you've saved your data** in the extension popup
4. **Check browser console** for any error messages

### No Fields Detected?

1. **Try different field selectors**: Some forms use custom field names
2. **Check if fields are visible**: Hidden fields won't be detected
3. **Manually inspect the form**: Use browser dev tools to check field attributes
4. **Report the issue**: Some forms may need additional selector support

### Data Not Saving?

1. **Check Chrome storage permissions**: Ensure the extension has proper permissions
2. **Try refreshing the extension**: Disable and re-enable in Chrome settings
3. **Clear extension data**: Reset and re-enter your information

## 🛠️ Development

### Setting Up for Development

1. Clone the repository:
```bash
git clone [repository-url]
cd chrome-extension
```

2. Load the extension in Chrome developer mode
3. Make changes to the code
4. Reload the extension in `chrome://extensions/` after changes

### Debugging

- **Popup debugging**: Right-click on extension popup → "Inspect"
- **Content script debugging**: Use browser developer tools on the target page
- **Background script debugging**: Go to `chrome://extensions/` → Click "service worker"

### Adding New Field Types

To support additional form fields, modify the `FIELD_SELECTORS` object in `content.js`:

```javascript
const FIELD_SELECTORS = {
    newFieldType: [
        'input[name*="fieldname"]',
        'input[id*="fieldname"]',
        // Add more selectors as needed
    ]
};
```

## 🔒 Privacy & Security

- **Local Storage Only**: All data is stored locally in your Chrome browser
- **No External Servers**: No data is sent to external servers
- **Minimal Permissions**: Extension only requests necessary permissions
- **No Tracking**: Extension does not track user behavior or collect analytics

## 📝 License

This project is created as part of an assignment for Zobsai (Zobsai.com).

## 🤝 Contributing

This is an assignment project, but suggestions for improvements are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues or questions related to this extension:

- Check the troubleshooting section above
- Open an issue in the repository
- Contact the developer through the provided channels

## 🔮 Future Enhancements

Potential features for future versions:

- **Multiple Profiles**: Support for different sets of information
- **Custom Field Mapping**: User-defined field selectors
- **Form Templates**: Pre-configured settings for popular job sites
- **Data Import/Export**: Backup and restore functionality
- **Advanced Field Detection**: AI-powered field recognition

---

**Created as part of the Zobsai Chrome Extension Developer Assignment**