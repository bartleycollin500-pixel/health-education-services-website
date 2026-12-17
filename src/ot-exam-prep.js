// Generic NBCOT OTR study guide for any OT student (Collin, Dec 17, 2026). Not tied to one person.
// Exam facts: confirm on nbcot.org before you apply. Prices and pass scores are not listed here.
const WEEKS = [
  ['Week 1', 'Foundations: frameworks, models and evaluation'],
  ['Week 2', 'Adult neurological rehabilitation'],
  ['Week 3', 'Musculoskeletal, hand and upper extremity, orthoses'],
  ['Week 4', 'Pediatrics'],
  ['Week 5', 'Mental health, cognition and older adults'],
  ['Week 6', 'Medical conditions, ADLs, equipment and environment'],
  ['Week 7', 'Practice management, ethics and scenario set workshop'],
  ['Week 8', 'Full-length practice exams and targeted review'],
];
const AI = [
  'Socratic tutor: the AI poses cases and quizzes you on the frame of reference before it gives answers.',
  'Error hunt: ask the AI for a summary, then find and correct its mistakes using your review book.',
  'Case builder: the AI writes a hand-injury case; you write the evaluation and interventions, then check them against the protocol.',
  'Flashcard maker: turn your own summary sheets into spaced-repetition cards, then spot-check 10 for accuracy.',
  'Role-play: the AI plays a client; you practice therapeutic use of self and choose the group level.',
  'Teach-back: explain a concept in your own words and ask the AI what is missing or wrong.',
  'Goal and note coach: write three measurable goals for a made-up client and check the wording.',
  'Error-log analyst: group your missed topics (not questions) into patterns and build a 5-day review plan.',
];

const otExamPrep = () => `<div class="card ot-prep" style="margin-bottom:18px"><h3>NBCOT OTR exam: 8-week study guide</h3>
<p class="note">A general guide for any student preparing for the NBCOT Occupational Therapy Registered (OTR) exam. Confirm all exam details on <a href="https://www.nbcot.org" rel="noopener">nbcot.org</a> before you apply or book.</p>
<h4>Before you start</h4><ul class="list">
<li>Apply to NBCOT online. Your program must confirm graduation before NBCOT issues your Authorization to Test (ATT).</li>
<li>Book with Pearson once the ATT arrives. Your ATT is valid for a limited time, so book early.</li>
<li>Take a baseline timed practice test before you review anything.</li>
<li>Choose one review book, one question bank and the official NBCOT tools. More than that spreads you thin.</li></ul>
<h4>Weekly rhythm (about 15 to 25 hours)</h4><ul class="list">
<li>Content review, 75 to 90 min: read and summarize the week's topics.</li>
<li>Timed practice, 60 to 90 min: single-answer items and scenario sets on that week's topics.</li>
<li>Rationale review, 45 min: log every missed and guessed item, with the rule you now know.</li>
<li>Spaced review, 20 min: flashcards from earlier weeks.</li>
<li>AI study session, 20 min: see below.</li>
<li>One full rest day.</li></ul>
<h4>Week by week</h4><ol class="ot-weeks">${WEEKS.map(([w, t]) => `<li><b>${w}:</b> ${t}</li>`).join('')}</ol>
<p class="note">Test week: review your error log, rest, and confirm your appointment details.</p>
<h4>AI as a study tool</h4><p>AI helps you practice, but it never replaces your review book, your rationales or your own clinical reasoning. AI is not allowed in the test center.</p>
<ul class="list">${AI.map(a => `<li>${a}</li>`).join('')}</ul>
<p><b>Three rules every week:</b> verify everything against your review book or the OTPF-4; never paste NBCOT or question-bank items into an AI tool; and never enter real patient information.</p>
<h4>Free resources</h4><ul class="list"><li>The NBCOT exam handbook and content outline (free PDFs at nbcot.org)</li><li>AOTA's Occupational Therapy Practice Framework (OTPF-4) and the AOTA Code of Ethics</li><li>NBCOT's official practice test and study tools</li></ul>
</div>`;

module.exports = { otExamPrep };
