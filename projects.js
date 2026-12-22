/*
  ============================================================
  YOUR PROJECTS — edit this file to add, remove or reorder work
  ============================================================

  HOW TO ADD A PROJECT
  1. Copy one of the { ... } blocks below (from "{" to "},").
  2. Paste it where you want it in the list (order here = order on the site).
  3. Change the text. Save. Upload the site folder again.

  FIELDS
  title     – Project name.
  kind      – Short label shown in the blue pill (e.g. "Health app").
  category  – Which filter it appears under. Use exactly one of:
              "platform"  (Platforms)
              "dashboard" (Dashboards)
              "mobile"    (Mobile apps)
              "web"       (Websites)
  device    – "desktop" or "phone": which mock-up to draw if you have no image.
  color     – Accent colour for the planet behind the mock-up (any hex colour).
  summary   – One or two plain-language sentences about the outcome.
  skills    – Short tags, in quotes, separated by commas.
  slug      – Short id used in the project's own page address, e.g. "fitness-app"
              (the case study opens at yoursite.com/#case/fitness-app).
  image     – OPTIONAL. Card thumbnail, e.g. "assets/my-project.jpg".
              Put image files inside the "assets" folder.
              Leave it out to show the drawn mock-up instead.
  cover     – OPTIONAL. Big image at the top of the case-study page (defaults to image).
  gallery   – OPTIONAL. List of screen images shown on the case-study page, in order.
  figma     – OPTIONAL. A Figma file/prototype link, embedded on the case-study page.
  story     – OPTIONAL. The full case study as sections (see the B2B project for every
              block type: section, text, bullets, phases, image, cards, personas,
              flow, table). When present it replaces the simple "What I did" layout.
  storyBase – Folder the story's images live in, e.g. "assets/b2b/".
  behance   – OPTIONAL. A Behance project id (the number in its link). The project's page shows
              a "View full case study" button that opens it in a new tab. (Behance doesn't
              allow full case studies to be embedded inside other sites.)

  Every project gets its own case-study page on your site — no links out to other sites.
*/

window.SITE = {
  resume: "https://3613deef-71d3-4a05-9fbc-6fbc51b77809.filesusr.com/ugd/57d940_d13a6c772c924d71b81ac4bc3368ec27.pdf",   // your resume (or put a PDF in assets/ and use "assets/resume.pdf")
  portrait: "",   // the hero photo is assets/portrait.webp — replace that file to change it
  // Short bio: shown on the homepage and at the foot of every case-study page. Keep it in sync with LinkedIn and your resume.
  bio: "Satyam Pundhir is a senior product designer based in India with 7+ years of experience designing B2B platforms, healthtech products and data-heavy dashboards. He takes products end to end, from research and UX to UI, design systems and production-ready front-end, and uses AI tools to research, prototype and ship faster. He holds the Google UX Design Professional Certificate.",
  profiles: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/satyampundhir/" },
    { label: "Behance", url: "https://www.behance.net/gallery/89657663/Product-Design-portfolio" }
  ]
};

