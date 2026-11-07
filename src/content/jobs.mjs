// VACANCIES — edit this file, commit, and Netlify rebuilds the site.
// Only add real vacancies. Set published: true to show a role. After `deadline` (YYYY-MM-DD) the role is hidden
// automatically in the visitor's browser, and removed fully at the next deploy. Remove or set published:false to close a role.
//
// {
//   slug: 'junior-accountant',      // unique -> /careers/junior-accountant and /careers/apply/junior-accountant
//   title: 'Junior Accountant',
//   department: 'Accounting',
//   location: 'Nepal',     // or 'Remote'
//   type: 'Full-time',
//   deadline: '2026-12-31',         // optional
//   published: true,
//   summary: 'One sentence shown on the vacancies list.',
//   description: 'Paragraph describing the role.',
//   responsibilities: ['…', '…'],
//   requirements: ['…', '…'],
// },

export const jobs = [
  {
    slug: 'it-professionals-project-based',
    title: 'IT Professionals (Project-Based)',
    department: 'IT Services',
    location: 'Nepal / Remote',
    type: 'Project-Based',
    published: true,
    summary: 'Join NEXA as a project-based IT collaborator and contribute your technical skills to upcoming web development and technology projects.',
    description: 'NEXA Advisory and Consulting Pvt. Ltd. is expanding into IT Services and inviting passionate, talented and creative individuals to collaborate on upcoming projects. Freshers and experienced professionals are equally encouraged to apply. This is a project-based collaboration opportunity, not a full-time employment position.',
    responsibilities: [
      'Contribute to web development and IT projects based on your expertise.',
      'Work on front-end and back-end development assignments.',
      'Assist with database development, management and integration.',
      'Collaborate with the team to develop practical technology solutions.',
      'Deliver assigned project tasks within agreed timelines.'
    ],
    requirements: [
      'Knowledge or skills in Web Development, Front-End Development, Back-End Development or Database Management.',
      'Freshers and experienced professionals are welcome.',
      'Practical knowledge, academic projects or personal project experience.',
      'Problem-solving abilities and willingness to learn.',
      'Ability to collaborate and complete project-based assignments.',
      'CV, portfolio or relevant project samples are encouraged.'
    ],
  },
];
