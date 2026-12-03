import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { LinkedInIcon } from '../components/SocialIcons'
import { SITE } from '../data/site'

const TOPICS = [
  'SEO internship',
  'Junior SEO role',
  'Collaboration',
  'A question about SEO',
  'Something else',
]

const initialForm = {
  name: '',
  email: '',
  topic: TOPICS[0],
  message: '',
}

const EMAIL_CONTACTS = [
  { label: 'Email', address: SITE.email },
  { label: 'Alternate email', address: SITE.emailAlt },
].filter((item) => item.address)

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [copiedEmail, setCopiedEmail] = useState('')

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (status !== 'idle') setStatus('idle')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error')
      return
    }

    const subject = `[Portfolio] ${form.topic} — ${form.name.trim()}`
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Topic: ${form.topic}`,
      '',
      form.message.trim(),
    ].join('\n')

    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setStatus('opened')
  }

  const copyEmail = async (address) => {
    try {
      await navigator.clipboard.writeText(address)
      setCopiedEmail(address)
      window.setTimeout(() => setCopiedEmail(''), 2200)
    } catch {
      setCopiedEmail('')
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden section-y">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 45% at 82% 10%, rgba(201,242,107,0.08), transparent 65%), radial-gradient(45% 40% at 8% 90%, rgba(116,227,193,0.05), transparent 65%)',
        }}
      />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.18em] text-mute-2">10</span>
                <span className="h-px w-8 bg-line" />
                <span className="eyebrow text-mute">Contact</span>
              </div>

              <h2 className="mt-6 text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.99] tracking-[-0.05em] text-cream">
                Let&apos;s build
                <br />
                something that{' '}
                <em className="text-display italic text-lime">gets found.</em>
              </h2>

              <p className="mt-6 max-w-md text-[1.01rem] leading-[1.75] text-mute">
                I&apos;m open to SEO internships, junior-level opportunities, collaborations, and
                conversations about organic search and website optimization.
              </p>

              <span className="level-pill level-practicing mt-7">{SITE.availability}</span>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-9 space-y-2.5">
                {EMAIL_CONTACTS.map(({ label, address }) => (
                  <div
                    key={address}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.018] px-4 py-3"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line text-lime">
                      <Mail size={13} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-mute-2">
                        {label}
                      </p>
                      <a
                        href={`mailto:${address}`}
                        className="mt-0.5 block truncate text-[12.5px] text-cream/85 transition-colors hover:text-lime"
                      >
                        {address}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyEmail(address)}
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-line text-mute transition-colors hover:border-lime/30 hover:text-lime"
                      aria-label={
                        copiedEmail === address ? `${label} copied` : `Copy ${label.toLowerCase()}`
                      }
                    >
                      {copiedEmail === address ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                  </div>
                ))}

                <a
                  href={`tel:${SITE.phoneHref}`}
                  className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.018] px-4 py-3 transition-colors hover:border-line-soft hover:bg-white/[0.03]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line text-lime">
                    <Phone size={13} />
                  </span>
                  <div>
                    <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-mute-2">
                      Phone
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-cream/85">{SITE.phone}</p>
                  </div>
                </a>

                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.018] px-4 py-3 transition-colors hover:border-line-soft hover:bg-white/[0.03]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line text-lime">
                    <LinkedInIcon size={13} />
                  </span>
                  <div className="flex-1">
                    <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-mute-2">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-cream/85">Rijan Maharjan</p>
                  </div>
                  <ArrowUpRight size={13} className="text-mute-2" />
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.018] px-4 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line text-lime">
                    <MapPin size={13} />
                  </span>
                  <div>
                    <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-mute-2">
                      Location
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-cream/85">{SITE.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={SITE.cv} download className="btn btn-outline">
                  <Download size={13} />
                  Download CV
                </a>
                <a href={`mailto:${SITE.email}`} className="btn btn-primary">
                  Email directly
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="lg:col-span-7">
            <div className="panel overflow-hidden">
              <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
                <div>
                  <p className="text-[13px] font-medium text-cream">Start a conversation</p>
                  <p className="mt-0.5 text-[11px] text-mute-2">
                    Fill this in and your email app will open with the message ready.
                  </p>
                </div>
                <span className="hidden items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-mute sm:inline-flex">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-lime" />
                  Available
                </span>
              </div>

              <form onSubmit={handleSubmit} className="p-5 sm:p-6" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={update}
                      className="field"
                      placeholder="Full name"
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={update}
                      className="field"
                      placeholder="you@company.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-topic" className="field-label">
                    What is this about?
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={update}
                    className="field appearance-none bg-[#0d121a]"
                  >
                    {TOPICS.map((topic) => (
                      <option key={topic} value={topic} className="bg-[#0d121a]">
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={update}
                    className="field resize-none"
                    placeholder="Tell me a little about the opportunity, team, or question."
                    required
                  />
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-[10px] leading-relaxed text-mute-2">
                    No tracking, no backend storage. This form composes an email from your device.
                  </p>
                  <button type="submit" className="btn btn-primary shrink-0">
                    Send message
                    <Send size={13} />
                  </button>
                </div>

                <div aria-live="polite" className="mt-3 min-h-[18px]">
                  {status === 'error' ? (
                    <p className="text-[11px] text-danger">
                      Please add your name, email, and a short message before sending.
                    </p>
                  ) : null}
                  {status === 'opened' ? (
                    <p className="flex items-start gap-1.5 text-[11px] text-mint">
                      <Check size={12} className="mt-0.5 shrink-0" />
                      Your email app should be open with the message ready. If it did not open,
                      email {SITE.email} directly.
                    </p>
                  ) : null}
                </div>
              </form>
            </div>

            <p className="mt-4 flex items-center gap-2 px-1 text-[10px] text-mute-2">
              <span className="h-1 w-1 rounded-full bg-lime" />
              Prefer a direct note? Email is the fastest way to reach me.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
