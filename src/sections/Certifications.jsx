import { ArrowUpRight } from 'lucide-react'

const coursera = 'https://www.coursera.org/account/accomplishments/verify/'
const fcc = 'https://www.freecodecamp.org/certification/sancmarc/'
const groups = {
  'Google IT': [
    ['System Administration and IT Infrastructure Services', coursera + 'PUKZ1YO6KB7T'],
    ['IT Security: Defense Against the Digital Dark Arts', coursera + '5BLNFC9JT3G2'],
  ],
  'Google Cybersecurity': [
    ['Foundations of Cybersecurity', coursera + 'Q2AVC51XDSYV'],
    ['Play It Safe: Manage Security Risks', coursera + 'BFOU19C5WP4R'],
  ],
  SAP: [
    ['SAP Professional Fundamentals', coursera + 'VUVLWMGKB0X3'],
    ['Understanding the Enterprise Systems Environment', coursera + 'JUBXCZJV8XVC'],
  ],
  'Web Development': [
    ['Web Development', 'https://www.udemy.com/certificate/UC-W7TED6XV/'],
    ['Responsive Web Design', fcc + 'responsive-web-design'],
    ['JavaScript Algorithms and Data Structures', fcc + 'javascript-algorithms-and-data-structures'],
  ],
}

export function Certifications() {
  return <section id="certifications" className="wrap block-section">
    <p className="eyebrow">Verify credentials · Opens in a new tab</p>
    <h2>Professional certifications</h2>
    {Object.entries(groups).map(([group, courses]) =>
      <div className="record" key={group}>
        <h3>{group}</h3>
        <div>{courses.map(([name, url]) =>
          <a className="flex justify-between items-center gap-3 py-3 hover:text-secondary-foreground" key={url}
            href={url} target="_blank" rel="noopener noreferrer">
            {name}<ArrowUpRight className="shrink-0 text-secondary-foreground" size={18}/>
          </a>)}</div>
      </div>)}
  </section>
}
