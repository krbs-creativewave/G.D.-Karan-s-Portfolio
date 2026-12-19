// Edit only this file to add work. Format: P(title, category, notes, tools, [label, file], ...)
const EMAIL = 'krb.creativewave@gmail.com';
const SOCIALS = [
  ['Behance', 'Bē', 'https://www.behance.net/karanrai35'],
  ['LinkedIn', 'in', 'https://www.linkedin.com/in/karan-rai-80037744a/'],
  ['Instagram', 'IG', 'https://www.instagram.com/krb.s_creativewave/'],
  ['YouTube', '▶', 'https://www.youtube.com/@KRB.s_CreativeWave'],
  ['X', '𝕏', 'https://x.com/krbcreativewave'] // <- apna X handle daalo
];
const LOGO = 'KRB_CreativeWave_Emblem.png'; // personal brand emblem (header, footer, favicon)
const PHOTOS = ['Cinematic Portrait with Purple Rim Light.png', 'ChatGPT Image Oct 9, 2026, 08_44_48 PM.png'];
const P = (t, c, n, tools, ...v) => ({ t, c, n, tools, v });
const PS = 'Photoshop', AI = 'Illustrator';
const PROJECTS = [
  P('Rule of the World', 'thumbnails', 'Three documentary concepts: golden empire, chessboard and crowned globe.', PS, ['Golden empire', 'Rule of the World_ Golden Empire.png'], ['Chessboard', 'Final thumbnail-1.jpg'], ['Crowned globe', 'Final thumbnail-2.jpg']),
  P('GTA 6 Secret Heist', 'thumbnails', 'Cinematic gaming thumbnail.', PS, ['Final', 'GTA-6-Heist-Thumbnail-v2.png'], ['Version 1', 'GTA-6-Heist-Thumbnail-v1.png']),
  P('Samsung Galaxy S24 Ultra', 'banners', 'Launch ad banner.', PS, ['Concept 01', 'Banner -1 -- Samsung Galaxy S24 Ultra---.jpg'], ['Version 1', 'Samsung Galaxy S24 Ultra_Next-Gen AI__V1.png'], ['Version 2', 'Samsung Galaxy S24 Ultra_Next-Gen AI__V2.png']),
  P('2nd Monitor Unboxing Makeover', 'thumbnails', 'Thumbnail redesign for a creator outreach pitch: before and after, and then new versions.', PS, ['Before / After', 'Nishant-saini_2nd-Monitor_Thumbnails_Before-After_for-instagram.png'], ['V1', 'Nishant-saini_2nd-Monitor-Unboxing_Thumbnail.png'], ['V2', 'Unboxing_My_2nd_Monitor_Thumbnail.png']),
  P('Exposé thumbnail series', 'thumbnails', 'Documentary-style split and tear compositions.', PS, ['ChatGPT Astra', 'Dhruv Rathee style thumbnail -1.jpg'], ['Split tear', 'Dhruv Rathee style thumbnail -2.jpg']),
  P('Best Laptops: 25K vs 3 Lakh', 'thumbnails', 'Tech comparison thumbnail.', PS, ['Final', 'Khushalsky-thumbnail-laptops.jpg']),
  P('Minecraft Day 1 vs Day 100', 'thumbnails', 'Progression thumbnail.', PS, ['Final', 'Minecraft--Day-1_vs_Day-100--Thumbnail-v1.png']),
  P('Top 5 AI Tools', 'thumbnails', 'Tech thumbnail.', PS, ['Final', 'Layer 11.jpg'], ['Version 2', 'Layer_9.png']),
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
  P('AiGeeks cybersecurity audit', 'b2b', 'B2B social ad.', PS, ['Social post', 'AiGeeks_social-media_post-1.png']),
  P('AiGeeks Enterprise Security Audit', 'b2b', 'Case study: two one-pager layout directions, roadmap-led and shield-led.', PS, ['Case study cover', 'AiGeeks_Behance_Cover.png'], ['Roadmap-led', 'aigeeks_security_audit_flyer_design-1.png'], ['Shield-led', 'aigeeks_security_audit_flyer_design-2.png']),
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
// Two motion projects. Put the video files in the /videos folder with these names.
const REELS = [
  { t: 'Colour Theory in 30s', f: 'videos/colour-theory-30s.mp4', d: 'A 30-second explainer built from motion graphics and kinetic captions.', tags: ['Motion graphics', 'Kinetic captions'] },
  { t: 'Short-form edit', f: 'videos/reel-02.mp4', d: 'A vertical Reels/Shorts edit with sound design and a colour grade.', tags: ['Reels / Shorts', 'Sound design'] }
];
const SERVICES = [
  ['Graphic design', 'Ads, banners and campaign visuals that put the product first.'],
  ['YouTube thumbnail design', 'High-CTR thumbnails that stay readable at small sizes.'],
  ['Social media design', 'Posts, greetings and creatives sized for each platform.'],
  ['Brand identity', 'Vector logos, colour and type guides, and identity presentations.'],
  ['Poster design', 'Event, tribute and awareness posters for print or screen.'],
  ['Motion graphics and video editing', 'Reels and Shorts with captions, sound design and colour grading, including AI-assisted workflows.']
];
const PRICING = [
  {
    cat: 'Graphic Design', plans: [
      { n: 'Starter', p: '₹500', f: ['1 Basic Graphic Design', 'Clean and professional layout', '1 Revision', 'High-quality JPG/PNG delivery'] },
      { n: 'Standard', p: '₹1,500', f: ['Premium Graphic Design', 'More detailed visual composition', '2 Revisions', 'High-quality JPG/PNG delivery', 'Source file availability (if applicable)'] },
      { n: 'Premium', p: '₹2,500', f: ['Advanced Creative Design', 'Premium visual direction and composition', '3 Revisions', 'High-resolution exports', 'Editable source file'] }]
  },
  {
    cat: 'AI Motion Graphics & Video Editing', plans: [
      { n: 'Starter', p: '₹1,000', f: ['Basic AI Motion Graphics / Editing', 'Simple animation and transitions', 'Basic sound integration', '1 Revision', 'Final MP4 delivery'] },
      { n: 'Standard', p: '₹1,700', f: ['Enhanced AI Motion Graphics', 'Creative transitions and effects', 'Sound design and synchronization', '2 Revisions', 'High-quality MP4 delivery'] },
      { n: 'Premium', p: '₹2,500', f: ['Advanced AI Motion Graphics & Editing', 'Detailed visual effects and animations', 'Professional sound design', 'Premium editing and finishing', '3 Revisions', 'High-quality final video delivery'] }]
  }
];
