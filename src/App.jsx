import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import {
  Terminal,
  Server,
  Database,
  Cloud,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Check,
  Copy,
  Layers,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react'
import {
  profile,
  experience,
  education,
  companyCaseStudies,
  publicProjects,
  skillGroups,
} from './data/portfolioData'

const skillIcons = {
  Languages: Code2,
  Frameworks: Layers,
  'Databases & Storage': Database,
  'Cloud, Auth & DevOps': Cloud,
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const stats = [
  { value: '6+', label: 'Production Systems Shipped' },
  { value: '8.24', label: 'M.Tech CSE CGPA (10th Sem)' },
  { value: '4+', label: 'Backend Stacks (Java · Node · Go · Python)' },
  { value: 'Core SDE', label: 'Promoted from Trainee @ Praskla' },
]

export default function App() {
  const [filter, setFilter] = useState('All')
  const [copied, setCopied] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 })

  const categories = ['All', 'Java / Spring Boot', 'Node.js / AWS']
  const filteredProjects =
    filter === 'All' ? publicProjects : publicProjects.filter((p) => p.category === filter)

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const navLinks = [
    { label: 'Experience', href: '#experience' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-1 origin-left bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500"
      />

      {/* Soft ambient background accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-emerald-100/50 blur-3xl" />
        <div className="absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-sky-100/50 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a
            href="#"
            className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-slate-900"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-600">
              <Terminal className="h-4 w-4" />
            </span>
            <span>sasiganesan.dev</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-emerald-600"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-xs transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-200 bg-white px-4 py-4 md:hidden"
            >
              <div className="flex flex-col gap-3 text-sm font-medium">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 text-slate-700 hover:text-emerald-600"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="py-12 sm:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="lg:col-span-6"
            >
              <motion.div
                variants={fadeUp}
                custom={0}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Software Development Engineer — Backend @ Praskla Technology
              </motion.div>

              <motion.h1
                variants={fadeUp}
                custom={0.08}
                className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                {profile.name}
              </motion.h1>

              <motion.p
                variants={fadeUp}
                custom={0.14}
                className="mt-3 font-mono text-sm font-medium text-emerald-600 sm:text-base"
              >
                Java (Spring Boot) · Node.js / TypeScript (NestJS, AWS Lambda) · Go · PostgreSQL &amp; DynamoDB
              </motion.p>

              <motion.p
                variants={fadeUp}
                custom={0.2}
                className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
              >
                {profile.summary}
              </motion.p>

              <motion.div
                variants={fadeUp}
                custom={0.26}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#case-studies"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  <Server className="h-4 w-4" />
                  Explore Architecture &amp; Projects
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:-translate-y-0.5 hover:bg-emerald-100/70"
                >
                  <Mail className="h-4 w-4" />
                  Hire / Contact
                </a>
              </motion.div>
            </motion.div>

            {/* Big Transparent PNG Cutout */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center lg:col-span-6 lg:justify-end"
            >
              <div className="relative flex w-full max-w-[940px] items-end justify-center">
                {/* Soft subtle radial glow behind cutout */}
                <div className="pointer-events-none absolute inset-x-6 bottom-0 top-10 rounded-full bg-gradient-to-tr from-emerald-100/70 via-teal-50/50 to-sky-100/70 blur-3xl" />

                <motion.img
                  src="/sasiganesan.png"
                  alt="Sasiganesan S — Backend Software Development Engineer"
                  whileHover={{ scale: 1.03, y: -4 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 97.5%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 97.5%, transparent 100%)',
                  }}
                  className="relative z-10 w-full object-contain drop-shadow-[0_24px_36px_rgba(15,23,42,0.16)]"
                />
              </div>
            </motion.div>
          </div>

          {/* Animated Metrics Strip */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:grid-cols-4 sm:p-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                custom={i * 0.06}
                className="text-center sm:text-left"
              >
                <div className="font-mono text-2xl font-bold text-slate-900 sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="border-t border-slate-200 py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-10 flex items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Briefcase className="h-5 w-5" />
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Experience &amp; Education
            </h2>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md lg:col-span-2"
            >
              {experience.map((exp) => (
                <div key={exp.company}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-lg font-bold text-slate-900 hover:text-emerald-600"
                      >
                        {exp.company}
                        <ExternalLink className="h-4 w-4 text-slate-400" />
                      </a>
                      <p className="text-sm font-semibold text-emerald-600">{exp.role}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{exp.subRole}</p>
                    </div>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-medium text-emerald-700">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={0.1}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm transition hover:shadow-md"
            >
              <div>
                <div className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </div>
                <h3 className="text-base font-bold text-slate-900">{education.institution}</h3>
                <p className="mt-1 text-sm text-slate-600">{education.degree}</p>
                <p className="mt-2 font-mono text-xs text-slate-500">{education.period}</p>
                <div className="mt-4 inline-block rounded-lg border border-emerald-200 bg-white px-3 py-1.5 font-mono text-xs font-bold text-emerald-700 shadow-2xs">
                  CGPA: {education.cgpa}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">
                Officially listed as Software Development Engineer on{' '}
                <a
                  href={profile.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-emerald-600 underline underline-offset-4 hover:text-emerald-700"
                >
                  prasklatechnology.com/en/about
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Company Case Studies */}
        <section id="case-studies" className="border-t border-slate-200 py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-10"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Production Case Studies (Praskla Technology)
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              Architecture &amp; backend engineering highlights from private production repositories.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid gap-6 lg:grid-cols-3"
          >
            {companyCaseStudies.map((study, idx) => (
              <motion.article
                key={study.title}
                variants={fadeUp}
                custom={idx * 0.08}
                whileHover={{ y: -5 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-200/70"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700">
                      {study.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{study.title}</h3>
                  <p className="text-xs font-semibold text-emerald-600">{study.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{study.summary}</p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-500">
                    {study.architecture.map((point, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        {/* Public Backend Projects */}
        <section id="projects" className="border-t border-slate-200 py-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Server className="h-5 w-5" />
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Open-Source &amp; Backend Projects
                </h2>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                Public repositories on GitHub showcasing Java/Spring Boot, NestJS, and AWS Serverless.
              </p>
            </motion.div>

            <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    filter === cat ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter === cat && (
                    <motion.span
                      layoutId="activeFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-slate-900"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  layout
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -5 }}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{project.title}</h3>
                        <p className="text-xs font-semibold text-emerald-600">{project.subtitle}</p>
                      </div>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Repo
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.summary}</p>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-500">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-slate-200 py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-10 flex items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Code2 className="h-5 w-5" />
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Tools &amp; Technologies
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {skillGroups.map((group, idx) => {
              const Icon = skillIcons[group.title] || Code2
              return (
                <motion.div
                  key={group.title}
                  variants={fadeUp}
                  custom={idx * 0.06}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:border-emerald-300 hover:shadow-lg"
                >
                  <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Icon className="h-4 w-4 text-emerald-600" />
                    {group.title}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-200 py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 p-8 shadow-sm sm:p-10"
          >
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Let&apos;s Build Reliable Backend Systems
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Open to Backend Software Development Engineer roles. Feel free to reach out via
                  email, phone, or GitHub.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                    {profile.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-emerald-600" />
                    {profile.phone}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 md:justify-end">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Email Copied!' : profile.email}
                </button>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50/50 py-6 text-center font-mono text-xs text-slate-500">
        © {new Date().getFullYear()} Sasiganesan S · Built with React, Tailwind CSS &amp; Framer Motion
      </footer>
    </div>
  )
}
