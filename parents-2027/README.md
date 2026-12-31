# Maa & Baba's Divine New Year 2027 🙏

A devotional, interactive New Year 2027 keepsake website for parents — filled with Shri Krishna's blessings, Sanskrit shlokas, flute melodies, and heartfelt gratitude.

## 🕉️ Divine Features

| Feature | Description |
|---------|-------------|
| **Lotus Bloom Entry** | 8-petal lotus opens with animation, revealing Krishna's flute & peacock feather |
| **Ambient Canvas** | Floating ॐ symbols, lotus petals, and gold/saffron/peacock sparks |
| **Flute Melody** | Web Audio API plays a divine Krishna flute sequence (C-D-E-F-G-A-G-E) |
| **Lotus Petal Showers** | Saffron, peacock blue & lotus pink petals drift across screen |
| **Divine Letter** | Fold/unfold letter with Sanskrit shlokas, Hindi prayers, lotus seal |
| **Daily Shlokas** | 6 expandable cards with Sanskrit + meaning (Gita, Vasudeva mantra, etc.) |
| **Lotus Wish Pond** | Write prayers — they bloom as floating lotuses at Krishna's feet (localStorage) |
| **Divine Virtues** | 6 cards mapping parents' qualities to Krishna's: Karuna, Dhairya, Shraddha, Tyaga, Jnana, Prema |
| **Open-When Envelopes** | 6 divine notes for health, worry, gratitude, strength, sleep, love |
| **Flute Meditation Wheel** | 8-slice wheel with divine qualities to meditate on (Peace, Love, Patience, Compassion, Faith, Wisdom, Renunciation, Bhakti) |
| **2027 Spiritual Goals** | 8 sadhana goals with persistent checkboxes (Gita reading, japa, seva, etc.) |
| **Blessing Coupons** | 6 redeemable seva offerings (foot massage, temple visit, Gita session, etc.) with Undo/Reset |
| **Gita Wisdom Quiz** | 5-question quiz on Bhagavad Gita with scoring |
| **Daily Affirmation Lotus** | Tap the glowing lotus for 10 rotating Gita verses |
| **Saffron-Gold Scratch Card** | Scratch foil reveals hidden Sanskrit blessing |
| **Gita Fortune Card** | 3D flip card with 6 sacred verses (Ch 2.47, 18.66, 9.22, 6.5, 4.38, 12.13) |
| **Gratitude Wall** | Pin offerings/prayers that persist locally |
| **Closing Aarti** | Final petal shower + flute + replay option |

## 🎨 Color Palette (Divine Theme)

- **Saffron** `#E87A2A` — Sacred fire, renunciation
- **Gold** `#FFD700` — Divine radiance, prosperity
- **Peacock Blue** `#00B4D8` — Krishna's peacock feather, infinite sky
- **Peacock Deep** `#03045E` — Midnight devotion
- **Lotus Pink** `#F8BBD0` / `#EC407A` — Lotus feet, bhakti
- **Cream** `#FFFDF5` — Purity, sanctity

## 🛠️ Tech Stack

- Vanilla HTML/CSS/JS (no frameworks)
- Google Fonts: Cormorant Garamond, Outfit, Noto Sans Devanagari, Space Mono
- CSS Custom Properties for theming
- IntersectionObserver for scroll reveals
- localStorage for persistence (wishes, goals, coupons, gratitude)
- Canvas API for ambient particles
- Web Audio API for flute synthesis
- CSS 3D transforms for Gita card flip

## 🚀 Live Demo

Open `index.html` in a browser, or deploy to GitHub Pages / Netlify / Vercel.

```bash
# Local development
npx serve .
# or
python -m http.server 8000
```

## 🙏 Customization

- Edit the letter in `index.html` (section `#message`)
- Modify shlokas in `script.js` (`shlokas` array)
- Adjust divine notes in `divineNotes` object
- Change color palette in `styles.css` (`:root` variables)
- Add/remove spiritual goals in `sgItems` array
- Customize blessing coupons in `bList` array

## 🕉️ Credits

Made with 🙏 for Maa & Baba — offered at Shri Krishna's lotus feet.
ॐ श्री कृष्णाय नमः • जय जय श्री राधे कृष्ण • शुभ नव वर्ष २०२७