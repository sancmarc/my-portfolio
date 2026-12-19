import { Boxes, ShieldCheck, Network, Files, Factory, ArchiveRestore, Users, Video } from 'lucide-react'

const initiatives = [
  [Boxes, 'Odoo ERP Implementation', 'In progress',
    'Finance, purchasing, warehouse, production and QA teams need to test their workflows before switching to Odoo. I lead the internal rollout, coordinate vendors and run departmental training and testing.',
    'Teams can flag workflow gaps before the scheduled January 11, 2027 go-live.'],
  [ShieldCheck, 'Fortinet Cybersecurity Implementation', 'Completed',
    'The factory needs consistent controls over network traffic. I deployed a Fortinet FortiGate firewall with web filtering, intrusion prevention and antivirus protection.',
    'The firewall screens web traffic and applies consistent security controls across the network.'],
  [Network, 'Network Infrastructure Modernization', 'Upgrade completed',
    'Slow connections affected factory operations. I upgraded wired and wireless connectivity and improved VLAN segmentation and access controls.',
    'Wired speeds rose from 20–100 Mbps to about 1 Gbps. Wi-Fi reached 600–700 Mbps.'],
  [Files, 'IT Governance and Documentation', 'Core documents completed',
    'Routine IT work needs consistent instructions and records. I developed an IT manual, policies, procedures and controlled forms.',
    'The documents give staff a common process to follow and a way to record decisions.'],
  [Factory, 'Manufacturing Execution System (MES)', 'Planned at StB Giga Factory',
    'The planned StB project aims to track production workflows. At L&K Industries, I developed an MES using Laravel and Livewire.',
    'The L&K system streamlined production workflows and reduced manual data entry.'],
  [ArchiveRestore, 'Business Continuity and Disaster Recovery', 'In progress',
    'An outage can interrupt manufacturing. I’m developing backup, disaster recovery and incident management procedures.',
    'The aim is to give staff clear steps for reporting incidents and restoring services.'],
  [Users, 'Microsoft 365 and SharePoint Administration', 'Ongoing operations',
    'Teams need access to shared documents while keeping restricted content private. I administer Microsoft 365 accounts and SharePoint permissions.',
    'Access controls help teams collaborate within their assigned permissions.'],
  [Video, 'CCTV Infrastructure Improvements', 'Completed',
    'Connection issues disrupted camera monitoring. I improved CCTV connectivity, segmented camera traffic and supported remote monitoring for the guard station.',
    'More reliable connections help staff maintain visibility across the facility.'],
]

export function Enterprise() {
  return <section id="projects" className="wrap block-section">
    <p className="eyebrow">Manufacturing & operations</p>
    <h2>Enterprise IT projects</h2>
    <div className="grid md:grid-cols-2 gap-5">
      {initiatives.map(([Icon, title, status, work, impact]) =>
        <article key={title} className="panel">
          <div className="flex items-center gap-3 text-secondary-foreground text-sm mb-4">
            <Icon size={22}/>{status}
          </div>
          <h3>{title}</h3>
          <p>{work}</p>
          <p className="border-l-2 border-primary pl-4 text-foreground">{impact}</p>
        </article>)}
    </div>
  </section>
}
