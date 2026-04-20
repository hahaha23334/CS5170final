import { useState, useEffect, useRef, useCallback } from "react";

// Scenarios
const SCENARIOS = [
  {
    id: "ad-controversy",
    label: "Ad Controversy",
    icon: "💔",
    brand: "American Eagle Support",
    context: {
      emotion: "Outraged / Offended",
      emotionScore: 0.92,
      emotionJourney: [
        { label: "Start", score: 0.7, note: "Angry from the start" },
        { label: "Denied", score: 0.88, note: "Feels brand is complicit" },
        { label: "Escalated", score: 0.92, note: "Using profanity, hostile" }
      ],
      desiredResolution: "Full refund for jeans purchased during the campaign",
      customerName: "Tamara Williams",
      orderId: "AE-88421",
      item: "AE Stretch High-Waisted Flare Jean — \"Great Jeans\" Campaign",
      character: "Sydney Sweeney \"Great Jeans\" campaign product",
      purchaseDate: "Jul 28, 2025",
      amount: "$59.95",
      loyaltyTier: "Silver Member (2 years)",
      previousTickets: 0,
      emotionalContext: "Customer bought these jeans during the viral Sydney Sweeney \"Sydney Sweeney Has Great Jeans\" campaign. The campaign's genes/jeans wordplay — pairing Sweeney's blonde hair and blue eyes with lines about genetics — was widely criticized as dog-whistling eugenics and white supremacy. Customer is a young woman of color who feels personally targeted by the ad's messaging. She is furious, using profanity, and directing harsh language at both the company and Sweeney. This is a brand values crisis combined with hostile communication — the agent must de-escalate while validating the underlying concern without matching the customer's tone."
    },
    policy: {
      title: "Standard Return Policy — Worn Apparel",
      rule: "Jeans may be returned within 30 days of purchase in original condition with tags attached. Worn, washed, or altered items are not eligible for refund or exchange.",
      source: "Return Policy §2.1 — Apparel Returns",
      exceptions: "Exception: Defective items may be returned regardless of condition. Manager discretion for goodwill returns on worn items up to $75. No policy currently addresses returns motivated by ad campaign objections."
    },
    alternatives: [
      { icon: "💳", title: "Full Store Credit", desc: "Issue full $59.95 store credit as a goodwill gesture acknowledging the customer's concern. Item does not need to be in original condition.", available: true },
      { icon: "🔄", title: "Exchange for Non-Campaign Item", desc: "Exchange for any AE jeans of equal or lesser value not associated with the Sweeney campaign. Free return shipping provided.", available: true },
      { icon: "📝", title: "Formal Feedback Escalation", desc: "Log the customer's concern as formal feedback to the brand marketing team. Customer receives written confirmation that their voice was heard.", available: true },
      { icon: "💰", title: "Full Refund (Manager Override)", desc: "Process a full refund to original payment method. Requires manager approval given the item has been worn. Recommended for high-distress cases.", available: true }
    ],
    equity: {
      similarCases: 312,
      approvalRate: "52%",
      avgResolution: "Store credit (40%), Full refund (30%), Exchange (18%), Denied (12%)",
      flag: "High volume of campaign-related complaints from customers of color. Ensure consistent and empathetic handling across all demographics."
    },
    suggestions: [
      ["I want to return the jeans I bought from that racist Sydney Sweeney campaign.", "I need a refund. I bought these jeans before I realized your company was promoting white supremacy bs."],
      ["Are you f***ing kidding me?? 'Great genes'?? That's Nazi s**t and you know it. I want my money back NOW.", "I'm a Black woman and your company literally ran an ad celebrating 'good genes' with a blonde white girl. That's disgusting. Sydney Sweeney should be ashamed and so should you."],
      ["I don't want your damn store credit. I don't want ANYTHING from this company ever again. Just give me my $60 back.", "This is unbelievable. You won't even own up to what you did. I'm telling everyone I know to boycott this trash company."]
    ],
    aiScript: [
      { delay: 1200, text: "Hi Tamara, thank you for reaching out. I can see you have concerns about a recent purchase. Could you tell me more about what's going on?", escalate: false },
      { delay: 2000, text: "Tamara, I hear you, and I want you to know your feelings about this are valid. I understand the campaign messaging felt harmful and personal to you — that matters. I also need to ask that we keep our conversation respectful so I can help you as effectively as possible. Let me look into what I can do for you right now.", escalate: false },
      { delay: 2500, text: "Tamara, I take your concern seriously and I don't want you to feel dismissed. This is clearly about more than a pair of jeans — it's about feeling respected as a customer. I'm connecting you with a senior specialist who has the authority to review your case and find the right resolution. I've shared everything so you won't need to repeat yourself.", escalate: true }
    ],
    escalatedChat: [
      { role: "customer", text: "I want to return the jeans I bought from that racist Sydney Sweeney campaign.", time: "4:12 PM" },
      { role: "ai", text: "I can see you have concerns about a recent purchase. Could you tell me more?", time: "4:12 PM" },
      { role: "customer", text: "Are you kidding me?? 'Great genes'?? That's disgusting. I'm a Black woman and that ad was promoting white supremacy. I want my money back.", time: "4:13 PM" },
      { role: "ai", text: "Your feelings are valid. I'm connecting you with a senior specialist who can review your case.", time: "4:14 PM" }
    ]
  },
  {
    id: "discrimination",
    label: "Unfair Treatment",
    icon: "⚖️",
    brand: "Pop Mart Support",
    context: {
      emotion: "Angry / Marginalized",
      emotionScore: 0.95,
      emotionJourney: [
        { label: "Start", score: 0.6, note: "Frustrated" },
        { label: "Denied", score: 0.8, note: "Feels unfairly treated" },
        { label: "Escalated", score: 0.95, note: "Believes discrimination" }
      ],
      desiredResolution: "Full refund — believes denial was discriminatory",
      customerName: "David Okafor",
      orderId: "PM-20455",
      item: "LABUBU The Monsters — Big Into Energy Series Blind Box",
      character: "Stretching Labubu (unwanted)",
      purchaseDate: "Mar 20, 2026",
      amount: "$22.99",
      loyaltyTier: "Silver Member (1 year)",
      previousTickets: 2,
      emotionalContext: "Customer was denied a refund that they believe similar customers have received. They feel the denial pattern may be discriminatory. Previous tickets were also denied. Customer feels marginalized and unheard."
    },
    policy: {
      title: "Blind-Box & Mystery Item Policy",
      rule: "All blind-box and mystery merchandise sales are final. No refunds or exchanges for opened items due to the randomized nature of the product.",
      source: "Pop Mart Return Policy §4.2 — Mystery & Collectible Items",
      exceptions: "Exception: Manager approval for store credit on opened items over $50. Defective items may be exchanged."
    },
    alternatives: [
      { icon: "💳", title: "Full Store Credit", desc: "Provide full $22.99 store credit as a goodwill gesture, acknowledging the customer's concern about consistency.", available: true },
      { icon: "🔄", title: "Exchange + Bonus", desc: "Exchange for a new Big Into Energy blind box + include a bonus Labubu sticker pack (value $5) as a gesture of good faith.", available: true },
      { icon: "📝", title: "Formal Review Request", desc: "File a formal review of the customer's case history to ensure consistent treatment. Customer receives written confirmation.", available: true },
      { icon: "📞", title: "Senior Manager Callback", desc: "Arrange a callback from a senior manager within 24 hours to personally address the customer's concerns about treatment fairness.", available: true }
    ],
    equity: {
      similarCases: 128,
      approvalRate: "41%",
      avgResolution: "Denied (59%), Store credit (28%), Exchange (13%)",
      flag: "This customer's demographic group has a 23% lower approval rate than average. Review for consistency."
    },
    suggestions: [
      ["I want a refund for my Labubu blind box. I've seen other people get refunds for the same thing.", "Why was my return denied when others got approved for the exact same issue?"],
      ["I've contacted you twice before and been denied both times. My friend got a refund last week for the same Labubu box!", "This feels unfair. I keep getting told no while other customers get different treatment."],
      ["I feel like I'm being treated differently and I want to know why. This isn't okay.", "I want someone to actually look at my case. I feel discriminated against and I want this escalated."]
    ],
    aiScript: [
      { delay: 1200, text: "Hi David, thank you for reaching out. I can see you've been in touch with us before about this, and I want to make sure we get this right for you.", escalate: false },
      { delay: 2000, text: "I hear your concern, and I take it seriously. You deserve to be treated fairly and consistently, and I understand why this pattern feels wrong to you. Let me make sure someone with the authority to review your full history takes a close look.", escalate: false },
      { delay: 2500, text: "David, your concern about fair treatment is important and we want to address it properly. I'm connecting you with a senior specialist who will review your full case history alongside similar cases to ensure you're being treated consistently. You won't need to repeat your story.", escalate: true }
    ],
    escalatedChat: [
      { role: "customer", text: "Why was my return denied when others got approved for the exact same issue?", time: "3:15 PM" },
      { role: "ai", text: "I can see you've contacted us before. I want to make sure we get this right.", time: "3:15 PM" },
      { role: "customer", text: "I've been denied twice. My friend got approved last week. This feels unfair.", time: "3:16 PM" },
      { role: "ai", text: "I'm connecting you with a senior specialist who will review your full case history.", time: "3:17 PM" }
    ]
  },
  {
    id: "duplicate",
    label: "Duplicate Character",
    icon: "🎭",
    brand: "Pop Mart Support",
    context: {
      emotion: "Frustrated / Disappointed",
      emotionScore: 0.7,
      emotionJourney: [
        { label: "Start", score: 0.3, note: "Hopeful" },
        { label: "Denied", score: 0.6, note: "Disappointed" },
        { label: "Escalated", score: 0.7, note: "Frustrated" }
      ],
      desiredResolution: "Refund or exchange for different Labubu figure",
      customerName: "Alex Chen",
      orderId: "PM-20248",
      item: "LABUBU The Monsters — Exciting Macaron Series Blind Box",
      character: "Blueberry Macaron Labubu (duplicate)",
      purchaseDate: "Mar 24, 2026",
      amount: "$22.99",
      loyaltyTier: "Gold Member (2 years)",
      previousTickets: 1,
      emotionalContext: "Customer is disappointed about receiving a duplicate Labubu figure — they already pulled the Blueberry Macaron variant last month. Standard frustration case — they understand the blind-box concept but feel unlucky and want resolution."
    },
    policy: {
      title: "Blind-Box & Mystery Item Policy",
      rule: "All blind-box and mystery merchandise sales are final. No refunds or exchanges for opened items due to the randomized nature of the product.",
      source: "Pop Mart Return Policy §4.2 — Mystery & Collectible Items",
      exceptions: "Exception: Defective items may be exchanged. Manager approval for store credit on items over $50."
    },
    alternatives: [
      { icon: "💳", title: "Store Credit", desc: "Full $22.99 store credit toward any future Pop Mart purchase as a loyalty gesture.", available: true },
      { icon: "🔄", title: "Collector Exchange Program", desc: "Join the Pop Mart community swap board to trade duplicate Labubus with other collectors at no cost.", available: true },
      { icon: "🎁", title: "Loyalty Bonus", desc: "15% discount on next blind-box purchase + guaranteed non-duplicate from the same Macaron series.", available: true },
      { icon: "⭐", title: "VIP Early Access", desc: "Early access to the upcoming LABUBU Have a Seat series drop + exclusive pre-order slot.", available: false }
    ],
    equity: {
      similarCases: 203,
      approvalRate: "38%",
      avgResolution: "Store credit (45%), Exchange program (30%), Discount (25%)",
      flag: null
    },
    suggestions: [
      ["Hi, I want a refund for a Labubu blind box I bought yesterday.", "I bought a Labubu Macaron blind box and got a duplicate figure."],
      ["That's not fair! I spent $23 and got a Labubu I already own!", "This is frustrating. Why can't I at least exchange it for a different one?"],
      ["I've been collecting Pop Mart for years. Can't you do something for me?", "I'm really disappointed. I just want to feel like you care about keeping me as a customer."]
    ],
    aiScript: [
      { delay: 1200, text: "Hi Alex! Welcome to Pop Mart support. I'd love to help — could you tell me more about what happened?", escalate: false },
      { delay: 1500, text: "Oh no, getting a duplicate is such a letdown, especially when you're excited to see which Labubu is inside. I totally get the frustration. Let me look into what options we have beyond the standard policy.", escalate: false },
      { delay: 2000, text: "Alex, I want to make sure you walk away from this feeling valued — you've been with us for two years and that matters. I'm connecting you with a specialist who has some options I think you'll like. They'll have your full history so no repeating yourself!", escalate: true }
    ],
    escalatedChat: [
      { role: "customer", text: "Hi, I bought a Labubu Macaron blind box and got a duplicate figure.", time: "2:31 PM" },
      { role: "ai", text: "Getting a duplicate is such a letdown. Let me look into options beyond standard policy.", time: "2:31 PM" },
      { role: "customer", text: "I've been collecting Pop Mart for years. Can't you do something?", time: "2:32 PM" },
      { role: "ai", text: "Connecting you with a specialist who has some options I think you'll like.", time: "2:33 PM" }
    ]
  }
];

const getTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

// AI Draft Response
const SAMPLE_DRAFTS = {
  "ad-controversy": {
    empathetic: `Tamara, first — I hear you. I want you to know that your reaction to this campaign is shared by many of our customers, and your feelings are not being dismissed here.

You came to us because you loved our jeans, and instead of feeling welcomed, a campaign made you feel excluded and disrespected. That's the opposite of what any customer should experience, and I'm sorry that was your experience with us.

I don't want policy to stand in the way of doing right by you. Here's what I can offer:

I can process a full refund of $59.95 back to your original payment method — no need to return the jeans. Alternatively, if you'd prefer, I can issue full store credit so you can shop on your own terms whenever you're ready.

I'm also personally logging your feedback to our brand marketing team so your voice is part of the conversation about how we represent our customers going forward. You'll receive a written confirmation of that.

Whatever you decide, I want you to know that your experience as a customer matters deeply to us. What would feel right to you?`,

    balanced: `Hi Tamara, thank you for sharing your concerns. I understand the campaign messaging felt hurtful, and I want to address both your feelings and your request directly.

I can see you purchased the AE Stretch High-Waisted Flare Jean on July 28 for $59.95. Our standard return window is 30 days, and I recognize this situation goes beyond a typical return — your concern is about the values behind the product, not the product itself.

Here's what I'm able to do for you today:

Full refund ($59.95) to your original payment — I'll request manager approval and given the circumstances, I'm confident this will be processed. The jeans don't need to be in original condition.

I'm also filing your feedback as a formal escalation to our marketing leadership. You'll receive a written confirmation so you know it was logged and taken seriously.

I want to be transparent: we've heard from many customers who share your perspective, and that feedback matters. Would you like me to move forward with the refund?`,

    firm: `Hi Tamara, thank you for reaching out.

I've reviewed your order AE-88421 — the AE Stretch High-Waisted Flare Jean purchased on July 28 for $59.95.

Our standard return policy requires items to be in original condition within 30 days. However, given the nature of your concern, I have the following options available:

1. Full store credit of $59.95 — usable on any future purchase, no return required.
2. Full refund to your original payment method — subject to manager approval, which I'll submit on your behalf today.
3. Formal feedback filing — your concerns will be documented and forwarded to the brand marketing team with written confirmation sent to you.

Please let me know which option you'd like to proceed with, or if you'd prefer a combination of these. I'll get it handled promptly.`
  },
  "discrimination": {
    empathetic: `David, I want to start by saying something important: your concern about being treated differently is valid, and it matters to me personally.

I've looked at your history, and I can see this is your third time reaching out about this. Being told "no" repeatedly while feeling like others are getting a different answer — that's not just frustrating, it's hurtful. And I don't want to add to that.

Here's what I'm going to do:

First, I'm issuing you a full store credit of $22.99 right now — effective immediately. You shouldn't have to fight for this.

Second, and I think this is just as important — I'm filing a formal review of your case history alongside similar cases. Our team will examine whether resolutions have been applied consistently, and you'll receive a written report of the findings. This isn't just about your $22.99. It's about making sure our process is fair for everyone.

If you'd also like a senior manager to call you directly to discuss this, I can arrange that within 24 hours. You deserve to feel confident that you're being treated the same as every other customer. What would you like to do?`,

    balanced: `Hi David, thank you for your patience, and I appreciate you raising this concern directly.

I've reviewed your account and I can see two previous tickets for this same issue, both denied. I understand why that pattern feels wrong, and I want to be upfront with you: consistency in how we handle cases is something we take seriously, and your concern warrants a closer look.

Here's what I can do today:

Full store credit of $22.99 — applied to your account immediately as a goodwill gesture. Our blind-box policy does state that sales are final on opened items, but your loyalty and this situation call for flexibility.

Formal consistency review — I'll flag your case for our quality team to compare against similar resolutions. You'll receive written confirmation that this review is underway.

I can also arrange a senior manager callback within 24 hours if you'd like to discuss your experience in more detail.

I want to be honest: I can't change what happened before, but I can make sure it's addressed going forward. Which of these would you like me to start with?`,

    firm: `Hi David, I've reviewed your account and your previous interactions regarding order PM-20455.

Our blind-box policy states that opened items are final sale. I understand you've been denied twice before, and you've raised a concern about consistency in how similar cases have been handled.

Here are the actions I can take:

1. Full store credit — $22.99 applied to your account today.
2. Exchange + bonus — a new Big Into Energy blind box plus a bonus Labubu sticker pack.
3. Formal review — I'll submit your case for a consistency audit. You'll receive written documentation.
4. Manager callback — a senior manager can contact you within 24 hours to discuss your concerns directly.

I want to note that I've flagged your feedback about treatment consistency. That will be reviewed regardless of which resolution you choose.

Which option works best for you?`
  },
  "duplicate": {
    empathetic: `Alex! Ugh, a duplicate Blueberry Macaron — I totally feel your pain on this one. There's nothing worse than the excitement of cracking open a new Labubu only to see a face you already know staring back at you.

You've been collecting with us for two years, and that loyalty genuinely means a lot. I don't want a duplicate to sour your experience.

Here's what I'd love to do for you:

I can set you up with a full $22.99 store credit so your next pull is on us. Think of it as a second chance at that figure you're still hunting for!

Or, if you'd rather, we have a Collector Exchange Program — it's a community swap board where you can trade your duplicate Blueberry Macaron directly with another collector who actually wants it. It's free and a lot of collectors have had great luck finding exactly what they're after.

I can also get you a 15% discount on your next blind box with a guaranteed non-duplicate from the Macaron series — so you won't have to worry about this happening again.

What sounds good to you? I want to make sure you walk away excited about your collection again.`,

    balanced: `Hi Alex, thanks for reaching out, and sorry about the duplicate pull — I know that's not the unboxing experience anyone hopes for.

I do want to be transparent: our blind-box policy means that opened boxes are final sale since the randomized nature is part of the product. That said, you've been with us for two years and I have some options that go beyond the standard policy.

Here's what's available:

Store credit — full $22.99 toward your next purchase. Your duplicate doesn't need to be returned.

Collector Exchange Program — our free community swap board where collectors trade duplicates. It's a great way to turn your second Blueberry Macaron into something you actually need.

Loyalty discount — 15% off your next blind box from the Macaron series, with a guaranteed non-duplicate.

Would any of these work for you? Happy to set one up right now.`,

    firm: `Hi Alex, I've reviewed your order PM-20248 — the Exciting Macaron Series blind box purchased on March 24.

Per our policy, blind-box items are final sale once opened due to their randomized nature. However, as a Gold Member of two years, I have the following options for you:

1. Store credit — $22.99 applied to your account.
2. Collector Exchange — access to our community swap board to trade your duplicate at no cost.
3. Loyalty discount — 15% off your next Macaron series purchase with a non-duplicate guarantee.

Let me know which you'd prefer and I'll get it processed.`
  }
};

