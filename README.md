# Love Gift Interactive Web Page

A sweet, interactive web page created as a love gift for your girlfriend. Features clickable message reveals, photo gallery, love counter, music player, and a relationship quiz.

## Features

- 💖 **Clickable Message Reveals**: Click on hearts to reveal sweet messages
- 📸 **Photo Gallery/Slideshow**: Browse through your memories together
- ⏱️ **Love Counter**: Displays exactly how long you've been together
- 🎶 **Music Player**: Play a special playlist of songs
- 💘 **Relationship Quiz**: Test how well she knows you both
- 🌌 **Retro/Space Theme**: Blue, silver, and midnight purple colors with starry background and water wave effects

## Customization

### 1. Update Your Relationship Start Date
In `script.js`, find the `startDate` variable and change it to your actual start date:
```javascript
const startDate = new Date(2023, 5, 15); // Year, Month (0-11), Day
// Example: For March 10, 2024: new Date(2024, 2, 10)
```

### 2. Add Your Photos
Replace the placeholder images in the gallery section of `index.html`:
```html
<img src="your-photo1.jpg" alt="Memory 1">
<img src="your-photo2.jpg" alt="Memory 2">
<!-- etc. -->
```

### 3. Customize Messages
In the `#messages` section of `index.html`, edit the `data-message` attributes:
```html
<div class="message-card" data-message="Your custom message here">
```

### 4. Update the Playlist
In `script.js`, modify the `playlist` array with actual song files or URLs:
```javascript
const playlist = [
    { title: "Song Title", file: "path/to/your/song.mp3" },
    // Add more songs
];
```

### 5. Customize Quiz Questions
In `script.js`, edit the `quizQuestions` array with your own questions and answers:
```javascript
const quizQuestions = [
    {
        question: "Your question here?",
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correct: 2 // Index of correct answer (0-based)
    }
    // Add more questions
];
```

### 6. Adjust Colors/Theme
Modify the CSS variables in `:root` in `style.css`:
```css
:root {
    --primary-color: #0ff;      /* cyan */
    --secondary-color: #c0c0c0; /* silver */
    --accent-color: #4b0082;    /* midnight purple */
    --bg-color: #0a0a1a;        /* dark background */
}
```

## How to Use

1. Save all files in the same folder
2. Open `index.html` in any web browser (Chrome, Firefox, Safari, etc.)
3. Enjoy the interactive experience!
4. To share with your girlfriend, you can:
   - Send her the folder as a ZIP file
   - Host it on a free service like GitHub Pages or Netlify
   - Open it on your device and show her directly

## Notes

- The music player uses example URLs - replace them with actual audio files or links to songs she loves
- For best results, use high-quality photos of your memories together
- The page works offline once loaded (except for external music links)
- Responsive design works on mobile and desktop

## Created with ❤️

This gift was made with love using HTML, CSS, and JavaScript. Every element is customizable to make it uniquely special for your relationship.

Happy gifting! 🎁