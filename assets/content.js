/* ==========================================================================
   NUELLA UGC SITE: CONTENT FILE
   This is the only file you need to edit to update the site.
   See docs/UPDATE_GUIDE.md for step-by-step instructions.
   Rules: keep the quotes and commas. Text goes inside 'single quotes'.
   ========================================================================== */

window.SITE = {

  /* ---------- Who you are ---------- */
  name: 'Nuella',
  location: 'Lagos, Nigeria',
  email: 'atane.favvy1@gmail.com',

  /* Form delivery. Get a free key at web3forms.com (enter your email there,
     they send you the key) and paste it between the quotes. Until then the
     form opens the visitor's email app with everything pre-filled. */
  web3formsKey: '486fdccb-476f-4d94-8de8-2b6b02a1a46c',

  socials: {
    tiktok:    { handle: '@nuellaalways', url: 'https://www.tiktok.com/@nuellaalways' },
    instagram: { handle: '@nuellaalways', url: 'https://www.instagram.com/nuellaalways/' }
  },

  /* Posts shown in the "Find me online" section (official embeds, loaded on tap).
     Paste the full link of any public TikTok video or Instagram post/reel. */
  socialPosts: {
    tiktok: [
      'https://www.tiktok.com/@nuellaalways/video/7709543457567689991'
    ],
    instagram: [
      'https://www.instagram.com/reel/Df47FnECfE7/',
      'https://www.instagram.com/reel/DgsL5olCGNB/'
    ]
  },

  /* ---------- Portfolio filters ----------
     id must match the tags used in the work items below. */
  filters: [
    { id: 'all',       label: 'All work' },
    { id: 'beauty',    label: 'Beauty & personal care' },
    { id: 'tech',      label: 'Tech, apps & gear' },
    { id: 'talking',   label: 'Talking-head review' },
    { id: 'voiceover', label: 'Voice-over' },
    { id: 'tutorial',  label: 'Tutorial & demo' },
    { id: 'unboxing',  label: 'Unboxing & first look' }
  ],

  /* ---------- Portfolio ----------
     status: 'sample' (made by me, not commissioned), 'paid' (paid brand work),
             'gifted' (product gifted, content made by me), 'in-production'.
     video:  a file in media/video/ OR a full https link to an .mp4.
     preview: short muted loop (optional). poster: thumbnail image. */
  work: [
    {
      id: 'ringlight',
      title: 'Same light, two phones',
      product: 'JL-F388 ring light',
      category: 'Tech & creator gear',
      format: 'Talking-head review',
      tags: ['tech', 'talking', 'tutorial'],
      status: 'sample',
      date: '2026-12',
      duration: '1:27',
      video: 'media/video/ringlight.mp4',
      preview: 'media/preview/ringlight.mp4',
      poster: 'media/poster/ringlight.webp',
      social: 'https://www.tiktok.com/@nuellaalways/video/7716932070311791880',
      summary: 'An honest review that proves the claim on screen: the same ring light, on a flagship phone and a budget phone.',
      notes: {
        hook: '"Your camera is not bad. Scratch that." A split screen of two phones answers the question before anyone can scroll.',
        approach: 'Long takes, no speed-up. A before and after with the light off and on, and close-ups of the warmth dial while I keep talking.',
        integration: 'Specs only where they help: warmth range, power, ports. Captions call out the model name so viewers can search it.',
        audience: 'Creators, small business owners and anyone filming at home on a phone.',
        craft: 'Bold word-by-word captions with sound cues, voice levelled across both phones.'
      }
    },
    {
      id: 'hairdye',
      title: 'Dye my hair with me',
      product: 'Active Me 7.43 Gold Brown hair colour',
      category: 'Beauty & hair',
      format: 'Step-by-step tutorial',
      tags: ['beauty', 'tutorial'],
      status: 'sample',
      date: '2026-11',
      duration: '0:50',
      video: 'media/video/hairdye.mp4',
      preview: 'media/preview/hairdye.mp4',
      poster: 'media/poster/hairdye.webp',
      social: 'https://www.tiktok.com/@nuellaalways/video/7711876820664126728',
      summary: 'The whole process at home, from box to blow-dry, with the result shown first.',
      notes: {
        hook: 'Before and after stacked in the first frame. The payoff is the reason to stay.',
        approach: 'Every step gets one clear label: mix, prep, apply, work it in, rinse, blow-dry.',
        integration: 'The shade number stays on screen and the box comes back at the end, so the product is easy to find.',
        audience: 'Women colouring natural hair at home for the first time.',
        craft: 'Cuts on the beat, warm grade, original music so the brand can post it without copyright claims.'
      }
    },
    {
      id: 'toothpaste',
      title: 'I love to smile in pictures',
      product: 'Closeup Anti-Bacterial Zinc+',
      category: 'Personal care',
      format: 'Voice-over lifestyle',
      tags: ['beauty', 'voiceover'],
      status: 'sample',
      date: '2026-11',
      duration: '0:30',
      video: 'media/video/toothpaste.mp4',
      preview: 'media/preview/toothpaste.mp4',
      poster: 'media/poster/toothpaste.webp',
      social: 'https://www.tiktok.com/@nuellaalways/video/7712883695853587764',
      summary: 'A 30-second voice-over that ties a toothpaste to a feeling: smiling without thinking twice.',
      notes: {
        hook: 'A big grin and one line of text: "POV: you have the best brand for your oral care."',
        approach: 'Voice-over led. Everyday moments (a cold drink, brushing, laughing) carry the benefits instead of a list.',
        integration: 'The product appears in hand early, then again at the end in a clean pack shot.',
        audience: 'Young adults who care about fresh breath and confidence in photos.',
        craft: 'Filler words cut from the voice-over, no audio gaps, subtitles for sound-off viewing.'
      }
    },
    {
      id: 'hairdryer',
      title: 'This is your sign',
      product: 'Winning Star ST-5706 2000W hair dryer',
      category: 'Beauty & home appliances',
      format: 'Unboxing, faceless',
      tags: ['beauty', 'unboxing'],
      status: 'sample',
      date: '2026-11',
      duration: '0:38',
      video: 'media/video/hairdryer.mp4',
      preview: 'media/preview/hairdryer.mp4',
      poster: 'media/poster/hairdryer.webp',
      social: 'https://www.tiktok.com/@nuellaalways/video/7709570805641907464',
      summary: 'A slow, moody unboxing that makes an everyday appliance look like a gift.',
      notes: {
        hook: '"This is your sign to upgrade your hair dryer" over a copper grille close-up, from the first frame.',
        approach: 'Hands-only and faceless. Gift bag, box, then the dryer styled on wood, satin and leaves.',
        integration: 'One feature per shot: separate heat and speed settings, the concentrator nozzle, the 2000W rating.',
        audience: 'People who want a salon finish at home, and brands that need aesthetic product footage.',
        craft: 'Cinematic warm grade, cuts on the music, soft serif captions.'
      }
    },
    {
      id: 'claude',
      title: 'Messy spreadsheet, clean answer',
      product: 'AI assistant walkthrough',
      category: 'Tech & apps',
      format: 'Screen demo with voice-over',
      tags: ['tech', 'voiceover', 'tutorial'],
      status: 'in-production',
      date: '2026-12',
      duration: '',
      video: '',
      preview: '',
      poster: '',
      social: '',
      summary: 'In production now: an AI tool taking a messy sales export and turning it into a plain-English answer, filmed with made-up demo data.',
      notes: {
        hook: 'A real-life problem first: a spreadsheet nobody wants to open.',
        approach: 'Screen recordings of real prompts and real output, with my face and voice guiding each step.',
        integration: 'The tool is the hero of the story, never a logo slapped on the end.',
        audience: 'Busy professionals and small business owners who are curious about AI but put off by jargon.',
        craft: 'Fictional data only, so no client information is ever on screen.'
      }
    }
  ],

  /* ---------- Product photography ---------- */
  photos: [
    { src: 'media/photo/dryer-leaf',      alt: 'Black and copper hair dryer held against monstera leaves' },
    { src: 'media/photo/closeup-pair',    alt: 'Closeup toothpaste tube standing beside its red box' },
    { src: 'media/photo/ringlight-room',  alt: 'Large white ring light in a lilac room' },
    { src: 'media/photo/dryer-wood',      alt: 'Hair dryer and nozzle styled on a wooden table' },
    { src: 'media/photo/hairdye-box',     alt: 'Active Me 7.43 Gold Brown hair colour box held on a floral throw' },
    { src: 'media/photo/ringlight-panel', alt: 'Close-up of the JL-F388 control panel and dials' },
    { src: 'media/photo/dryer-satin',     alt: 'Hair dryer resting on grey satin' },
    { src: 'media/photo/closeup-angle',   alt: 'Closeup toothpaste box at an angle on a patterned surface' }
  ],

  /* ---------- FAQ ----------
     Anything marked CONFIRM in docs/UPDATE_GUIDE.md is worded so it makes
     no promise you haven't agreed to. Tighten it once your terms are set. */
  faq: [
    { q: 'What kind of content do you make?',
      a: 'Short vertical videos for TikTok, Reels and Shorts: talking-head reviews, voice-overs, tutorials, unboxings and lifestyle pieces, plus product photos from the same shoot. My strongest areas are beauty, personal care, creator gear and tech that needs explaining.' },
    { q: 'Do you work with international brands?',
      a: 'Yes. I work remotely from Lagos. Physical products can be shipped to me in Lagos, and digital products only need access or a download link.' },
    { q: 'Can the content run as paid ads?',
      a: 'Yes, with a paid usage licence. Organic posting, paid ads, Spark Ads or whitelisting are each licensed separately, so you only pay for the use you need. Tell me your plans in the enquiry and I will quote for them.' },
    { q: 'Do you offer raw footage?',
      a: 'Yes, as an add-on. Raw clips are quoted separately from the edited video.' },
    { q: 'What is your turnaround time?',
      a: 'It depends on the brief and on delivery of the product. I confirm a delivery date in writing before we start.' },
    { q: 'How do revisions work?',
      a: 'The number of revision rounds is agreed in the quote. A revision is a change to the edit, captions or voice-over within the agreed brief. A new concept or reshoot is quoted separately.' },
    { q: 'Do you offer usage rights?',
      a: 'Yes. Usage is licensed by channel (organic or paid), by length of time and by region, and exclusivity can be added. All of this is quoted on top of the content fee.' },
    { q: 'How do I book you?',
      a: 'Send an enquiry through the form below or email me. I reply with questions or a quote, we agree the brief and terms, and then I get to work.' }
  ]
};
