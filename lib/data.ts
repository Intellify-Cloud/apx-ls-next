// Site content data - centralized like Jekyll's sitetext.yml
// Using TypeScript optional properties to match Jekyll's {% if %} conditional logic

export interface ServiceItem {
  title: string
  description: string
  icon?: string
  link?: { url: string; text: string }
}

export interface TeamMember {
  name: string
  role: string
  image?: string
  focus: string
  howIHelp?: string
  whatIDo?: { title: string; description: string }[]
  aboutCraig?: string
  qualifications?: string[]
  experience?: string[]
}

export interface ClientItem {
  title: string
  url: string
  logo?: string
}

export interface TestimonialPerson {
  name: string
  company: string
  testimony: string
}

export interface Article {
  title: string
  excerpt: string
  image: string
  category: string
  url: string
}

export interface MotivationItem {
  text: string
}

export interface ProcessStep {
  number: string
  title: string
  description: string
  image: string
  imageAlt: string
}

export interface ProcessSection {
  title: string
  subtitle: string
  steps: ProcessStep[]
}

export interface ProblemSection {
  headline: string
  description: string[]
}

export interface BenefitItem {
  title: string
  description: string
}

export interface BenefitsSection {
  headline: string
  items: BenefitItem[]
}

export interface GuideSection {
  headline: string
  description: string
}

export interface MethodologySection {
  headline: string
  description: string
}

export interface SuccessOutcomesSection {
  headline: string
  description: string
}

export interface PrimaryCTA {
  headline: string
  buttonText: string
}

export interface NavItem {
  title: string
  url?: string
  section?: string
  cta?: boolean
}

