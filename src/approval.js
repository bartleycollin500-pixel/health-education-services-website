// Approval status shown on every course, exam prep option and program.
// Allowed values: 'approved', 'pending', 'professional-development'.
// Nothing is approved yet: use 'approved' only once a board or provider approval is granted, with its hours and approver.
const TEXT = {
  approved: (hours, by) => `Approved for ${hours} hours by ${by}`,
  pending: () => 'Approval pending — currently counts as professional development only',
  'professional-development': () => 'Professional development — not for license renewal credit',
};
const statusLine = (s, hours, by) => {
  if (!TEXT[s]) throw new Error(`Unknown approvalStatus: ${s}`);
  if (s === 'approved' && !(hours && by)) throw new Error('approved needs hours and approver');
  return `<p class="status status-${s}">${TEXT[s](hours, by)}</p>`;
};
// Availability badge: only 'available-now' or 'opening-soon'.
const AVAIL = { 'available-now': 'Available now', 'opening-soon': 'Opening soon' };
const availLine = a => {
  if (!AVAIL[a]) throw new Error(`Unknown availability: ${a}`);
  return `<p class="avail avail-${a}">${AVAIL[a]}</p>`;
};
module.exports = { statusLine, availLine };
