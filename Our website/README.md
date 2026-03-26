# Romantic Single-Page Website ❤️

A beautiful, emotional, and minimal single-page website to showcase your love story.

## Features

- **Sticky Navigation Bar** with smooth scrolling
- **Dynamic Background Transitions** based on active section
- **Full-screen Home Section** with New York City background
- **Interactive Photo Galleries** with smooth transitions
- **Video Links Section** for shared memories
- **Realistic Flower Bloom Animation** with romantic note
- **Fully Responsive** design for all devices

## Folder Structure

```
images/
├── backgrounds/
│   └── nyc.jpg          # New York City background image
├── together/
│   ├── childhood-hug.jpg # Childhood hugging photo
│   ├── photo1.jpg       # Together photos (add more as needed)
│   ├── photo2.jpg
│   ├── photo3.jpg
│   └── photo4.jpg
├── your-name/
│   ├── photo1.jpg       # Your individual photos
│   ├── photo2.jpg
│   ├── photo3.jpg
│   └── photo4.jpg
├── her-name/
│   ├── photo1.jpg       # Her individual photos
│   ├── photo2.jpg
│   ├── photo3.jpg
│   └── photo4.jpg
└── videos/
    ├── thumb1.jpg       # Video thumbnails
    ├── thumb2.jpg
    └── thumb3.jpg
```

## Setup Instructions

1. **Replace Placeholder Names**: 
   - In `index.html`, replace `[Your Name]` and `[Her Name]` with actual names

2. **Add Your Images**:
   - Add a New York City background image to `images/backgrounds/nyc.jpg`
   - Add your childhood hugging photo to `images/together/childhood-hug.jpg`
   - Add your together photos to `images/together/` (photo1.jpg, photo2.jpg, etc.)
   - Add your individual photos to `images/your-name/`
   - Add her individual photos to `images/her-name/`
   - Add video thumbnails to `images/videos/`

3. **Update Video Links** (optional):
   - In `script.js`, modify the video link click handler to open your actual videos
   - Update the `data-video` attributes in `index.html` with your video file paths

4. **Open the Website**:
   - Simply open `index.html` in your web browser
   - Or use a local server for better performance

## Customization

- **Colors**: Edit CSS variables in `styles.css` (`:root` section)
- **Gallery Speed**: Change the auto-scroll interval in `script.js` (currently 5000ms)
- **Animations**: Modify animation durations in `styles.css`

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge).

Enjoy your romantic website! ❤️
