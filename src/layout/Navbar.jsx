import { Button } from '@/components/Button'
import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'

const links = [
  ['about', 'About'], ['experience', 'Experience'], ['projects', 'Enterprise IT'],
  ['software', 'Software'], ['certifications', 'Certifications'],
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  return <header className="sticky top-0 z-50 bg-background/95 border-b border-border">
    <nav aria-label="Main" className="wrap flex items-center justify-between h-17"
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={e => {
        if (open && e.key === 'Escape') {
          setOpen(false)
          toggle.current.focus()
        }
      }}>
      <a className="text-2xl font-bold" aria-label="MS. Home" href="#home" onClick={() => setOpen(false)}>
        MS<span className="text-secondary-foreground">.</span>
      </a>
      <button className="lg:hidden p-3" ref={toggle} aria-controls="links"
        aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X/> : <Menu/>}
      </button>
      <div id="links" onClick={() => setOpen(false)}
        className={(open ? 'flex' : 'hidden') + ' absolute top-full inset-x-0 bg-background px-5 pb-4 flex-col max-h-[75dvh] overflow-auto lg:contents'}>
        <div className="flex flex-col lg:flex-row lg:gap-3">
          {links.map(([id, name]) =>
            <a className="text-muted-foreground hover:text-white text-sm p-3" key={id} href={'#'+id}>{name}</a>)}
        </div>
        <Button href="#contact" className="self-center" size="sm">Contact</Button>
      </div>
    </nav>
  </header>
}
