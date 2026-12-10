const serviceDetails = {
  web: {
    heading: "Web applications people can use on any device",
    intro: "We build public websites and authenticated web apps. We agree on the pages, integrations and editorial workflow before development starts.",
    deliverables: [
      ["Responsive frontend","Layouts and interactions for phones, tablets and desktop browsers."],
      ["Content and integrations","CMS setup, forms and connections to existing business systems."],
      ["Launch and handover","Browser checks, performance review, redirects and deployment documentation."],
    ],
    question: "Can you rebuild an existing website?",
    answer: "Yes. We review existing pages, integrations and URLs first so the rebuild can preserve the content and routes people use.",
  },
  mobile: {
    heading: "Mobile apps for iOS and Android",
    intro: "We map the tasks your users need on a phone and choose an approach based on device features, offline requirements and the release plan.",
    deliverables: [
      ["App architecture","Native or shared codebases based on the devices and features the app needs."],
      ["Data and device features","API integration, notifications, permissions and offline handling where needed."],
      ["Store release","Device testing, release builds and support with App Store and Google Play submission."],
    ],
    question: "Can one codebase cover both platforms?",
    answer: "Often, yes. We review device-specific features and dependencies before recommending a shared codebase.",
  },
  software: {
    heading: "Software built around your business workflows",
    intro: "We map how teams work today and turn the highest-priority workflow into a deliverable scope, including its data and integrations.",
    deliverables: [
      ["Workflow automation","Role-based approvals, notifications, audit history and operational reporting."],
      ["System integrations","APIs and data exchanges with your existing ERP, CRM or internal tools."],
      ["Migration and rollout","Data mapping, acceptance checks and a phased rollout for teams that use the system."],
    ],
    question: "Can you extend an existing system?",
    answer: "We can assess its interfaces and data model, then propose where to add functionality or replace brittle components.",
  },
  ecommerce: {
    heading: "Online stores that support how you sell",
    intro: "We design the shopping journey from browsing and product selection through payment, fulfilment and order support.",
    deliverables: [
      ["Catalog and merchandising","Product variants, search, filters and stock visibility."],
      ["Checkout and payments","Cart, shipping rules and integration with payment providers."],
      ["Store operations","Order workflows, returns and integrations with inventory or fulfilment tools."],
    ],
    question: "Can you migrate an existing store?",
    answer: "We can scope product, customer and order migration, plus redirects for important existing URLs.",
  },
  seo: {
    heading: "Search visibility for the queries that matter",
    intro: "We identify the searches that bring qualified enquiries and give teams a clear plan for organic improvements and paid search campaigns.",
    deliverables: [
      ["Technical SEO","Indexing checks, redirects, internal links and page performance."],
      ["On-page work","Search intent, page titles, headings and content improvements."],
      ["Paid search and reporting","Campaign setup, conversion tracking and reporting tied to enquiries."],
    ],
    question: "How do you measure progress?",
    answer: "We agree on measures such as qualified enquiries, organic visibility or cost per lead, depending on the campaign.",
  },
  design: {
    heading: "Design for the tasks your users come to do",
    intro: "We turn business goals and user needs into page layouts and prototypes before committing to implementation.",
    deliverables: [
      ["Information architecture","Navigation and page structure based on common user journeys."],
      ["Wireframes and prototypes","Responsive flows you can review before development."],
      ["Design system and handoff","Reusable components, interaction states and accessibility guidance."],
    ],
    question: "Can you work with our development team?",
    answer: "Yes. We can hand off responsive designs, component states and implementation notes to your team.",
  },
  sms: {
    heading: "Business messaging for time-sensitive updates",
    intro: "We help scope SMS for practical use cases such as login codes, order updates, appointment reminders and opt-in campaigns.",
    deliverables: [
      ["Transactional messages","Event-based templates for confirmations, alerts and one-time codes."],
      ["Campaign messaging","Audience selection, consent requirements and scheduling."],
      ["Gateway integration","API integration, delivery reporting and failure handling."],
    ],
    question: "What do we need to get started?",
    answer: "Bring your sending use case, expected volume and sample templates. We can identify the sender and template requirements with you.",
  },
  portal: {
    heading: "Portals for staff, customers and partners",
    intro: "We put the records, documents and actions each audience needs in a single workspace with the right access controls.",
    deliverables: [
      ["Accounts and permissions","Roles and access rules based on who should see or change each record."],
      ["Self-service workflows","Requests, status tracking, file uploads and notifications."],
      ["Operational dashboards","Reporting and interfaces to the systems that already hold your data."],
    ],
    question: "Can a portal use our existing login?",
    answer: "We can assess single sign-on and account provisioning options based on your identity provider.",
  },
  data: {
    heading: "Analytics and AI for decisions your team already makes",
    intro: "We start with the decision or workflow you want to improve, verify the data available and define how the result will be evaluated.",
    deliverables: [
      ["Data preparation","Source mapping, quality checks and repeatable data pipelines."],
      ["Analysis and models","Reporting, forecasting or classification where the data supports it."],
      ["Evaluation and handover","Baselines, validation, monitoring and documentation for your team."],
    ],
    question: "Do we need clean data before starting?",
    answer: "No. A review of the available data and gaps can be the first deliverable before committing to a dashboard or model.",
  },
};

export default function ServiceDetails({ service }) {
  const { heading, intro, deliverables, question, answer } = serviceDetails[service];

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-extrabold text-[#0d2a4a] sm:text-4xl">{heading}</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-[#405e7a]">{intro}</p>
      <h3 className="mt-9 text-xl font-bold text-[#0d2a4a]">What we deliver</h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {deliverables.map(([title, description]) => (
          <li key={title} className="rounded-2xl border border-[#e8f0f7] bg-white p-6">
            <h4 className="font-bold text-[#0d2a4a]">{title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#405e7a]">{description}</p>
          </li>
        ))}
      </ul>
      <details className="mt-8 rounded-2xl border border-[#e8f0f7] bg-white p-6">
        <summary className="cursor-pointer font-bold text-[#0d2a4a]">{question}</summary>
        <p className="mt-3 leading-relaxed text-[#405e7a]">{answer}</p>
      </details>
    </section>
  );
}
