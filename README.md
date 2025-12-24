# A Wish for 2026 ✨

A contemplative, wisdom-based web experience for the new year. Choose three words that speak to your soul and receive personalized reflections, profound wisdom, and a poetic wish for 2026.

## Features

### Interactive Word Selection
- Choose 3 words from 15 options: freedom, love, truth, peace, awareness, clarity, presence, silence, compassion, wonder, beauty, courage, wisdom, transformation, light
- Beautiful animated selection with visual feedback
- Disabled state when 3 words are selected

### Gamified Experience (Spotify Wrapped Style)
- **Slide 1**: Personal reflection based on your chosen words
- **Slide 2**: Random wisdom quote from spiritual teachers
- **Slide 3**: Personalized poetic wish for 2026
- Smooth auto-progression with contemplative timing (4-5 seconds per slide)

### 100 Wisdom Quotes
Quotes from:
- J. Krishnamurti
- Rumi
- Alan Watts
- Eckhart Tolle
- Thich Nhat Hanh
- Lao Tzu
- Buddha
- Carl Jung
- Marcus Aurelius
- Ram Dass
- Dalai Lama
- And more...

### Visual Design
- Warm color palette (golden peach, soft pink, lavender)
- Animated SVG doodles (stars, hearts, circles, waves, sparkles)
- Mesh gradient background with slow morphing animation
- Cormorant Garamond (serif) + Space Grotesk (sans-serif) typography
- Floating animations and smooth transitions
- Glass-morphism effects

### Social Sharing
- **Image Capture**: Share a beautiful PNG image of your wish card
- Uses html2canvas to capture the visual design
- Mobile share API support with image attachment
- Fallback: Downloads PNG + copies text to clipboard
- Optimized for X/Twitter with:
  - Your chosen words
  - Your personalized wish
  - The wisdom quote you received
  - Hashtags: #Wisdom2026 #NewYear
- Beautiful notifications (no alerts!)

## How to Use

1. Open `index.html` in your browser
2. Choose 3 words that resonate with you
3. Click "RECEIVE YOUR WISH"
4. Experience the contemplative journey
5. Share your results on social media or start over

## Files

- `index.html` - Structure and content
- `styles.css` - All styling, animations, and visual effects
- `script.js` - Logic, wisdom database, and interactions

## Technical Features

- No build process required
- Vanilla JavaScript
- Responsive design
- Smooth animations with cubic-bezier easing
- SVG doodles with stroke animation
- Google Fonts (Cormorant Garamond, Space Grotesk)

## Philosophy

Inspired by the contemplative teachings of Krishnamurti, this experience invites reflection rather than prediction. It's about awareness, presence, and self-discovery - not fortune-telling.

## Deployment Options

### Option 1: GitHub Pages (Free & Easy)
1. Create a GitHub repository
2. Push your files to the repository
3. Go to Settings > Pages
4. Select your branch (usually `main`) and root folder
5. Your site will be live at `https://yourusername.github.io/repository-name`

**Steps:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/wish-2026.git
git push -u origin main
```

### Option 2: Netlify (Free with Custom Domain)
1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Your site is instantly deployed
4. Optional: Add custom domain in settings

**Or use Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 3: Vercel (Free, Fast Deployment)
1. Sign up at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm install -g vercel`
3. Run `vercel` in your project folder
4. Follow prompts to deploy

### Option 4: Cloudflare Pages (Free, Fast Edge Network)
1. Sign up at [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect your GitHub repository
3. Deploy automatically on every push

**Recommendation:** GitHub Pages is the easiest for beginners. Netlify/Vercel offer better performance and custom domains.

## Enhancement Ideas

### Visual Enhancements
- [ ] Add sound effects for word selection (subtle chimes)
- [ ] More doodle variety (cherry blossoms, bamboo, dragonflies)
- [ ] Parallax scrolling effect on background
- [ ] Glow/aurora effect that pulses with selected words
- [ ] Custom cursor (lotus flower icon)

### Interactive Features
- [ ] Allow users to save/bookmark their wish
- [ ] Create shareable URL with encoded word choices
- [ ] Add a "Journal" mode to write reflections
- [ ] Multiple language support (Spanish, French, etc.)
- [ ] Option to download wish as PDF or wallpaper

### Content Expansion
- [ ] Add more wisdom quotes (target: 200+)
- [ ] Create word-specific animations (e.g., "freedom" = birds flying)
- [ ] Seasonal themes (spring, summer, autumn, winter versions)
- [ ] Add a "learn more" section about each philosopher
- [ ] Daily wisdom quote feature

### Technical Improvements
- [ ] Add loading screen with meditation timer
- [ ] Optimize images and fonts for faster loading
- [ ] Add accessibility features (screen reader support, keyboard navigation)
- [ ] Progressive Web App (PWA) for offline use
- [ ] Analytics to see most popular word combinations

### Social Features
- [ ] Gallery of community wishes (opt-in, anonymous)
- [ ] Share counter to see how many people chose same words
- [ ] Monthly themed challenges
- [ ] Integration with Instagram Stories format

---

May 2026 bring you closer to yourself.
