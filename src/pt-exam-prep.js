// Generic NPTE-PT study guide for any PT student (Collin, Dec 24, 2026). Not tied to one person.
// Exam facts checked Dec 24, 2026 against the FSBPT candidate handbook (version 2026.12) and the
// NPTE-PT content outline in effect since January 2024. Fees and test dates are left out because they change.
const HANDBOOK = 'https://www.fsbpt.org/Portals/0/documents/free-resources/NPTE_Candidate_Handbook.pdf';
const OUTLINE = 'https://www.fsbpt.org/Portals/0/documents/free-resources/2024-PT-Test-Content-Outline-with-rubrics_1_1_20230825.pdf';
// [topic, AI activity name, AI activity]
const WEEKS = [
  ['Foundations: exam strategy, research and evidence-based practice', 'Study-plan builder', 'give the AI your baseline scores by content area and ask for a draft schedule. Correct it against the official content outline.'],
  ['Musculoskeletal 1: spine, examination and differential diagnosis', 'Patient interview', 'the AI plays a made-up patient with back or neck pain. Take the history, screen for red flags and commit to a diagnosis before it responds.'],
  ['Musculoskeletal 2: extremities, post-surgical rehab, gait, orthotics and prosthetics', 'Blank-table drill', 'ask for an empty comparison table of special tests. Fill it in from memory, then check it with your review book.'],
  ['Neuromuscular 1: stroke, brain injury and spinal cord injury', 'Error hunt', 'ask the AI to summarize function by spinal cord injury level, then find and correct its mistakes.'],
  ['Neuromuscular 2: progressive disorders, balance, vestibular and pediatrics', "Devil's advocate", 'choose an outcome measure or intervention for a made-up case and defend it while the AI argues for another option.'],
  ['Cardiovascular, pulmonary and lymphatic systems', 'What-if drill', 'the AI changes one vital sign or symptom at a time in a made-up case. You decide whether to continue, modify or stop.'],
  ['Skin, metabolic, GI and GU systems, plus equipment, modalities, safety and professional responsibilities', 'Teach-back', 'explain a modality and its contraindications in plain words, then ask the AI what is missing or wrong.'],
  ['Full-length practice exams and targeted review', 'Error-log analyst', 'list your missed topics (not the questions) and ask the AI to group them into patterns for a 5-day review plan.'],
];

const ptExamPrep = () => `<div class="card pt-prep" style="margin-bottom:18px"><h3>NPTE-PT exam: 8-week study guide</h3>
<p class="note">A general guide for any student preparing for the National Physical Therapy Examination for physical therapists. PTAs take a different exam with its own content outline. Confirm all exam details on <a href="https://www.fsbpt.org" rel="noopener">fsbpt.org</a> before you register.</p>
<h4>The exam at a glance</h4><ul class="list">
<li>225 multiple-choice questions in 5 sections of 45, with 5 hours of testing time.</li>
<li>180 questions are scored and 45 are unscored pretest questions.</li>
<li>Up to 40 questions can be scenario-based: one patient case followed by 2 to 5 questions.</li>
<li>Musculoskeletal (44 to 54) and neuromuscular (39 to 48) questions make up about half of the scored exam, so each gets two weeks below.</li></ul>
<h4>Before you start</h4><ul class="list">
<li>Check the test dates and deadlines on fsbpt.org first. The exam is given on set dates, and registration closes weeks ahead.</li>
<li>Register with FSBPT and apply to the state where you plan to be licensed. That state must approve you to test.</li>
<li>Schedule with Prometric once your Authorization to Test (ATT) letter arrives.</li>
<li>Take a baseline timed practice test before you review anything.</li>
<li>Choose one review book, one question bank and the official practice exam (PEAT). More than that spreads you thin.</li></ul>
<h4>Weekly rhythm (about 15 to 25 hours)</h4><ul class="list">
<li>Content review, 75 to 90 min: read and summarize the week's topics.</li>
<li>Timed practice, 60 to 90 min: single questions and scenario sets on that week's topics.</li>
<li>Rationale review, 45 min: log every missed and guessed question, with the rule you now know.</li>
<li>Spaced review, 20 min: flashcards from earlier weeks.</li>
<li>AI study session, 20 min, once a week: see below.</li>
<li>One full rest day.</li></ul>
<h4>Week by week</h4><ul class="list">${WEEKS.map(([t], i) => `<li><b>Week ${i + 1}:</b> ${t}</li>`).join('')}</ul>
<p class="note">Test week: review your error log, rest, and confirm your appointment and ID.</p>
<h4>AI as a study tool: a different activity each week</h4><p>AI helps you practice, but it never replaces your review book, your rationales or your own clinical reasoning. You can't use AI or your phone during the exam.</p>
<ul class="list">${WEEKS.map(([, n, d], i) => `<li><b>Week ${i + 1}, ${n}:</b> ${d}</li>`).join('')}</ul>
<p><b>Three rules every week:</b> verify everything against your review book or a current clinical practice guideline; never paste practice exam or question-bank items into an AI tool, or share or ask for real NPTE questions anywhere; and never enter real patient information.</p>
<h4>Official resources</h4><ul class="list"><li><a href="${HANDBOOK}" rel="noopener">NPTE Candidate Handbook</a> (free PDF)</li><li><a href="${OUTLINE}" rel="noopener">NPTE-PT content outline</a> (free PDF)</li><li>PEAT, FSBPT's official practice exam (paid)</li></ul>
</div>`;

module.exports = { ptExamPrep };