export const siteContent = {
  // Navigation
  navigation: [
    { title: "Services", url: "/services" },
    { title: "Coaches", url: "/coaches" },
    { title: "About", url: "/about" },
    { title: "Book a Free Call", url: "/contact", cta: true },
  ] as NavItem[],

  // Hero Section
  hero: {
    title: "Apex Leadership Specialists",
    subtitle: "Unlocking potential through people development",
    headline: "Lead with Clarity. Lead with Confidence.",
    subline: "Coaching and team development for leaders who want to bring out the best in themselves and their people.",
    ctaText: "Book a Free Discovery Call",
    ctaLink: "/contact",
    ctaNote: "Free 30-minute call · No obligation",
    secondaryCtaText: "See how it works",
    secondaryCtaLink: "#process",
  },

    // Scrolling Motivations Keywords
  motivationKeywords: [
    "Discover",
    "Learn",
    "Develop",
    "Focus",
    "Unlock",
    "Achieve",
    "Build",
    "Create",
    "Transform",
    "Grow",
    "Lead",
    "Inspire",
    "Motivate",
    "Empower",
    "Enhance",
    "Strengthen",
    "Elevate",
    "Advance",
    "Excel",
    "Thrive"
  ],

   // About Us | Who We Are | Challenge | Stats
   about: {
     sectionTitle: "WHO WE ARE",
      title: "Unlocking Potential Through People Development",
     "top-text": `Apex Leadership Specialists is a people development consultancy that works with individuals and teams to help them understand and achieve their true potential. Originally founded with a focus on leadership coaching, we have since developed a number of natural extensions to our core offering. These have given us the ability to go beyond simply focusing on individual impact to positively influence organisations in a more holistic and enduring way. While each individual has their own challenges, and each team has its own dynamic, we know that the fundamentals of what we offer remain the same. Whether working one-on-one or in groups, with leaders or operational teams, in all our work we aim to help people gain perspective to better understand themselves, their environment and the way in which they can be most effective within it.`,
     "bottom-text": "Whether working one-on-one or in groups, with leaders or operational teams, in all our work we aim to help people gain perspective to better understand themselves, their environment and the way in which they can be most effective within it.",
     statsChallenge: {
       items: [
         {
           icon: "Award",
           number: "7+",
           label: "Expert Coaches",
         },
         {
           icon: "Building2",
           number: "9+",
           label: "Partner Companies",
         },
         {
           icon: "MessageSquare",
           number: "15+",
           label: "Client Testimonials",
         },
       ],
     },
   },

// Services Section / What We Do
   services: {
     sectionTitle: "SERVICES",
     title: "How we help you grow",
     subtitle: "Whether it's one leader or a whole leadership team, we meet you where you are and build from there.",
     items: [
       {
         title: "Leadership & Resilience Coaching",
         description: "One-on-one and group coaching to build leadership skills, enhance performance, and improve team effectiveness.",
         icon: "Leadership",
       },
       {
         title: "Facilitated Learning",
         description: "Engaging workshops that build interpersonal skills, team cohesion, and leadership capability across your organisation.",
         icon: "Learning",
       },
       {
         title: "People Development Strategy",
         description: "Collaborative programmes to strengthen your culture, develop talent, and plan for succession.",
         icon: "Strategy",
       },
       {
         title: "Keynote Talks",
         description: "Inspiring perspectives from the Global South, designed to spark meaningful change in international audiences.",
         icon: "Keynote",
       },
       {
         title: "A Hero's Story",
         description: "Powerful personal stories of achievement and adversity, shared to motivate and reconnect your teams.",
         icon: "HeroStory",
       },
       {
         title: "Our Methodology",
         description: "We use the 5 Lens Enneagram, a data-driven assessment tool, for personalised, accelerated leadership development.",
         icon: "Methodology",
       },
     ],
   },

  // Team Section / Meet the Coaches
  team: {
    sectionTitle: "THE TEAM",
    title: "Meet the Coaches",
    description: "Unlocking leadership potential requires the right coach – someone who not only possesses the skills but also aligns with your unique leadership style and personality. I've curated a cohort of Southern Africa's top coaches – passionate, skilled professionals who prioritize client growth. Let's connect you with the ideal coach to elevate your leadership and team performance through a powerful coaching chemistry.",
    people: [
      {
        name: "Craig Stuart",
        role: "Executive Coach",
        image: "/assets/team/craig-stuart.png",
        focus: "Driven, authentic, and intentional, Craig is passionate about helping individuals and teams unlock their potential through increased self-awareness, emotional intelligence, and improved thinking.",
        howIHelp: `The business world does not stop. The optimal way for us to focus on our own journey, however, is to slow down and allow the voice of an experienced and professional coach to speak into those areas that challenge us by holding up a mirror to our lives, understanding that the hardest person we will ever have to lead is ourselves.

Sustainable growth requires us to both experience events and then reflect on them. If you want to grow your leadership abilities, you need to create space for intentional reflection with someone you trust, who has integrity, and who wants to see you journey toward a better place.

The people who benefit the most from my coaching are:

• Leaders focused on developing their ability to self-lead and how they lead their teams.
• Leaders engaging in relational complexity, usually arising from a rapidly changing business landscape.
• New leaders embarking on discovering their own leadership style.
• Individuals wanting to create intentional and practical rhythms, routines, and habits to their lives.
• Anyone stuck in a rut needing new to change the way they solve problems, by changing the way they think.`,
        whatIDo: [
          {
            title: "Understanding",
            description: "Increase levels of self-awareness."
          },
          {
            title: "Strengthening",
            description: "Encourage, motivate, and hold accountable."
          },
          {
            title: "Unlocking",
            description: "Create positive and lasting change."
          }
        ],
        aboutCraig: `I am a coach and people development specialist who works with individuals and teams to create positive and lasting change. My work is grounded in the understanding that we are what we repeatedly do, and my approach involves helping people to overcome challenges through attention, repetition, and encouragement. This creates sound patterns of self-leadership through enhanced self-awareness. Not only does this process help individuals to be fully present in their work and life, it also ultimately empowers them to take control of what guides and drives them.

My key strength lies in navigating relational complexity in the workplace. I do this by helping my clients gain perspective and a clear understanding of their environment, themselves, and their role in those spaces. My coaching niche lies in my ability to create healthy rhythms, routines, and habits for those already on their leadership journey or those just starting out, with the core belief that "It is not the mountain we conquer, but ourselves."`,
        qualifications: [
          "Bachelor of Business Administration (Honours): IMM",
          "Foundations of Executive Coaching: UCT",
          "NeuroLeadership Institute (NLI) Brain-Based Coach",
          "Comensa accredited coach",
        ],
      },
      {
        name: "Célia Senekal",
        role: "Executive Coach",
        image: "/assets/team/Celia-Senekal.png",
        focus: "Helping individuals unlock their full potential through leadership development, career growth with purpose, and meaningful intelligence for stronger relationships and decision-making.",
        howIHelp: `As an executive coach with a deep foundation in psychology and communications, I believe that transformative leadership begins with self-awareness and the ability to connect authentically with others. In today's fast-paced business environment, leaders face unprecedented complexity—navigating diverse teams, making high-stakes decisions, and driving performance while maintaining personal wellbeing.

My coaching creates a safe yet challenging space for leaders to explore their potential, understand their impact, and develop the emotional intelligence needed to inspire and lead with confidence. Together, we'll work on:

• Developing authentic leadership presence that builds trust and engagement
• Enhancing communication and influence across all organizational levels
• Building resilience and strategic thinking in times of change and uncertainty
• Aligning personal values with professional goals for purposeful career growth
• Improving decision-making through deeper self-knowledge and emotional insight`,
        whatIDo: [
          {
            title: "Understanding",
            description: "Deepen self-awareness and emotional intelligence through neuroscience-based coaching."
          },
          {
            title: "Empowering",
            description: "Build confidence and communication skills to lead with authenticity and influence."
          },
          {
            title: "Transforming",
            description: "Create sustainable behavioural change that drives both personal and organizational results."
          }
        ],
        aboutCraig: `With a strong academic background in Psychology and Corporate Communications, complemented by practical experience as a technical trainer and assessor, I bring a unique blend of analytical depth and practical wisdom to my coaching practice. My approach integrates psychological principles with real-world application, helping leaders understand not just what to do, but why and how—creating lasting transformation.

I am passionate about unlocking human potential and believe that great leadership emerges when we align our inner world with our outer actions. My work with executives, emerging leaders, and teams focuses on bridging the gap between intention and impact, fostering environments where people can thrive and perform at their best.

Based in South Africa, I work with clients across industries and cultures, bringing a global perspective and deep respect for individual differences. My certifications in coaching, training, and the 5 Lenses Enneagram equip me with powerful tools to facilitate insight and growth at every level.`,
        qualifications: [
          "BA Corporate Communications",
          "Corporate Communications Honours",
          "Psychology Honours",
          "MA Psychology",
          "CompTIA Certified Technical Trainer (CTT+)",
          "Assessor Training NQF Level 5 US 115753",
          "Thoughtsmiths Accredited Coach",
          "5 Lenses Enneagram",
        ],
      },
      {
        name: "Graham Kiggan",
        role: "Executive Coach",
        image: "/assets/team/Graham-Kiggan.png",
        focus: "Passionate about coaching individuals to unlock their full potential and become leaders. Graham has helped organizations build strong teams with intentional cultures.",
        qualifications: [
          "BSc Wits",
          "BCom UNISA",
          "Certificate in Coaching Practice USB",
          "19 years of coaching experience with over 4000 coaching hours",
          "Master Practitioner accreditation",
        ],
      },
      {
        name: "Bron Villet",
        role: "Mental Health & Behavioural Coach",
        image: "/assets/team/Bron-Villet.png",
        focus: "Specializes in leadership development, mental wellness in teams, and behavioural change in corporate environments.",
        qualifications: [
          "Certified Behavioural Coach, SA College of Applied Psychology",
          "Facilitator Accreditation, Participlan",
          "Transactional Analysis Training",
          "MBSR (Mindfulness-Based Stress Reduction) Course",
          "Neurozone Accreditation",
        ],
      },
      {
        name: "Candice King",
        role: "Breakthrough Life Coach",
        image: "/assets/team/Candice-King.png",
        focus: "Helping individuals discover and use their unique strengths to achieve personal and professional goals.",
        qualifications: [
          "NeuroLeadership Institute (Results Coaching Systems)",
          "Brain Based Intensive Coaching Training",
          "Integrative 9 Enneagram Practitioner",
          "Six Seconds Emotional Intelligence Network - Practitioner & Assessor",
          "Bachelor of Arts in Psychology",
        ],
      },
      {
        name: "Julie Robinson",
        role: "Executive Coach & Industrial/Organisational Psychologist",
        image: "/assets/team/Julie-Robinson - Copy.png",
        focus: "Julie brings a unique mind-body approach to leadership, self-awareness, and wellbeing.",
        howIHelp: `Julie helps leaders build deeper self-awareness, resilience, and sustainable performance by working with both the mind and body. Her coaching is especially valuable for people navigating pressure, transition, burnout risk, or complex interpersonal dynamics.

The people who benefit the most from my coaching are:

• Leaders who want to understand themselves more clearly and lead with greater intention
• Professionals navigating stress, transition, or demanding organisational change
• Teams and individuals who need practical tools for resilience, wellbeing, and communication
• People who want evidence-based coaching that honours both performance and personal wellbeing`,
        whatIDo: [
          {
            title: "Understanding",
            description: "Create deeper self-awareness through psychology, neuroscience, and reflective coaching."
          },
          {
            title: "Regulating",
            description: "Support leaders to manage pressure, restore resilience, and work with greater steadiness."
          },
          {
            title: "Integrating",
            description: "Build practical habits that connect insight, wellbeing, and sustainable leadership behaviour."
          }
        ],
        aboutCraig: `Julie Robinson is an executive coach and registered Industrial/Organisational Psychologist who brings a distinctive mind-body perspective to leadership development, self-awareness, and wellbeing. Her work helps leaders understand not only how they think and behave, but how stress, emotion, energy, and nervous system patterns influence their leadership impact.

Her approach combines psychological depth with practical coaching tools, giving clients a grounded space to reflect, reset, and grow. Julie is especially skilled at supporting people through complexity, helping them develop healthier patterns of leadership, stronger interpersonal awareness, and more sustainable ways of performing under pressure.

With qualifications spanning organisational psychology, neuroscience-based coaching, business psychology, breathwork, and story-based facilitation, Julie works with the whole person. Her coaching supports leaders who want to perform well without disconnecting from their wellbeing, values, and humanity.`,
        qualifications: [
          "Registered Industrial/Organisational Psychologist with the HPCSA",
          "Certificate in Neuroscience Brain-Based Coaching through the NeuroLeadership Institute",
          "Certified Business Psychologist with the Association for Business Psychology (UK)",
          "Advanced Pneumanity Breathwork Practitioner",
          "Accredited Heartlines What's Your Story? Facilitator",
        ],
      },
      {
        name: "Vusi Kokela",
        role: "Executive Coach",
        image: "/assets/team/Vusi-Kokela.png",
        focus: "Vusi empowers high-achieving leaders to unleash their potential, develop emotional intelligence, and create a more sustainable future through clarity, connection, confidence, and courage.",
        qualifications: [
          "Certified Conscious Coaching Programme Facilitator",
          "8 years of coaching experience across government, finance, retail and project management",
        ],
      },
    ],
  },

     // Assessment Section | SCARF
   scarf: {
     sectionTitle: "ASSESSMENT",
     title: "SCARF Assessment",
     description: "You are accessing the English Language version of the SCARF® Assessment.",
    image: "/assets/content/scarf-assessment.png",
    welcomeText: "Welcome to the SCARF® Assessment, a short, multiple-choice survey.",
    details: "This assessment will give you a better understanding of your relative sensitivity towards different types of social drivers in each domain of SCARF®.",
    benefits: [
      "Understand how your role and work environment impact your current engagement",
      "Better regulate your emotions",
      "Better communicate your needs to others",
      "Make choices more suited to your own preferences",
    ],
    instructions: "Remember, there are no right or wrong answers. Once you click the button below, you can begin the assessment. Your results will appear on screen after submission, and you can print or email a copy for your records.",
    buttonText: "Take the SCARF Assessment",
    buttonLink: "/contact",
  },


    // Clients/Partners Section
    clients: {
      sectionTitle: "TRUSTED BY",
      title: "Leaders across Southern Africa work with Apex",
      subtitle: "From high-growth businesses to established institutions, organisations trust us to develop their people.",
      list: [
        { title: "Appletree", url: "https://appletreegroup.co.za/", logo: "/assets/clients/appletree-logo.png" },
        { title: "AVI-Products", url: "https://www.aviproducts.co.za/", logo: "/assets/clients/aviproducts-logo.png" },
        { title: "DHS Attorneys Inc.", url: "#", logo: "/assets/clients/dhs-attorneys-logo.png" },
        { title: "Enviro Pro", url: "#", logo: "/assets/clients/enviropro-logo.png" },
        { title: "Freys", url: "https://freys.co.za/", logo: "/assets/clients/freys-logo.png" },
        { title: "Kaomi", url: "https://www.kaomimarketing.com/", logo: "/assets/clients/kaomi-logo.png" },
        { title: "Metric Edge", url: "https://metricedge.co.za/", logo: "/assets/clients/metric-edge-logo.png" },
        { title: "Michaelhouse", url: "https://www.michaelhouse.org/", logo: "/assets/clients/michaelhouse-logo.png" },
        { title: "Miavana", url: "#", logo: "/assets/clients/miavana-logo.png" },
        { title: "Mr Price Group", url: "https://mrpricegroup.com/", logo: "/assets/clients/mr-price-group-logo.png" },
        { title: "Singita", url: "https://singita.com/", logo: "/assets/clients/singita-game-reserves-logo.png" },
        { title: "The New Forest Company", url: "https://newforests.earth/", logo: "/assets/clients/the-new-forest-company-logo.png" },
        { title: "Wilkinsons Insurance", url: "#", logo: "/assets/clients/wilkinsons-insurance-logo.png" },
        { title: "Yumbi", url: "#", logo: "/assets/clients/yumbi-logo.png" },
      ],
    },

    // Testimonials Section
   testimonials: {
     sectionTitle: "IN THEIR WORDS",
subtitle: "Real leaders. Real change.",
      people: [
        { name: "Travis Gale", company: "Appletree", icon: "MessageSquare", testimony: "We are privileged to partner with Craig in the coaching arena at Appletree. He is passionate about what he does which is highly infectious and inspirational to the rest of our team." },
        { name: "Anton Clarke", company: "IOEC", icon: "MessageSquare", testimony: "Craig understands the nuanced and important balance between equipping a team with tools to better cope with their stressful lives and keeping a high-performance mindset." },
        { name: "Gerrie Noel", company: "Michaelhouse", icon: "MessageSquare", testimony: "Having someone independent from your work and personal life to download all that is going through your head has been an invaluable discovery for me." },
        { name: "Matthew Merrick", company: "New Forests", icon: "MessageSquare", testimony: "I thoroughly enjoy my sessions with Craig. He is clearly passionate about coaching people and trying to get them to realize their full potential." },
        { name: "Ross Rodger", company: "Olive Tree Church", icon: "MessageSquare", testimony: "I've got to see him use many different skills to effectively bring people into good emotional spaces and then equip them to take appropriate next steps." },
        { name: "Sue Oosthuizen", company: "Vezikhono | Frey's Food Brands", icon: "MessageSquare", testimony: "Craig is a natural leader and has quickly understood the demands and challenges of my world which has made it easy to work with him." },
        { name: "Jared Price", company: "Kaomi Marketing", icon: "MessageSquare", testimony: "Craig is very relatable which helps me open up in our coaching sessions. I find Craig's approach adaptable in creating practices and actions that seem tailored for me." },
        { name: "Jenna Gamble", company: "Kaomi Marketing", icon: "MessageSquare", testimony: "Craig is thoughtful, insightful and uplifting. He has unlocked strengths and abilities within me that I never knew I had locked away." },
        { name: "Johnathan Bailes", company: "Singita Game Reserves", icon: "MessageSquare", testimony: "Craig has been a sensational life and business coach. He can connect on a deep level and has incredible values and judgement." },
        { name: "Jessica King", company: "Kaomi Marketing", icon: "MessageSquare", testimony: "Craig's coaching sessions from the start have been a great learning curve for me. They have helped me grow as a person not only in my personal life, but in my professional workplace as well." },
        { name: "Austen Johnston", company: "Time and Tide", icon: "MessageSquare", testimony: "I don't naturally gravitate towards sharing, being open or expressive. I internalise – which is not always the best way to live life! I've had several opportunities to engage leadership coaches in my career and you are the first that I've 'retained'." },
        { name: "Justin Sandler", company: "Kaomi Marketing", icon: "MessageSquare", testimony: "The journey I have been on with you has been life changing. I've engaged with your coaching for over 2 years now, and I've changed dramatically." },
        { name: "Gav Morris", company: "Wilkinsons Insurance", icon: "MessageSquare", testimony: "I have been working with Craigo for over 4 years now on general self-development, a more balanced life and in particular leadership in the workspace. As a young person starting out in the business world and navigating your late 20s at the same time, can be challenging, however, my regular sessions with Craigo have proven to be invaluable, as well as our once-off \"work team\" brainstorming session. Super grateful for the journey I have been able to share with Craigo, his professionalism, guidance and mentorship during all these years. Working with him as truly made me a better leader, person and have a more in depth understanding of myself which has subsequently positively overflowed into all aspects of work and personal life." },
        { name: "Anonymous", company: "Yumbi", icon: "MessageSquare", testimony: "Working with Craig Stuart came at a pivotal time in my career and life. I was transitioning into a senior leadership role, struggling with imposter syndrome and processing the loss of a loved one. Craig's coaching helped me build confidence, overcome self-doubt and navigate grief while continuing to perform professionally. What stood out most was his ability to challenge me in the right way. He encouraged me to lead with conviction and authenticity and one piece of advice that has stayed with me is: \"If your intentions are good, you may make people feel uncomfortable, but ensure that your intentions are good.\" That insight helped me become more comfortable making difficult leadership decisions while remaining true to my values. As a result of Craig's coaching, I successfully stepped into my senior leadership role, implemented initiatives that have positively impacted the business and most importantly, I now genuinely feel that I belong in leadership. Craig is authentic, thought-provoking and knows how to bring out the best in people. I would highly recommend him to emerging leaders and executives looking to grow their confidence, leadership capability and impact." },
        { name: "Brighton", company: "Yumbi", icon: "MessageSquare", testimony: "As a Tech Ops Manager, navigating fast-paced operational demands while effectively leading a technical team can be challenging. Working with Craig has been a game-changer. He helped me gain a profound understanding of myself, shedding light on both my key strengths and my leadership blind spots. Through our sessions, I've significantly improved my emotional intelligence, which has completely transformed how I handle high-pressure situations, communicate, and lead. Craig didn't just offer generic advice; he provided the practical tools I needed to transition from managing operations to empowering. I highly recommend Craig to any leader looking to drive genuine self-awareness and elevate their management skills." },
        { name: "Damian J", company: "Miavana", icon: "MessageSquare", testimony: "Over the course of his time working with me and the team, Craig has demonstrated an exceptional commitment to personal mastery and professional development. His approach goes beyond traditional training; he has a unique ability to help individuals recognize their strengths, unlock their potential, and fully utilize the tools already within their toolbox. Craig has guided team members on a journey of self-awareness, accountability, and growth, creating lasting improvements in both confidence and performance. His coaching style challenges people to think differently, take ownership, and strive for excellence, while remaining supportive and approachable throughout the process. The impact of his work has been evident across the team, with individuals becoming more empowered, capable, and effective in their roles. I would highly recommend Craig to any organization looking to develop high-performing teams, strong leaders, and a culture of continuous growth. His contribution has been fantastic, and the value he brings is significant and long-lasting." },
        { name: "STUART F.", company: "DHS Attorneys Inc.", icon: "MessageSquare", testimony: "Our leadership team's journey with Craig and Celia was truly transformative. The 5 Lens Enneagram opened our eyes to ourselves and each other, sparking a level of self-reflection we hadn't thought possible. Through powerful one-on-one coaching, engaging workshops, and strategic Directors' sessions, we discovered a shared language that ignited a new level of connection. We've not just improved our team dynamics; we've found a newfound sense of unity and clarity. We're deeply grateful for this experience." },
        { name: "Cliff", company: "One Mind Body Soul", icon: "MessageSquare", testimony: "Craig has played an integral role in my life for the past 2 years. I have appreciate his holistic approach to problems has changed my perspective on numerous occasions to see the opportunities that were right in front of me. Encouraging me to be bold in faith, when I've felt myself falter and always there to have compassion and understanding from a human perspective, often sharing some of his own life experiences to identify with the issues that I've had to face. I value Craig's input on most of my life and business decisions, he has not only been an invaluable life and leadership coach, but someone that I consider a close friend. Thank you Craig for your dependable support and guidance through these past couple of years." },
      ],
  },



  // Articles Section
  articles: [
    {
      title: "The Future of Leadership Development",
      excerpt: "Exploring how neuroscience and psychology are reshaping leadership training in the modern workplace.",
      image: "/assets/portfolio/franchises.jpg",
      category: "Leadership",
      url: "/articles/future-of-leadership",
    },
    {
      title: "Building Resilient Teams",
      excerpt: "Key strategies for developing teams that thrive under pressure and adapt to change.",
      image: "/assets/portfolio/insurance.jpg",
      category: "Team Building",
      url: "/articles/building-resilient-teams",
    },
    {
      title: "The Science of Decision Making",
      excerpt: "Understanding cognitive biases and how they impact leadership effectiveness.",
      image: "/assets/textblock/testimonial-wall.png",
      category: "Psychology",
      url: "/articles/science-of-decision-making",
    },
  ],

  // Home Page Contact Section
  homeContact: {
    title: "Contact Us",
    text: "Ready to take the next step in your leadership journey?",
    label: "Get Started",
  },

  // Subscribe Section
  subscribe: {
    title: "Stay Updated",
    text: "Get the latest insights on leadership development and people growth delivered to your inbox.",
  },

   // Dedicated Contact Page
   contactPage: {
     sectionTitle: "Contact",
     contactTitle: "Let's talk about your team",
     contactParagraph: "Tell us a little about where you are and what you're facing. We'll come back to you to set up a free 30-minute discovery call.",
     socialTitle: "Connect With Us",
     contactInfo: {
       email: {
         label: "Email",
         value: "craig@apexleadership.co.za"
       },
       phone: {
         label: "Phone",
         value: "+27 73 316 7105"
       },
       website: {
         label: "Website",
         value: "www.apexleadership.co.za"
       }
     },
     ContactSocialLinks: [
       { url: "https://www.linkedin.com/company/apexleadershipspecialists/", platform: "linkedin" },
       { url: "https://wa.me/27733167105", platform: "whatsapp" },
     ],
     formTitle: "Send us a Message",
     // Intellify Contact API (Cloudflare Worker -> Resend). The site ID must
     // exactly match the [vars.SITES."apexleadership.co.za"] block in the
     // intellify-contact-api wrangler.toml. See docs/CONTACT-FORM.md.
     contactApiUrl: "https://intellify-contact-api.intellify.workers.dev/api/contact",
     contactSiteId: "apexleadership.co.za",
     labels: {
       name: "Your Name",
       email: "Your Email",
       subject: "Subject",
       message: "Message",
       namePlaceholder: "John Doe",
       emailPlaceholder: "john@example.com",
       subjectPlaceholder: "How can we help you?",
       messagePlaceholder: "Tell us more about your inquiry...",
       submitButton: "Send Message",
     },
   },

    // Process Section (How Brands Work With Us)
    process: {
      sectionTitle: "HOW IT WORKS",
      title: "Three simple steps to stronger leadership",
      subtitle: "",
      steps: [
       {
         number: "01",
         title: "Book a discovery call",
         description: "A free 30-minute conversation about where you are and what you need.",
         image: "/assets/content/1_0YM6H-PpCsRLwYCpnqBYpA.jpg",
         imageAlt: "Leadership assessment workshop with team"
       },
       {
         number: "02",
         title: "Get your tailored plan",
         description: "We match you with the right coach and the right approach.",
         image: "/assets/content/360_F_170903108_dLHTUqgzwxqcOGl5ndpnHc46RhmRK5co.jpg",
         imageAlt: "Executive coaching session in progress"
       },
       {
         number: "03",
         title: "Grow with support",
         description: "Regular sessions turn new insight into lasting habits.",
         image: "/assets/content/images.jfif",
         imageAlt: "Leadership team reviewing progress metrics"
       },
     ],
   },
    // Footer
    footer: {
      legal: "© Apex Leadership Specialists",
      social: [
        { url: "https://www.linkedin.com/company/apexleadershipspecialists/", platform: "linkedin" },
        { url: "https://wa.me/27733167105", platform: "whatsapp" },
      ],
    },

// Trial Section (Why Trial Matters)
  trial: {
        sectionTitle: "TRANSFORMATION THROUGH ACTION",
        title: "The Power of Experiential Growth",
        description: "True leadership isn't found in a textbook or a slide deck. Real growth happens when you step out of your comfort zone, apply new frameworks in real-time, and observe the immediate impact on your team.",
        image: "/assets/content/download.jpg",
        imageAlt: "Executive coaching session in progress",
       cards: [
         {
           icon: "Zap",
           title: "Applied Learning",
           body: "Theory only takes you so far. We focus on real-world application, ensuring new leadership behaviors become permanent habits through practice.",
         },
         {
           icon: "RefreshCw",
           title: "The Feedback Loop",
           body: "Growth requires a mirror. Our process provides immediate, objective insights into your leadership style, highlighting blind spots in real-time.",
         },
         {
           icon: "TrendingUp",
           title: "Measurable Impact",
           body: "Move beyond 'feeling' like a better leader. Ground your development in tangible results that elevate both your performance and your team's culture.",
         },
       ],
     },

  // Value Stack Section
  valueStack: {
    title: "OUR VALUE STACK",
    subtitle: "The Apex Leadership Difference",
    cards: [
      {
        icon: "Target",
        title: "Sharper Leadership",
        description: "Develop the self-awareness to lead with greater impact and intention.",
      },
      {
        icon: "Users",
        title: "Stronger Teams",
        description: "Build cohesion and trust that translates into real performance.",
      },
      {
        icon: "TrendingUp",
        title: "Lasting Transformation",
        description: "Embed a culture of growth that sustains your people for the long term.",
      },
    ],
  },

  problemSection: {
    sectionTitle: "THE CHALLENGE",
    headline: "Most leadership teams don't struggle for lack of talent. They struggle for lack of self-awareness.",
    description: [
      "When leaders don't understand their own patterns (how they respond under pressure, how they come across to others, what drives their decisions) it creates friction.",
      "Teams fragment. High performers disengage. And the organisation pays the price.",
      "The good news? These patterns can be changed. But first, they need to be recognised.",
    ],
  },

  // Five Signs (from the "5 Signs Your Leadership Team Needs Coaching" guide)
  fiveSigns: {
    sectionTitle: "LEADERSHIP GUIDE",
    headline: "5 signs your leadership team needs coaching",
    description: "Most leadership teams don't struggle for lack of talent. They struggle for lack of self-awareness. Here's how to spot it, and what to do about it.",
    signs: [
      {
        number: "01",
        title: "Communication keeps breaking down",
        looksLike: "People leave meetings with different interpretations of what was decided. Feedback is avoided, or lands badly.",
        howWeHelp: "A facilitated session that gives your team a shared language for how each person communicates and why.",
      },
      {
        number: "02",
        title: "Your best people are disengaging",
        looksLike: "Strong performers go quiet. Enthusiasm has been replaced by compliance. The work gets done, but not the best thinking.",
        howWeHelp: "Structured coaching conversations that help high performers feel seen, challenged, and growing again.",
      },
      {
        number: "03",
        title: "Conflict is everywhere, or completely absent",
        looksLike: "Constant tension and derailed meetings. Or everyone nods, nothing is challenged, and decisions go untested.",
        howWeHelp: "Facilitated work to build psychological safety and healthy team norms for debate and commitment.",
      },
      {
        number: "04",
        title: "Leaders react instead of respond",
        looksLike: "Decisions made in the heat of the moment. Strong leaders become unpredictable, or shut down, under pressure.",
        howWeHelp: "Brain-based resilience coaching that gives leaders practical tools to stay steady when it matters most.",
      },
      {
        number: "05",
        title: "There's no clear plan for who leads next",
        looksLike: "The business depends on one or two key people, and promising talent isn't being developed toward leadership.",
        howWeHelp: "An intentional people development strategy to grow your future leaders and plan for succession.",
      },
    ],
    ctaText: "Recognise your team? Let's talk",
  },

  benefitsSection: {
    sectionTitle: "WHY APEX",
    headline: "More than coaching. It's the foundation for lasting leadership.",
    items: [
      {
        icon: "Users",
        title: "The Right Coach for You",
        description: "Coaching works best with the right chemistry. We match you with a coach who fits your style, context and goals.",
      },
      {
        icon: "Shield",
        title: "Evidence-Based Tools",
        description: "Brain-based coaching, the 5 Lens Enneagram and SCARF give insight that goes beyond surface behaviour.",
      },
      {
        icon: "Award",
        title: "Accredited Expertise",
        description: "Comensa-accredited coaches, NeuroLeadership Institute training and registered psychologists in our cohort.",
      },
    ],
  },

  guideSection: {
    sectionTitle: "YOUR GUIDE",
    headline: "You don't have to figure out the next step alone.",
    paragraphs: [
      "We know what's at stake. Leadership development isn't a nice-to-have. It's the difference between teams that thrive and teams that just survive.",
      "Apex Leadership Specialists is a people development consultancy that works with individuals and teams to help them understand and achieve their true potential. We combine expert coaching, evidence-based tools and real organisational experience to help your leaders grow with clarity and confidence.",
    ],
    description:
      "We understand what's at stake. Leadership development isn't a nice-to-have; it's the difference between teams that thrive and teams that just survive. That's why we combine expert coaching, evidence-based methodologies, and deep organisational experience to help your leaders grow with confidence. For years, we've worked with individuals and organisations across Southern Africa. From high-growth businesses to established institutions, helping people reach their true potential.",
  },

  methodologySection: {
    headline: "We don't use a one-size-fits-all approach.",
    description:
      "Every engagement begins with a conversation about what you need, who you are, and what success looks like for you. From there, we draw on a range of tools and frameworks, always choosing what serves the goal rather than what's easiest to deliver.",
  },

  successOutcomes: {
    sectionTitle: "WHAT SUCCESS LOOKS LIKE",
    headline: "Imagine walking into every meeting with clarity about who you are as a leader and how to bring the best out of your people.",
    description:
      "With the right coach supporting you, you'll grow in self-awareness, build a team that trusts, and create a culture where performance and wellbeing go hand in hand.",
    quote: "As a result of Craig's coaching, I successfully stepped into my senior leadership role … and most importantly, I now genuinely feel that I belong in leadership.",
    quoteAuthor: "Senior leader, Yumbi",
  },

  // About page (lean: intro -> how we work -> client stories -> CTA)
  aboutPage: {
    sectionTitle: "ABOUT APEX",
    headline: "Unlocking potential through people development",
    intro: [
      "Apex Leadership Specialists is a people development consultancy. We work with individuals and teams to help them understand and achieve their true potential.",
      "We started with leadership coaching and grew from there. Whether it's one-on-one or in groups, with leaders or operational teams, we help people understand themselves, their environment, and how to be most effective within it.",
    ],
    approach: {
      sectionTitle: "HOW WE WORK",
      headline: "No one-size-fits-all.",
      items: [
        { icon: "Users", title: "The right coach", description: "We match you with a coach who fits your style, context and goals." },
        { icon: "Brain", title: "Proven tools", description: "The 5 Lens Enneagram and brain-based coaching, for insight that lasts." },
        { icon: "ShieldCheck", title: "Professional standards", description: "Our coaches work within the Comensa ethical and professional framework." },
      ],
    },
    stories: {
      sectionTitle: "CLIENT STORIES",
      headline: "In their words",
    },
  },

  // Home page teasers (keep short; detail lives on inner pages)
  homePage: {
    signs: {
      sectionTitle: "DOES THIS SOUND FAMILIAR?",
      headline: "Most teams don't lack talent. They lack self-awareness.",
      linkText: "Read the 5 signs and what to do about each",
      linkUrl: "/signs-your-team-needs-coaching",
    },
    services: {
      sectionTitle: "WHAT WE DO",
      headline: "How we help",
      items: [
        { icon: "Leadership", title: "Coaching", description: "One-on-one and group coaching for leaders at every stage." },
        { icon: "Learning", title: "Team Workshops", description: "Facilitated sessions that build trust, communication and cohesion." },
        { icon: "Strategy", title: "People Strategy", description: "Develop talent and plan for who leads next." },
      ],
      linkText: "Explore all services",
      linkUrl: "/services",
    },
    proof: {
      linkText: "More client stories",
      linkUrl: "/about#testimonials",
    },
  },

  primaryCTA: {
    sectionTitle: "TAKE THE FIRST STEP",
    headline: "Start with a conversation.",
    description: "A free, no-obligation 30-minute call to talk about where you are and what might help.",
    buttonText: "Book a Free Discovery Call",
    note: "",
  },
}
