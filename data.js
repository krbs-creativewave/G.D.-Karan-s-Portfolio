// Edit only this file to add work. Format: P(title, category, notes, tools, [label, file], ...)
const EMAIL = 'krb.creativewave@gmail.com';
const SOCIALS = [
  ['Behance', 'Bē', 'https://www.behance.net/karanrai35'],
  ['LinkedIn', 'in', 'https://www.linkedin.com/in/karan-rai-80037744a/'],
  ['Instagram', 'IG', 'https://www.instagram.com/krb.s_creativewave/'],
  ['YouTube', '▶', 'https://www.youtube.com/@KRB.s_CreativeWave'],
  ['X', '𝕏', 'https://x.com/krbcreativewave'] // <- apna X handle daalo
];
const PHOTOS = ['Cinematic Portrait with Purple Rim Light.png', 'ChatGPT Image Oct 9, 2026, 08_44_48 PM.png'];
const P = (t, c, n, tools, ...v) => ({ t, c, n, tools, v });
const PS = 'Photoshop', AI = 'Illustrator';
const PROJECTS = [
  P('Rule of the World', 'thumbnails', 'Three documentary concepts: golden empire, chessboard and crowned globe.', PS, ['Golden empire', 'Rule of the World_ Golden Empire.png'], ['Chessboard', 'Final thumbnail-1.jpg'], ['Crowned globe', 'Final thumbnail-2.jpg']),
  P('GTA 6 Secret Heist', 'thumbnails', 'Cinematic gaming thumbnail.', PS, ['Final', 'GTA-6-Heist-Thumbnail-v2.png']),
  P('Samsung Galaxy S24 Ultra', 'banners', 'Launch ad banner.', PS,
    // ['Before','s24-before.jpg'],
    ['Concept 01', 'Banner -1 -- Samsung Galaxy S24 Ultra---.jpg']
    // ,['Concept 02','s24-concept-2.jpg']
  ),
  // File add karne ke baad uncomment karo:
  // P('2nd Monitor Unboxing Makeover','thumbnails','Studio redesign for a creator outreach pitch.',PS,['Before','monitor-before.jpg'],['After','monitor-after.jpg']),
  P('Exposé thumbnail series', 'thumbnails', 'Documentary-style split and tear compositions.', PS, ['ChatGPT Astra', 'Dhruv Rathee style thumbnail -1.jpg'], ['Split tear', 'Dhruv Rathee style thumbnail -2.jpg']),
  P('Best Laptops: 25K vs 3 Lakh', 'thumbnails', 'Tech comparison thumbnail.', PS, ['Final', 'Khushalsky-thumbnail-laptops.jpg']),
  P('Minecraft Day 1 vs Day 100', 'thumbnails', 'Progression thumbnail.', PS, ['Final', 'Minecraft--Day-1_vs_Day-100--Thumbnail-v1.jpg']),
  P('Top 5 AI Tools', 'thumbnails', 'Tech thumbnail.', PS, ['Final', 'Layer 11.jpg']),
  P('Job: ₹5 Lakh vs ₹50 Lakh', 'thumbnails', 'Finance thumbnail.', PS, ['Final', 'Thumbnail-1.jpg']),
  P('Facebook $500 Bonus', 'thumbnails', 'Thumbnail concept.', PS, ['Concept', 'Sample Thumbnail Concept - Facebook $500 Bonus.jpg']),
  P('Photoshop in 29 Minutes', 'thumbnails', 'Tutorial thumbnails.', PS, ['Masterclass', 'Photoshop in 29 Minutes Thumbnail.jpg'], ['Remove BG lesson', 'Thumbnail-2.jpg']),
  P('Logitech G502 HERO', 'banners', 'Gaming mouse ad: Precision Unleashed.', PS, ['Final', 'Logitech-Mouse-Poster.jpg']),
  P('PS5 DualSense Cosmic Red', 'banners', 'Product ad poster.', PS, ['Final', 'PS-5_ad_poster.jpg']),
  P('Apple AirPods', 'banners', 'Small earbuds, big moments.', PS, ['Final', 'Earpods-ad-banner-Recovered.jpg']),
  P('Apple Watch Series 5', 'banners', 'Podium product showcase.', PS, ['Final', 'Banner -2 -- Apple watch S5.jpg']),
  P('LG AC: Desert Penguin', 'banners', 'Creative campaign concept.', 'AI image generation, Photoshop', ['Final', 'ChatGPT Image Sep 20, 2026, 10_08_04 PM.jpg']),
  P('Maruti Suzuki Swift Dzire', 'banners', 'Automotive poster.', PS, ['Final', 'MARUTI-SUZUKI--DZIRE-POSTER-Recovered-Recovered.jpg']),
  P('Personal brand header', 'banners', 'Channel banner for my own brand.', PS, ['Final', 'YT banner.png']),
  P('AiGeeks cybersecurity audit', 'b2b', 'B2B social ad.', PS, ['Flyer 01', 'AiGeeks_social-media_post-1.jpg']),
  P('Plastic waste monster', 'b2b', 'Plastic pollution campaign.', PS, ['Final', 'Plastic Waste Monster Chase.jpg']),
  P('Every cut takes a breath', 'b2b', 'Environmental metaphor ad.', PS, ['Final', 'Metaphor-ad-v2.jpg']),
  P('Diwali greetings', 'b2b', 'Two festive art directions.', PS, ['Light and Strength', 'Golden Diwali Light and Strength.png'], ['Royal blue and gold', 'Diwali-2026-Design.jpg']),
  P('Gandhi Jayanti tributes', 'b2b', 'Two tribute designs.', PS, ['Charkha silhouette', 'Gandhi-Jayanti-Design-3.jpg'], ['Tribute', 'Gandhi jayanti design.jpg']),
  P('Bhagat Singh Jayanti', 'b2b', 'National tribute poster.', PS, ['Final', 'Bhagat Singh Jayanti Design.jpg']),
  P('BSF Raising Day', 'b2b', 'Duty Unto Death tribute.', PS, ['Final', 'BSF-Raising-Day-Design.jpg']),
  P('Birthday posters', 'b2b', 'Personalised celebration posters.', PS, ['Devesh', 'assignment -Recovered-Recovered.jpg'], ['Bimal', 'Untitled-1.jpg']),
  ...[['Bakers Kitchen', 'bakers-kitchen'], ['Firm Foundation Ltd.', 'firm-foundation'], ['Nexit Construction Ltd.', 'nexit-construction'], ['Pamela Learning Centre', 'pamela-learning-centre'], ['Young Stars Football Club', 'young-stars-football'], ['Zina Logistics Ltd.', 'zina-logistics']]
    .map(([name, s]) => P(name, 'brand', 'Brand identity presentations.', AI, ['Presentation 01', s + '-01-brand-identity.pdf'], ['Presentation 02', s + '-02-brand-identity.pdf']))
];
// Apni videos /videos folder mein isi naam se daalo; unused lines delete kar do
const REELS = [
  { t: 'Colour Theory in 30s', f: '/videos/colour-theory-30s.mp4', tags: ['Motion graphics', 'Kinetic captions'] },
  { t: 'Short-form edit', f: 'videos/reel-02.mp4', tags: ['Reels / Shorts', 'Sound design'] },
  { t: 'AI-assisted UGC', f: 'videos/reel-03.mp4', tags: ['AI workflow', 'Colour grading'] }
];