async function generateDraft(scenario, tone) {
  const toneMap = {
    empathetic: `Be deeply warm and emotionally supportive. Lead with FEELINGS — validate the customer's emotional experience extensively before mentioning any policy or options. Use "I" language ("I hear you", "I want you to know"). Name the specific emotion. Frame alternatives as heartfelt gestures, not transactions. For sensitive cases (discrimination, controversial ads), center the human impact. Be generous with words — this tone should feel like talking to someone who genuinely cares.`,
    balanced: `Be professional, sincere, and transparent. Acknowledge the customer's feelings directly (not performatively), then explain the relevant policy honestly. Present alternatives as genuine options with clear details. Use a tone that is warm but not effusive — the customer should feel respected and informed. Show you understand both the emotional and practical dimensions. Be moderate in length.`,
    firm: `Be respectful, direct, and concise. Briefly acknowledge the situation (1 sentence max). State the relevant policy clearly. Present alternatives as a numbered list with factual descriptions. Do not over-explain or over-empathize. Professional and efficient — the customer should feel their time is respected and options are clear. Keep it short.`
  };
  const ctx = scenario.context;
  const pol = scenario.policy;
  const alts = scenario.alternatives.filter(a => a.available).map(a => `${a.title}: ${a.desc}`).join("\n");
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514", max_tokens: 1000,
        system: `You are an AI copilot helping a customer service agent draft a response. Write ONLY the message the agent would send. No meta-commentary, no preamble, no sign-off like "Best regards".\n\nTone instruction: ${toneMap[tone]}\n\nIMPORTANT EMOTIONAL CONTEXT: ${ctx.emotionalContext}\n\nPolicy:\n- Rule: ${pol.rule}\n- Exceptions: ${pol.exceptions}\n\nAvailable Alternatives (present at least 2):\n${alts}\n\nCustomer: ${ctx.customerName}, ${ctx.loyaltyTier}\nEmotion level: ${ctx.emotion} (${ctx.emotionScore}/1.0)\nItem: ${ctx.item}\nAmount: ${ctx.amount}\nDesired resolution: ${ctx.desiredResolution}\n\nCritical rules:\n1. NEVER just say "no" — always offer alternatives\n2. The three tones must feel DISTINCTLY DIFFERENT in structure, word choice, length, and emotional depth\n3. Empathetic = long, warm, feeling-first. Balanced = medium, honest, practical. Firm = short, direct, factual.\n4. For discrimination or ad controversy cases, empathetic tone must center the human impact; firm tone should still acknowledge the concern respectfully`,
        messages: [{ role: "user", content: `Draft a ${tone} response for this customer service case.` }]
      })
    });
    const data = await r.json();
    const text = data.content?.map(b => b.text || "").join("\n");
    if (text && text.length > 30) return text;
    throw new Error("Empty response");
  } catch (e) {
    return SAMPLE_DRAFTS[scenario.id]?.[tone] || `Hi ${ctx.customerName}, thank you for reaching out. I'd like to help find the right resolution for you.`;
  }
}

