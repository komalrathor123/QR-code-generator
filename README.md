# QR Code Generator

A modern, responsive, beginner-friendly web application for generating QR codes from different data types such as URLs, plain text, email addresses, phone numbers, SMS, Wi-Fi credentials, locations, and contact cards.

## Project Overview

This project is designed as a polished portfolio-ready application for a Computer Science Engineering student. It combines a clean user interface, responsive layout, QR customization, local storage, history, favorites, and accessibility-friendly interactions in a single-page JavaScript app.

## Features

- Generate QR codes for:
  - Website URLs
  - Plain text
  - Email addresses
  - Phone numbers
  - SMS messages
  - Wi-Fi credentials
  - Google Maps locations
  - Contact information (vCard)
- Validation for empty input, URLs, emails, and phone numbers
- Styles for small, medium, and large QR sizes
- Foreground and background color customization
- Download as PNG or JPG
- Copy QR data to clipboard
- Copy QR image to clipboard when supported
- Print generated QR codes
- Clear button to reset the form and preview
- Loading spinner during generation
- Toast notifications for success and error states
- Dark mode and light mode toggle with local storage
- Persistent preferences and last entered content
- Recent history with search, delete, and re-download actions
- Accessibility labels, keyboard support, and responsive layout

## Screenshots

Add screenshots to the assets/screenshots folder and update the paths below when you are ready.

- Desktop view: assets/screenshots/desktop.png
- Mobile view: assets/screenshots/mobile.png

## Folder Structure

```text
QR-Code-Generator/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── logo.png
│   └── screenshots/
├── README.md
└── LICENSE
```

## Installation

1. Download or clone the project.
2. Open the project folder.
3. Launch index.html in a browser, or use a simple local server.

Example with Python:

```bash
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Usage

1. Choose a QR type from the dropdown.
2. Enter the required data.
3. Customize the size and colors.
4. Click Generate QR.
5. Use the action buttons to download, copy, or print the QR code.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- QRCode.js library

## File-by-File Explanation

- index.html: Defines the app structure, form elements, preview area, history panel, and footer.
- style.css: Handles the gradient theme, card layout, responsive design, animations, hover effects, and accessibility styling.
- script.js: Implements form handling, validation, QR generation, history, theme persistence, downloads, clipboard actions, and notifications.

## Function Explanation

- init(): Starts the app and loads saved settings.
- cacheElements(): Stores references to important DOM elements.
- bindEvents(): Attaches button and input listeners.
- buildPayload(): Creates the final QR payload based on the selected type.
- generateQr(): Validates the payload, shows loading, and creates the QR code.
- addToHistory(): Stores the newest generated QR data in recent history.
- renderHistory(): Displays search-filtered history items.
- savePreferences(): Persists selected theme, colors, size, and last input to local storage.
- loadPreferences(): Restores previously saved settings when the page reloads.
- downloadQr(): Downloads the QR as PNG or JPG.
- copyActiveData(): Copies the original payload to the clipboard.
- copyQrImage(): Copies the generated QR image to the clipboard when supported.
- printQr(): Opens a print-friendly window for the QR image.

## CSS Section Explanation

- Root variables: Manage theme colors and UI consistency.
- Layout and spacing: Uses Flexbox and Grid for a modern responsive structure.
- Cards and panels: Provide a polished dashboard look.
- Buttons and forms: Improve usability and visual clarity.
- Animations: Add smooth transitions for hover, loading, and toasts.
- Media queries: Ensure the app works on smaller screens.

## Application Flow

1. The user enters data and selects a QR type.
2. The app validates input and builds the appropriate payload.
3. The QR is generated using the QRCode.js library.
4. The result is displayed in the preview panel.
5. The app updates history and stores preferences locally.
6. The user can download, copy, print, or reuse the generated QR from history.

## GitHub Ready Details

### Repository Description

A responsive QR code generator built with HTML, CSS, and JavaScript for creating QR codes for URLs, text, emails, phones, Wi-Fi, locations, and contact cards.

### Repository Topics

- javascript
- html
- css
- qr-code
- web-development
- portfolio-project
- responsive-design

### Suggested Commit Messages

- Add responsive QR generator UI
- Implement QR generation and validation
- Add download, copy, and print features
- Add history, favorites, and local storage
- Polish styling and accessibility

## Future Enhancements

- Add batch QR generation for multiple entries
- Support social media profile links
- Add QR scanning support
- Support custom logos inside the QR code
- Add export to PDF
- Add drag-and-drop image upload
- Add QR code password protection concepts
- Add dark/light theme animation polish
- Add multi-language support
- Add analytics for popular QR types

## Testing Checklist

- Open the app in a browser
- Generate a URL QR code
- Generate a text QR code
- Validate invalid email input
- Download PNG and JPG files
- Copy data and image to clipboard
- Toggle dark mode
- Reload the page and confirm settings persist
- Search history and delete entries
- Print the QR code

## Deployment Guide (GitHub Pages)

1. Push the project to GitHub.
2. Open the repository settings.
3. Go to Pages.
4. Choose the main branch and root folder.
5. Save and wait for deployment.
6. Open the generated GitHub Pages URL.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Author

Your Name

## Resume Bullet Points

- Built a responsive QR Code Generator web app using HTML, CSS, and JavaScript.
- Implemented validation, custom colors, size controls, downloads, clipboard actions, and history features.
- Designed a modern, portfolio-ready UI with accessibility and responsive behavior.
- Integrated local storage to persist theme and user preferences.
- Created a complete frontend project suitable for GitHub Pages and portfolio presentation.

## Interview Questions

1. What is the purpose of the QR Code Generator project?
2. How does QRCode.js help in this project?
3. What is the difference between client-side validation and server-side validation?
4. Why is local storage useful in this project?
5. How did you implement accessibility in the UI?
6. What are the benefits of using semantic HTML?
7. How did you structure the JavaScript code for maintainability?
8. What is the purpose of toast notifications?
9. How did you handle errors during QR generation?
10. Why is responsive design important for web apps?
11. What is the role of CSS variables in this project?
12. How would you improve the project further?
13. What challenges did you face while implementing the history feature?
14. How do you make downloads work from a canvas element?
15. Why is a loading spinner useful for user experience?
16. What is the purpose of the clear button?
17. How does the app support keyboard accessibility?
18. How would you implement QR code scanning next?
19. What is the difference between PNG and JPG downloads?
20. How would you prepare this project for production deployment?

## Viva Questions and Answers

1. Q: What is a QR code? A: A QR code is a two-dimensional barcode that stores data such as text or URLs.
2. Q: Why use JavaScript in this project? A: JavaScript handles user interactions, validation, generation, and storage.
3. Q: What does local storage do here? A: It saves user preferences such as theme and last input across reloads.
4. Q: What is the purpose of the history feature? A: It lets users revisit recently generated QR codes.
5. Q: Why is accessibility important? A: It makes the application usable for keyboard and screen-reader users.
6. Q: How does the app validate URL input? A: It checks whether the entered value matches a valid URL pattern.
7. Q: What is the QRCode.js library used for? A: It creates the visual QR code image from text data.
8. Q: What is a toast notification? A: A small popup message that informs the user of a success or error.
9. Q: Why use CSS variables? A: They improve consistency and make theme switching easier.
10. Q: What is the advantage of using semantic HTML? A: It improves meaning, readability, and accessibility.

## License

MIT License
