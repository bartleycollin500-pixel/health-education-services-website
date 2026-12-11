// Catalog (Collin's Phase 3, Dec 11): AI courses, employer packages and AI readiness offerings render from here.
// availability: 'available-now' or 'opening-soon'. approvalStatus: 'pending' or 'professional-development'.
// ceCredit stays false until that specific offering has a board/provider approval letter; then add
// approval: { approver, hours, letterDate } and set approvalStatus 'approved'. The build fails otherwise.

const aiCourses = [
  { title: 'AI in Nursing Practice: What It Is and What It Isn\'t', length: '1 hour', availability: 'opening-soon', approvalStatus: 'pending', ceCredit: false },
  { title: 'Ambient Scribes and AI Documentation', length: '1.5 hours', availability: 'opening-soon', approvalStatus: 'pending', ceCredit: false },
  { title: 'Verifying AI Output Safely', length: '2 hours', availability: 'opening-soon', approvalStatus: 'pending', ceCredit: false },
  { title: 'AI Ethics, Bias and Patient Safety', length: '2 hours', availability: 'opening-soon', approvalStatus: 'pending', ceCredit: false },
  { title: 'Patient Privacy and AI (HIPAA)', length: '1 hour, for every profession', availability: 'opening-soon', approvalStatus: 'pending', ceCredit: false },
  { title: 'Clinical Decision Support and Early Warning Tools', length: '1.5 hours', availability: 'opening-soon', approvalStatus: 'pending', ceCredit: false },
  { title: 'AI for Nurse Educators and Preceptors', length: '1 hour', availability: 'opening-soon', approvalStatus: 'pending', ceCredit: false },
  { title: 'Leading AI Adoption on Your Unit', length: '2 hours, also for employers', availability: 'opening-soon', approvalStatus: 'pending', ceCredit: false },
];

const employerPackages = [
  { name: 'AI Essentials for Teams', length: 'About 4 to 5 hours', who: 'The foundation every staff member needs before using AI tools.', items: ['AI in Nursing Practice: What It Is and What It Isn\'t', 'Verifying AI Output Safely', 'Patient Privacy and AI (HIPAA)'], availability: 'available-now', approvalStatus: 'pending', ceCredit: false },
  { name: 'AI-Ready Clinical Staff', length: 'Essentials plus three courses', who: 'For units adopting AI documentation and decision support.', items: ['Everything in AI Essentials for Teams', 'Ambient Scribes and AI Documentation', 'AI Ethics, Bias and Patient Safety', 'Clinical Decision Support and Early Warning Tools'], availability: 'available-now', approvalStatus: 'pending', ceCredit: false },
  { name: 'AI Leadership Package', length: 'For managers, educators and preceptors', who: 'For the people leading AI adoption, with a hands-on policy workshop.', items: ['AI in Nursing Practice: What It Is and What It Isn\'t', 'Patient Privacy and AI (HIPAA)', 'AI for Nurse Educators and Preceptors', 'Leading AI Adoption on Your Unit', 'AI policy workshop: your team leaves with a one-page AI policy draft'], availability: 'available-now', approvalStatus: 'pending', ceCredit: false },
];

const aiReadiness = [
  { name: "Team workshop", who: "Hospital units, home health agencies and hospices", format: "A 2 to 3 hour live session, on site or online", key: "Covers", covers: "The AI tools your team actually uses, realistic patient scenarios, and a skills check at the end.", cta: "Request a workshop", href: "/contact/?interest=ai-workshop", approvalStatus: "professional-development", availability: "available-now", ceCredit: false },
  { name: "Leadership briefing and policy kit", who: "Directors of nursing, CNOs and administrators", format: "A working session plus ready-to-use templates", key: "Includes", covers: "An AI use policy, staff guidelines, a privacy checklist and a rollout plan.", cta: "Schedule a briefing", href: "/contact/?interest=ai-briefing", approvalStatus: "professional-development", availability: "available-now", ceCredit: false },
  { name: "Curriculum module for nursing schools", who: "Nursing programs", format: "Ready-to-teach lessons on AI in practice, taught by our team or your faculty", key: "Covers", covers: "Safe AI use for students before they meet these tools on the job.", cta: "Talk with us", href: "/contact/?interest=nursing-school", approvalStatus: "professional-development", availability: "opening-soon", ceCredit: false },
  { name: "AI in Clinical Practice", who: "Individual nurses, physical therapists and occupational therapists, or a whole group", format: "three ways to take it<br>&bull; Self-paced online, about 90 minutes<br>&bull; Live online with a facilitator on Google Meet, for groups, about 2 hours 15 minutes<br>&bull; In person at your site, for groups, about 2 hours 10 minutes", key: "Covers", covers: "What AI tools can and can't do, spotting errors, privacy basics, and documenting AI-assisted work.", cta: "Notify me when it opens", href: "/ai-readiness/#notify-signup", approvalStatus: "pending", group: ["Book it for a group","/contact/?interest=ai-workshop"], availability: "opening-soon", ceCredit: false },
];

// Build-time guard: no credit claim without an approval letter.
for (const o of [...aiCourses, ...employerPackages, ...aiReadiness]) {
  const n = o.title || o.name;
  if (!['available-now', 'opening-soon'].includes(o.availability)) throw new Error(`${n}: bad availability ${o.availability}`);
  if (o.ceCredit !== false && !(o.approval && o.approval.approver && o.approval.hours && o.approval.letterDate)) throw new Error(`${n}: ceCredit needs an approval letter`);
  if (o.approvalStatus === 'approved' && !o.ceCredit) throw new Error(`${n}: approved needs ceCredit and an approval letter`);
}

module.exports = { aiCourses, employerPackages, aiReadiness };