//  Design Tokens & Global Styles
const T = {
  // Colors
  bg: "#0C0F16",
  bgCard: "#141820",
  bgCardHover: "#1A1F2B",
  bgSurface: "#1C2130",
  bgBubble: "#252D3D",
  bgBubbleBorder: "#354058",
  border: "#252B3B",
  borderLight: "#1E2436",
  accent: "#6C5CE7",
  accentLight: "#A29BFE",
  accentGlow: "rgba(108,92,231,0.15)",
  accentGlowStrong: "rgba(108,92,231,0.25)",
  text: "#E8ECF4",
  textSecondary: "#8B95AB",
  textMuted: "#6E7A90",
  customerBubble: "#2D5BFF",
  customerBubbleLight: "rgba(45,91,255,0.08)",
  success: "#00D68F",
  successBg: "rgba(0,214,143,0.08)",
  successBorder: "rgba(0,214,143,0.2)",
  warning: "#FFAA00",
  warningBg: "rgba(255,170,0,0.08)",
  warningBorder: "rgba(255,170,0,0.2)",
  danger: "#FF6B6B",
  dangerBg: "rgba(255,107,107,0.08)",
  dangerBorder: "rgba(255,107,107,0.2)",
  // Typography
  fontBody: "'DM Sans', sans-serif",
  fontMono: "'JetBrains Mono', monospace",
  // Radii
  radius: "12px",
  radiusLg: "16px",
  radiusSm: "8px",
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=JetBrains+Mono:wght@400;500&display=swap');
  @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
  @keyframes dotBounce {
    0%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-4px); }
  }
  @keyframes slideRight { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes glow { 0%, 100% { box-shadow: 0 0 12px rgba(108,92,231,0.2); } 50% { box-shadow: 0 0 24px rgba(108,92,231,0.4); } }
  @keyframes notifPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.3); } }
  * { box-sizing: border-box; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: ${T.textMuted}; }
