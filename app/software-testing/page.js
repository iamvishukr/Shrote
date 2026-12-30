import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, Code2, Gauge, Globe2, Layers3, LockKeyhole, SearchCheck, ServerCog, ShieldCheck, Smartphone, TestTube2, Workflow } from "lucide-react";
import Header from "../Header";
import Footer from "../components/Footer";
import styles from "./testing.module.css";

export const metadata = {
  title: "Software Testing, QA & Security Assessment | Shrote Technologies",
  description: "Explore manual testing, test automation, API testing, performance testing and security assessment services from Shrote Technologies.",
  alternates: { canonical: "https://www.shrote.com/software-testing" },
  openGraph: {
    title: "Software Testing & Security Assessment | Shrote Technologies",
    description: "Build confidence in every release with a risk-focused approach to software quality and security.",
    url: "https://www.shrote.com/software-testing",
    siteName: "Shrote Technologies",
    type: "website",
  },
};

const services = [
  { icon: ClipboardCheck, number: "01", title: "Manual & exploratory testing", text: "Understand how real people use your product and uncover issues that scripted checks can miss.", points: ["Functional and usability testing", "Exploratory, smoke and regression testing", "Cross-browser, responsive and accessibility checks"] },
  { icon: Workflow, number: "02", title: "Test automation", text: "Make repeatable checks part of your delivery workflow and get feedback with every meaningful change.", points: ["UI, integration and regression automation", "Reusable test suites and test data", "CI/CD integration and execution reports"] },
  { icon: ServerCog, number: "03", title: "API & integration testing", text: "Validate the services and integrations behind your application, from individual endpoints to complete workflows.", points: ["API contracts, validation and error handling", "Authentication and authorization checks", "Data consistency and integration scenarios"] },
  { icon: ShieldCheck, number: "04", title: "Security testing & bug hunting", text: "Find and validate weaknesses across agreed assets, and give your team clear steps to address them.", points: ["Access control, session and input handling", "Sensitive data, configuration and dependency review", "Validated findings, remediation and retesting"] },
  { icon: Gauge, number: "05", title: "Performance & reliability", text: "Understand how your product behaves under agreed workloads and where response times or stability need attention.", points: ["Load, stress and endurance scenarios", "Response time and throughput analysis", "Bottleneck investigation and reporting"] },
  { icon: Smartphone, number: "06", title: "Web, mobile & compatibility", text: "Check important customer journeys across the devices, browsers and screen sizes that matter to your users.", points: ["Responsive web and mobile app testing", "Device, browser and OS compatibility", "Install, upgrade and interruption scenarios"] },
];

const approaches = [
  { title: "Black box", label: "External perspective", text: "Test observable behavior with limited internal knowledge. Check workflows, inputs, outputs and externally visible security controls." },
  { title: "Grey box", label: "Partial access", text: "Combine user journeys with test accounts, API contracts or architecture knowledge to investigate integrations and access controls." },
  { title: "White box", label: "Internal visibility", text: "Review agreed code and configuration, test important branches and verify how security and business rules are implemented." },
];

const steps = [
  ["01", "Discover & define", "Understand your product, critical journeys, risks, environments and success criteria."],
  ["02", "Plan & prepare", "Agree on scope, test approach, accounts, test data, schedule and rules of engagement."],
  ["03", "Test & investigate", "Combine manual investigation with appropriate automated checks and document evidence."],
  ["04", "Report & prioritize", "Explain reproducible findings, business impact, severity rationale and recommended fixes."],
  ["05", "Retest & improve", "Verify agreed fixes, share remaining risks and refine regression coverage."],
];

const tools = ["Playwright", "Selenium", "Cypress", "Postman", "REST Assured", "JMeter", "Jest", "CI/CD"];

