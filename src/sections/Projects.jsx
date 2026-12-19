const projectsDev = [
  {
    title: "Home Sweet Home Massage",
    description:
      "Developed a responsive WordPress website for Home Sweet Home Massage with a custom Gutenberg theme, English, Korean and Chinese pages, treatment listings and a wellness blog. Configured Rank Math SEO and Google Search Console to support search visibility. Following launch, the owner reported more calls from customers who found the business through Google.",
    image: "/previews/hsh.jpg",
    tags: ["WordPress",
      "Custom Template",
      "SEO",
      "SGE",
      "Social Media"],
    link: "https://hshmassageph.com/",
  },
  {
    title: "Virtu-ph.com",
    description:
      "A modern web application built with React and Next.js, enhanced with Motion for animations and Tailwind CSS for styling. Focused on creating a fast, scalable, and visually engaging digital presence for Virtu PH.",
    image: "/previews/virtu.jpg",
    tags: ["React", "Next.js", "Motion", "Tailwind CSS", "JavaScript"],
    link: "https://virtu-ph.com",
  },
  {
    title: "ArtSteel.no",
    description:
      "A WordPress-based website with a custom Bootstrap template, designed to showcase steel craftsmanship in Norway. Includes social media integration, responsive layouts, and tailored content strategy for local engagement.",
    image: "/previews/artsteel.jpg",
    tags: [
      "WordPress",
      "Bootstrap",
      "Custom Template",
      "SEO",
      "Social Media Integration",
    ],
    link: "https://artsteel.no",
  },
  {
    title: "Bistro 8 Italian Restaurant",
    description:
      "A full‑stack web application with inventory management, dynamic menu control, processing workflows, and automated billing.",
    image: "/previews/bistro8.jpg",
    tags: ["Laravel", "jQuery", "Bootstrap", "SweetAlert2", "JavaScript"],
    github: "https://github.com/sancmarc/BISTRO8",
  },
  {
    title: "MCC-HSU",
    description:
      "A full‑stack clinic web application developed with Laravel Livewire, featuring medicine and supply inventory, issue tracking for both medicines and supplies, appointment scheduling with admin approval, dynamic personnel management, illness reporting, and real‑time messaging. ",
    image: "/previews/hsu.jpg",
    tags: [
      "Laravel",
      "jQuery",
      "Bootstrap",
      "SweetAlert2",
      "JavaScript",
      "Livewire",
    ],
    github: "https://github.com/sancmarc/mcc-hsu",
  },
  {
    title: "KIT System – Production Workflow Automation",
    image: "/previews/kit-system.jpg",
    description:
      "Developed a web application to digitize production processes, replacing manual inspection. The system allows importing product files with quantities and rejects, step by step process tracking, defect input, and exporting consolidated reports via Excel",
    tags: ["Laravel", "CSS", "Bootstrap", "jQuery", "SweetAlert2"],
  },

  {
    title: "Instructor Monitoring System",
    image: "/previews/instructor-monitoring.jpg",
    description:
      "RFID attendance and live camera feeds help administrators verify room occupancy and report attendance by institute and section.",
    tags: ["PHP", "CSS", "Bootstrap", "IOT/Arduino", "JavaScript"],
  },
  {
    title: "Defect Tracking System",
    image: "/previews/defect-tracking.png",
    description:
      "Barcode scans identify products, and inspectors can add or remove defects on an interactive grid to track quality issues.",
    tags: ["PHP", "CSS", "Bootstrap"],
  },
  {
    title: "Hi-qm Furniture",
    description: "A full‑stack web application with dynamic product control ",
    image: "/previews/furniture.jpg",
    tags: ["Laravel", "jQuery", "Bootstrap", "SweetAlert2", "JavaScript"],
    github: "https://github.com/sancmarc/dhel",
  },
];


export function Projects() {
  return <section id="software" className="wrap block-section">
    <p className="eyebrow">Development portfolio</p>
    <h2>Software & websites</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {projectsDev.map(({title, image, description, tags, link, github}) =>
        <article className="panel overflow-hidden" key={title}>
          {image && <img className="aspect-video w-full object-cover object-top rounded-lg mb-5"
            loading="lazy" decoding="async" src={image} alt={title + ' screenshot'}/>}
          <h3>{title}</h3>
          <p>{description}</p>
          <p className="text-sm">{tags.join(' · ')}</p>
          {(link || github) && <a className="inline-block pt-4 text-secondary-foreground hover:underline"
            href={link || github}>
            {link ? 'Visit website' : 'View on GitHub'}<span className="sr-only"> for {title}</span> <span aria-hidden="true">&nearr;</span>
          </a>}
        </article>)}
    </div>
    <p className="mt-8 text-muted-foreground">Additional infrastructure work includes VMware ESXi server deployment, static hosting on Amazon S3 and continuous integration with AWS CodeBuild.</p>
  </section>
}
