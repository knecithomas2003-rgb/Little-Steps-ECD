# Little Steps ECD

An educational website designed to stimulate and engage children aged 0-12 years, based on the Jamaican curriculum.

## Features

- **Early Childhood Development (0-5 years):** Five stages of growth with play-based learning activities and interactive buttons.
- **Primary Education (6-12 years):** Core subjects including Language Arts, Mathematics, Science, Social Studies, Religious Education, and Creative Arts, each with interactive prompts.
- **Interactive Games:** Fun quiz game with multiple-choice questions on Jamaican geography and general knowledge.
- **Multimedia Content:** Placeholder sections for educational videos and audio stories (add actual media files).
- **Engaging Design:** Colorful, child-friendly interface with emojis, buttons, and responsive styling.
- **Jamaican Cultural Integration:** Incorporates Creole storytelling, local nature, and traditional music elements.

## Interactive Features

- **Clickable Buttons:** Each developmental stage and subject now has interactive buttons that trigger fun alerts and prompts (e.g., "Counting is fun! 1, 2, 3..." or "Math is everywhere! Solve: 5 + 3 = ?").
- **Quiz Game:** A multiple-choice quiz on Jamaican geography and general knowledge with:
  - Color-coded feedback (green for correct, red for incorrect).
  - Auto-advancing questions.
  - Final score display and "Play Again" button.
- **Points System:** Earn points by playing games and interacting with content. Displayed in the header.
- **Like Buttons:** Users can like content sections to earn extra points.
- **Time Tracking:** Automatic point earning based on time spent on the platform (1 point per minute).
- **Click Tracking:** Points awarded for general interactions.
- **Multimedia Section:** Placeholder video and audio players for educational content (add real files to the `public` folder).

## Monetization Features

- **Points & Rewards:** Gamified earning system to encourage engagement (persisted in localStorage).
- **Premium Access:** Multiple payment options for subscriptions (Stripe, PayPal, Bank Transfer).
- **Donations:** Various payment methods for one-time support (PayPal, Stripe, Crypto).
- **Affiliate Links:** Educational resource recommendations (e.g., books).
- **Ad Integration:** Google AdSense for ad revenue.

Payment Sources:
- **Stripe:** Credit card payments via hosted checkout.
- **PayPal:** PayPal accounts and donations.
- **Bank Transfer:** Manual bank transfers.
- **Crypto:** Cryptocurrency donations (placeholder).

To enable earning:
1. Sign up for Google AdSense and replace the ad placeholder with your code.
2. Set up PayPal donate button and update the link.
3. For premium features, create Stripe Checkout links and update env vars.
4. Track user interactions for analytics to optimize ad placements.

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd little-steps-ecd
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment

The app is built for static hosting. Follow these steps to deploy:

1. **Set Environment Variables:**
   - Copy `.env` and fill with real keys:
     - `VITE_STRIPE_PUBLISHABLE_KEY`: Your Stripe live publishable key
     - `VITE_PAYPAL_BUTTON_ID`: Your PayPal donate button ID
     - `VITE_ADSENSE_CLIENT`: Your AdSense client ID (ca-pub-XXXXXXXXXX)

2. **Build for Production:**
   ```bash
   npm run build
   ```

3. **Deploy to Hosting:**
   - **Vercel:** Connect GitHub repo, set env vars in dashboard.
   - **Netlify:** Drag `dist` folder or connect repo.
   - **GitHub Pages:** Use `gh-pages` package or manual upload.

4. **Payment Setup:**
   - Stripe: Ensure live key is used (starts with `pk_live_`).
   - PayPal: Create donate button at paypal.com/buttons.
   - AdSense: Add ad slot ID to the script.

5. **Domain:** Point custom domain to hosting provider.

The site is now ready for live deployment with real monetization!

## Curriculum Alignment

This website aligns with:
- Jamaica Ministry of Education & Youth Early Childhood Curriculum Framework
- National Standards Curriculum (NSC)
- NCTVET Level 3 certification standards

## Interactive Features

- **Clickable Buttons:** Each stage and subject has buttons that trigger alerts or prompts to engage children.
- **Quiz Game:** Multiple-choice quiz with scoring and feedback.
- **Multimedia Placeholders:** Ready for video and audio files to be added.

## Contributing

Contributions are welcome! Please ensure all changes align with educational best practices and Jamaican curriculum standards.

## License

© 2026 Little Steps ECD. All rights reserved.

## Troubleshooting

- **Build fails:** Ensure Node.js is installed and up to date.
- **Styling issues:** Check that `App.css` is properly imported in `App.jsx`.
- **Multimedia not playing:** Add actual .mp4 and .mp3 files to the public folder and update src attributes.
- **Port conflicts:** If port 5173 is in use, Vite will suggest an alternative port.