export default function SoftwareTestingPage() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div>
                <p className={styles.eyebrow}><span /> SOFTWARE TESTING & QUALITY ENGINEERING</p>
                <h1>Better releases start with <em>better testing.</em></h1>
                <p className={styles.heroCopy}>From the first user journey to the final security check, build confidence in the software your business depends on.</p>
                <div className={styles.actions}>
                  <Link href="/contact" className={styles.primaryButton}>Discuss your project <ArrowRight size={18} /></Link>
                  <a href="#services" className={styles.secondaryButton}>Explore our services</a>
                </div>
                <div className={styles.heroTags}><span><CheckCircle2 size={16} /> Manual & automation</span><span><CheckCircle2 size={16} /> API & security</span><span><CheckCircle2 size={16} /> Web & mobile</span></div>
              </div>
              <div className={styles.visual} aria-label="Quality assessment across user experience, APIs, automation and security">
                <div className={styles.visualTop}><span><span className={styles.statusDot} /> QUALITY ENGINEERING</span><SearchCheck size={19} /></div>
                <div className={styles.visualCenter}><div className={styles.shield}><ShieldCheck size={58} strokeWidth={1.3} /></div><strong>Confidence at every layer</strong><span>A connected view of product quality</span></div>
                <div className={styles.visualRows}><div><Globe2 size={17} /><span>User journeys</span><small>MANUAL</small></div><div><Code2 size={17} /><span>Regression coverage</span><small>AUTOMATION</small></div><div><ServerCog size={17} /><span>Services & integrations</span><small>API</small></div><div><LockKeyhole size={17} /><span>Security controls</span><small>ASSESSMENT</small></div></div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className={styles.section}>
          <div className={styles.container}><div className={styles.sectionHead}><div><p className={styles.kicker}>WHAT WE TEST</p><h2>Quality from every angle.</h2></div><p>Every product has different risks. We shape the testing approach around your users, architecture and release goals.</p></div>
            <div className={styles.qualityIntro}>
              <div><p className={styles.kicker}>SOFTWARE TESTING AND QUALITY ENGINEERING</p><h2>Engineering quality.<br /><em>Delivering confidence.</em></h2><p>End-to-end testing services for secure, scalable, reliable and high-performing software.</p><div className={styles.qualityTags}><span>Manual Testing</span><span>Automation Testing</span><span>API Testing</span><span>Performance Testing</span><span>Security Testing</span><span>Black · White · Grey Box</span></div></div>
              <div className={styles.qualityFlow} aria-label="Quality flow from user to application to release"><span>User</span><i /><span>Application</span><i /><span>Release</span></div>
            </div>
            <div className={styles.serviceGrid}>{services.map(({ icon: Icon, number, title, text, points }) => <article key={title} className={styles.serviceCard}><div className={styles.cardTop}><div className={styles.icon}><Icon size={23} /></div><span>{number}</span></div><h3>{title}</h3><p>{text}</p><ul>{points.map(point => <li key={point}><CheckCircle2 size={15} />{point}</li>)}</ul></article>)}</div>
          </div>
        </section>

        <section className={styles.security}><div className={styles.container}><div className={styles.securityGrid}><div><p className={styles.kicker}>SECURITY & BUG HUNTING</p><h2>Find the weakness.<br /><em>Understand the risk.</em></h2><p>Security is more than a scanner result. We focus on validating issues, explaining their impact and helping your team understand how to fix them.</p><Link className={styles.textLink} href="/contact">Talk about your assessment <ArrowRight size={18} /></Link></div><div className={styles.securityList}>{[["01", "Authentication & sessions", "Login, account recovery, session expiry and agreed identity controls."], ["02", "Authorization & data exposure", "Role permissions, record ownership and sensitive data returned by APIs."], ["03", "Inputs, uploads & configuration", "Input handling, file controls, application configuration and dependencies."], ["04", "Evidence & remediation", "Reproducible findings, prioritized impact and verification of agreed fixes."]].map(([number, title, text]) => <div className={styles.securityItem} key={title}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div><p className={styles.securityNote}>Security assessments are performed against agreed assets and environments under an authorized scope and rules of engagement.</p></div></section>

        <section className={`${styles.section} ${styles.lightSection}`}><div className={styles.container}><div className={styles.sectionHead}><div><p className={styles.kicker}>THREE PERSPECTIVES</p><h2>The right view for the right risk.</h2></div><p>Choose the visibility that fits your objectives. These approaches can also be combined within an engagement.</p></div><div className={styles.approachGrid}>{approaches.map((item, index) => <article className={styles.approach} key={item.title}><div className={styles.approachSymbol}>{index === 0 ? "●" : index === 1 ? "◐" : "○"}</div><p>{item.label}</p><h3>{item.title}</h3><span>{item.text}</span></article>)}</div></div></section>

        <section className={styles.section}><div className={styles.container}><div className={styles.sectionHead}><div><p className={styles.kicker}>OUR PROCESS</p><h2>From discovery to a stronger release.</h2></div><p>Clear scope, practical evidence and a feedback loop your development team can act on.</p></div><div className={styles.process}>{steps.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

        <section className={styles.deliverables}><div className={styles.container}><div className={styles.deliverGrid}><div><p className={styles.kicker}>BUILT FOR ACTION</p><h2>Clarity for stakeholders.<br />Detail for your team.</h2><p>Testing should help you decide what to fix, why it matters and what to verify next.</p></div><div className={styles.deliverList}>{[[Layers3, "Scope & test coverage", "Agreed objectives, environments, test scenarios and known limitations."], [SearchCheck, "Clear defect reporting", "Steps, evidence, expected and actual results, severity and business impact."], [TestTube2, "Execution & retest summary", "Test results, verified fixes, open issues and remaining risks."], [ShieldCheck, "Security findings", "Validated observations and practical remediation guidance where security is in scope."]].map(([Icon, title, text]) => <div key={title}><Icon size={22} /><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></div></section>

        <section className={`${styles.section} ${styles.lightSection}`}><div className={styles.container}><div className={styles.tools}><div><p className={styles.kicker}>TOOLS & TECHNOLOGY</p><h2>Tools chosen for your stack.</h2><p>Depending on your application and agreed scope, a testing toolkit may include:</p></div><div className={styles.toolList}>{tools.map(tool => <span key={tool}>{tool}</span>)}</div></div><p className={styles.toolNote}>Tools shown are examples; selection depends on the project and assessment requirements.</p></div></section>

        <section className={styles.cta}><div className={styles.container}><div className={styles.ctaInner}><div><p className={styles.eyebrow}>LET’S BUILD WITH CONFIDENCE</p><h2>Ready to improve your<br />next release?</h2><p>Tell us about your product, testing challenges and the outcomes you need.</p></div><Link href="/contact" className={styles.primaryButton}>Start a conversation <ArrowRight size={18} /></Link></div></div></section>
      </main>
      <Footer />
    </div>
  );
}
