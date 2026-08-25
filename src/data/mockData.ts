import { VideoTrendItem, FaqItem } from '../types';

export const MOCK_TREND_ITEMS: VideoTrendItem[] = [
  {
    id: 'outlier-fin-01',
    title: 'Why the 50/30/20 budget rule quietly ruins freelance bank accounts',
    creatorHandle: '@finance_minimalist',
    creatorName: 'Elena Rostova',
    followers: 8400,
    views: 342000,
    outlierScore: 18.5,
    postedTimeAgo: '18 hours ago',
    platform: 'YouTube Shorts',
    niche: 'Personal Finance',
    isUnderdog: true,
    signalBadge: 'Early Signal (<24h)',
    hookText: 'The 50/30/20 rule is costing you thousands of dollars if you do not have a W2...',
    hookType: 'Contrarian Disruption',
    duration: '0:42',
    audioTrack: '🎵 Trending Audio Track #94 (Lo-Fi Drive BPM 128)',
    retentionRate: 84,
    wpm: 172,
    keywords: [
      { tag: '#moneyhacks', difficulty: 'Low Difficulty' },
      { tag: '#budgetingforfreelancers', difficulty: 'Low Difficulty' },
      { tag: '#financialfreedom', difficulty: 'Medium' },
      { tag: '#passiveincome', difficulty: 'High' }
    ],
    transcript: [
      { time: '0:00 - 0:03', text: 'The 50/30/20 rule is costing you thousands of dollars if you do not have a W2 salary.', isHook: true },
      { time: '0:03 - 0:11', text: 'Traditional budgeting assumes predictable monthly checks. Freelancers have 10k months followed by 2k months.' },
      { time: '0:11 - 0:24', text: 'Instead, run the "Baseline Floor Buffer". Calculate your bare survival number, sweep 100% of excess into a yield moat, and pay yourself a fixed bi-weekly paycheck.' },
      { time: '0:24 - 0:34', text: 'This eliminates the tax panic and stabilizes your discretionary spending completely.' },
      { time: '0:34 - 0:42', text: 'Drop "BUFFER" in the comments and I will send you my automated Google Sheet template.' }
    ],
    audienceGaps: [
      '💡 42% of comments asked: "How do I calculate this buffer if my income changes month-to-month?"',
      '💡 29% requested: "What bank allows automated sub-accounts with zero fees?"',
      '💡 18% noted: "I tried this with client retainer invoices, what about 60-day payout delays?"'
    ],
    remixedScripts: {
      'SaaS Founder': {
        hook: 'The "Hire 10 Devs" playbook is bankrupting bootstrapped founders in 2026...',
        hookVisualCue: '[Fast zoom-in on empty Slack channel, red warning banner overlay]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:12',
            instruction: 'Show split screen of $120k payroll vs 1 AI micro-agent setup',
            dialog: 'Most seed-stage founders scale headcount before product-market validation. When MRR dips 15%, runway evaporates.'
          },
          {
            timestamp: '0:12 - 0:22',
            instruction: 'Hold up 1-page architecture diagram directly to camera lens',
            dialog: 'Deploy the "Solo Core Stack": 1 senior architect + 3 autonomous LLM code reviewers. You maintain 92% gross margins with zero bloat.'
          }
        ],
        cta: 'Comment "STACK" and I\'ll DM you our open-source agent workflow diagram.',
        ctaNote: 'Save this template before your next sprint cycle.'
      },
      'Real Estate': {
        hook: 'The standard 20% down payment rule is keeping you locked out of cash-flowing real estate...',
        hookVisualCue: '[Visual pattern interrupt: Ripping a generic mortgage calculator paper in half]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Point to HUD loan guidelines on iPad screen',
            dialog: 'Institutional buyers don\'t lock up 20% liquid cash. They leverage DSCR financing where the property\'s rent qualifies the mortgage, not personal tax returns.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'B-Roll cut: Quick walk-through of duplex entryway with rent numbers overlay',
            dialog: 'Buy a cash-flowing duplex with 5% down house-hacking, let tenant cover 90% of PITI, and compound the delta into property two.'
          }
        ],
        cta: 'Drop "DSCR" below to grab the exact 3-step lender cheat sheet.',
        ctaNote: 'Save this blueprint for your next property inspection.'
      },
      'Personal Finance': {
        hook: 'If your income isn\'t fixed every single month, standard budgeting is completely broken...',
        hookVisualCue: '[Hold phone showing fluctuating Stripe deposit notifications directly to lens]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Draw two buckets on white sketchpad: "Survival Floor" vs "Tax Vault"',
            dialog: 'When you make $9k in March and $3k in April, 50% fixed spending forces debt. Instead, cap your personal payout to your trailing 6-month lowest month.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Snap fingers: switch to automated yield vault dashboard',
            dialog: 'Direct all client transfers to a business holding account. Pay yourself a steady $1,500 every Friday, sweep 25% to quarterly taxes, and invest the rest automatically.'
          }
        ],
        cta: 'Save this template for tax season and comment "SHEET" for the calculator.',
        ctaNote: 'High retention trigger: Ends with actionable takeaway and loop cue.'
      },
      'Fitness Trainer': {
        hook: 'The "Eat 6 meals a day" metabolism myth is why your clients keep falling off track...',
        hookVisualCue: '[Slap a massive plastic meal-prep container stack off the kitchen counter]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show continuous glucose monitor graph on smartphone',
            dialog: 'Meal frequency does not accelerate thermogenesis. Constant eating spikes insulin and drains cognitive energy throughout your workday.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Quick cut to 2 high-protein whole-food plates (80g protein each)',
            dialog: 'Condense into two 800-calorie nutrient-dense anchor meals. You hit protein targets effortlessly while sustaining peak mental focus.'
          }
        ],
        cta: 'Comment "PROTOCOL" and I\'ll send you my 2-meal high-protein grocery list.',
        ctaNote: 'Pin this video to your profile for client onboarding.'
      },
      'E-commerce Brand': {
        hook: 'Meta ads didn\'t get expensive; your 3-second hook is leaking 70% of viewers...',
        hookVisualCue: '[Screen record showing Meta Ads Manager ROAS dropping from 3.2 to 0.9]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Hold competitor product in left hand, your unboxing in right',
            dialog: 'Stop opening with your brand logo. Open with the exact frustration your customer had 5 minutes before searching for your solution.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Dynamic speed-ramp demo demonstrating waterproof durability test',
            dialog: 'Replace slow aesthetic shots with physical product stress-tests. Pacing at 165+ WPM slashes cost per acquisition by 43%.'
          }
        ],
        cta: 'Comment "ROAS" to receive our 10 highest-converting visual hook templates.',
        ctaNote: 'Use this creative framework for your next UGC campaign.'
      }
    }
  },
  {
    id: 'outlier-tech-02',
    title: 'The AI automation tool that lets 1 person replace a 6-person agency',
    creatorHandle: '@buildwith_kai',
    creatorName: 'Kai Tanaka',
    followers: 6200,
    views: 419000,
    outlierScore: 24.1,
    postedTimeAgo: '1 day ago',
    platform: 'YouTube Shorts',
    niche: 'Tech & AI',
    isUnderdog: true,
    signalBadge: 'Peak Viral',
    hookText: 'Stop building ChatGPT wrappers. Here is the single open-source workflow making $40k/mo...',
    hookType: 'Secret Knowledge / Greed Loop',
    duration: '0:38',
    audioTrack: '🎵 Cyber Minimal Pulse (Clean Synth Baseline)',
    retentionRate: 89,
    wpm: 184,
    keywords: [
      { tag: '#aiagents', difficulty: 'Low Difficulty' },
      { tag: '#n8nautomation', difficulty: 'Low Difficulty' },
      { tag: '#solopreneur', difficulty: 'Medium' },
      { tag: '#futureofwork', difficulty: 'High' }
    ],
    transcript: [
      { time: '0:00 - 0:04', text: 'Stop building simple ChatGPT wrappers. Here is the open-source automation framework making $40k/mo.', isHook: true },
      { time: '0:04 - 0:14', text: 'Instead of basic chatbots, clients pay $5,000 upfront for autonomous document triage agents in n8n.' },
      { time: '0:14 - 0:26', text: 'The agent extracts unformatted PDF invoices, cross-references ERP database entries, and flags mismatches automatically.' },
      { time: '0:26 - 0:38', text: 'Save this video and comment "WORKFLOW" to get the raw JSON blueprint.' }
    ],
    audienceGaps: [
      '💡 51% of comments asked: "Can I self-host this on a $5 Hetzner VPS?"',
      '💡 33% requested: "How do I pitch this to local accounting firms without technical jargon?"',
      '💡 14% asked: "How does it handle scanned handwritten receipts?"'
    ],
    remixedScripts: {
      'SaaS Founder': {
        hook: 'Stop hiring entry-level SDRs. This autonomous enrichment agent booked 34 enterprise demos this week...',
        hookVisualCue: '[Show live calendar auto-filling with purple Zoom meeting links in real time]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:12',
            instruction: 'Show Clay + OpenAI workflow filtering 1,000 target leads in 12 seconds',
            dialog: 'Traditional cold outreach has a 1.2% reply rate. Build a dynamic signal scanner that scrapes company hiring posts and tailors value props to exact job specs.'
          },
          {
            timestamp: '0:12 - 0:22',
            instruction: 'Zoom in on personalized email draft generated in 400ms',
            dialog: 'Your sales pipeline runs 24/7 with zero human intervention and a 14.8% demo conversion rate.'
          }
        ],
        cta: 'Comment "PIPELINE" for the full webhook flow and email templates.',
        ctaNote: 'Save this before your next outbound sales push.'
      },
      'Personal Finance': {
        hook: 'This free AI tool scans your last 12 months of bank statements and clawed back $1,840...',
        hookVisualCue: '[Highlight hidden $49 recurring subscription fees highlighted in neon yellow]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Terminal window running local statement parse script',
            dialog: 'The average household leaks $240 every month in hidden zombie subscriptions and unnoticed rate increases from utilities.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show auto-generated dispute cancellation emails with 1-click send',
            dialog: 'Let an open-source parser group recurring charges, identify rate creep, and draft cancellation notices in 30 seconds.'
          }
        ],
        cta: 'Save this guide and comment "AUDIT" to run your own financial scan.',
        ctaNote: 'Perfect high-retention utility format.'
      },
      'Real Estate': {
        hook: 'The AI valuation tool that uncovers off-market distressed deals before they hit Zillow...',
        hookVisualCue: '[Map screen with red pins popping up over target zip codes with equity scores]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show county tax lien database query script running',
            dialog: 'Top real estate syndicates don\'t compete on MLS bidding wars. They scrape municipal probate filings and tax delinquencies automatically.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Display auto-calculated repair cost estimate sheet',
            dialog: 'You get owner contact info and ARV calculations delivered to your phone every morning at 7:00 AM.'
          }
        ],
        cta: 'Comment "DEALS" to get the automated county scraping playbook.',
        ctaNote: 'Save this blueprint for off-market deal sourcing.'
      },
      'Fitness Trainer': {
        hook: 'How 1 AI assistant manages 120 custom meal plans without working 14-hour days...',
        hookVisualCue: '[Show 50 personalized Macro PDF files generating inside Notion database]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show client onboarding form input turning into customized meal plan',
            dialog: 'Most online coaches cap out at 25 clients because manual macro adjustments take 20 hours a week.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Demonstrate automated grocery list syncing directly to client Instacart',
            dialog: 'Combine automated client check-in webhooks with dynamic macro calculators so clients get instant adjustments while you scale revenue.'
          }
        ],
        cta: 'Comment "SCALE" for the complete client automation template.',
        ctaNote: 'Great for coaching scalability.'
      },
      'E-commerce Brand': {
        hook: 'How to automate 90% of Shopify customer support tickets without angry reviews...',
        hookVisualCue: '[Show Zendesk inbox clearing from 240 tickets down to 0 in fast-forward]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show real-time carrier tracking API lookup answering "Where is my order?"',
            dialog: '78% of e-commerce tickets are repetitive tracking and return status queries. Integrate an AI agent directly with your 3PL carrier database.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show customer 5-star review arriving 2 minutes after ticket resolved',
            dialog: 'Customers get answers in under 8 seconds, returns are processed autonomously, and your CSAT score hits 98%.'
          }
        ],
        cta: 'Comment "SUPPORT" for our 5-minute Shopify AI setup guide.',
        ctaNote: 'Essential for Q4 high volume preparation.'
      }
    }
  },
  {
    id: 'outlier-fit-03',
    title: 'The 3-minute knee pain fix that orthopedic surgeons don\'t share',
    creatorHandle: '@rehab_mobility_lab',
    creatorName: 'Dr. Marcus Vance',
    followers: 9100,
    views: 680000,
    outlierScore: 31.2,
    postedTimeAgo: '2 days ago',
    platform: 'Instagram Reels',
    niche: 'Fitness',
    isUnderdog: true,
    signalBadge: 'Breakout Velocity',
    hookText: 'If your knees crack when you squat, stop foam rolling your IT band immediately...',
    hookType: 'Direct Warning / Counter-Intuitive',
    duration: '0:45',
    audioTrack: '🎵 Upbeat Focus Beat (85 BPM Ambient Strings)',
    retentionRate: 91,
    wpm: 165,
    keywords: [
      { tag: '#kneepainrelief', difficulty: 'Low Difficulty' },
      { tag: '#patellatendonitis', difficulty: 'Low Difficulty' },
      { tag: '#mobilityflow', difficulty: 'Medium' },
      { tag: '#squatform', difficulty: 'High' }
    ],
    transcript: [
      { time: '0:00 - 0:03', text: 'If your knees click when you squat, stop foam rolling your IT band immediately.', isHook: true },
      { time: '0:03 - 0:14', text: 'Your IT band is thick connective tissue that cannot be mechanically lengthened by foam rolling.' },
      { time: '0:14 - 0:28', text: 'Instead, load the tibialis anterior with backward walking on an incline and slow eccentric split squats.' },
      { time: '0:28 - 0:45', text: 'This strengthens patellar tendon resilience in 14 days. Save this routine and do 25 reps before your next leg day.' }
    ],
    audienceGaps: [
      '💡 46% asked: "Does this work if I have a meniscus tear from 5 years ago?"',
      '💡 30% requested: "Can I do the backward walk on a dead treadmill (turned off)?"',
      '💡 19% commented: "What degree of incline gives maximum quad decompression?"'
    ],
    remixedScripts: {
      'Fitness Trainer': {
        hook: 'If your lower back aches after deadlifts, stop doing boring pelvic tilts...',
        hookVisualCue: '[Stand beside barbell, point laser pointer to hip hinge alignment]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:12',
            instruction: 'Show cue: Ribcage pulled down, lats engaged like squeezing oranges in armpits',
            dialog: '90% of lumbar strain isn\'t weak core muscles—it is loss of lat tension during the initial pull off the floor.'
          },
          {
            timestamp: '0:12 - 0:22',
            instruction: 'Slow-motion demonstration of proper wedge & bar drag',
            dialog: 'Lock your lats, wedge your hips into the bar, and push the floor away instead of pulling with your spinal erectors.'
          }
        ],
        cta: 'Save this for deadlift day and comment "FORM" for my 5-minute warm-up guide.',
        ctaNote: 'Instant engagement booster.'
      },
      'Personal Finance': {
        hook: 'If you keep falling off your budget, stop tracking every $3 cup of coffee...',
        hookVisualCue: '[Smash a tedious 40-column spreadsheet calculator graphic]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show simple 3-tier automatic allocation diagram',
            dialog: 'Micro-tracking creates cognitive fatigue and 94% quit within 21 days. Focus strictly on your top 3 fixed expenses: Housing, Auto, and Taxes.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show 1 negotiation call script saving $180/month on car insurance',
            dialog: 'Optimizing your big 3 fixed costs once saves more in 12 months than skipping lattes for the next 20 years.'
          }
        ],
        cta: 'Comment "BIG3" for the fixed expense negotiation scripts.',
        ctaNote: 'Save this before your next bill cycle.'
      },
      'SaaS Founder': {
        hook: 'If your SaaS churn is above 4%, stop sending generic re-engagement emails...',
        hookVisualCue: '[Show screenshot of 20 unread automated "We miss you" corporate emails]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show user onboarding event funnel with red drop-off marker at Step 2',
            dialog: 'Users don\'t churn because they forgot you exist. They churn because they hit an unaddressed friction roadblock within their first 7 minutes.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show in-app interactive walkthrough triggering at drop-off point',
            dialog: 'Trigger contextual in-app Loom micro-videos when a user pauses on complex configuration screens to double activation.'
          }
        ],
        cta: 'Comment "ONBOARD" to get our friction audit checklist.',
        ctaNote: 'Save for your next product sprint.'
      },
      'Real Estate': {
        hook: 'If your rental property is sitting vacant for 30+ days, stop dropping the rent price...',
        hookVisualCue: '[Show price reduction badge crossed out with red spray paint effect]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show iPhone camera vs professional wide-angle HDR listing photos',
            dialog: 'Price drops signal distress to quality tenants. 80% of listing clicks depend entirely on first-photo lighting and staging.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show modern matte black hardware & smart lock upgrade costing $140 total',
            dialog: 'Spend $150 on modern hardware and virtual staging to rent in 7 days at top-of-market premium rent.'
          }
        ],
        cta: 'Comment "STAGE" for our 48-hour rental turnaround checklist.',
        ctaNote: 'Save for your next vacant unit.'
      },
      'E-commerce Brand': {
        hook: 'If your cart abandonment is over 75%, stop blasting 10% discount popups...',
        hookVisualCue: '[Close aggressive full-screen wheel spin popup on checkout]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show checkout page showing surprise $14 shipping calculation',
            dialog: 'Shoppers don\'t abandon carts because they want coupons. They abandon because unexpected shipping and tax calculations appeared on the final step.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show free shipping threshold bar dynamically updating in cart drawer',
            dialog: 'Bake standard shipping into item price and show transparent pricing upfront to bump completed orders by 28%.'
          }
        ],
        cta: 'Comment "CHECKOUT" for our frictionless cart optimization layout.',
        ctaNote: 'Save for your store optimization.'
      }
    }
  },
  {
    id: 'outlier-cook-04',
    title: 'The restaurant chef method for crispy restaurant-style salmon skin',
    creatorHandle: '@culinary_hacks_daily',
    creatorName: 'Chef Theo Vance',
    followers: 5100,
    views: 520000,
    outlierScore: 28.7,
    postedTimeAgo: '3 days ago',
    platform: 'YouTube Shorts',
    niche: 'Cooking',
    isUnderdog: true,
    signalBadge: 'Peak Viral',
    hookText: 'You have been cooking salmon upside down your whole life. Here is the crispy skin secret...',
    hookType: 'Belief Shattering',
    duration: '0:35',
    audioTrack: '🎵 Sizzling Kitchen Lofi Beat (BPM 110)',
    retentionRate: 88,
    wpm: 158,
    keywords: [
      { tag: '#salmonrecipe', difficulty: 'Medium' },
      { tag: '#crispyskin', difficulty: 'Low Difficulty' },
      { tag: '#cheftips', difficulty: 'Medium' },
      { tag: '#easycooking', difficulty: 'High' }
    ],
    transcript: [
      { time: '0:00 - 0:03', text: 'You have been cooking salmon upside down your whole life.', isHook: true },
      { time: '0:03 - 0:12', text: 'Moisture is the mortal enemy of crispiness. Scrape the skin with a butter knife to remove surface water.' },
      { time: '0:12 - 0:24', text: 'Start in a cold dry stainless steel pan, skin side down, then bring up medium heat with gentle weight on top.' },
      { time: '0:24 - 0:35', text: 'Flip for the final 60 seconds only. Save this before tonight\'s dinner.' }
    ],
    audienceGaps: [
      '💡 41% asked: "How do you keep the salmon skin from sticking to cast iron without tearing?"',
      '💡 32% commented: "Does this technique work with thawed frozen supermarket fillets?"',
      '💡 15% asked: "What oil smoke point is best if not using dry pan?"'
    ],
    remixedScripts: {
      'Fitness Trainer': {
        hook: 'You have been meal prepping chicken breast completely wrong and choking down cardboard...',
        hookVisualCue: '[Drop dry overcooked white chicken breast on cutting board with thud]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show 15-minute 5% salt water brine bowl with chicken cutlets',
            dialog: 'Chicken breast has zero fat, so without dry-brining it loses 30% of its moisture the moment it hits heat.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Slice juicy golden chicken breast showing clear juice running',
            dialog: 'Brine for 15 minutes, sear 4 minutes per side at 375°F, and get 45g of juicy protein that tastes restaurant-grade.'
          }
        ],
        cta: 'Save this meal prep hack and comment "PROTEIN" for the full macro seasoning guide.',
        ctaNote: 'High shareability among fitness enthusiasts.'
      },
      'Personal Finance': {
        hook: 'You have been paying for groceries completely wrong and overspending $400 a month...',
        hookVisualCue: '[Hold supermarket receipt showing $180 total with half wasted fresh veggies]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show reverse meal planning list based on grocery store clearance flyer',
            dialog: 'Shopping with a rigid recipe list forces you to pay full retail for out-of-season produce. Plan around weekly protein promotions instead.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show 5 batch-prepped freezer meals made for $2.40 per serving',
            dialog: 'Batch buy on-sale bulk cuts, freeze in individual marinades, and slash monthly food costs in half.'
          }
        ],
        cta: 'Comment "GROCERY" to get our $50 weekly meal budget plan.',
        ctaNote: 'Save this before your next shopping trip.'
      },
      'SaaS Founder': {
        hook: 'You have been running product demos completely backward and losing deals on minute 3...',
        hookVisualCue: '[Show prospect on Zoom looking bored and checking phone]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show slide deck being closed instantly to reveal live customer ROI dashboard',
            dialog: 'Never start with company history or product settings. Open with the exact report that proves payback in 30 days.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show prospect leaning forward and smiling on webcam',
            dialog: 'Deliver the "Aha!" moment in the first 90 seconds, then spend remaining time on pricing and implementation.'
          }
        ],
        cta: 'Comment "DEMO" for our 15-minute high-ticket sales script.',
        ctaNote: 'Save for your next prospect call.'
      },
      'Real Estate': {
        hook: 'You have been inspecting investment properties completely backward and missing the money pits...',
        hookVisualCue: '[Walk into basement with flashlight highlighting water stains at baseboards]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Point flashlight at foundation corner and electrical panel brand label',
            dialog: 'Granite countertops and paint are cheap cosmetic fixes. The real profit-killers are outdated Federal Pacific panels and foundation grading issues.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show 15-point inspection app checklist on iPhone screen',
            dialog: 'Inspect mechanicals first, roof second, cosmetic interior last to protect your earnest money deposit.'
          }
        ],
        cta: 'Comment "INSPECT" for our investor 15-point walk-through checklist.',
        ctaNote: 'Save before your next site visit.'
      },
      'E-commerce Brand': {
        hook: 'You have been launching new e-commerce products backward and wasting $10,000 on inventory...',
        hookVisualCue: '[Show stacks of unopened cardboard boxes sitting in garage]',
        bodySteps: [
          {
            timestamp: '0:03 - 0:11',
            instruction: 'Show 3D mockup video running on TikTok with 300 pre-orders collected',
            dialog: 'Never order 2,000 units before testing demand. Run a 3D render video with a $50 ad test to validate deposit commitments first.'
          },
          {
            timestamp: '0:11 - 0:22',
            instruction: 'Show Shopify pre-order order counter crossing $5,000 before manufacturing',
            dialog: 'If customers won\'t put down a $5 reservation fee, don\'t sign the supplier purchase order.'
          }
        ],
        cta: 'Comment "PRELAUNCH" for our zero-risk product validation framework.',
        ctaNote: 'Save before your next production run.'
      }
    }
  }
];

