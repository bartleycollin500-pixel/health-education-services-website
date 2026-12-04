// Stock photos, all under the free Unsplash License (https://unsplash.com/license).
// Images load from Unsplash's image servers, sized per request.
// [image id, alt text, photographer, photo page]
const P = {
  home: ['photo-1516841273335-e39b37888115', 'A team of clinicians in scrubs walking together down a hospital hallway', 'Luis Melendez', 'https://unsplash.com/photos/group-of-doctors-walking-on-hospital-hallway-Pd4lRfKo16U'],
  nurses: ['photo-1624727828489-a1e03b79bba8', 'A nurse in scrubs holding a stethoscope shaped like a heart', 'Patty Brito', 'https://unsplash.com/photos/woman-in-scrubs-holding-heart-shaped-stethoscope-Y-3Dt0us7e0'],
  'occupational-therapy': ['photo-1762955913084-96ea3f986468', 'A caregiver helping older women with a knitting activity', 'Age Cymru', 'https://unsplash.com/photos/caregiver-assisting-elderly-women-with-knitting-activity-D394dKgOjec'],
  pharmacists: ['photo-1576091358783-a212ec293ff3', 'A pharmacist showing a pill bottle to an older woman', 'National Cancer Institute', 'https://unsplash.com/photos/pharmacist-showing-pill-bottle-to-woman-NNpo-liY5aU'],
  radiology: ['photo-1758206523830-a5b8afb372a6', 'A technologist positioning a patient for a CT scan', 'Navy Medicine', 'https://unsplash.com/photos/technician-positions-patient-in-ct-scanner-8HkEfVdZdbA'],
  phlebotomy: ['photo-1615461066159-fea0960485d5', 'A healthcare worker in gloves drawing blood from a patient\'s arm', 'Nguyễn Hiệp', 'https://unsplash.com/photos/healthcare-worker-drawing-blood-2rNHliX6XHk'],
  'home-health': ['photo-1773227055624-07b515ba87c5', 'A caregiver helping an older woman walk with a walker', 'Age Cymru', 'https://unsplash.com/photos/caregiver-assists-elderly-woman-with-walker-2obyM4zYt3Y'],
  laboratory: ['photo-1630959305790-4c956ce6c0b6', 'A laboratory scientist looking through a microscope', 'National Cancer Institute', 'https://unsplash.com/photos/scientist-using-microscope-in-laboratory-JxoWb7wHqnA'],
  'medical-assistants': ['photo-1758691462413-b07dee2933fe', 'A clinician checking an older man\'s blood pressure', 'Vitaly Gariev', 'https://unsplash.com/photos/doctor-takes-elderly-patients-blood-pressure-96Eiu2AdZG0'],
  dental: ['photo-1766338390573-ec092d69cdcb', 'A patient having their teeth cleaned with dental instruments', 'Roby Allario', 'https://unsplash.com/photos/dentist-cleaning-patients-teeth-with-tools-DDi6R1DGnoQ'],
  surgical: ['photo-1579684453423-f84349ef60b0', 'A surgical team in scrubs and masks in an operating room', 'National Cancer Institute', 'https://unsplash.com/photos/surgeons-performing-surgery-in-operating-room-KrsoedfRAf4'],
  'ai-in-healthcare': ['photo-1758691462667-f2fb90a067ff', 'A clinician reviewing MRI images on a tablet', 'Vitaly Gariev', 'https://unsplash.com/photos/doctor-examining-mri-scans-on-a-tablet-screen-Wz4Mx3JbnzE'],
  tutoring: ['photo-1571260899304-425eee4c7efc', 'A student carrying textbooks', 'javier trueba', 'https://unsplash.com/photos/woman-carrying-white-and-green-textbook-iQPr1XkF5F0'],
};

const src = (id, w, h) => `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&crop=faces,edges&auto=format&q=70`;

// ratio: [w, h] of the crop, e.g. [4, 3]
const photo = (key, ratio = [4, 3], cls = '') => {
  const p = P[key];
  if (!p) return '';
  const [id, alt, who, page] = p;
  const sizes = [600, 1000, 1400];
  const h = w => Math.round(w * ratio[1] / ratio[0]);
  return `<figure class="photo ${cls}"><img src="${src(id, 1000, h(1000))}" srcset="${sizes.map(w => `${src(id, w, h(w))} ${w}w`).join(', ')}" sizes="(min-width: 900px) 50vw, 100vw" width="1000" height="${h(1000)}" alt="${alt}" loading="lazy" decoding="async"><figcaption>Photo: <a href="${page}" rel="noopener">${who} on Unsplash</a></figcaption></figure>`;
};

module.exports = { photo, P };
