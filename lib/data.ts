export const EMAIL = "sadiatusniatinny@gmail.com";
export const PHONE_DISPLAY = "01796185266";
export const PHONE_TEL = "+8801796185266";
export const WHATSAPP = "https://wa.me/8801796185266";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/my-work", label: "My Work" },
  { href: "/about", label: "About Me" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export const SERVICE_ICONS = ["chat", "bolt", "headset", "target", "database", "cpu"] as const;
export type ServiceIcon = (typeof SERVICE_ICONS)[number];

export type Service = {
  title: string;
  icon: ServiceIcon;
  tag: string;
  blurb: string;
  detail: string;
  included: string[];
};

export const SERVICES: Service[] = [
  {
    title: "AI Chatbots",
    icon: "chat",
    tag: "Conversational AI",
    blurb:
      "Conversational assistants that answer questions and qualify visitors around the clock.",
    detail:
      "Assistants that answer visitor questions, qualify enquiries and keep conversations moving around the clock. They are trained on your own business information so replies stay accurate and on-brand. Complex requests are handed to a person smoothly.",
    included: [
      "Website and messaging-app chatbots",
      "Training on your business information",
      "Brand-matched tone of voice",
      "Human hand-off for complex requests",
      "Testing before launch",
    ],
  },
  {
    title: "Workflow Automation",
    icon: "bolt",
    tag: "Automation",
    blurb: "Connect your apps and remove the repetitive tasks that slow your team down.",
    detail:
      "Repetitive tasks are mapped, simplified and connected so work moves between your tools without manual effort. The result is fewer errors and more time for the work that needs people.",
    included: [
      "Review of your current process",
      "App-to-app connections",
      "Automatic notifications and approvals",
      "Error handling and alerts",
      "Simple written documentation",
    ],
  },
  {
    title: "Customer Support Automation",
    icon: "headset",
    tag: "Support",
    blurb: "Faster replies and consistent service without growing your support team.",
    detail:
      "Support flows that give customers quick, consistent answers without growing your team. Common questions are handled automatically and the rest reach the right person.",
    included: [
      "Instant first responses",
      "Ticket sorting and routing",
      "Reusable answer library",
      "Escalation rules",
      "Review of results after launch",
    ],
  },
  {
    title: "Lead Generation",
    icon: "target",
    tag: "Growth",
    blurb: "Automated systems that capture, score and follow up with potential customers.",
    detail:
      "Systems that capture enquiries, sort the promising ones and follow up automatically. Every lead is recorded in one place so nothing is missed.",
    included: [
      "Lead capture forms and flows",
      "Qualification questions",
      "Automatic follow-up messages",
      "Hand-over to your sales process",
      "Tidy lead reporting",
    ],
  },
  {
    title: "CRM Integration",
    icon: "database",
    tag: "Integration",
    blurb: "Keep customer data organised and in sync across every tool you use.",
    detail:
      "Customer information kept organised and in sync across the tools you already use. Entries are created and updated automatically so your records stay reliable.",
    included: [
      "CRM setup and clean-up",
      "Automatic data entry",
      "Connected pipelines",
      "Field mapping between tools",
      "Training for your team",
    ],
  },
  {
    title: "Custom AI Solutions",
    icon: "cpu",
    tag: "Custom",
    blurb: "Tailored AI tools built around the way your business actually works.",
    detail:
      "Tailored AI tools designed around the way your business actually works. Every project starts with a conversation about your goals before anything is built.",
    included: [
      "Discovery conversation",
      "Solution design",
      "Build and testing",
      "Launch and hand-over",
      "Support after launch",
    ],
  },
];

export type Project = {
  title: string;
  text: string;
  tag: string;
  image: string;
};

export const PROJECTS: Project[] = [
  {
    title: "AI Support Assistant",
    text: "A website assistant that answers common visitor questions and passes harder ones to a person.",
    tag: "AI Chatbot",
    image: "/projects/p1.jpg",
  },
  {
    title: "Lead Capture Workflow",
    text: "A form-to-inbox flow that records new enquiries and sends an instant reply.",
    tag: "Lead Generation",
    image: "/projects/p2.jpg",
  },
  {
    title: "CRM Sync System",
    text: "Contact details kept up to date across a CRM and the tools around it.",
    tag: "CRM Integration",
    image: "/projects/p3.jpg",
  },
  {
    title: "Order Follow-up Automation",
    text: "Automatic follow-up messages sent after an order is placed.",
    tag: "Automation",
    image: "/projects/p4.jpg",
  },
  {
    title: "Website Chatbot",
    text: "A friendly chat widget that guides visitors to the page they need.",
    tag: "AI Chatbot",
    image: "/projects/p5.jpg",
  },
  {
    title: "Appointment Booking Flow",
    text: "Bookings, reminders and rescheduling handled without back-and-forth emails.",
    tag: "Automation",
    image: "/projects/p6.jpg",
  },
  {
    title: "Customer Feedback Collector",
    text: "Short feedback requests sent automatically and gathered in one place.",
    tag: "Customer Support",
    image: "/projects/p7.jpg",
  },
  {
    title: "Weekly Report Automation",
    text: "A weekly summary assembled from several tools and delivered by email.",
    tag: "Reporting",
    image: "/projects/p8.jpg",
  },
  {
    title: "Email Sorting Assistant",
    text: "Incoming emails labelled and routed to the right person.",
    tag: "Automation",
    image: "/projects/p9.jpg",
  },
];

export const PROFILE = {
  hero: "/images/profile.jpg",
  about: "/images/portrait-2.jpg",
};

export const TOOLS = [
  "ChatGPT",
  "OpenAI API",
  "Zapier",
  "Make",
  "n8n",
  "Airtable",
  "HubSpot",
  "Python",
];

export const MARQUEE = [
  "AI Chatbots",
  "Workflow Automation",
  "Lead Generation",
  "CRM Integration",
  "Customer Support",
  "Process Optimisation",
  "AI Integration",
];

export type Testimonial = {
  name: string;
  role: string;
  tag: string;
  text: string;
  hr: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Michael Carter",
    role: "Business Owner",
    tag: "AI Chatbots",
    text: "Working with Sadia felt easy from the first call. She asked good questions, explained everything in plain language and set up a chatbot that our customers actually enjoy using.",
    hr: 0,
  },
  {
    name: "Sarah Whitfield",
    role: "Operations Manager",
    tag: "Workflow Automation",
    text: "Our processes were a tangle of manual steps. Sadia untangled them patiently, kept us informed throughout and handed over a system that is simple for the whole team to follow.",
    hr: 35,
  },
  {
    name: "Emily Harper",
    role: "E-commerce Founder",
    tag: "Customer Support Automation",
    text: "Communication was excellent. Every question got a clear answer, and when something needed adjusting after launch it was handled quickly and without any fuss.",
    hr: 70,
  },
  {
    name: "James Whitaker",
    role: "Agency Director",
    tag: "Lead Generation",
    text: "I appreciated how reliable the whole process was. Deadlines were respected, updates arrived when promised and the final result did exactly what we had agreed.",
    hr: -35,
  },
  {
    name: "Daniel Brooks",
    role: "Startup Founder",
    tag: "CRM Integration",
    text: "Sadia took the time to understand how we really work before touching anything. The result fits our routine instead of forcing us to change it, which made all the difference.",
    hr: 100,
  },
  {
    name: "Olivia Bennett",
    role: "Marketing Lead",
    tag: "Workflow Automation",
    text: "Calm, organised and very easy to work with. Sadia turned a vague idea into a clear plan and then delivered it step by step, checking in with us at each stage.",
    hr: -60,
  },
  {
    name: "Thomas Reynolds",
    role: "Practice Manager",
    tag: "AI Chatbots",
    text: "What stood out was the honesty. Sadia told us plainly what would work well and what would not, and that saved us a lot of time and second-guessing.",
    hr: 150,
  },
  {
    name: "Rachel Morgan",
    role: "Customer Success Lead",
    tag: "Custom AI Solutions",
    text: "A thoughtful partner from start to finish. When we hit an unexpected problem, Sadia stayed composed, explained the options and found a sensible way forward.",
    hr: 20,
  },
  {
    name: "Andrew Hughes",
    role: "Consultant",
    tag: "Lead Generation",
    text: "Clear explanations, no jargon and no surprises. I always knew what was happening and what came next, which is exactly what I want from someone I am trusting with my business.",
    hr: -20,
  },
  {
    name: "Laura Mitchell",
    role: "Office Manager",
    tag: "Customer Support Automation",
    text: "Our team was nervous about automation, but Sadia walked us through everything gently and answered every question. We feel confident using it and know support is there if we need it.",
    hr: 55,
  },
];

export const CONTACT_OPTIONS = ["AI Chatbots", "Workflow Automation", "Customer Support Automation", "Lead Generation", "CRM Integration", "Custom AI Solutions", "Not sure yet"];

export const initials = (name: string) =>
  name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
