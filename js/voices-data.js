/*
  Real Voices stories (shown on real-voices.html by js/real-voices.js).

  HOW TO ADD A STORY
  Copy one of the entries below, paste it at the end of the list (before the
  closing "];"), and change the values. Keep the comma between entries.
  No layout code needs to change.

  FIELDS
  id           Short unique label, lowercase letters, numbers and dashes only
               (e.g. "maya-dyslexia-2026"). Never shown to visitors.
  name         The person's name. Leave as '' to stay anonymous.
  showName     How the name is shown:
                 'none'  -> "Anonymous" (the default if this is left out)
                 'first' -> first name only
                 'full'  -> the whole name
  ageOrRole    Age range or role, e.g. 'high school student', 'parent',
               'teacher', 'ages 13 to 15'.
  conditions   A list of one or more of: 'adhd', 'dyslexia', 'dyscalculia',
               'other' (for any other learning difference). The filter buttons
               use these.
  quote        A short pull quote, in the person's own words.
  fullStory    Optional. The full story. Leave out (or '') if there isn't one;
               the card then has no "Read more" button. Start a new paragraph
               with a blank line ("\n\n").
  whatHelps    Accommodations or strategies that worked. Either one sentence
               or a list of short items.
  strength     A strength the person wants people to know about.
  consent      true only once the person has given permission to share.
  consentDate  The date permission was given, as 'YYYY-MM-DD'.
               A story is shown ONLY when consent is true AND this date is
               filled in. It is never shown to visitors.

  PRIVACY: this file is public. Anyone can open it in a browser, including
  stories that are hidden because consent is false, and full names even when
  showName is 'first' or 'none'. So:
    - only add a story here once permission has been given;
    - only type the part of the name that will be shown;
    - keep consent records (forms, emails, a parent's or guardian's
      permission for anyone under 18) somewhere private, not in this file.

  The four entries below are placeholders. Replace or delete them before
  publishing; never replace them with made-up stories.
*/
window.REAL_VOICES = [
  {
    id: 'placeholder-dyslexia-student',
    name: '',
    showName: 'none',
    ageOrRole: 'high school student',
    conditions: ['dyslexia'],
    quote: '[Placeholder: student quote about dyslexia]',
    fullStory: '[Placeholder: the student\'s full story about dyslexia, in their own words.]\n\n[Placeholder: a second paragraph of the full story.]',
    whatHelps: [
      '[Placeholder: an accommodation or strategy that helped]',
      '[Placeholder: another accommodation or strategy that helped]',
    ],
    strength: '[Placeholder: a strength this student wants people to know about]',
    consent: false,
    consentDate: '2026-11-18', // placeholder date
  },
  {
    id: 'placeholder-adhd-parent',
    name: 'Placeholder Name',
    showName: 'first',
    ageOrRole: 'parent',
    conditions: ['adhd'],
    quote: '[Placeholder: parent quote about ADHD]',
    fullStory: '[Placeholder: the parent\'s full story about ADHD, in their own words.]',
    whatHelps: '[Placeholder: a strategy that worked for this parent]',
    strength: '[Placeholder: a strength this parent wants people to know about]',
    consent: false,
    consentDate: '2026-11-18', // placeholder date
  },
  {
    id: 'placeholder-dyscalculia-teacher',
    name: '',
    showName: 'none',
    ageOrRole: 'teacher',
    conditions: ['dyscalculia'],
    quote: '[Placeholder: teacher quote about dyscalculia]',
    // No fullStory here, to show a card without "Read more".
    whatHelps: [
      '[Placeholder: an accommodation or strategy that helped]',
    ],
    strength: '[Placeholder: a strength this teacher wants people to know about]',
    consent: false,
    consentDate: '2026-11-18', // placeholder date
  },
  {
    id: 'placeholder-other-dysgraphia-student',
    name: '',
    showName: 'none',
    ageOrRole: 'student',
    conditions: ['other'],
    quote: '[Placeholder: student quote about dysgraphia]',
    whatHelps: '[Placeholder: an accommodation or strategy that helped]',
    strength: '[Placeholder: a strength this student wants people to know about]',
    consent: false,
    consentDate: '2026-11-18', // placeholder date
  },
];