window.PROJECTS = [
  {
    slug: "oral-genome",
    page: "/work/oral-genome/",   // has its own shareable case-study page (built by build-pages.js)
    title: "Oral Genome: Oral-Health Testing Platform",
    client: "Oral Genome",
    role: "Senior Product Designer (all design)",
    year: "2025",
    shareImage: "assets/share/oral-genome.jpg",
    seoDescription: "How Satyam Pundhir redesigned Oral Genome's dentist portal and patient app: kit colour detection you can verify, clinical results pages and verified patient contacts. Helped onboard 2 major clients.",
    intro: "Oral Genome turns a saliva test kit into oral-health biomarker results, used by dentists in a provider portal and by patients in a mobile app. Kit colours were read from raw photos, results looked decorative rather than clinical, and patient contacts were never verified. As Senior Product Designer I owned all design, from the portal and app to the website and pitch deck, and the redesign helped onboard 2 major clients.",
    kind: "Healthtech platform",
    category: "platform",
    device: "desktop",
    color: "#E8826A",
    summary: "Senior Product Designer across a dentist web portal, a consumer app and the website: kit colour detection you can verify, clinical results pages and verified patient contacts. Helped onboard 2 major clients.",
    skills: ["Product Strategy", "UX Audit", "Web Portal", "Mobile App", "Design System", "Website", "Pitch Deck"],
    image: "assets/oralgenome/cover.webp",
    cover: "assets/oralgenome/cover.webp",
    thumbPos: "50% 0%",
    storyBase: "assets/oralgenome/",
    story: [
 {
  "type": "lead",
  "eyebrow": "Healthtech · Senior Product Designer · 2025",
  "text": "Making at-home oral microbiome testing accurate and easy to trust, for dentists and their patients"
 },
 {
  "type": "cards",
  "title": "At a glance",
  "items": [
   {
    "title": "Role",
    "body": "Senior Product Designer, owning all design: product UX/UI, website, mobile app and marketing material."
   },
   {
    "title": "Products",
    "body": "Provider web portal for dentists and medical professionals; consumer mobile app for patients; marketing website."
   },
   {
    "title": "Outcome",
    "body": "Redesigned the core portal flows, revamped the website for lead generation, and helped onboard 2 major clients."
   }
  ]
 },
 {
  "type": "section",
  "title": "The context"
 },
 {
  "type": "text",
  "body": "Oral Genome turns a saliva test kit into biomarker results for gum health, teeth and metabolism. Dentists order and run kits chairside through the provider portal, and patients follow their results in the mobile app.\nThe product worked, but key moments lost people’s trust: kit colours were read from raw camera photos, results looked decorative rather than clinical, and patient contact details were never verified. I audited the existing portal flow by flow, then redesigned the parts that most affected accuracy and confidence."
 },
 {
  "type": "section",
  "title": "1. Kit colour detection you can check and correct"
 },
 {
  "type": "text",
  "title": "The problem",
  "body": "The old flow only showed the raw photo the user uploaded. Nobody could tell what the system had detected, and results depended on camera quality and lighting, with no way to fix a wrong reading."
 },
 {
  "type": "image",
  "src": "old-kit.webp",
  "alt": "Old flow: upload a raw kit photo, scan a QR code, capture on mobile",
  "frame": "light",
  "caption": "Before: a raw photo and no feedback"
 },
 {
  "type": "image",
  "src": "new-kit.webp",
  "alt": "New flow: fetching colour data, verify detected colours on a clean kit illustration, click a colour to change it",
  "frame": "light",
  "caption": "After: detected colours shown on a clean kit, ready to verify"
 },
 {
  "type": "image",
  "src": "new-kit-refine.webp",
  "alt": "Refine colours: tip to compare in natural light, palette to pick the matching shade",
  "frame": "light",
  "caption": "Refining a colour from the reference palette"
 },
 {
  "type": "bullets",
  "title": "Key decisions",
  "items": [
   "Show the detected colours on a clean illustration of the kit, so the provider compares like with like instead of squinting at a photo.",
   "Let users tap any pad and pick the actual shade from a named reference palette, so a bad camera or bad lighting no longer decides the result.",
   "Add a short ‘Ready to refine colours?’ step with a natural-light tip, and a reset option, so editing feels safe.",
   "Give clear system feedback (‘Fetching colour data · takes 7–30 sec’) so people know what’s happening."
  ]
 },
 {
  "type": "section",
  "title": "2. Results that read as clinical, not decorative"
 },
 {
  "type": "text",
  "title": "The problem",
  "body": "Medical professionals were confused by the gradient sliders on the results page. The colourful bars looked like marketing, didn’t show where a value fell against a healthy range, and undermined the report’s authenticity."
 },
 {
  "type": "image",
  "src": "old-results.webp",
  "alt": "Old results page with gradient sliders on every biomarker card",
  "frame": "light",
  "caption": "Before: gradient sliders on every card"
 },
 {
  "type": "image",
  "src": "new-results.webp",
  "alt": "New results page grouped into Healthy Gums, Strong Teeth and Balanced Metabolism with status labels and goal ranges",
  "frame": "light",
  "caption": "After: grouped biomarkers, a clear status and the goal range"
 },
 {
  "type": "bullets",
  "title": "Key decisions",
  "items": [
   "Group biomarkers by what they mean for the patient: Healthy Gums, Strong Teeth, Balanced Metabolism.",
   "Lead each card with the value and a plain status (In Range, Below Range, Above Range, Not Present), with the goal range beside it.",
   "Keep each card short and crisp, with ‘What does this mean?’ and ‘View details’ for anyone who wants more.",
   "Add Send Report Email and Download PDF where providers need them."
  ]
 },
 {
  "type": "image",
  "src": "new-results-mobile.webp",
  "alt": "Consumer app results: risk summary, biomarker detail with a vertical scale showing where you are, and moderate-risk cards",
  "frame": "light",
  "caption": "The same logic in the consumer app"
 },
 {
  "type": "section",
  "title": "3. A verification flow so reports reach the right person"
 },
 {
  "type": "text",
  "title": "The problem",
  "body": "Patient phone numbers and emails weren’t actually verified, so reports and survey links could go to the wrong place or nowhere at all."
 },
 {
  "type": "image",
  "src": "old-patient.webp",
  "alt": "Old new-patient form and code entry modals",
  "frame": "light",
  "caption": "Before: patient creation"
 },
 {
  "type": "image",
  "src": "new-patient.webp",
  "alt": "New patient creation with a pending-verification status and risk surveys ready to send",
  "frame": "light",
  "caption": "After: verification status visible from the first moment"
 },
 {
  "type": "image",
  "src": "new-verify.webp",
  "alt": "Verification email with a code, and a ‘You’re verified’ confirmation page",
  "frame": "light",
  "caption": "Verification email and confirmation"
 },
 {
  "type": "image",
  "src": "new-verify-states.webp",
  "alt": "Link expired, already verified and open-the-app states",
  "frame": "light",
  "caption": "Every edge case designed: expired link, already verified, continue in the app"
 },
 {
  "type": "section",
  "title": "4. Login and provider access"
 },
 {
  "type": "text",
  "body": "I audited the old login and sign-up and noted the issues: a large image that grabbed attention without helping, hard-to-read content, a hidden sign-up, no show-password option, and sign-up that collected no provider details (work email, practice type, licence number)."
 },
 {
  "type": "image",
  "src": "old-login.webp",
  "alt": "Old login and register screens with a large kit photo",
  "frame": "light",
  "caption": "Before"
 },
 {
  "type": "image",
  "src": "new-login.webp",
  "alt": "New sign-in and request-provider-access screens",
  "frame": "light",
  "caption": "After: sign in, or request provider access"
 },
 {
  "type": "image",
  "src": "new-login-states.webp",
  "alt": "Login states: verification email sent, email already registered, check your inbox, incorrect password",
  "frame": "light",
  "caption": "Clear states for every outcome, plus a one-time email sign-in link"
 },
 {
  "type": "section",
  "title": "More across the platform"
 },
 {
  "type": "image",
  "src": "new-guide.webp",
  "alt": "Chairside how-to guide with steps and a 1:30 video walkthrough",
  "frame": "light",
  "caption": "Chairside guide: no manual needed, just press play"
 },
 {
  "type": "image",
  "src": "new-reports.webp",
  "alt": "Patient report history with export statuses and an export-queued confirmation",
  "frame": "light",
  "caption": "Report history and exports"
 },
 {
  "type": "image",
  "src": "new-language.webp",
  "alt": "Patient test-kit list with a language selector for English, Japanese, Spanish, French and German",
  "frame": "light",
  "caption": "Multi-language support"
 },
 {
  "type": "cards",
  "items": [
   {
    "title": "Multi-tenant flow (in progress)",
    "body": "Mapping providers to their group or DSO, so practices don’t have to invite every user one by one."
   },
   {
    "title": "Website revamp",
    "body": "Restructured the marketing website around a clearer path to enquiry, to bring in more leads."
   },
   {
    "title": "Consumer mobile app",
    "body": "Designed the patient app: results, risk summaries and what to do next."
   },
   {
    "title": "Pitch deck & marketing",
    "body": "Designed the investment deck, sales slides and print material used to win new clients."
   }
  ]
 },
 {
  "type": "section",
  "title": "Impact"
 },
 {
  "type": "bullets",
  "items": [
   "Kit readings no longer depend on camera quality or lighting: providers can see, check and correct every detected colour.",
   "Results read as a clinical report that dentists can trust and explain to patients.",
   "Reports and surveys go only to verified patient contacts.",
   "Website, deck and marketing material supported onboarding 2 major clients."
  ]
 }
]
  },
  {
    slug: "b2b-marketplace",
    page: "/work/glassrun/",
    title: "glassRUN: B2B Marketplace & Supply-Chain Automation Platform",
    client: "glassRUN",
    role: "UX/UI Designer (end to end)",
    year: "2024",
    shareImage: "assets/share/glassrun.jpg",
    seoDescription: "How Satyam Pundhir merged glassRUN's order, yard and delivery apps into one white-label B2B marketplace for web and mobile, used by brands like Heineken, Bisleri, BP and Castrol.",
    intro: "glassRUN is a suite of order, yard and delivery-management apps for suppliers, distributors, retailers and transporters, white-labelled for brands like Heineken, Bisleri, British Petroleum and Castrol. Its separate apps were inconsistent and leaned on support teams and manual work. I owned the UX/UI end to end: I merged them into one marketplace product for web and mobile, rebranded it, and shipped production-ready front-end through Locofy and a design QA log with the developers.",
    kind: "B2B web platform",
    category: "platform",
    device: "desktop",
    color: "#5B67FF",
    summary: "One white-label B2B marketplace for web and mobile, merged from glassRUN's order, yard and delivery apps and used by brands like Heineken, Bisleri, BP and Castrol.",
    skills: ["Heuristic Analysis", "User Research", "Information Architecture", "Wireframes", "Prototyping", "UI Design", "Usability Testing", "Front-End"],
    image: "assets/b2b/hero.webp",
    cover: "assets/b2b/hero.webp",
    figma: "https://www.figma.com/design/Ol8rlFTy4yRhCz7Gp6yrJx/Order-management-glassRUN?node-id=35-13338&t=wtifpm2d3QXafo06-1",
    figmaNote: "What you will see: buyer flow, seller flow, driver & transporter.",
    storyBase: "assets/b2b/",
    story: [
      {
        "type": "lead",
        "eyebrow": "glassRUN",
        "text": "B2B Marketplace & Supply chain Automation Platform for Supplier, Distributor, Retailer & Yard"
      },
      {
        "type": "section",
        "title": "About the Project"
      },
      {
        "type": "bullets",
        "title": "Task",
        "items": [
          "Designing a single product from all the existing group applications, white-labelled for individual brand suppliers like Heineken, Bisleri, British Petroleum, Castrol & others.",
          "Implementing new features requested by different user groups.",
          "Reducing the support-dependent and manual implementation workflow."
        ]
      },
      {
        "type": "phases",
        "items": [
          {
            "title": "Understanding",
            "points": [
              "Heuristic evaluation of each flow and functionality",
              "Developing & empathising personas by understanding the user base through feedback, reviews and talking to the stakeholders"
            ]
          },
          {
            "title": "Ideate",
            "points": [
              "Creating user journey maps and information architecture",
              "Low and high fidelity wireframes"
            ]
          },
          {
            "title": "Prototype, Test & Iterate",
            "points": [
              "Creating a responsive prototype to make sure it looks fine on all devices",
              "Providing the prototype to users to get their feedback",
              "Implementing changes provided by users, narrowing down by card sorting"
            ]
          },
          {
            "title": "Deliver",
            "points": [
              "Delivering code using a ‘Figma to front-end’ plugin like Locofy",
              "Guiding developers on edge cases and solving doubts",
              "Providing assets, ensuring consistency in design by following the design system",
              "Reviewing the production flow"
            ]
          }
        ]
      },
      {
        "type": "image",
        "src": "process.webp",
        "alt": "Illustrated journey: understanding, ideate, prototype and deliver",
        "frame": "light"
      },
      {
        "type": "section",
        "title": "How it was initiated"
      },
      {
        "type": "text",
        "body": "glassRUN is a group of apps and portals for Order Management, Yard Management and Delivery Management. So, just to have a starting point, I started with…"
      },
      {
        "type": "section",
        "title": "Heuristic Evaluation"
      },
      {
        "type": "text",
        "title": "Order management",
        "body": "This app module handled order placement and approval from the buyer and seller respectively, which included mobile apps and a web portal."
      },
      {
        "type": "image",
        "src": "heuristic-web.webp",
        "alt": "Existing web portal screens: login and enquiry creation",
        "frame": "light",
        "caption": "Existing web portal"
      },
      {
        "type": "image",
        "src": "heuristic-mobile.webp",
        "alt": "Existing mobile app screens: onboarding, cart, order receive and reject flows",
        "frame": "light",
        "caption": "Existing mobile apps"
      },
      {
        "type": "cards",
        "title": "By doing a complete heuristic evaluation of the existing apps and portal, flow by flow, my key takeaways were:",
        "items": [
          {
            "title": "The usability issues",
            "body": "Inconsistency of layout in padding, spacing & grouping. Screens not following UX laws like Jakob’s law, aesthetic-usability, Fitts’s law, Hick’s law, Miller’s law etc."
          },
          {
            "title": "Better understanding of the supply chain & e-commerce business flows",
            "body": "It’s essential to know the technicalities of the business you’re designing for — e.g. an inquiry is converted to an order by customer service on the seller side."
          },
          {
            "title": "Better understanding of the personas",
            "body": "As very different types of businesses were using the app, the user groups were very distinct from one another but still had similar end goals for their roles — e.g. a distributor is a seller and a buyer, but not a transporter, buying from one brand (monopoly supplier) or multiple brands (suppliers)."
          },
          {
            "title": "Design approach",
            "body": "User goals in B2B and B2C apps are different. By understanding the function and persona of the target audience, most screens were designed to be efficient first and then intuitive, as there can be some initial learning curve to perform a task daily and efficiently."
          }
        ]
      },
      {
        "type": "section",
        "title": "User Personas"
      },
      {
        "type": "text",
        "body": "The main application users were Suppliers, Distributors and Retailers. Others were Transporters, Drivers, Yard Managers, Forklift Drivers, Checkers and Security Personnel.\nTo simplify the design process, 2 personas were created — Buyer and Seller — as all 3 types of users were doing both in the majority of cases.\nThe characteristics of the personas were constantly updated with feedback collected from various client and stakeholder meetings."
      },
      {
        "type": "personas",
        "items": [
          {
            "label": "General Buyer Persona",
            "name": "Priya",
            "role": "Procurement Manager",
            "age": "35",
            "about": "Buys goods or raw materials to fulfil production or business needs. This includes raw material buyers, distributors and retailers who all focus on purchasing products.",
            "goals": [
              "Ensure sufficient inventory for business operations.",
              "Maintain cost efficiency while sourcing high-quality goods.",
              "Build strong relationships with suppliers for reliable service.",
              "Forecast demand accurately to avoid stockouts or overstocking.",
              "Monitor market trends to make informed purchasing decisions."
            ],
            "pains": [
              "Unpredictable fluctuations in supply chain or pricing.",
              "Delays in delivery impacting production or sales.",
              "Difficulty in demand forecasting, leading to excess or insufficient stock.",
              "Managing relationships with multiple suppliers."
            ],
            "comms": "Email, procurement platforms, supply chain management software.",
            "tech": "Moderate. Relies on ERP systems, analytics tools and supplier management software.",
            "motivations": [
              "Efficiency in procurement and stock management.",
              "Reducing operational costs and increasing supply reliability."
            ],
            "needs": [
              {
                "group": "Raw Material Buyer",
                "points": [
                  "Needs quality assurance and certifications for materials.",
                  "Must monitor commodity price fluctuations and manage contracts for long-term supplies."
                ]
              },
              {
                "group": "Distributor Buyer",
                "points": [
                  "Needs to manage bulk purchasing and monitor logistics for efficient deliveries to multiple retailers.",
                  "Interested in negotiating better deals based on volume."
                ]
              },
              {
                "group": "Retailer Buyer",
                "points": [
                  "Needs to stay ahead of consumer trends and focus on products that move quickly.",
                  "Prefers tools to track customer preferences and manage store inventory."
                ]
              }
            ]
          },
          {
            "label": "General Seller Persona",
            "name": "Sameer",
            "role": "Sales Manager",
            "age": "40",
            "about": "Sells products or services to buyers. This includes raw material suppliers, brand suppliers, distributors and retailers who sell to other businesses or customers.",
            "goals": [
              "Meet or exceed sales targets by maintaining long-term relationships with buyers.",
              "Offer competitive pricing and flexible delivery options.",
              "Ensure timely and consistent delivery of products to avoid stockouts for customers.",
              "Expand market reach and grow the customer base.",
              "Track and analyse sales performance to optimise future sales strategies."
            ],
            "pains": [
              "High competition driving down profit margins.",
              "Managing logistics and stock levels to meet customer demand.",
              "Difficulty predicting demand from buyers.",
              "Handling returns, complaints or product quality issues."
            ],
            "comms": "CRM systems, phone, email, sales dashboards.",
            "tech": "Moderate to high. Uses inventory systems, sales analytics tools and customer relationship management software.",
            "motivations": [
              "Building and retaining long-term relationships with reliable buyers.",
              "Increasing revenue by growing market share and selling efficiently."
            ],
            "needs": [
              {
                "group": "Raw Material Supplier",
                "points": [
                  "Needs to offer quality certifications and testing reports to attract premium buyers.",
                  "Focuses on managing commodity price changes and ensuring a consistent supply."
                ]
              },
              {
                "group": "Brand Supplier",
                "points": [
                  "Needs to maintain brand visibility at distributor and retailer levels.",
                  "Focuses on promotions and ensuring retailer compliance with marketing efforts."
                ]
              },
              {
                "group": "Distributor Seller",
                "points": [
                  "Needs to manage efficient logistics for delivering to multiple retailers while keeping stock levels optimal.",
                  "Focuses on bulk sales and building relationships with both suppliers and retailers."
                ]
              },
              {
                "group": "Retailer Seller",
                "points": [
                  "Needs to manage both physical and online inventory efficiently.",
                  "Focuses on customer satisfaction, product availability and competition with online sellers."
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "section",
        "title": "Ideation"
      },
      {
        "type": "flow",
        "title": "User Flow — Buyer’s flow",
        "goal": "Place a multiple-brand inquiry and receive it partially (returning products with issues), providing feedback on the order.",
        "steps": [
          {
            "t": "Logs in to the app"
          },
          {
            "t": "Lands on the homepage"
          },
          {
            "t": "Views categories of products"
          },
          {
            "t": "Views the list of products from various stores"
          },
          {
            "t": "Adds quantity of the product"
          },
          {
            "t": "Adds multi-brand products to the cart",
            "tag": "Multi-brand"
          },
          {
            "t": "Views the cart"
          },
          {
            "t": "Checks the details and places the inquiry"
          },
          {
            "t": "Multiple inquiries get created, one for each store",
            "tag": "Multi-brand"
          },
          {
            "t": "Waits for the inquiry to get approved"
          },
          {
            "t": "Gets a notification of approval or rejection"
          },
          {
            "t": "If approved, tracks the order"
          },
          {
            "t": "Gets the delivered orders"
          }
        ],
        "branches": [
          {
            "title": "Receive in full",
            "points": [
              "Provides feedback on the order, products and supplier",
              "Signature"
            ]
          },
          {
            "title": "Receive partially",
            "points": [
              "Reason code for why it’s not being received",
              "Chooses products with issues",
              "Adds a partial proof",
              "Provides feedback and signs"
            ]
          },
          {
            "title": "Rejects",
            "points": [
              "Rejects the delivery"
            ]
          },
          {
            "title": "If the inquiry is rejected",
            "points": [
              "Checks the reason for rejection"
            ]
          },
          {
            "title": "Afterwards",
            "points": [
              "Reorders the same order"
            ]
          }
        ],
        "note": "*Just to keep this case study concise, only ‘Buyer creating inquiry’ is shown."
      },
      {
        "type": "image",
        "src": "user-flow.webp",
        "alt": "Buyer flow board from the workshop",
        "frame": "light",
        "caption": "Original buyer-flow board"
      },
      {
        "type": "section",
        "title": "Low-Fi Wireframes"
      },
      {
        "type": "text",
        "body": "After a lot of brainstorming on paper, these were the first draft of low-fi wireframes of a buyer placing an inquiry from a brand (supplier), validating the order load per inquiry."
      },
      {
        "type": "image",
        "src": "wireframes-mobile.webp",
        "alt": "Low-fi mobile wireframes: control tower, creating enquiry, adding items, combo offer",
        "frame": "light",
        "caption": "Mobile — creating an enquiry"
      },
      {
        "type": "image",
        "src": "wireframes-desktop-1.webp",
        "alt": "Low-fi web wireframes: delivery locations, vehicles and product listing",
        "frame": "light",
        "caption": "Web portal — delivery, vehicle and product selection"
      },
      {
        "type": "image",
        "src": "wireframes-desktop-2.webp",
        "alt": "Low-fi web wireframes: enquiry cart and successful submission",
        "frame": "light",
        "caption": "Web portal — enquiry cart and confirmation"
      },
      {
        "type": "section",
        "title": "Re-branding"
      },
      {
        "type": "text",
        "body": "Before hopping on to high fidelity and UI, re-branding was done to keep the product consistent and aesthetic."
      },
      {
        "type": "image",
        "src": "rebrand.webp",
        "alt": "Previous glassRUN logo, three proposed logos and the finalised gR glassRUN mark",
        "frame": "light",
        "caption": "Previous design → proposed designs → finalised mark"
      },
      {
        "type": "section",
        "title": "High-Fi Wireframes"
      },
      {
        "type": "text",
        "body": "Keeping the target audience in mind, the wireframes were created minimal so they don’t cause strain during long-term, daily use."
      },
      {
        "type": "image",
        "src": "hifi-web.webp",
        "alt": "High-fidelity web screens: login, home, catalogue, filters and multi-store cart",
        "frame": "light",
        "caption": "Web portal — login, home, catalogue, filters and multi-store cart"
      },
      {
        "type": "image",
        "src": "hifi-mobile.webp",
        "alt": "High-fidelity mobile screens: login, home, vehicle selection, filters, orders and partial receiving",
        "frame": "light",
        "caption": "Mobile app — from login to receiving an order partially"
      },
      {
        "type": "section",
        "title": "Getting Feedback"
      },
      {
        "type": "text",
        "body": "After creating prototypes, I gathered feedback from users, stakeholders and the testing team to iterate further."
      },
      {
        "type": "image",
        "src": "feedback-board.webp",
        "alt": "Figma review board with flows marked approved by stakeholders",
        "frame": "light",
        "caption": "Review board — each flow signed off as ‘Approved’"
      },
      {
        "type": "section",
        "title": "Delivery"
      },
      {
        "type": "text",
        "body": "After creating production-ready screens with auto-layout, tools like Locofy and Builder.io were used to generate the HTML and CSS."
      },
      {
        "type": "image",
        "src": "locofy.webp",
        "alt": "Locofy exporting a product inventory card to HTML and CSS",
        "frame": "none",
        "caption": "Figma → HTML/CSS with Locofy"
      },
      {
        "type": "text",
        "body": "Coordinating with the developers, I made sure the end outcome was user-friendly and pixel perfect, reviewing the end product multiple times."
      },
      {
        "type": "table",
        "caption": "Excerpt from the design QA log I ran with the dev team",
        "cols": [
          "Screen",
          "Issue",
          "Type",
          "Date",
          "Status"
        ],
        "rows": [
          [
            "Home Page",
            "Header: horizontal gap between search icon and text",
            "UI",
            "08/07/24",
            "Completed"
          ],
          [
            "Home Page",
            "Header: search alignment, show cursor on click",
            "UI",
            "08/07/24",
            "Completed"
          ],
          [
            "Home Page",
            "Header: outside click closes the search panel",
            "UX",
            "—",
            "Completed"
          ],
          [
            "Home Page",
            "Menu: Seller / Buyer button spacing (As Seller)",
            "UI",
            "08/07/24",
            "Completed"
          ],
          [
            "Home Page",
            "Green ‘more’ (>) button centred horizontally",
            "UI",
            "08/07/24",
            "Completed"
          ],
          [
            "Home Page",
            "Carousel image width & height",
            "UI",
            "08/07/24",
            "Completed"
          ],
          [
            "Home Page",
            "Promotion and Smart Pick rounded corners",
            "New UI",
            "08/07/24",
            "Completed"
          ],
          [
            "Home Page",
            "Button height & 14px font for Add and Reorder",
            "UI",
            "08/07/24",
            "Completed"
          ],
          [
            "Home Page",
            "Pointer cursor on all clickable items",
            "UI",
            "09/07/24",
            "Completed"
          ],
          [
            "Catalogue Page",
            "28px spacing between title, promotions and products",
            "UI",
            "09/07/24",
            "Completed"
          ],
          [
            "Catalogue Page",
            "Add button switches to Remove / Update after adding",
            "UI & Logic",
            "09/07/24",
            "Completed"
          ],
          [
            "Catalogue Page",
            "Confirmation message when adding to cart",
            "UI & Logic",
            "09/07/24",
            "In progress"
          ],
          [
            "Cart Page",
            "16px padding on store cards",
            "UI",
            "09/07/24",
            "Completed"
          ],
          [
            "My Orders",
            "Open orders as the selected state, rest default",
            "UI",
            "10/07/24",
            "Completed"
          ]
        ]
      }
    ]
  },
  {
    slug: "budget-management",
    page: "/work/ipdx/",
    title: "IPdx by Lumenci: Case & Budget Management System",
    client: "Lumenci (IPdx)",
    role: "UX/UI Designer, data visualiser & researcher",
    shareImage: "assets/share/ipdx.jpg",
    seoDescription: "How Satyam Pundhir redesigned Lumenci's IPdx console so vendors can manage IP cases and expenses, and clients can analyse invoice spend across countries, defendants and vendors.",
    intro: "IPdx (IPdynamics) is Lumenci's platform for managing intellectual-property cases for law firms and corporate clients. Vendors struggled to submit and manage cases and expenses, and clients couldn't analyse invoice spend across countries, defendants and vendors. As UX/UI designer, data visualiser and researcher, I redesigned the console with separate user, admin and vendor flows and budget dashboards that make spend clear at a glance.",
    kind: "Analytics dashboard",
    category: "dashboard",
    device: "desktop",
    color: "#A8D84A",
    summary: "Redesigning the IPdynamics console so vendors can submit and manage cases and expenses, and clients can analyse invoice spend across countries, defendants and vendors.",
    skills: ["Information Architecture", "Wireframes", "Prototyping", "UI Design", "Analytics", "Power BI", "Zoho Creator"],
    image: "assets/budget/dashboard.webp",
    cover: "assets/budget/dashboard.webp",
    storyBase: "assets/budget/",
    story: [
      {
        "type": "lead",
        "eyebrow": "IPdx · Lumenci",
        "text": "Case & Budget Management System"
      },
      {
        "type": "section",
        "title": "The Problem"
      },
      {
        "type": "bullets",
        "items": [
          "Vendors can’t submit & manage various cases and their expenses.",
          "Users can’t analyse the data from invoices of multiple cases across different countries, defendants and vendors."
        ]
      },
      {
        "type": "text",
        "title": "My Role",
        "body": "UX/UI designer, data visualiser and researcher."
      },
      {
        "type": "section",
        "title": "Introduction"
      },
      {
        "type": "text",
        "body": "IPdynamics is one of Lumenci’s digital products. It provides effective management of intellectual property for business organisations."
      },
      {
        "type": "image",
        "src": "existing.webp",
        "alt": "Existing IPdx project dashboard with a case tracker table and budget summary",
        "frame": "light",
        "caption": "Existing design"
      },
      {
        "type": "section",
        "title": "Objective"
      },
      {
        "type": "bullets",
        "title": "Redesigning the IPdynamics console to improve the overall user experience for the client (vendor side).",
        "items": [
          "UX audit — to understand the pain points.",
          "Improve the UI to make it more appealing for the target users.",
          "Create a basic MVP to check usability."
        ]
      },
      {
        "type": "section",
        "title": "A journey through the Design Thinking process"
      },
      {
        "type": "text",
        "body": "How I approached it…"
      },
      {
        "type": "phases",
        "items": [
          {
            "title": "Empathize",
            "points": [
              "User personas",
              "UX audit of the existing console"
            ]
          },
          {
            "title": "Define",
            "points": [
              "Interviews with stakeholders",
              "Four major pain points to address"
            ]
          },
          {
            "title": "Ideate",
            "points": [
              "Information architecture",
              "Secondary research"
            ]
          },
          {
            "title": "Prototype",
            "points": [
              "Paper sketches",
              "Low- and high-fidelity wireframes"
            ]
          },
          {
            "title": "Test",
            "points": [
              "Validating the redesign against each pain point"
            ]
          }
        ]
      },
      {
        "type": "section",
        "title": "Empathize"
      },
      {
        "type": "text",
        "title": "User Personas"
      },
      {
        "type": "personas",
        "items": [
          {
            "label": "Vendors / Tech Experts",
            "name": "Deepak Singh",
            "role": "Tech Specialist",
            "details": [
              [
                "Age",
                "28"
              ],
              [
                "Education",
                "Masters in Computer Science"
              ],
              [
                "Status",
                "Married"
              ],
              [
                "Location",
                "Austin"
              ],
              [
                "Tech literacy",
                "High"
              ]
            ],
            "about": "He works for corporates and law firms to assist them with technology, but struggles to manage the data to provide it to the clients.",
            "goalsLabel": "CORE NEEDS",
            "goals": [
              "A better interface to ingest the data.",
              "Track the history of the cases he worked on.",
              "Insights into the hours spent on different cases and their stages.",
              "An easy comparison between different companies."
            ],
            "painsLabel": "FRUSTRATIONS",
            "pains": [
              "Can’t keep track of the budget allocated by the client.",
              "It’s a headache to track the progress of all the events across different cases.",
              "Collaborating and coordinating between vendors in different countries."
            ],
            "quote": "There are a lot of invoices from the clients and sometimes it’s difficult to manage."
          },
          {
            "label": "Client",
            "name": "Scott Warren",
            "role": "Head of a Law Firm",
            "details": [
              [
                "Age",
                "30"
              ],
              [
                "Education",
                "Masters in Business"
              ],
              [
                "Status",
                "Married"
              ],
              [
                "Location",
                "Austin"
              ],
              [
                "Tech literacy",
                "High"
              ]
            ],
            "about": "He lives in Austin and heads a law firm, mostly occupied with the number of cases going on.",
            "goalsLabel": "CORE NEEDS",
            "goals": [
              "Needs to track the budget spent.",
              "Doesn’t want to ask for it manually every time."
            ],
            "painsLabel": "FRUSTRATIONS",
            "pains": [
              "Can’t see budget consumption for different vendors, as all the data is in invoices and Excel sheets.",
              "Which month of the year has the most spend, and why.",
              "Doesn’t have analytics for the money spent on different cases."
            ],
            "quote": "I want to understand the trend of my spends on different cases in various countries."
          }
        ]
      },
      {
        "type": "cards",
        "title": "UX Audit",
        "items": [
          {
            "title": "Page title adds no value",
            "body": "The page title doesn’t feel organic, as it repeats the side nav and offers no usability action like breadcrumb navigation or a back button."
          },
          {
            "title": "No quick view",
            "body": "Users don’t have a quick-view option, which increases the steps needed to see the details of a case."
          },
          {
            "title": "Key info is buried",
            "body": "The most important information for the persona sits at the bottom, reducing the space for the list of cases."
          },
          {
            "title": "Dated UI",
            "body": "The UI seems outdated and can be improved by making it more minimal and aesthetically pleasing."
          }
        ]
      },
      {
        "type": "image",
        "src": "ux-audit.webp",
        "alt": "Annotated audit of the existing dashboard",
        "frame": "light",
        "caption": "Annotated audit of the existing dashboard"
      },
      {
        "type": "section",
        "title": "Define"
      },
      {
        "type": "cards",
        "title": "After testing and conducting a variety of interviews with stakeholders, I analysed all the input and came up with the following major pain points to address:",
        "items": [
          {
            "title": "Pain point #1",
            "body": "A better UX structure for the user to understand the data more easily and efficiently."
          },
          {
            "title": "Pain point #2",
            "body": "Three different flows for the user/client and vendors."
          },
          {
            "title": "Pain point #3",
            "body": "Representing the data as graphs and pivot charts for the overall budget and the stage of each case."
          },
          {
            "title": "Pain point #4",
            "body": "An MVP (minimum viable product) to check the actual viability of the product."
          }
        ]
      },
      {
        "type": "section",
        "title": "Ideate"
      },
      {
        "type": "text",
        "title": "Information Architecture",
        "body": "From the list of companies to a company’s case tasks, with a filtered case-task list that branches into budget stats (allotted, remaining and last month’s budget) and a quick preview."
      },
      {
        "type": "image",
        "src": "ia.webp",
        "alt": "Information architecture: list of companies, Apple, Apple case tasks, case tasks list, budget stat and quick preview",
        "frame": "light",
        "caption": "Information architecture"
      },
      {
        "type": "cards",
        "title": "Secondary Research",
        "items": [
          {
            "title": "Understanding the legal ecosystem",
            "body": "Took training to understand how a case goes through different phases and the important role IPdx plays in it."
          },
          {
            "title": "Learned MS Excel",
            "body": "To analyse the data, build a database and understand pivot charts."
          }
        ]
      },
      {
        "type": "section",
        "title": "Prototype"
      },
      {
        "type": "text",
        "body": "I started by sketching wireframe concepts on paper, then moved from low-fi wireframes to high-fidelity wireframes."
      },
      {
        "type": "text",
        "title": "Low-fidelity wireframes"
      },
      {
        "type": "image",
        "src": "lowfi.webp",
        "alt": "Low-fidelity wireframes of the case tracker, case detail, budget history and timeline",
        "frame": "none",
        "caption": "Low-fidelity wireframes"
      },
      {
        "type": "section",
        "title": "High-fidelity wireframes"
      },
      {
        "type": "cards",
        "items": [
          {
            "title": "Solved pain point #1",
            "body": "A better UX structure for the user to understand the data more easily and efficiently."
          },
          {
            "title": "Solved pain point #2",
            "body": "Three different flows for the user, admin and vendors."
          }
        ]
      },
      {
        "type": "image",
        "src": "redesign.webp",
        "alt": "Redesigned case tracker next to the existing design",
        "frame": "none",
        "caption": "Re-designed (left) ← existing design (right)"
      },
      {
        "type": "cards",
        "items": [
          {
            "title": "Solved pain point #3",
            "body": "Representing the data as graphs and pivot charts for the overall budget and the stage of each case."
          }
        ]
      },
      {
        "type": "image",
        "src": "projects-overview.webp",
        "alt": "Projects overview showing hours per company and per activity with charts",
        "frame": "none",
        "caption": "Projects overview — hours by company and activity"
      },
      {
        "type": "image",
        "src": "dashboard.webp",
        "alt": "Budget dashboard with monthly burn, top vendors by expense, defendant expense distribution and case expense",
        "frame": "none",
        "caption": "Budget dashboard — monthly burn, vendors, defendants and case expense"
      }
    ]
  },
  {
    slug: "nutrition-diet-app",
    title: "Nutrition Calculator & Diet Ordering App",
    kind: "Health app",
    category: "mobile",
    device: "phone",
    color: "#FF8A5B",
    summary: "A solo, one-month design-thinking project: an app that tracks the calories of meals you cook or order, with customisable nutrition, subscriptions and a food doctor.",
    skills: ["User Research", "Personas", "Journey Maps", "Competitor Audit", "Wireframes", "Usability Testing", "UI Design"],
    image: "assets/nutrition/hero.webp",
    thumbPos: "18% 50%",   // which part of the image the card thumbnail focuses on
    cover: "assets/nutrition/hero.webp",
    storyBase: "assets/nutrition/",
    story: [
 {
  "type": "lead",
  "eyebrow": "UX/UI case study · Solo project",
  "text": "Nutrition Calculator & Diet Ordering App"
 },
 {
  "type": "section",
  "title": "Project overview"
 },
 {
  "type": "text",
  "title": "The Product",
  "body": "Designed for fitness enthusiasts who want to lead a healthy lifestyle by tracking the calories of the meals they cook or order online."
 },
 {
  "type": "text",
  "title": "The Problem",
  "body": "Users lead a very busy lifestyle and can’t maintain healthy eating habits."
 },
 {
  "type": "text",
  "title": "The Goal",
  "body": "Design a product that helps them with customizable nutritional information for food recipes and online meal orders."
 },
 {
  "type": "text",
  "title": "Duration & Role",
  "body": "1 month · Solo project as a UX/UI designer."
 },
 {
  "type": "section",
  "title": "Design process"
 },
 {
  "type": "text",
  "body": "I followed the design thinking process to understand the users, challenge assumptions, redefine problems and create innovative solutions I could prototype and test. This kept the user at the front and centre of the design."
 },
 {
  "type": "phases",
  "items": [
   {
    "title": "Empathise",
    "points": [
     "User survey (unmoderated)",
     "Empathy maps",
     "User personas"
    ]
   },
   {
    "title": "Define",
    "points": [
     "Problem statements"
    ]
   },
   {
    "title": "Ideate",
    "points": [
     "User journey maps",
     "Competitor audit",
     "Secondary research"
    ]
   },
   {
    "title": "Prototype",
    "points": [
     "User flow",
     "Paper & lo-fi wireframes",
     "Typography & colors",
     "Hi-fi wireframes"
    ]
   },
   {
    "title": "Test",
    "points": [
     "Usability study",
     "Affinity map",
     "Final design"
    ]
   }
  ]
 },
 {
  "type": "section",
  "title": "Empathise"
 },
 {
  "type": "text",
  "title": "User survey",
  "body": "I ran an online survey of acquaintances to get organic, honest answers on why people can’t follow a healthy diet. There were 20 respondents who followed some kind of diet and had problems sticking with it."
 },
 {
  "type": "image",
  "src": "survey.webp",
  "alt": "Survey charts: most respondents are health-conscious, 16 of 20 want to know nutritional values, and diet types followed",
  "frame": "light",
  "caption": "User survey · 20 respondents"
 },
 {
  "type": "cards",
  "title": "What respondents said",
  "items": [
   {
    "title": "Ordering blind",
    "body": "“I often order food online but don’t know the nutritional values.”"
   },
   {
    "title": "No time to cook",
    "body": "“I live alone and can’t cook the diet by myself. I don’t get much time from office and work.”"
   },
   {
    "title": "Hard-to-find ingredients",
    "body": "“Most ingredients are not easily available, like wheat-bran flour, figs etc.”"
   },
   {
    "title": "Diet fatigue",
    "body": "“I get bored of the same diet, although my dietician changes it every month. It’s better if I get flexibility of food.”"
   }
  ]
 },
 {
  "type": "text",
  "title": "Empathy maps",
  "body": "I sorted the responses by demographics like age and gender and formed 3 empathy maps. They lacked ‘does’ and ‘feels’ details, so I did telephonic interviews with a few respondents from the same demographics to understand their problems better."
 },
 {
  "type": "image",
  "src": "empathy.webp",
  "alt": "Three empathy maps with says, thinks, does and feels quadrants",
  "frame": "light",
  "caption": "Empathy maps"
 },
 {
  "type": "text",
  "title": "User personas",
  "body": "To classify the target audience, I created 3 personas from the survey and empathy-map data, then deepened them through phone conversations to empathise with their pain points and motivations."
 },
 {
  "type": "personas",
  "items": [
   {
    "label": "Fitness influencer",
    "name": "Ms. Suhani Singh",
    "role": "Fitness Influencer",
    "details": [
     [
      "Age",
      "27"
     ],
     [
      "Education",
      "Masters in Business"
     ],
     [
      "Status",
      "Single"
     ],
     [
      "Location",
      "Gurgaon, India"
     ],
     [
      "Tech literacy",
      "High"
     ]
    ],
    "about": "A celebrity and fitness expert who wants every detail about her food before eating it. She has her own food plan but needs an app to suggest more accurate outcomes to shape her body, and she recommends things to her followers.",
    "goals": [
     "Know the macros before ordering food.",
     "Customise food and still get accurate nutrition information.",
     "Meal images that are shareable on social media."
    ],
    "painsLabel": "FRUSTRATIONS",
    "pains": [
     "Can’t cook as she lives alone and has a busy lifestyle.",
     "Can’t reach her fitness goal because of the irregular diet nutrition from existing companies.",
     "Takes time to photograph meals and post them with macros for her followers."
    ],
    "quote": "You become what you eat. So be mindful of what you eat."
   },
   {
    "label": "Working professional",
    "name": "Mr. Arora",
    "role": "Head of Tech",
    "details": [
     [
      "Age",
      "24"
     ],
     [
      "Education",
      "Masters in Engineering"
     ],
     [
      "Status",
      "Single"
     ],
     [
      "Location",
      "Delhi"
     ],
     [
      "Tech literacy",
      "High"
     ]
    ],
    "about": "Works at an MNC and always skips breakfast because of an irregular schedule. He orders from restaurants without being sure of food quality or calories, and believes a small, intuitive app could solve this.",
    "goals": [
     "An app to order food beforehand so he eats on time.",
     "Track calories and nutrition to stay in shape at a desk job."
    ],
    "painsLabel": "FRUSTRATIONS",
    "pains": [
     "Skips breakfast most of the time due to time constraints.",
     "Afraid of ageing with a bad eating schedule.",
     "Forced to order from restaurants near the office and still ends up with poor-quality food.",
     "Waits at least 30 minutes on popular apps and eats junk while waiting."
    ],
    "quote": "Time is money, but health is the most important thing."
   },
   {
    "label": "Retired, on medication",
    "name": "Mr. Mohan Khare",
    "role": "Retired",
    "details": [
     [
      "Age",
      "58"
     ],
     [
      "Education",
      "PhD Psychology"
     ],
     [
      "Status",
      "Widower"
     ],
     [
      "Location",
      "Gurgaon"
     ],
     [
      "Tech literacy",
      "High"
     ]
    ],
    "about": "A retired person living with family. He’s on medication with a regular diet plan and can’t have anything the doctor hasn’t suggested, though he sometimes tries things without telling the doctor.",
    "goals": [
     "Recommendations for alternative food to reduce side effects.",
     "A monthly subscription for a continuous diet plan.",
     "Quick doctor consultation for any change in diet."
    ],
    "painsLabel": "FRUSTRATIONS",
    "pains": [
     "Low knowledge of diet means he sometimes eats outside the plan.",
     "Can’t find a website or app that helps him follow the diet plan.",
     "Wants some change from the same boring diet."
    ],
    "quote": "When the body is healthy, old age has not yet attacked it."
   }
  ]
 },
 {
  "type": "section",
  "title": "Define"
 },
 {
  "type": "text",
  "title": "Problem statements",
  "body": "After compiling the research, I narrowed it down to 3 problem statements, each told from a persona’s point of view."
 },
 {
  "type": "cards",
  "items": [
   {
    "title": "Ms. Suhani Singh",
    "body": "A fitness influencer who needs an app to know the macros of her customised diet plan, because she has a busy lifestyle and can’t reach her fitness goal while sharing updates with her followers."
   },
   {
    "title": "Mr. Arora",
    "body": "A working professional at an MNC who needs a platform to order and track the calories of food ahead of time, because he wants to eat on time and avoid junk while waiting."
   },
   {
    "title": "Mr. Mohan Khare",
    "body": "A retired PhD in psychology who needs an app that recommends alternative diet meals on a subscription, because he can’t eat anything his doctor hasn’t recommended but still wants variety without losing nutritional value."
   }
  ]
 },
 {
  "type": "section",
  "title": "Ideate"
 },
 {
  "type": "text",
  "title": "User journey maps",
  "body": "Next I turned the research and problem statements into action by mapping each persona’s journey: how they feel while completing a goal, and where a solution could help."
 },
 {
  "type": "image",
  "src": "journey.webp",
  "alt": "Journey maps for Suhani and Mr. Arora with actions, tasks, feelings and opportunities",
  "frame": "light",
  "caption": "Journey maps · Suhani & Mr. Arora"
 },
 {
  "type": "cards",
  "title": "Improvement opportunities",
  "items": [
   {
    "title": "Suhani: order with macros, fast",
    "body": "One health app to save time; a subscription with meals chosen in advance and paid monthly; real-time customisation with AI from a recipe nutrition database; AI-generated meal photos with nutrition values, shareable on social media."
   },
   {
    "title": "Mr. Arora: eat on time at work",
    "body": "Voice assistance to schedule meals; automatically add each meal and its nutrition to an online ledger; graphical daily intake with a gamified scoreboard."
   },
   {
    "title": "Mr. Khare: stick to the prescribed diet",
    "body": "Meal reminders at an adjustable time; an online ledger that adds up the diet; AI suggestions of alternative food with the same macros; option to consult a dietitian; monthly subscription that shuffles meals to keep it interesting."
   }
  ]
 },
 {
  "type": "text",
  "title": "Competitor audit",
  "body": "With the users, pain points and possible solutions understood, I audited three direct competitors to learn their design pros and cons, and one indirect competitor for ideas worth bringing in, because users don’t always know what they need."
 },
 {
  "type": "table",
  "plain": true,
  "cols": [
   "Competitor",
   "Type",
   "Offering",
   "Strengths",
   "Weaknesses"
  ],
  "rows": [
   [
    "FreshMenu",
    "Direct",
    "Italian & Chinese meals",
    "Easy food-category navigation, quick location choice, consistent imagery",
    "No voice search, 3-step checkout, cluttered address bar"
   ],
   [
    "Falhaari",
    "Indirect",
    "Fresh fruits & juices",
    "Fresh, playful visuals; subscriptions; categories like ‘fruit clinic’",
    "Very small fonts and buttons, long checkout, hard to change quantity"
   ],
   [
    "Eatfit",
    "Direct",
    "Healthy Indian food",
    "Outstanding flow, meal plans, calories on every meal",
    "Cluttered homepage, low-contrast small fonts"
   ],
   [
    "MyFitnessPal",
    "Indirect",
    "Calorie tracker",
    "Minimal UI, remaining-calorie bar, easy to add or scan meals",
    "Poor colour contrast for readability"
   ]
  ],
  "caption": "Competitor audit (summary)"
 },
 {
  "type": "image",
  "src": "competitor.webp",
  "alt": "Full competitor audit grid",
  "frame": "light",
  "caption": "Full audit grid"
 },
 {
  "type": "text",
  "title": "Secondary research",
  "body": "I researched ‘why people don’t eat healthy’ and ‘what helps people live a healthy lifestyle’, keeping only feasible, relevant findings. The most common reason across articles was a lack of motivation. To tackle it (along with earlier issues) I ran two more activities: How Might We and Crazy Eight."
 },
 {
  "type": "image",
  "src": "desk.webp",
  "alt": "Desk research articles on motivation and attitude toward healthy eating",
  "frame": "light",
  "caption": "Desk research"
 },
 {
  "type": "bullets",
  "title": "How might we…",
  "items": [
   "Help users calculate the total nutrition value of food or beverages quickly and easily?",
   "Help users filter the menu by dietary needs and food allergens?",
   "Help users get information about the ingredients of food or beverages?",
   "Motivate users by gamifying the experience with a feed or progress bar?"
  ]
 },
 {
  "type": "bullets",
  "title": "Crazy Eight ideas",
  "items": [
   "AR/VR to scan food",
   "A game or rewards loop",
   "A feed section to post about yourself",
   "Gym buddy",
   "Motivational quotes and videos on the homepage",
   "Healthy versions of favourite food",
   "Daily tasks",
   "In-app rewards as discounts and offers"
  ]
 },
 {
  "type": "section",
  "title": "Prototype"
 },
 {
  "type": "text",
  "title": "User flow",
  "body": "With insight into the problems and possible solutions, I mapped how users would move through the app: choose location and diet type, then branch into Low Calories, Food Doctor or Subscription, ending in order, payment and adding the meal to their tracker."
 },
 {
  "type": "image",
  "src": "flow.webp",
  "alt": "User flow diagram from homepage through low calories, food doctor and subscription paths",
  "frame": "light",
  "caption": "User flow"
 },
 {
  "type": "text",
  "title": "Paper wireframes",
  "body": "To get a rough structure, I sketched wireframes on paper with the ideation insights in mind and iterated several times."
 },
 {
  "type": "image",
  "src": "paper.webp",
  "alt": "Hand-drawn paper wireframes of app screens",
  "frame": "light",
  "caption": "Paper wireframes"
 },
 {
  "type": "text",
  "title": "Lo-fi wireframes",
  "body": "To check the paper ideas were feasible, I translated them into low-fidelity wireframes in Figma, giving more clarity on pixels and how the product would look."
 },
 {
  "type": "image",
  "src": "lofi.webp",
  "alt": "Grid of grey low-fidelity wireframe screens",
  "frame": "light",
  "caption": "Lo-fi wireframes"
 },
 {
  "type": "cards",
  "title": "Typography & colors",
  "items": [
   {
    "title": "Open Sans",
    "body": "A humanist sans serif with a neutral yet friendly look and excellent legibility, which suited the project best."
   },
   {
    "title": "Green + blue",
    "body": "Green signals nature, balance, health and growth; blue appears in almost every medical institution. Together they make the app feel trusted and healthy. Shades of black are used for text."
   }
  ]
 },
 {
  "type": "text",
  "title": "Hi-fi wireframes",
  "body": "Elements are placed in a clear hierarchy to reduce cognitive load, and white space stays consistent through auto-layout on a 4-column grid (16 px and 24 px spacing)."
 },
 {
  "type": "image",
  "src": "hifi.webp",
  "alt": "High-fidelity screens: home with spacing callouts, subscriptions, onboarding and food scan",
  "frame": "light",
  "caption": "Hi-fi wireframes"
 },
 {
  "type": "section",
  "title": "Test"
 },
 {
  "type": "text",
  "title": "Usability study",
  "body": "8 participants from different demographics with high tech literacy got the prototype link and a task to complete. I observed their reactions and noted feedback, which challenged my own biases about the app."
 },
 {
  "type": "text",
  "title": "Affinity map",
  "body": "I organised the study insights into themes using card sorting, which surfaced four areas to improve."
 },
 {
  "type": "image",
  "src": "affinity.webp",
  "alt": "Affinity map with sticky notes grouped into four themes",
  "frame": "light",
  "caption": "Affinity map"
 },
 {
  "type": "cards",
  "items": [
   {
    "title": "Improve accessibility",
    "body": "Add-to-cart flow felt repetitive; readability and iconography issues on the homepage; buttons were hard to press."
   },
   {
    "title": "Monthly billing in subscription",
    "body": "Participants looked for monthly booking; subscriptions should also cover Food Doctor and Fit Food."
   },
   {
    "title": "Food macros editing",
    "body": "Sliding macros up and down was confusing and gave no confirmation; nutrition values weren’t easy to understand."
   },
   {
    "title": "More features in scanning",
    "body": "Users wanted to know what happens after a scan."
   }
  ]
 },
 {
  "type": "section",
  "title": "Final design"
 },
 {
  "type": "image",
  "src": "final.webp",
  "alt": "Final high-fidelity app screens arranged diagonally",
  "frame": "none"
 }
]
  },
  {
    slug: "fitness-app",
    title: "Fitness Being: Home Workout App",
    kind: "Fitness app",
    category: "mobile",
    device: "phone",
    color: "#3CCFB4",
    summary: "A home-workout app for people who can’t or won’t go to a gym: personas, competitor analysis, a personalised dashboard and guided workout screens.",
    skills: ["User Research", "Personas", "Competitor Analysis", "User Flows", "Wireframes", "UI Design", "Motion"],
    image: "assets/fitness/hero-still.webp",
    cover: "assets/fitness/hero.webp",
    storyBase: "assets/fitness/",
    story: [
 {
  "type": "lead",
  "eyebrow": "Mobile app · UX/UI",
  "text": "Fitness Being: your fitness in your hands"
 },
 {
  "type": "section",
  "title": "Brief"
 },
 {
  "type": "text",
  "body": "Create a unique app design for workout routines and fitness training programmes that maximises engagement through a simple, inspiring interface.\nFitness Being helps you reach your fitness goal while staying safe at home: get in shape without leaving the house."
 },
 {
  "type": "section",
  "title": "Project timeline"
 },
 {
  "type": "phases",
  "items": [
   {
    "title": "Research",
    "points": [
     "User research",
     "Competitor analysis"
    ]
   },
   {
    "title": "User Experience",
    "points": [
     "Customer journey map",
     "User flows & structure",
     "Wireframing, MVP flow",
     "Prototype testing"
    ]
   },
   {
    "title": "User Interface",
    "points": [
     "Visual style & colour palette",
     "Typography",
     "Flow animation"
    ]
   }
  ]
 },
 {
  "type": "section",
  "title": "Target users & personas"
 },
 {
  "type": "bullets",
  "title": "The MVP is for anyone who…",
  "items": [
   "Is aged between 18 and 50.",
   "Uses iOS or Android apps.",
   "Is into fitness and a healthy lifestyle.",
   "Is a beginner in fitness activities.",
   "Is concerned about hygiene in public places and gyms.",
   "Wants to build confidence by improving their physique.",
   "Doesn’t have much time to go out and work out."
  ]
 },
 {
  "type": "personas",
  "items": [
   {
    "label": "Homemaker",
    "name": "Huda Khan",
    "role": "Housewife",
    "details": [
     [
      "Age",
      "18–22"
     ],
     [
      "Location",
      "Delhi"
     ]
    ],
    "about": "Comes from a conservative family where working out in public isn’t an option, but she wants to stay in shape.",
    "goalsLabel": "MAIN GOAL",
    "goals": [
     "An app to work out easily at home."
    ],
    "painsLabel": "PAIN POINT",
    "pains": [
     "Not allowed to work out in public places."
    ]
   },
   {
    "label": "Business owner",
    "name": "Alok Agarwal",
    "role": "Businessman",
    "details": [
     [
      "Age",
      "40–45"
     ],
     [
      "Location",
      "Delhi"
     ]
    ],
    "about": "Runs a shop and has to be there all day, so there’s no fixed time for the gym.",
    "goalsLabel": "MAIN GOAL",
    "goals": [
     "Work out at home without wasting time going out."
    ],
    "painsLabel": "PAIN POINT",
    "pains": [
     "No fixed time for the gym; has to stay at the shop all day."
    ]
   },
   {
    "label": "Student",
    "name": "Abhishek Singh",
    "role": "Student",
    "details": [
     [
      "Age",
      "25–26"
     ],
     [
      "Location",
      "Delhi"
     ]
    ],
    "about": "An IAS aspirant who studies a lot. He’s an introvert, and every gym is far from his place.",
    "goalsLabel": "MAIN GOAL",
    "goals": [
     "An app to work out easily at home."
    ],
    "painsLabel": "PAIN POINT",
    "pains": [
     "Long study hours leave little time.",
     "Doesn’t want to work out in public; gyms are far away."
    ]
   }
  ]
 },
 {
  "type": "section",
  "title": "Competitor analysis"
 },
 {
  "type": "image",
  "src": "competitors.webp",
  "alt": "Home screens of FITTR, cult.fit and MyFitnessPal",
  "frame": "light",
  "caption": "FITTR · cult.fit · MyFitnessPal"
 },
 {
  "type": "table",
  "plain": true,
  "cols": [
   "App",
   "Pros",
   "Cons"
  ],
  "rows": [
   [
    "FITTR",
    "Personalised home with schedule and plans; challenge and post cards make it relatable; banner slides hold selling points; bottom nav like popular social apps",
    "Could be more personalised; no quick button to check upcoming workout plans"
   ],
   [
    "cult.fit",
    "Simple home cards to choose live class, order meal or consult a doctor; cards change without hurting balance; minimal design",
    "Could be more personalised; no quick button to check upcoming workout plans"
   ],
   [
    "MyFitnessPal",
    "Key info like calorie tracking on the home page; bottom nav has the necessary categories",
    "Not workout-specific (more diet-focused); no progress bar or profile picture, so it feels impersonal; no card-like design for balance"
   ]
  ]
 },
 {
  "type": "section",
  "title": "Home page"
 },
 {
  "type": "image",
  "src": "home.webp",
  "alt": "Home page with personalised greeting, quick stats, today’s activity chart, workouts, challenges and podcasts",
  "frame": "light"
 },
 {
  "type": "cards",
  "items": [
   {
    "title": "Personalised greeting",
    "body": "A personalised dashboard and greeting make users feel connected to the app."
   },
   {
    "title": "Quick-view stats",
    "body": "Workouts completed, hours trained and challenges accepted sit right on the first screen, so progress is visible at a glance."
   },
   {
    "title": "Workouts & challenges",
    "body": "Horizontally scrollable cards let users explore workouts and challenges without opening a new page."
   },
   {
    "title": "Bottom navigation",
    "body": "Home, Workouts, Activity, Challenges and Profile are one tap away."
   }
  ]
 },
 {
  "type": "section",
  "title": "Workout screens"
 },
 {
  "type": "image",
  "src": "workouts.webp",
  "alt": "Workouts list, workout detail with start button, and an exercise session with sets and rest timers",
  "frame": "light"
 },
 {
  "type": "text",
  "body": "Pick up where you left off, browse sessions for you, popular or pro plans, then start a workout: each session shows exercises, level and duration, with a video player and a checklist of sets and rest times."
 },
 {
  "type": "section",
  "title": "Visual style"
 },
 {
  "type": "cards",
  "items": [
   {
    "title": "Typography: Roboto",
    "body": "Thin, Medium and Bold weights give a clean, sporty hierarchy."
   },
   {
    "title": "Colours: #0233B3 + #FFFFFF",
    "body": "A bold royal blue paired with white for energy, trust and strong contrast."
   }
  ]
 }
]
  },
  {
    slug: "landing-page",
    title: "Mahindra World City Landing Page",
    kind: "Website",
    category: "web",
    device: "desktop",
    color: "#B57CF5",
    summary: "A lead-generation landing page for Mahindra World City, structured around why, what and how, then built in WordPress.",
    skills: ["Brand Research", "Information Architecture", "Wireframes", "UI Design", "WordPress", "Lead Generation"],
    image: "assets/landing/hero.webp",
    thumbPos: "35% 50%",
    cover: "assets/landing/hero.webp",
    storyBase: "assets/landing/",
    story: [
 {
  "type": "lead",
  "eyebrow": "Landing page · Lead generation",
  "text": "Mahindra World City: landing page design"
 },
 {
  "type": "section",
  "title": "Overview"
 },
 {
  "type": "text",
  "body": "A lead-generation landing page for Mahindra World City (Origins by Mahindra), the group’s integrated business cities and industrial clusters. The page had to tell the brand story clearly and turn visitors into enquiries."
 },
 {
  "type": "section",
  "title": "Process"
 },
 {
  "type": "image",
  "src": "process.webp",
  "alt": "Process: research the existing brand identity, idea and structure, goal and development",
  "frame": "light"
 },
 {
  "type": "phases",
  "items": [
   {
    "title": "Research",
    "points": [
     "Existing brand identity"
    ]
   },
   {
    "title": "Idea",
    "points": [
     "Page structure: why, what, how"
    ]
   },
   {
    "title": "Goal",
    "points": [
     "Development in WordPress",
     "Lead capture"
    ]
   }
  ]
 },
 {
  "type": "section",
  "title": "Knowing the brand"
 },
 {
  "type": "cards",
  "items": [
   {
    "title": "Fonts: Noto Sans + Lato",
    "body": "Noto Sans for headings and Lato for body copy, matching the existing Mahindra identity."
   },
   {
    "title": "Colours: Mahindra red, charcoal, white",
    "body": "The signature red carries the brand; charcoal and white keep content readable."
   }
  ]
 },
 {
  "type": "section",
  "title": "Structure"
 },
 {
  "type": "text",
  "body": "The page follows the golden circle: start with why to connect emotionally, show what is on offer, then prove how."
 },
 {
  "type": "image",
  "src": "structure.webp",
  "alt": "Wireframe structure: explaining the why, showcasing the what, explaining the how",
  "frame": "light"
 },
 {
  "type": "cards",
  "items": [
   {
    "title": "Explaining the WHY",
    "body": "The company’s purpose and vision, to trigger the emotional part of decision-making: purpose and belief, plus a disruptive hero image for attention."
   },
   {
    "title": "Showcasing the WHAT",
    "body": "The locations on offer: Jaipur, Chennai and Ahmedabad."
   },
   {
    "title": "Explaining the HOW",
    "body": "What makes the company unique: company background, social proof from clients and testimonials, and a photo gallery."
   }
  ]
 },
 {
  "type": "section",
  "title": "Development"
 },
 {
  "type": "text",
  "body": "Built in WordPress under unexpected time constraints, so some visual quality was traded off, but the main objective was achieved: the page generated leads through a sticky ‘Reach out to us’ form."
 },
 {
  "type": "image",
  "src": "development.webp",
  "alt": "Full developed landing page: hero, city cards, about, philosophy video, global clientele, testimonials, gallery and lead form",
  "frame": "none"
 }
]
  }

  /* TEMPLATE — copy this, put a comma after the block above, and fill it in:
  ,{
    title: "New Project Name",
    kind: "Mobile app",
    category: "mobile",
    device: "phone",
    color: "#FFB547",
    summary: "What it does for people, in one or two sentences.",
    skills: ["User research", "UI design"],
    slug: "new-project",
    image: "assets/new-project.jpg",
    gallery: ["assets/new-project-1.jpg", "assets/new-project-2.jpg"]
  }
  */
];