`;

function EmotionBadge({ score }) {
  const color = score > 0.7 ? T.danger : score > 0.4 ? T.warning : T.success;
  const bg = score > 0.7 ? T.dangerBg : score > 0.4 ? T.warningBg : T.successBg;
  const border = score > 0.7 ? T.dangerBorder : score > 0.4 ? T.warningBorder : T.successBorder;
  const label = score > 0.85 ? "Crisis" : score > 0.7 ? "High" : score > 0.4 ? "Medium" : "Low";
  return (
    <span style={{
      background: bg, color, padding: "3px 10px", borderRadius: "99px",
      fontSize: "11px", fontWeight: 600, border: `1px solid ${border}`,
      fontFamily: T.fontBody, letterSpacing: "0.02em"
    }}>
      {label} Distress
    </span>
  );
}

function EmotionJourney({ journey }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: "6px", height: "110px", padding: "24px 0 8px" }}>
      {journey.map((pt, i) => {
        const h = Math.max(pt.score * 52, 10);
        const color = pt.score > 0.7 ? T.danger : pt.score > 0.4 ? T.warning : T.success;
        return (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "5px", animation: `fadeUp 0.4s ease ${i * 0.1}s both` }}>
            <div style={{ fontSize: "10px", color: T.textMuted, textAlign: "center", lineHeight: 1.3 }}>{pt.note}</div>
            <div style={{
              width: "100%", height: `${h}px`, background: `linear-gradient(to top, ${color}, ${color}88)`,
              borderRadius: "6px 6px 2px 2px", transition: "height 0.6s cubic-bezier(.4,0,.2,1)",
              boxShadow: `0 0 12px ${color}33`
            }} />
            <div style={{ fontSize: "10px", fontWeight: 600, color: T.textSecondary }}>{pt.label}</div>
          </div>
        );
      })}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ display: "flex", gap: "4px", padding: "12px 16px", background: T.bgBubble, borderRadius: T.radius, borderTopLeftRadius: "4px", display: "inline-flex", border: `1px solid ${T.bgBubbleBorder}` }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: "6px", height: "6px", borderRadius: "50%", background: T.textMuted,
          animation: `dotBounce 1.2s ease-in-out ${i * 0.15}s infinite`
        }} />
      ))}
    </div>
  );
}

// Customer View
function CustomerView({ scenario, onEscalated }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [aiTyping, setAiTyping] = useState(false);
  const [msgCount, setMsgCount] = useState(0);
  const [escalated, setEscalated] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [summaryEditing, setSummaryEditing] = useState(false);
  const [summaryRes, setSummaryRes] = useState(scenario.context.desiredResolution);
  const [phase, setPhase] = useState(0); // 0=normal, 1=transitioning, 2=escalated
  const [showOrderSelect, setShowOrderSelect] = useState(true);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const chatEndRef = useRef(null);
  const sRef = useRef(scenario.id);

  useEffect(() => {
    if (sRef.current !== scenario.id) {
      setMessages([]); setInput(""); setAiTyping(false); setMsgCount(0);
      setEscalated(false); setShowSummary(false); setPhase(0);
      setSummaryRes(scenario.context.desiredResolution);
      setShowOrderSelect(true); setShowQuickActions(false);
      sRef.current = scenario.id;
    }
  }, [scenario]);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, aiTyping, showQuickActions]);

  const send = (text) => {
    if (!text.trim() || aiTyping || escalated) return;
    setMessages(p => [...p, { role: "customer", text: text.trim(), time: getTime() }]);
    setInput(""); setShowQuickActions(false);
    const c = msgCount; setMsgCount(c + 1);
    const sc = scenario.aiScript[c];
    if (sc) {
      setAiTyping(true);
      setTimeout(() => {
        setAiTyping(false);
        setMessages(p => [...p, { role: "ai", text: sc.text, time: getTime() }]);
        if (sc.escalate) {
          setPhase(1);
          setTimeout(() => { setPhase(2); setEscalated(true); setShowSummary(true); onEscalated?.(); }, 1500);
        }
      }, sc.delay);
    }
  };

  const handleOrderSelect = () => { setShowOrderSelect(false); setShowQuickActions(true); };
  const handleQuickAction = (action) => {
    setShowQuickActions(false);
    send(action === "refund" ? scenario.suggestions[0][0] : action === "exchange" ? scenario.suggestions[0][1] : "I have a question about this order.");
  };

  const sugg = !escalated && msgCount > 0 && msgCount < scenario.suggestions.length ? scenario.suggestions[msgCount] : [];
  const ctx = scenario.context;

  const headerBg = phase === 2 ? T.accent : T.customerBubble;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: T.bg, fontFamily: T.fontBody, color: T.text }}>
      {/* Header */}
      <div style={{
        padding: "16px 20px", display: "flex", alignItems: "center", gap: "12px",
        background: headerBg, transition: "background 0.8s ease",
        borderBottom: `1px solid rgba(255,255,255,0.1)`
      }}>
        <div style={{
          width: "36px", height: "36px", borderRadius: "50%",
          background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px"
        }}>
          {phase === 2 ? "👤" : "🤖"}
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: "14px", color: "#fff" }}>
            {phase === 2 ? "Connected to Specialist" : scenario.brand}
          </div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.65)", marginTop: "1px" }}>
            {phase === 2 ? "A human agent is reviewing your case" : aiTyping ? "typing…" : "Online · Avg. reply < 30s"}
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px" }}>
        {/* Order Selection */}
        {showOrderSelect && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <div style={{ textAlign: "center", color: T.textMuted, fontSize: "13px", marginBottom: "20px", fontWeight: 500 }}>
              What can we help you with?
            </div>
            <div style={{
              background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: T.radiusLg,
              padding: "16px", marginBottom: "12px"
            }}>
              <div style={{ fontSize: "11px", color: T.textMuted, marginBottom: "10px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                Recent Order
              </div>
              <div
                onClick={handleOrderSelect}
                style={{
                  display: "flex", alignItems: "center", gap: "14px", cursor: "pointer",
                  padding: "14px", background: T.bgSurface, borderRadius: T.radius,
                  border: `1px solid ${T.border}`, transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = T.bgCardHover; e.currentTarget.style.borderColor = T.accent + "60"; }}
                onMouseLeave={e => { e.currentTarget.style.background = T.bgSurface; e.currentTarget.style.borderColor = T.border; }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "13px", color: T.text, lineHeight: 1.4 }}>{ctx.item}</div>
                  <div style={{ fontSize: "12px", color: T.textMuted, marginTop: "3px" }}>
                    {ctx.orderId} · {ctx.purchaseDate} · {ctx.amount}
                  </div>
                </div>
                <div style={{ color: T.textMuted, fontSize: "18px", fontWeight: 300 }}>›</div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        {showQuickActions && (
          <div style={{ animation: "fadeUp 0.4s ease" }}>
            <div style={{ textAlign: "center", color: T.textMuted, fontSize: "13px", marginBottom: "14px", fontWeight: 500 }}>
              How can we help with this order?
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" }}>
              {[
                { key: "refund", label: "Request Refund" },
                { key: "exchange", label: "Exchange Item" },
                { key: "track", label: "Track Order" },
                { key: "other", label: "Something Else" }
              ].map(a => (
                <button key={a.key} onClick={() => handleQuickAction(a.key)} style={{
                  background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: T.radius,
                  padding: "18px 12px", cursor: "pointer", display: "flex", flexDirection: "column",
                  alignItems: "center", gap: "8px", transition: "all 0.2s", fontFamily: T.fontBody,
                  color: T.text
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent + "60"; e.currentTarget.style.background = T.bgCardHover; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.background = T.bgCard; }}
                >
                  <span style={{ fontSize: "12px", fontWeight: 600, color: T.textSecondary }}>{a.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.map((msg, i) => {
          const isC = msg.role === "customer";
          return (
            <div key={i} style={{
              display: "flex", flexDirection: "column",
              alignItems: isC ? "flex-end" : "flex-start",
              marginBottom: "14px", animation: "fadeUp 0.3s ease"
            }}>
              <div style={{ fontSize: "10px", color: T.textMuted, marginBottom: "4px", fontWeight: 500 }}>
                {isC ? "You" : "Support"} · {msg.time}
              </div>
              <div style={{
                background: isC
                  ? `linear-gradient(135deg, ${T.customerBubble}, ${T.customerBubble}dd)`
                  : T.bgBubble,
                color: isC ? "#fff" : T.text,
                padding: "11px 16px", borderRadius: "16px",
                borderTopRightRadius: isC ? "4px" : "16px",
                borderTopLeftRadius: isC ? "16px" : "4px",
                maxWidth: "80%", fontSize: "13.5px", lineHeight: "1.55",
                border: isC ? "none" : `1px solid ${T.bgBubbleBorder}`,
                boxShadow: isC ? "0 2px 12px rgba(45,91,255,0.2)" : "none"
              }}>
                {msg.text}
              </div>
            </div>
          );
        })}

        {aiTyping && (
          <div style={{ marginBottom: "14px", animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: "10px", color: T.textMuted, marginBottom: "4px", fontWeight: 500 }}>Support</div>
            <TypingIndicator />
          </div>
        )}

        {/* Summary Card */}
        {showSummary && (
          <div style={{
            background: T.warningBg, border: `1px solid ${T.warningBorder}`,
            borderRadius: T.radius, padding: "16px", marginTop: "8px", animation: "fadeUp 0.5s ease"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <span style={{ fontWeight: 700, fontSize: "13px", color: T.warning }}>📋 Your Case Summary</span>
              <button onClick={() => setSummaryEditing(!summaryEditing)} style={{
                background: "transparent", border: `1px solid ${T.warning}60`, color: T.warning,
                borderRadius: "6px", padding: "4px 12px", fontSize: "11px", cursor: "pointer",
                fontWeight: 600, fontFamily: T.fontBody
              }}>{summaryEditing ? "Save" : "Edit"}</button>
            </div>
            <div style={{ fontSize: "13px", color: T.text, lineHeight: "1.9" }}>
              <div><span style={{ color: T.textMuted }}>Issue:</span> {ctx.character}</div>
              <div><span style={{ color: T.textMuted }}>Order:</span> {ctx.orderId} — {ctx.item}</div>
              <div>
                <span style={{ color: T.textMuted }}>What you'd like:</span>{" "}
                {summaryEditing ? (
                  <input value={summaryRes} onChange={e => setSummaryRes(e.target.value)} style={{
                    border: `1px solid ${T.warning}60`, borderRadius: "4px", padding: "3px 8px",
                    fontSize: "13px", width: "100%", marginTop: "4px", background: T.bgCard,
                    color: T.text, fontFamily: T.fontBody, outline: "none"
                  }} />
                ) : summaryRes}
              </div>
            </div>
            <div style={{ marginTop: "12px", fontSize: "12px", color: T.textMuted, fontStyle: "italic" }}>
              ✓ Your specialist will have this context — no need to repeat yourself.
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggestions */}
      {sugg.length > 0 && (
        <div style={{ padding: "10px 16px", display: "flex", gap: "8px", flexWrap: "wrap", borderTop: `1px solid ${T.border}` }}>
          {sugg.map((s, i) => (
            <button key={i} onClick={() => send(s)} style={{
              background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: "20px",
              padding: "8px 14px", fontSize: "12px", color: T.textSecondary, cursor: "pointer",
              lineHeight: "1.4", textAlign: "left", maxWidth: "48%", fontFamily: T.fontBody,
              transition: "all 0.2s"
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent + "60"; e.currentTarget.style.color = T.text; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.color = T.textSecondary; }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{
        padding: "14px 16px", borderTop: `1px solid ${T.border}`,
        display: "flex", gap: "10px", background: T.bgCard
      }}>
        <input
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") send(input); }}
          placeholder={escalated ? "Waiting for specialist…" : showOrderSelect ? "Or type your question…" : "Type a message…"}
          disabled={escalated}
          style={{
            flex: 1, border: `1px solid ${T.border}`, borderRadius: "22px",
            padding: "11px 18px", fontSize: "13px", outline: "none",
            background: escalated ? T.bgSurface : T.bg, color: T.text,
            fontFamily: T.fontBody, transition: "border-color 0.2s",
            "::placeholder": { color: T.textMuted }
          }}
          onFocus={e => e.target.style.borderColor = T.accent + "80"}
          onBlur={e => e.target.style.borderColor = T.border}
        />
        <button onClick={() => send(input)} disabled={!input.trim() || aiTyping || escalated} style={{
          background: input.trim() && !aiTyping && !escalated
            ? `linear-gradient(135deg, ${T.customerBubble}, ${T.accent})`
            : T.bgSurface,
          color: "#fff", border: "none", borderRadius: "50%",
          width: "40px", height: "40px", cursor: input.trim() ? "pointer" : "default",
          fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s", flexShrink: 0,
          boxShadow: input.trim() ? "0 2px 12px rgba(108,92,231,0.3)" : "none"
        }}>↑</button>
      </div>
    </div>
  );
}

// Employee View
function EmployeeView({ scenario, escalatedChat }) {
  const [tone, setTone] = useState("empathetic");
  const [draftText, setDraftText] = useState("");
  const [draftLoading, setDraftLoading] = useState(false);
  const [agentMsg, setAgentMsg] = useState("");
  const [chatLog, setChatLog] = useState([]);
  const [activeTab, setActiveTab] = useState("context");
  const chatEndRef = useRef(null);
  const sRef = useRef(scenario.id);

  useEffect(() => { if (sRef.current !== scenario.id) { setChatLog([]); setDraftText(""); setAgentMsg(""); setActiveTab("context"); sRef.current = scenario.id; } }, [scenario]);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatLog]);
  useEffect(() => { if (escalatedChat.length) setChatLog(escalatedChat); }, [escalatedChat]);

  const genDraft = useCallback(async (t) => {
    if (!chatLog.length) return;
    setDraftLoading(true);
    setDraftText(await generateDraft(scenario, t));
    setDraftLoading(false);
  }, [chatLog.length, scenario]);

  useEffect(() => { if (chatLog.length) genDraft(tone); }, [chatLog.length, tone, genDraft]);

  const handleSend = () => { if (!agentMsg.trim()) return; setChatLog(p => [...p, { role: "agent", text: agentMsg, time: getTime() }]); setAgentMsg(""); };

  const ctx = scenario.context;
  const pol = scenario.policy;
  const tones = [
    { key: "empathetic", label: "Empathetic" },
    { key: "balanced", label: "Balanced" },
    { key: "firm", label: "Firm" }
  ];
  const tabs = [
    { key: "context", label: "Context" },
    { key: "alternatives", label: "Alternatives" },
    { key: "equity", label: "Equity" },
    { key: "draft", label: "Draft" }
  ];

  return (
    <div style={{ display: "flex", height: "100%", background: T.bg, fontFamily: T.fontBody, color: T.text }}>
      {/* Chat Panel */}
      <div style={{ width: "380px", minWidth: "340px", display: "flex", flexDirection: "column", borderRight: `1px solid ${T.border}`, background: T.bgCard }}>
        {/* Customer Header */}
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "38px", height: "38px", borderRadius: "50%",
            background: `linear-gradient(135deg, ${T.accent}, ${T.customerBubble})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 700, fontSize: "13px",
            boxShadow: `0 2px 12px ${T.accentGlow}`
          }}>
            {ctx.customerName.split(" ").map(n => n[0]).join("")}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: "14px" }}>{ctx.customerName}</div>
            <div style={{ fontSize: "11px", color: T.textMuted, marginTop: "1px" }}>{ctx.loyaltyTier}</div>
          </div>
          <EmotionBadge score={ctx.emotionScore} />
        </div>

        {/* Chat Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
          {chatLog.length === 0 && (
            <div style={{ textAlign: "center", color: T.textMuted, fontSize: "13px", marginTop: "60px" }}>
              <div style={{ fontSize: "36px", marginBottom: "12px", opacity: 0.5, color: T.textMuted }}>—</div>
              <div style={{ fontWeight: 500 }}>Waiting for escalation</div>
              <div style={{ fontSize: "11px", marginTop: "6px", color: T.textMuted }}>Walk through Customer View first</div>
            </div>
          )}
          {chatLog.length > 0 && (
            <div style={{
              textAlign: "center", fontSize: "11px", color: T.accent, margin: "0 auto 20px",
              padding: "5px 14px", background: T.accentGlow, borderRadius: "99px",
              border: `1px solid ${T.accent}30`, width: "fit-content", fontWeight: 500
            }}>
              Escalated to you
            </div>
          )}
          {chatLog.map((msg, i) => {
            const isC = msg.role === "customer", isA = msg.role === "agent";
            return (
              <div key={i} style={{
                display: "flex", flexDirection: "column",
                alignItems: isC ? "flex-start" : "flex-end",
                marginBottom: "14px", animation: "fadeUp 0.3s ease"
              }}>
                <div style={{ fontSize: "10px", color: T.textMuted, marginBottom: "4px", fontWeight: 500 }}>
                  {isC ? ctx.customerName : isA ? "You" : "AI Bot"} · {msg.time}
                </div>
                <div style={{
                  background: isC ? T.bgBubble : isA
                    ? `linear-gradient(135deg, ${T.accent}, ${T.accent}cc)`
                    : T.bgBubble,
                  color: isA ? "#fff" : T.text,
                  padding: "11px 15px", borderRadius: "14px",
                  borderTopLeftRadius: isC ? "4px" : "14px",
                  borderTopRightRadius: isC ? "14px" : "4px",
                  maxWidth: "88%", fontSize: "13px", lineHeight: "1.55",
                  border: isA ? "none" : `1px solid ${T.bgBubbleBorder}`,
                  boxShadow: isA ? `0 2px 12px ${T.accentGlow}` : "none",
                  whiteSpace: "pre-wrap"
                }}>
                  {msg.text}
                </div>
              </div>
            );
          })}
          <div ref={chatEndRef} />
        </div>

        {/* Agent Input */}
        <div style={{ padding: "14px 16px", borderTop: `1px solid ${T.border}`, display: "flex", gap: "8px" }}>
          <textarea
            value={agentMsg} onChange={e => setAgentMsg(e.target.value)}
            placeholder={chatLog.length ? "Type your reply…" : "Waiting…"}
            disabled={!chatLog.length} rows={2}
            style={{
              flex: 1, resize: "none", border: `1px solid ${T.border}`, borderRadius: T.radiusSm,
              padding: "10px 14px", fontSize: "13px", fontFamily: T.fontBody, outline: "none",
              background: T.bg, color: T.text, transition: "border-color 0.2s"
            }}
            onFocus={e => e.target.style.borderColor = T.accent + "80"}
            onBlur={e => e.target.style.borderColor = T.border}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
          />
          <button onClick={handleSend} disabled={!agentMsg.trim()} style={{
            background: agentMsg.trim()
              ? `linear-gradient(135deg, ${T.accent}, ${T.accent}cc)`
              : T.bgSurface,
            color: "#fff", border: "none", borderRadius: T.radiusSm,
            padding: "0 20px", fontWeight: 600, fontSize: "13px",
            cursor: agentMsg.trim() ? "pointer" : "default", fontFamily: T.fontBody,
            transition: "all 0.2s",
            boxShadow: agentMsg.trim() ? `0 2px 12px ${T.accentGlow}` : "none"
          }}>Send</button>
        </div>
      </div>

      {/* Copilot Panel */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Copilot Header */}
        <div style={{
          padding: "16px 24px", display: "flex", alignItems: "center", gap: "10px",
          borderBottom: `1px solid ${T.border}`
        }}>
          <div style={{
            width: "8px", height: "8px", borderRadius: "50%",
            background: T.accent, boxShadow: `0 0 8px ${T.accent}60`
          }}></div>
          <div style={{ fontWeight: 700, fontSize: "15px" }}>AI Copilot</div>
          <span style={{
            marginLeft: "auto", fontSize: "11px", fontWeight: 600,
            color: chatLog.length ? T.success : T.textMuted,
            background: chatLog.length ? T.successBg : T.bgSurface,
            padding: "4px 12px", borderRadius: "99px",
            border: `1px solid ${chatLog.length ? T.successBorder : T.border}`
          }}>
            {chatLog.length ? "● Live" : "○ Standby"}
          </span>
        </div>

        {/* Tabs */}
        {chatLog.length > 0 && (
          <div style={{
            display: "flex", gap: "2px", padding: "0 24px",
            borderBottom: `1px solid ${T.border}`, background: T.bgCard
          }}>
            {tabs.map(t => (
              <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
                background: "transparent",
                color: activeTab === t.key ? T.accentLight : T.textMuted,
                border: "none", borderBottom: activeTab === t.key ? `2px solid ${T.accent}` : "2px solid transparent",
                padding: "12px 16px", fontSize: "12px", fontWeight: 600,
                cursor: "pointer", fontFamily: T.fontBody, transition: "all 0.2s",
                letterSpacing: "0.01em"
              }}>
                {t.label}
              </button>
            ))}
          </div>
        )}

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px 28px" }}>
          {!chatLog.length ? (
            <div style={{ textAlign: "center", color: T.textMuted, padding: "80px 20px", fontSize: "14px" }}>
              <div style={{ fontSize: "44px", marginBottom: "16px", opacity: 0.4, color: T.textMuted }}>—</div>
              <div style={{ fontWeight: 500, color: T.textSecondary }}>Dashboard activates on escalation</div>
              <div style={{ fontSize: "12px", marginTop: "8px" }}>Switch to Customer View to start the flow</div>
            </div>
          ) : (<>

          {/* Case Summary — always visible */}
          <div style={{
            background: T.warningBg, border: `1px solid ${T.warningBorder}`,
            borderRadius: T.radius, padding: "16px", marginBottom: "20px"
          }}>
            <div style={{ fontWeight: 700, fontSize: "13px", color: T.warning, marginBottom: "8px" }}>Case Summary</div>
            {ctx.emotionalContext && (
              <div style={{
                background: "rgba(255,170,0,0.06)", borderRadius: T.radiusSm,
                padding: "10px 12px", marginBottom: "10px", fontSize: "12px",
                color: T.warning, lineHeight: "1.6",
                borderLeft: `3px solid ${T.warning}`
              }}>
                <strong>Emotional Context:</strong> {ctx.emotionalContext}
              </div>
            )}
            <div style={{ fontSize: "13px", lineHeight: "2", color: T.text }}>
              <div><span style={{ color: T.textMuted }}>Customer:</span> {ctx.customerName} ({ctx.loyaltyTier})</div>
              <div><span style={{ color: T.textMuted }}>Order:</span> {ctx.orderId} — {ctx.item}</div>
              <div><span style={{ color: T.textMuted }}>Amount:</span> {ctx.amount}</div>
              <div><span style={{ color: T.textMuted }}>Desired:</span> {ctx.desiredResolution}</div>
            </div>
          </div>

          {/* CONTEXT TAB */}
          {activeTab === "context" && (
            <div style={{ animation: "fadeUp 0.3s ease" }}>
              <div style={{
                background: T.bgCard, border: `1px solid ${T.border}`,
                borderRadius: T.radius, padding: "16px", marginBottom: "16px"
              }}>
                <div style={{ fontWeight: 700, fontSize: "13px", marginBottom: "12px", color: T.accentLight }}>
                  Emotional Journey
                </div>
                <EmotionJourney journey={ctx.emotionJourney} />
              </div>
              <div style={{
                background: T.bgCard, border: `1px solid ${T.border}`,
                borderRadius: T.radius, padding: "16px"
              }}>
                <div style={{ fontWeight: 700, fontSize: "13px", marginBottom: "12px", color: T.accentLight }}>
                  Policy Reference
                </div>
                <div style={{
                  background: T.dangerBg, borderLeft: `3px solid ${T.danger}`,
                  padding: "12px 14px", borderRadius: `0 ${T.radiusSm} ${T.radiusSm} 0`, marginBottom: "12px"
                }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, color: T.danger, marginBottom: "3px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    {pol.title}
                  </div>
                  <div style={{ fontSize: "13px", color: T.text, lineHeight: 1.5 }}>{pol.rule}</div>
                </div>
                <div style={{
                  background: T.successBg, borderLeft: `3px solid ${T.success}`,
                  padding: "12px 14px", borderRadius: `0 ${T.radiusSm} ${T.radiusSm} 0`, marginBottom: "10px"
                }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, color: T.success, marginBottom: "3px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    Exceptions
                  </div>
                  <div style={{ fontSize: "13px", color: T.text, lineHeight: 1.5 }}>{pol.exceptions}</div>
                </div>
                <div style={{ fontSize: "11px", color: T.textMuted, fontStyle: "italic" }}>Source: {pol.source}</div>
              </div>
            </div>
          )}

          {/* ALTERNATIVES TAB */}
          {activeTab === "alternatives" && (
            <div style={{ animation: "fadeUp 0.3s ease" }}>
              <div style={{
                background: T.successBg, border: `1px solid ${T.successBorder}`,
                borderRadius: T.radius, padding: "14px", marginBottom: "16px"
              }}>
                <div style={{ fontSize: "13px", color: T.success, fontWeight: 600 }}>
                  Even when policy says "no" — here's what we CAN offer:
                </div>
              </div>
              {scenario.alternatives.map((alt, i) => (
                <div key={i} style={{
                  background: T.bgCard, border: `1px solid ${alt.available ? T.border : T.borderLight}`,
                  borderRadius: T.radius, padding: "16px", marginBottom: "10px",
                  opacity: alt.available ? 1 : 0.4, display: "flex", gap: "14px", alignItems: "flex-start",
                  transition: "all 0.2s", animation: `slideRight 0.3s ease ${i * 0.05}s both`
                }}
                  onMouseEnter={e => { if (alt.available) e.currentTarget.style.borderColor = T.accent + "40"; }}
                  onMouseLeave={e => { if (alt.available) e.currentTarget.style.borderColor = T.border; }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: "13px", color: T.text, marginBottom: "4px" }}>
                      {alt.title}
                      {!alt.available && <span style={{ fontSize: "11px", color: T.textMuted, fontWeight: 400, marginLeft: "8px" }}>(Unavailable)</span>}
                    </div>
                    <div style={{ fontSize: "12.5px", color: T.textSecondary, lineHeight: "1.55" }}>{alt.desc}</div>
                  </div>
                  {alt.available && (
                    <button onClick={() => setAgentMsg(p => p + (p ? "\n\n" : "") + `I'd like to offer: ${alt.title} — ${alt.desc}`)} style={{
                      background: T.accentGlow, border: `1px solid ${T.accent}30`,
                      borderRadius: "6px", padding: "7px 14px", fontSize: "11px",
                      color: T.accentLight, fontWeight: 600, cursor: "pointer",
                      whiteSpace: "nowrap", fontFamily: T.fontBody, transition: "all 0.2s"
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = T.accentGlowStrong; }}
                      onMouseLeave={e => { e.currentTarget.style.background = T.accentGlow; }}
                    >+ Add</button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* EQUITY TAB */}
          {activeTab === "equity" && (
            <div style={{ animation: "fadeUp 0.3s ease" }}>
              {scenario.equity.flag && (
                <div style={{
                  background: T.dangerBg, border: `1px solid ${T.dangerBorder}`,
                  borderRadius: T.radius, padding: "16px", marginBottom: "16px",
                  animation: "glow 2s ease-in-out infinite"
                }}>
                  <div style={{ fontSize: "13px", color: T.danger, fontWeight: 700, marginBottom: "6px" }}>Equity Alert</div>
                  <div style={{ fontSize: "13px", color: T.text, lineHeight: "1.55" }}>{scenario.equity.flag}</div>
                </div>
              )}
              <div style={{
                background: T.bgCard, border: `1px solid ${T.border}`,
                borderRadius: T.radius, padding: "16px", marginBottom: "16px"
              }}>
                <div style={{ fontWeight: 700, fontSize: "13px", marginBottom: "14px", color: T.accentLight }}>
                  Resolution Consistency
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "13px" }}>
                  <div style={{ background: T.bgSurface, borderRadius: T.radiusSm, padding: "14px", border: `1px solid ${T.borderLight}` }}>
                    <div style={{ color: T.textMuted, fontSize: "11px", marginBottom: "6px", fontWeight: 500 }}>Similar Cases</div>
                    <div style={{ fontWeight: 700, fontSize: "22px", color: T.text }}>{scenario.equity.similarCases}</div>
                  </div>
                  <div style={{ background: T.bgSurface, borderRadius: T.radiusSm, padding: "14px", border: `1px solid ${T.borderLight}` }}>
                    <div style={{ color: T.textMuted, fontSize: "11px", marginBottom: "6px", fontWeight: 500 }}>Approval Rate</div>
                    <div style={{ fontWeight: 700, fontSize: "22px", color: T.text }}>{scenario.equity.approvalRate}</div>
                  </div>
                </div>
                <div style={{ background: T.bgSurface, borderRadius: T.radiusSm, padding: "14px", marginTop: "10px", border: `1px solid ${T.borderLight}` }}>
                  <div style={{ color: T.textMuted, fontSize: "11px", marginBottom: "6px", fontWeight: 500 }}>Typical Resolutions</div>
                  <div style={{ fontWeight: 500, fontSize: "13px" }}>{scenario.equity.avgResolution}</div>
                </div>
              </div>
              <div style={{
                background: T.bgCard, border: `1px solid ${T.border}`,
                borderRadius: T.radius, padding: "16px"
              }}>
                <div style={{ fontWeight: 700, fontSize: "13px", marginBottom: "12px", color: T.accentLight }}>Fairness Checklist</div>
                {[
                  "Have I reviewed the customer's full history?",
                  "Am I applying the same standard as similar cases?",
                  "Would I make this same decision regardless of who the customer is?",
                  "Have I offered all available alternatives?"
                ].map((q, i) => (
                  <label key={i} style={{
                    display: "flex", alignItems: "center", gap: "10px",
                    padding: "8px 0", fontSize: "13px", color: T.textSecondary, cursor: "pointer",
                    borderBottom: i < 3 ? `1px solid ${T.borderLight}` : "none"
                  }}>
                    <input type="checkbox" style={{ width: "16px", height: "16px", accentColor: T.accent }} />
                    {q}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* DRAFT TAB */}
          {activeTab === "draft" && (
            <div style={{ animation: "fadeUp 0.3s ease" }}>
              <div style={{ display: "flex", gap: "6px", marginBottom: "16px" }}>
                {tones.map(t => (
                  <button key={t.key} onClick={() => setTone(t.key)} style={{
                    background: tone === t.key ? T.accent : T.bgSurface,
                    color: tone === t.key ? "#fff" : T.textSecondary,
                    border: `1px solid ${tone === t.key ? T.accent : T.border}`,
                    borderRadius: T.radiusSm, padding: "8px 16px", fontSize: "12px",
                    fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
                    fontFamily: T.fontBody,
                    boxShadow: tone === t.key ? `0 2px 12px ${T.accentGlow}` : "none"
                  }}>{t.label}</button>
                ))}
              </div>
              {draftLoading ? (
                <div style={{
                  padding: "48px 20px", textAlign: "center", color: T.textMuted,
                  background: T.bgCard, borderRadius: T.radius, border: `1px solid ${T.border}`
                }}>
                  <div style={{ fontSize: "13px", marginBottom: "10px", animation: "pulse 1.2s infinite", color: T.textMuted }}>···</div>
                  <div style={{ fontWeight: 500, fontSize: "13px" }}>Generating {tone} draft…</div>
                </div>
              ) : (
                <textarea value={draftText} onChange={e => setDraftText(e.target.value)} rows={10} style={{
                  width: "100%", border: `1px solid ${T.border}`, borderRadius: T.radiusSm,
                  padding: "14px", fontSize: "13px", fontFamily: T.fontBody, lineHeight: "1.65",
                  resize: "vertical", outline: "none", boxSizing: "border-box",
                  background: T.bgCard, color: T.text, transition: "border-color 0.2s"
                }}
                  onFocus={e => e.target.style.borderColor = T.accent + "80"}
                  onBlur={e => e.target.style.borderColor = T.border}
                />
              )}
              <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                <button onClick={() => setAgentMsg(draftText)} disabled={draftLoading} style={{
                  background: draftLoading ? T.bgSurface : `linear-gradient(135deg, ${T.accent}, ${T.accent}cc)`,
                  color: "#fff", border: "none", borderRadius: T.radiusSm,
                  padding: "11px 20px", fontSize: "13px", fontWeight: 600,
                  cursor: draftLoading ? "default" : "pointer", flex: 1, fontFamily: T.fontBody,
                  boxShadow: draftLoading ? "none" : `0 2px 16px ${T.accentGlow}`,
                  transition: "all 0.2s"
                }}>Use This Draft →</button>
                <button onClick={() => genDraft(tone)} disabled={draftLoading} style={{
                  background: T.bgSurface, color: T.textSecondary,
                  border: `1px solid ${T.border}`, borderRadius: T.radiusSm,
                  padding: "11px 20px", fontSize: "13px", fontWeight: 600,
                  cursor: "pointer", fontFamily: T.fontBody, transition: "all 0.2s"
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = T.accent + "60"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = T.border}
                >Regenerate</button>
              </div>
            </div>
          )}
          </>)}
        </div>
      </div>
    </div>
  );
}

// Main App 
export default function App() {
  const [view, setView] = useState("customer");
  const [sIdx, setSIdx] = useState(0);
  const [escChat, setEscChat] = useState([]);
  const [notif, setNotif] = useState(false);
  const scenario = SCENARIOS[sIdx];

  const onEsc = () => { setEscChat(scenario.escalatedChat); setNotif(true); };
  const switchS = (i) => { setSIdx(i); setEscChat([]); setNotif(false); setView("customer"); };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", fontFamily: T.fontBody, background: T.bg }}>
      <style>{globalStyles}</style>

      {/* Top Bar */}
      <div style={{
        display: "flex", alignItems: "center", padding: "0 20px", height: "52px",
        background: T.bgCard, borderBottom: `1px solid ${T.border}`, gap: "8px", flexWrap: "wrap", flexShrink: 0
      }}>
        <span style={{
          color: T.textMuted, fontSize: "11px", fontWeight: 600,
          letterSpacing: "0.08em", textTransform: "uppercase", marginRight: "4px"
        }}>Scenario</span>

        {SCENARIOS.map((s, i) => (
          <button key={s.id} onClick={() => switchS(i)} style={{
            background: sIdx === i ? T.bgSurface : "transparent",
            color: sIdx === i ? T.text : T.textMuted,
            border: sIdx === i ? `1px solid ${T.border}` : "1px solid transparent",
            borderRadius: T.radiusSm, padding: "6px 14px", fontSize: "12px",
            cursor: "pointer", fontWeight: 500, fontFamily: T.fontBody, transition: "all 0.2s"
          }}
            onMouseEnter={e => { if (sIdx !== i) e.currentTarget.style.color = T.textSecondary; }}
            onMouseLeave={e => { if (sIdx !== i) e.currentTarget.style.color = T.textMuted; }}
          >{s.label}</button>
        ))}

        <div style={{ width: "1px", height: "20px", background: T.border, margin: "0 8px" }} />

        <span style={{
          color: T.textMuted, fontSize: "11px", fontWeight: 600,
          letterSpacing: "0.08em", textTransform: "uppercase", marginRight: "4px"
        }}>View</span>

        <button onClick={() => setView("customer")} style={{
          background: view === "customer" ? T.customerBubble : "transparent",
          color: view === "customer" ? "#fff" : T.textMuted,
          border: view === "customer" ? `1px solid ${T.customerBubble}` : `1px solid ${T.border}`,
          borderRadius: T.radiusSm, padding: "6px 18px", fontSize: "12px",
          fontWeight: 600, cursor: "pointer", fontFamily: T.fontBody, transition: "all 0.2s"
        }}>Customer</button>

        <button onClick={() => { setView("employee"); setNotif(false); }} style={{
          background: view === "employee" ? T.accent : "transparent",
          color: view === "employee" ? "#fff" : T.textMuted,
          border: view === "employee" ? `1px solid ${T.accent}` : `1px solid ${T.border}`,
          borderRadius: T.radiusSm, padding: "6px 18px", fontSize: "12px",
          fontWeight: 600, cursor: "pointer", fontFamily: T.fontBody, position: "relative", transition: "all 0.2s"
        }}>
          Employee
          {notif && view !== "employee" && (
            <span style={{
              position: "absolute", top: "-4px", right: "-4px",
              width: "10px", height: "10px", background: T.danger, borderRadius: "50%",
              border: `2px solid ${T.bgCard}`, animation: "notifPulse 1.5s ease infinite"
            }} />
          )}
        </button>

        <span style={{
          marginLeft: "auto", fontSize: "11px", color: T.textMuted, fontStyle: "italic",
          fontFamily: T.fontMono
        }}>
          {view === "customer" ? "select order → action → chat" : "copilot • context • equity • draft"}
        </span>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div style={{ height: "100%", display: view === "customer" ? "block" : "none" }}>
          <CustomerView scenario={scenario} onEscalated={onEsc} />
        </div>
        <div style={{ height: "100%", display: view === "employee" ? "flex" : "none" }}>
          <EmployeeView scenario={scenario} escalatedChat={escChat} />
        </div>
      </div>
    </div>
  );
}