export const COMPARISON_DATA = [
  {
    feature: 'Trend Sourcing Method',
    oldWay: 'Endless manual doom-scrolling on FYP & algorithmic noise',
    viralPulseWay: 'Real-time underdog anomaly detection (<10k subs pulling 100k+ views)',
    highlight: true
  },
  {
    feature: 'Concept Validation',
    oldWay: 'Guessing what worked based on big celebrity accounts with built-in reach',
    viralPulseWay: 'Normalized Outlier Multipliers isolating pure concept & hook merit',
    highlight: true
  },
  {
    feature: 'Hook Deconstruction',
    oldWay: 'Vague advice like "make it engaging" or "use good energy"',
    viralPulseWay: 'Precision 3-Second Retention DNA (WPM pacing, pattern interrupts, open loops)',
    highlight: false
  },
  {
    feature: 'Audience Insight Mining',
    oldWay: 'Skimming random comments or sending unanswered customer surveys',
    viralPulseWay: 'Automated Comment Gap Extraction (uncovers high-intent objections & questions)',
    highlight: true
  },
  {
    feature: 'Script Creation',
    oldWay: 'Writing from blank page or generic robot ChatGPT prompts',
    viralPulseWay: '1-Click Tailored Script Remixer with timestamped visual cues & teleprompter export',
    highlight: true
  },
  {
    feature: 'Time to Shoot-Ready Script',
    oldWay: '3 to 5 hours of brainstorming, rewriting, and timing',
    viralPulseWay: 'Under 60 seconds with proven retention structure',
    highlight: false
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How is ViralPulse different from VidIQ, TubeBuddy, or SocialBlade?',
    answer: 'Legacy tools focus on traditional desktop search volume and retrospective channel tracking. ViralPulse is built from the ground up for short-form video retention (Reels & Shorts), isolating small-account outlier topics and extracting actual retention blueprints.'
  },
  {
    id: 'faq-2',
    question: 'What exactly is an "Underdog Outlier"?',
    answer: 'An outlier is a video from a channel with under 10k subscribers that achieved 100k+ views. Because the channel has no built-in celebrity reach, this proves the topic, hook, and framing went viral on pure merit.'
  },
  {
    id: 'faq-3',
    question: 'How does the AI Script Remixer know what my audience wants?',
    answer: 'We scrape and semantically cluster the top comments of viral videos to identify unmet questions and objections, baking those exact audience demands into your remixed script.'
  },
  {
    id: 'faq-4',
    question: 'Which platforms are supported at launch?',
    answer: 'The MVP supports YouTube Shorts and Instagram Reels, with TikTok and a desktop browser overlay releasing in the subsequent update.'
  },
  {
    id: 'faq-5',
    question: 'How much will ViralPulse cost?',
    answer: 'Early beta testers receive 6 months of free premium access. Commercial plans will start at $19/mo for solo creators and $49/mo for social media agencies.'
  },
  {
    id: 'faq-6',
    question: 'When will I get access to the private beta?',
    answer: 'We roll out access in weekly cohorts of 50 creators. Joining the waitlist reserves your priority queue position.'
  }
];
