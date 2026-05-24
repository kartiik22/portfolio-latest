import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is your core stack today?",
    answer:
      "Day to day I work across MongoDB (Atlas or self-hosted), Express or Nest-style Node services, React 18 with TypeScript, and deployment pipelines familiar to modern SaaS teams — nothing exotic, just dependable patterns.",
  },
  {
    question: "What kind of work have you focused on recently?",
    answer:
      "Shipping customer dashboards, hardened REST APIs, role-aware admin tools, and incremental performance wins. I pair regularly with design and PM to keep scopes realistic while protecting reliability.",
  },
  {
    question: "How do you approach authentication and authorization?",
    answer:
      "Short-lived JWT sessions, hashed refresh storage, role claims embedded in tokens, and Express middleware that centralizes guards. On the React side I lean on context or lightweight stores for session state and route gates.",
  },
  {
    question: "How do you test your work?",
    answer:
      "Jest + supertest around critical Express routes, React Testing Library for flows that matter to revenue, and manual exploratory passes for edge states (slow networks, stale caches, empty datasets).",
  },
  {
    question: "Are you open to remote or hybrid roles?",
    answer:
      "Yes — I collaborate effectively across time zones with written RFCs, Loom walkthroughs, and predictable standups. Happy to overlap with US or EU teams.",
  },
  {
    question: "How can we start a conversation?",
    answer:
      "Email hello@kartik.dev with the problem space, stack, and timeline. I typically respond within one business day and can share a redacted code sample or architecture diagram if helpful.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="relative py-32 px-6 pb-80">
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">Frequently asked questions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Straight answers about my MERN experience, cadence, and how I collaborate. Still curious? Email
            hello@kartik.dev.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-3 py-0 my-0">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-foreground/30"
            >
              <AccordionTrigger className="text-left text-base font-medium text-foreground hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed text-sm">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
