// English is the reference: every other language must have the same keys.
// "{n}" and "{uc}" are filled in by the page.
const en = {
  meta: {
    title: "Buy PUBG Mobile UC Fast & Safe by Player ID | UC Shop",
    description: "Buy PUBG Mobile UC fast and safe by Player ID. UC top-up in 5–15 minutes, no password needed, real support. Order on Telegram @uc_pubg_online.",
    keywords: ["buy PUBG Mobile UC", "PUBG UC top up", "PUBG Mobile UC shop", "UC top up by Player ID", "buy UC on Telegram", "PUBG UC instant delivery"],
  },
  about: {
    title: "Buy PUBG Mobile UC online",
    p1: "UC Shop is a fast and easy way to buy PUBG Mobile UC (Unknown Cash). We top up UC straight to your account using only your Player ID: no login and no password. Spend your UC on the Royale Pass, skins, outfits, crates and more.",
    p2: "Pick a pack from {min} to {max} UC, send your order on Telegram, and get your UC within minutes. We serve players all over the world, every day.",
  },
  nav: { packs: "Packs", how: "How it works", faq: "FAQ", contact: "Contact", language: "Language" },
  hero: {
    badge: "Online now · fast delivery",
    titleTop: "Top up",
    titleAccent: "PUBG Mobile UC",
    subtitle:
      "Fast and safe UC top-ups by Player ID. Pick a pack, message us on Telegram, and you're done.",
    buyNow: "Buy UC now",
  },
  perks: [
    { title: "Fast delivery", text: "Usually 5–15 minutes" },
    { title: "Safe top-up", text: "Top-up by Player ID only, no password needed" },
    { title: "Real support", text: "Talk to a real person on Telegram" },
  ],
  packs: {
    title: "Choose your UC",
    subtitle: "Tap a pack, then order in one click",
    bonus: "+{n} bonus",
    popular: "Popular",
    bestValue: "Best value",
    playerId: "Your PUBG Mobile Player ID",
    optional: "(optional)",
    placeholder: "e.g. 5123456789",
    buy: "Buy {uc} UC",
    order: "Order on Telegram",
    hint: "Tapping the button opens Telegram with your order already written. Just press send.",
  },
  recent: {
    badge: "Delivered orders",
    titleA: "Recent",
    titleB: "top-ups",
    text: "Players who got their UC from us lately. Nicknames are partly hidden for privacy.",
    cta: "Get your UC",
    delivered: "delivered",
  },
  reviews: { title: "Customer reviews", subtitle: "Feedback from players we've topped up" },
  how: {
    title: "How it works",
    steps: [
      { title: "Pick a pack", text: "Choose how much UC you need." },
      { title: "Message us", text: "Tap the button. Telegram opens with your order ready." },
      { title: "Get your UC", text: "Pay, send your Player ID, and the UC lands in your account in minutes." },
    ],
  },
  faq: {
    title: "FAQ",
    items: [
      {
        q: "Where do I find my Player ID?",
        a: "Open PUBG Mobile, tap your avatar in the top-left corner. The number under your nickname is your ID.",
      },
      { q: "Do you need my password?", a: "Never. We only need your Player ID to send UC." },
      { q: "How do I pay?", a: "Message us on Telegram and we'll share the available payment methods." },
      { q: "What if something goes wrong?", a: "Write to us on Telegram. We reply quickly and sort out every order." },
    ],
  },
  cta: { title: "Questions? Just ask", text: "We reply fast on Telegram, every day." },
  footer: "Independent UC reseller. Not affiliated with PUBG Mobile, KRAFTON or Tencent.",
  contactAria: "Contact us on Telegram",
};

export type Dictionary = typeof en;
export default en;
