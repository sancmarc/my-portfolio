const experiences = [
  {
    period: 'July 13, 2026 — Present',
    role: 'IT Officer',
    company: 'StB Giga Factory, Inc.',
    description:
      'I independently manage internal IT operations in a manufacturing environment and coordinate external technology vendors. I lead Odoo testing and departmental training ahead of the scheduled January 11, 2027 go-live. I also manage access, network security and IT governance, and I’m rebuilding the corporate WordPress website with technical SEO in mind.',
    technologies: ['Odoo ERP', 'Fortinet', 'Microsoft 365', 'SharePoint', 'VLANs'],
    current: true
  },
  {
    period: 'July 2023 — 2026',
    role: 'IT Manager',
    company: 'L&K Industries Philippines INC.',
    description:
      'Oversaw IT operations, managed VMware ESXi environments, configured NAS/iSCSI storage, and ensured secure deployments. Supported Oracle E-Business Suite R12, led system audits, optimized infrastructure, and guided the team in adopting scalable solutions.',
    technologies: [
      'Laravel',
      'Livewire',
      'Tailwind CSS',
      'MySQL',
      'VMware ESXi',
      'NAS/iSCSI',
      'Linux Administration'
    ],
    current: false
  },
  {
    period: 'June 2022 — July 2023',
    role: 'IT Programmer',
    company: 'L&K Industries Philippines INC.',
    description:
      'Worked as a full-stack developer on enterprise web applications, implemented responsive UI with Bootstrap, and optimized backend performance. Collaborated with senior IT staff and department managers to integrate applications into secure server environments.',
    technologies: ['Laravel', 'Bootstrap', 'JavaScript', 'MySQL', 'Apache2'],
    current: false
  },
  {
    period: 'March 2021 — May 2022',
    role: 'Junior Programmer / IT Support Assistant',
    company: 'L&K Industries Philippines INC.',
    description:
      'Provided IT support, handled debugging and small feature development, and assisted in server maintenance. Gained hands-on experience with VMware virtualization, network troubleshooting, and user support.',
    technologies: ['PHP', 'JavaScript', 'MySQL', 'VMware', 'Network Support'],
    current: false
  },
  {
    period: '2020 — Present',
    role: 'Freelance Developer',
    company: 'Self-Employed',
    description:
      'Delivered custom web solutions for small businesses and startups. Built 5+ websites and applications, handling design, deployment, and hosting. Maintained three live websites with secure server configurations.',
    technologies: [
      'PHP',
      'Laravel',
      'Bootstrap',
      'Tailwind CSS',
      'MySQL',
      'Web Hosting',
      'Domain Management',
      'Linux Server',
      'SSL Configuration'
    ],
    current: true
  },
  {
    period: 'April 2019 – January 2020 · March 2020 – January 2021',
    role: 'Webmaster / IT Specialist / Marketing',
    company: 'ArtSteel Wrought Iron Works',
    description:
      'Managed and maintained the company website, applied SEO techniques, and ensured responsiveness. Developed a newsletter mailing system using PHP and supported IT Equipment.',
    technologies: ['PHP', 'JavaScript', 'MySQL', 'Bootstrap', 'SEO Tools'],
    current: false
  }
]


export function Experience() {
  return <section className="wrap block-section" id="experience">
    <p className="eyebrow">Career history</p>
    <h2>Professional experience</h2>
    {experiences.map(job =>
      <article className="record" key={job.role}>
        <span className={job.current ? 'text-secondary-foreground' : 'text-muted-foreground'}>{job.period}</span>
        <div>
          <h3>{job.role}</h3>
          <div>{job.company}</div>
          <p>{job.description}</p>
          <p className="text-sm">{job.technologies.join(' · ')}</p>
        </div>
      </article>)}
  </section>
}
