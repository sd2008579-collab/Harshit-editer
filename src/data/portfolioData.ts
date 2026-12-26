export interface SkillItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  focus: string;
  proficiency: number;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string;
  turnaround: string;
}

export type WorkCategory =
  | 'All'
  | 'Cinematic'
  | 'YouTube'
  | 'Reels & Shorts'
  | 'Motion Graphics'
  | 'Thumbnails'
  | 'Web Development';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<WorkCategory, 'All'>;
  client: string;
  duration: string;
  aspect: '16:9' | '9:16';
  featured?: boolean;
  thumbnailSrc?: string;
  videoSrc?: string;
  customVisualType?: 'color-grade' | 'kinetic-type' | 'hud-reel' | 'mrbeast-thumbnail' | 'web-dev';
  tools: string;
  year: string;
  description: string;
  highlights: string[];
  metrics: string;
  watchUrl: string;
  previewScenes: {
    label: string;
    timecode: string;
    gradeNote: string;
  }[];
}

export const TYPING_ROLES = [
  'Professional Video Editor',
  'Creative Designer',
  'Web Developer',
  'Content Creator',
  'Motion Graphics Artist',
];

export const HERO_STUDIO_IMAGE = '/src/assets/images/hero_editor_studio_1797259504061.jpg';

export const PROOF_METRICS = [
  { label: 'Audience Views Generated', value: '12M+' },
  { label: 'Videos & Reels Delivered', value: '180+' },
  { label: 'Color & Motion Pipeline', value: '4K / 60fps' },
  { label: 'Standard First Cut', value: '48 Hours' },
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'video-editing',
    name: 'Video Editing',
    category: 'Narrative & Pacing',
    summary: 'Story-driven cuts, rhythmic sound design, and high-retention narrative flow.',
    focus: 'Retention pacing · Sound layering',
    proficiency: 98,
  },
  {
    id: 'premiere-pro',
    name: 'Adobe Premiere Pro',
    category: 'Primary NLE',
    summary: 'Multi-cam editing, proxy workflows, dynamic lumetri chains, and clean mastering.',
    focus: 'Multi-track timelines · Mastering',
    proficiency: 96,
  },
  {
    id: 'after-effects',
    name: 'After Effects',
    category: 'VFX & Compositing',
    summary: 'Custom expressions, 3D camera tracking, speed-ramping, and seamless transitions.',
    focus: 'Keyframing · Rotoscoping',
    proficiency: 94,
  },
  {
    id: 'capcut',
    name: 'CapCut',
    category: 'Short-Form Velocity',
    summary: 'Rapid-turnaround vertical cuts, kinetic captions, and trend-native social pacing.',
    focus: 'Reels & Shorts · Auto-sync',
    proficiency: 95,
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    category: 'Visual Compositing',
    summary: 'Subject isolation, dramatic rim-light painting, typography balance, and retouching.',
    focus: 'Key art · Photo manipulation',
    proficiency: 92,
  },
  {
    id: 'motion-graphics',
    name: 'Motion Graphics',
    category: 'Animated Design',
    summary: 'HUD overlays, kinetic typography, logo stings, and data-driven visual explainers.',
    focus: '2.5D motion · Brand systems',
    proficiency: 93,
  },
  {
    id: 'thumbnail-designing',
    name: 'Thumbnail Designing',
    category: 'Click-Through Strategy',
    summary: 'High-contrast compositions engineered for instant mobile legibility and CTR lift.',
    focus: 'Visual hooks · Color contrast',
    proficiency: 95,
  },
  {
    id: 'color-grading',
    name: 'Color Grading',
    category: 'Look Development',
    summary: 'Balanced skin tones, film emulation LUTs, halation, and cohesive scene matching.',
    focus: 'Rec.709 · Mood sculpting',
    proficiency: 91,
  },
  {
    id: 'web-development',
    name: 'Web Development',
    category: 'Frontend & Portfolios',
    summary: 'Modern, fast, responsive websites built with clean UI, animations, and mobile-first layouts.',
    focus: 'HTML · CSS · JavaScript · React',
    proficiency: 89,
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'pro-video-editing',
    number: '01.',
    title: 'Professional Video Editing',
    description:
      'End-to-end post-production for brands, agencies, and creators—combining clean narrative structure, immersive SFX, and broadcast-ready delivery.',
    deliverables: '4K Master · Custom Sound Design · Music Licensing Sync',
    turnaround: '2–4 days',
  },
  {
    id: 'youtube-editing',
    number: '02.',
    title: 'YouTube Video Editing',
    description:
      'Long-form storytelling built around retention curves: crisp 30-second hooks, B-roll pacing, animated callouts, and chapter flow.',
    deliverables: 'Retention Hook · Motion Callouts · Audio Mastering',
    turnaround: '48–72 hrs',
  },
  {
    id: 'reels-editing',
    number: '03.',
    title: 'Instagram Reels Editing',
    description:
      'Thumb-stopping vertical stories with beat-matched cuts, custom typography, speed ramps, and sleek transitions tailored for organic reach.',
    deliverables: '9:16 Vertical · Kinetic Captions · Beat-Synced Cut',
    turnaround: '24–48 hrs',
  },
  {
    id: 'shorts-editing',
    number: '04.',
    title: 'Shorts Editing',
    description:
      'High-density YouTube Shorts crafted for loopability, clear visual punchlines, and expressive pacing that keeps viewers watching twice.',
    deliverables: 'Seamless Loop · Dynamic Subtitles · SFX Pack',
    turnaround: '24 hrs',
  },
  {
    id: 'cinematic-editing',
    number: '05.',
    title: 'Cinematic Editing',
    description:
      'Atmospheric short films, automotive reels, travel documentaries, and music visuals graded with rich film contrast and anamorphic mood.',
    deliverables: '2.39:1 / 16:9 Cut · Custom Film Grade · Foley Mix',
    turnaround: '3–5 days',
  },
  {
    id: 'thumbnail-designing',
    number: '06.',
    title: 'Thumbnail Designing',
    description:
      'Scroll-stopping Photoshop key art with balanced focal hierarchy, expressive lighting, and A/B test variations designed to maximize clicks.',
    deliverables: '1280×720 UHD · 2 Concept Variants · Source PSD',
    turnaround: '12–24 hrs',
  },
  {
    id: 'motion-graphics',
    number: '07.',
    title: 'Motion Graphics',
    description:
      'Bespoke animated titles, UI/HUD screen replacements, brand intros, and explainer sequences crafted in After Effects for visual authority.',
    deliverables: 'Alpha Transparent Assets · 60fps Renders · Brand Kit',
    turnaround: '2–4 days',
  },
  {
    id: 'web-development',
    number: '08.',
    title: 'Web Development',
    description:
      'Custom responsive portfolio websites, creator landing pages, and modern business sites with smooth animations, SEO setup, and fast loading.',
    deliverables: 'Mobile-First UI · React / Tailwind · Live Hosting Setup',
    turnaround: '4–7 days',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'midnight-apex-cinema',
    title: 'BMW X6 M60i — Cinematic Automotive Cut',
    category: 'Cinematic',
    client: 'Harshit Editer Cinema',
    duration: '00:38',
    aspect: '9:16',
    featured: true,
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_11.02.34_PM_347891a7.mp4',
    tools: 'Premiere Pro · After Effects · Speed Ramping',
    year: '2026',
    description:
      'High-impact automotive cinema edit featuring seamless wheel-portal transitions, aggressive speed ramps, sound-designed exhaust hits, and crisp moody metallic color grading.',
    highlights: [
      'Seamless alloy wheel-spin portal match cut between urban locations',
      'Optical-flow speed ramps locked to heavy bass impacts and risers',
      'Rich moody steel-and-chrome color grade with deep shadow roll-off',
    ],
    metrics: 'Featured Cinematic Automotive Showcase · 60fps',
    watchUrl: 'https://instagram.com/harshit_editer1',
    previewScenes: [
      { label: 'Headlight & Grille Reveal', timecode: '00:00:05:12', gradeNote: 'Moody Steel Grade' },
      { label: 'Wheel Portal Match Cut', timecode: '00:00:18:20', gradeNote: 'Optical Flow Transition' },
      { label: 'Rear M60i Pull-Away Finale', timecode: '00:00:33:04', gradeNote: 'Bass Drop Sync' },
    ],
  },
  {
    id: 'creator-doc-blueprint',
    title: 'Blue Emoji Trollface Edit — YouTube Tutorial',
    category: 'YouTube',
    client: 'Harshit Editer YouTube',
    duration: '07:05',
    aspect: '16:9',
    videoSrc:
      '/assets/aistudio/vidssave.com_Edits_App_Trollface_Video_Editing___Blue_Emoji_Trollface_Video_Editing_In_Edits_App_720P_604e4239.mp4',
    tools: 'Edits App · Keyframes · Beat Sync',
    year: '2026',
    description:
      'Complete YouTube step-by-step editing tutorial breaking down viral Blue Emoji Trollface animations using freeze frames, keyframed scale/opacity transitions, Ease-Out curves, and audio beat markers.',
    highlights: [
      'Film-burn cold open intro with live preview hook before walkthrough',
      'Freeze-frame overlay layering with full-screen zoom & opacity fade keyframes',
      'Beat-marker alignment and Zoom transition sync for viral shorts & reels',
    ],
    metrics: 'Full 16:9 YouTube Tutorial · 720p Master',
    watchUrl: 'https://www.youtube.com/@harshit-y4i8m',
    previewScenes: [
      { label: 'Preview Hook & Intro', timecode: '00:00:08:00', gradeNote: 'Film Burn Opener' },
      { label: 'Keyframe & Opacity Setup', timecode: '00:03:04:12', gradeNote: 'Ease-Out Curve' },
      { label: 'Beat Sync & Final Export', timecode: '00:05:59:10', gradeNote: 'Cinema Zoom Pass' },
    ],
  },
  {
    id: 'obsidian-brand-motion',
    title: 'Consuming vs Creating — Motion Explainer',
    category: 'Motion Graphics',
    client: 'Mindset Motion',
    duration: '00:06',
    aspect: '9:16',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_10.53.16_PM_5fd9f80b.mp4',
    tools: 'After Effects · GlowFX · Vector Rigging',
    year: '2026',
    description:
      'High-impact dark-canvas motion graphic explainer illustrating the shift from passive social media consuming to monetized content creation with glowing UI toggles and particle flows.',
    highlights: [
      'Animated dashed signal paths synced with cash-flow particle bursts',
      'Interactive-style glowing red-to-green state toggle animation',
      'Deep obsidian backdrop engineered for maximum feed contrast',
    ],
    metrics: 'High-Retention Explainer Motion · 60fps',
    watchUrl: 'https://instagram.com/harshit_editer1',
    previewScenes: [
      { label: 'Consuming State Flow', timecode: '00:00:00:18', gradeNote: 'Crimson Glow Pass' },
      { label: 'Toggle Switch Transition', timecode: '00:00:02:10', gradeNote: 'Spring Ease Curve' },
      { label: 'Creating & Monetize Burst', timecode: '00:00:04:12', gradeNote: 'Emerald Bloom FX' },
    ],
  },
  {
    id: 'pulse-street-reel',
    title: 'Me & CapCut — Beat-Synced Transition Reel',
    category: 'Reels & Shorts',
    client: 'Harshit Editer Reels',
    duration: '00:15',
    aspect: '9:16',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_10.43.54_PM_593947db.mp4',
    tools: 'CapCut · Speed Curves · Color Adjust',
    year: '2026',
    description:
      'High-energy vertical 9:16 transition reel showing full multi-layer CapCut timeline curves, optical flow 60fps export settings, and beat-matched cuts.',
    highlights: [
      'Multi-track timeline workflow with Cubic-In speed ramps',
      '1080p 60fps Optical Flow smoothness and custom color balance',
      'Beat-synced visual transitions tailored for Instagram Reels',
    ],
    metrics: 'Viral Reel Showcase · 60fps Master',
    watchUrl: 'https://instagram.com/harshit_editer1',
    previewScenes: [
      { label: 'Me & CapCut Hook Intro', timecode: '00:00:01:00', gradeNote: 'Title Reveal' },
      { label: 'Timeline & Color Adjust', timecode: '00:00:05:12', gradeNote: 'Cubic-In Graph' },
      { label: '60fps Optical Flow Export', timecode: '00:00:10:18', gradeNote: 'Smooth Motion' },
    ],
  },
  {
    id: 'chromatic-lut-breakdown',
    title: 'BMW M3 Competition — Speed-Ramp Film',
    category: 'Cinematic',
    client: 'Harshit Editer Cinema',
    duration: '00:09',
    aspect: '9:16',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_11.02.03_PM_3b2d0b9e.mp4',
    tools: 'Premiere Pro · After Effects · Color Grading',
    year: '2026',
    description:
      'Beat-driven automotive cinema edit showcasing a custom teal-and-white BMW M3 Competition with snap camera whips, close-up emblem match cuts, and crisp cyan-steel color contrast.',
    highlights: [
      'Tightly timed beat-drop whip pans across front grille and rear stance',
      'Macro BMW badge & headlight zoom transition with velocity blur',
      'Custom cyan-highlighted paint grade retaining clean neutral concrete tones',
    ],
    metrics: 'High-Retention Automotive Cinema Cut · 9:16',
    watchUrl: 'https://instagram.com/harshit_editer1',
    previewScenes: [
      { label: 'Warehouse Stance Whip Pan', timecode: '00:00:02:04', gradeNote: 'Cyan Wrap Pop' },
      { label: 'M3 Fender & Headlight Snap', timecode: '00:00:04:18', gradeNote: 'Velocity Blur' },
      { label: 'Badge Macro Match Cut', timecode: '00:00:07:10', gradeNote: 'Beat-Locked Edit' },
    ],
  },
  {
    id: 'kinetic-podcast-shorts',
    title: 'Velocity Edit — Keyframe & Graph Breakdown',
    category: 'Reels & Shorts',
    client: 'Harshit Editer Reels',
    duration: '00:43',
    aspect: '9:16',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_10.43.53_PM_f887e0cc.mp4',
    tools: 'CapCut · Auto-Beat · Keyframe Graphs',
    year: '2026',
    description:
      'Step-by-step vertical Reel breakdown covering auto-beat clip syncing, Montage speed curves, Cubic-Out zoom keyframes, and Tremble Zoom effects.',
    highlights: [
      'Auto-beat marker alignment with crisp rhythmic jump cuts',
      'Smooth Montage speed curve and Cubic-Out zoom keyframing',
      'Tremble Zoom impact pass finishing with a high-energy reveal',
    ],
    metrics: 'Tutorial + Final Viral Cut · 9:16',
    watchUrl: 'https://instagram.com/harshit_editer1',
    previewScenes: [
      { label: 'Hook & Beat Preview', timecode: '00:00:02:10', gradeNote: 'Impact Flash' },
      { label: 'Speed Curve & Keyframes', timecode: '00:00:20:04', gradeNote: 'Cubic-Out Graph' },
      { label: 'Final Beat-Synced Edit', timecode: '00:00:39:15', gradeNote: 'Tremble Zoom FX' },
    ],
  },
  {
    id: 'hud-explainer-system',
    title: 'Stairway to Success — Golden 3D Motion Edit',
    category: 'Motion Graphics',
    client: 'Mindset Motion',
    duration: '00:07',
    aspect: '9:16',
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_10.53.15_PM_42006e86.mp4',
    tools: 'After Effects · 3D Camera · Deep Glow',
    year: '2026',
    description:
      'Atmospheric 3D camera-tracked golden staircase animation ascending through Goal, Action, Plan, and Obsession toward a glowing Success starfield finale.',
    highlights: [
      '3D camera dolly push following animated runner silhouette',
      'Warm amber-gold volumetric step illumination and bloom',
      'Smooth transition into cosmic starfield reveal',
    ],
    metrics: 'Cinematic Motivational Motion · 9:16',
    watchUrl: 'https://instagram.com/harshit_editer1',
    previewScenes: [
      { label: 'Goal & Action Ascent', timecode: '00:00:01:08', gradeNote: '3D Camera Push' },
      { label: 'Plan & Obsession Climb', timecode: '00:00:03:14', gradeNote: 'Golden Deep Glow' },
      { label: 'Success Starfield Reveal', timecode: '00:00:05:22', gradeNote: 'Atmospheric Bloom' },
    ],
  },
  {
    id: 'mrbeast-yacht-thumb',
    title: '$1 vs $1B Yacht — MrBeast Thumbnail',
    category: 'Thumbnails',
    client: 'Creator Thumbnail Lab',
    duration: '16:9 Key Art',
    aspect: '16:9',
    thumbnailSrc: '/assets/aistudio/1144125480378655559_4724d8e3.jpg',
    tools: 'Photoshop · Color Grading · Camera Raw',
    year: '2026',
    description:
      'High-contrast split comparison YouTube thumbnail pairing stormy $1 rowboat atmosphere against a hyper-bright $1B luxury superyacht.',
    highlights: [
      'Seamless sky, ocean, and lighting match across dual environments',
      'Bold outlined price hooks built for mobile feed readability',
      'Balanced skin retouching and expressive focal framing',
    ],
    metrics: '14.2% Peak CTR · High-Retention Hook',
    watchUrl: 'https://www.youtube.com/@harshit-y4i8m',
    previewScenes: [
      { label: 'Storm vs Luxury Split', timecode: 'LAYER 01', gradeNote: 'Environment Composite' },
      { label: 'Subject Relight Pass', timecode: 'LAYER 02', gradeNote: 'Camera Raw Dodge & Burn' },
      { label: 'Final $1 vs $1B Hook', timecode: 'LAYER 03', gradeNote: 'Mobile Feed Contrast' },
    ],
  },
  {
    id: 'mrbeast-survive-thumb',
    title: 'Can I Survive? — Island Raft Thumbnail',
    category: 'Thumbnails',
    client: 'Creator Thumbnail Lab',
    duration: '16:9 Key Art',
    aspect: '16:9',
    thumbnailSrc: '/assets/aistudio/Mr_Beast_You_Tube_thembail_Re-create_7ae8f2f0.jpg',
    tools: 'Photoshop · Matte Painting · Camera Raw',
    year: '2026',
    description:
      'Action-packed survival challenge thumbnail re-creation combining gritty mud/water textures, dynamic bamboo raft compositing, and warm sunset rim lighting.',
    highlights: [
      'Detailed water splash blending and rope shadow compositing',
      'High-emotion facial expression clarity at small mobile sizes',
      'Warm tropical color harmony with bold yellow hook text',
    ],
    metrics: '13.6% Average CTR · Survival Series',
    watchUrl: 'https://www.youtube.com/@harshit-y4i8m',
    previewScenes: [
      { label: 'Island Background Composite', timecode: 'LAYER 01', gradeNote: 'Horizon & Ocean Blend' },
      { label: 'Subject Texture & Splash', timecode: 'LAYER 02', gradeNote: 'Detail Sharpen Pass' },
      { label: 'Final Survival Title Hook', timecode: 'LAYER 03', gradeNote: 'Sunset Glow Grade' },
    ],
  },
  {
    id: 'mrbeast-mansion-thumb',
    title: '$1 vs $100M House — Split Thumbnail',
    category: 'Thumbnails',
    client: 'Creator Thumbnail Lab',
    duration: '16:9 Key Art',
    aspect: '16:9',
    thumbnailSrc: '/assets/aistudio/MrBeast_Thumbnail_51b80c06.jpg',
    tools: 'Photoshop · Retouching · Lighting FX',
    year: '2026',
    description:
      'Before-and-after dual-world comparison thumbnail contrasting a gritty worn kitchen against a gleaming golden $100M mansion staircase.',
    highlights: [
      'Symmetrical split-screen framing for instant story comprehension',
      'Dramatic color temperature shift from desaturated grime to rich gold',
      'Clean typography contrast above both focal frames',
    ],
    metrics: '12.9% Average CTR · Real Estate Series',
    watchUrl: 'https://www.youtube.com/@harshit-y4i8m',
    previewScenes: [
      { label: 'Dual Interior Plates', timecode: 'LAYER 01', gradeNote: 'Perspective Alignment' },
      { label: 'Expression & Wardrobe Match', timecode: 'LAYER 02', gradeNote: 'Split Relighting' },
      { label: 'Final $1 vs $100M Look', timecode: 'LAYER 03', gradeNote: 'Gold Highlight Boost' },
    ],
  },
  {
    id: 'mrbeast-gta-thumb',
    title: 'GTA VI Edition — Creator Concept Thumbnail',
    category: 'Thumbnails',
    client: 'Gaming Creator Series',
    duration: '16:9 Key Art',
    aspect: '16:9',
    thumbnailSrc: '/assets/aistudio/Mr_beast_GTA_6_thumbnail_design_b278bc62.jpg',
    tools: 'Photoshop · GlowFX · Color Grading',
    year: '2026',
    description:
      'Vibrant neon-sunset gaming concept thumbnail blending Vice City atmospheric glow, floating game HUD elements, and crisp creator portrait lighting.',
    highlights: [
      'Custom sunset bloom and atmospheric depth separation',
      'Motion-blurred foreground elements creating 3D parallax feel',
      'Balanced gaming emblem placement without cluttering the face',
    ],
    metrics: '13.8% Average CTR · Gaming Series',
    watchUrl: 'https://www.youtube.com/@harshit-y4i8m',
    previewScenes: [
      { label: 'Neon Sunset Backdrop', timecode: 'LAYER 01', gradeNote: 'Warm Bloom Atmosphere' },
      { label: 'HUD & Cash Layering', timecode: 'LAYER 02', gradeNote: 'Depth Blur Pass' },
      { label: 'Final Gaming Key Art', timecode: 'LAYER 03', gradeNote: 'High-Contrast Pop' },
    ],
  },
  {
    id: 'harshit-portfolio-web',
    title: 'Creator Studio Portfolio — Web Build',
    category: 'Web Development',
    client: 'Harshit Editer Web',
    duration: 'Responsive Web',
    aspect: '16:9',
    customVisualType: 'web-dev',
    tools: 'React · TypeScript · Tailwind CSS · Motion',
    year: '2026',
    description:
      'Custom dark-cinema creator portfolio featuring custom brand color grading, interactive video gallery & lightbox player, smooth animations, and direct social/WhatsApp booking flows.',
    highlights: [
      'Mobile-first responsive layout tuned for phones, tablets, and desktop',
      'Custom video preview lightbox with raw vs graded look toggle',
      'SEO metadata, PWA icon setup, and instant WhatsApp/Email contact flow',
    ],
    metrics: 'Fast SPA · Responsive Design · Custom Brand UI',
    watchUrl: 'https://www.youtube.com/@harshit-y4i8m',
    previewScenes: [
      { label: 'Hero & Brand Color Grading', timecode: 'SECTION 01', gradeNote: 'Violet / Pink / Orange' },
      { label: 'Interactive Video Gallery', timecode: 'SECTION 02', gradeNote: 'Live Filter + Lightbox' },
      { label: 'Direct Contact & Booking', timecode: 'SECTION 03', gradeNote: 'WhatsApp & Socials' },
    ],
  },
];
