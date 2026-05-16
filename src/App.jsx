const profile = {
  name: 'Raffy Dinero',
  role: 'I-Gaming Customer Service Specialist',
  intro:
    "handling customer support for you 24/7. My goal is to keep things running smoothly and ensure you get top-tier service without the wait. If you need assistance with sign-ups, bonuses, or troubleshooting, just drop me a message and I'll be with you in a flash!",
  email: 'raffyjay.dinero@outlook.com',
  location: 'Pasig City, Country'
}

const skills = [
  'React',
  'Tailwind CSS',
  'JavaScript',
  'Responsive Design',
  'UI/UX Basics',
  'Git & GitHub'
]

const projects = [
  {
    title: 'Project One',
    description:
      'A short project description goes here. Explain the problem, your role, and the result.',
    tech: ['React', 'Tailwind'],
    link: '#'
  },
  {
    title: 'Project Two',
    description:
      'Use this card for another featured project. Add a live link or GitHub repository later.',
    tech: ['JavaScript', 'API'],
    link: '#'
  },
  {
    title: 'Project Three',
    description:
      'Highlight a case study, app, website, school project, or freelance work here.',
    tech: ['HTML', 'CSS'],
    link: '#'
  }
]

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-teal-600">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>
    </div>
  )
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-white to-teal-50 text-slate-800">
      <nav className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className="text-lg font-bold text-slate-950">
            {profile.name}
          </a>
          <div className="hidden gap-6 text-sm font-medium text-slate-600 sm:flex">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition hover:text-teal-600"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section id="home" className="relative px-5 py-24 sm:py-32">
        <div className="absolute left-1/2 top-10 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-teal-200/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-floatIn">
            <p className="mb-4 inline-flex rounded-full border border-teal-200 bg-white px-4 py-2 text-sm font-medium text-teal-700 shadow-sm">
              Available for new opportunities
            </p>
            <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Hi, I'm <span className="text-teal-600">{profile.name}</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              {profile.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="rounded-full bg-slate-950 px-7 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-1 hover:bg-teal-600"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-200 bg-white px-7 py-3 text-center text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:text-teal-700"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="animate-floatIn rounded-[2rem] border border-white bg-white/80 p-6 shadow-2xl shadow-slate-200/80 backdrop-blur">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-teal-100 to-slate-100 p-8">
              <div className="mb-8 h-28 w-28 rounded-full bg-white shadow-inner" />
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-700">
                {profile.role}
              </p>
              <h3 className="mt-3 text-2xl font-bold text-slate-950">
                Building thoughtful digital experiences.
              </h3>
              <p className="mt-4 leading-7 text-slate-600">
                Replace this card with a profile photo, personal quote, or quick career summary.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-5 py-20">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-12">
          <SectionHeader
            eyebrow="About Me"
            title="A little background"
            description="Use this section to introduce yourself, your experience, your interests, and the kind of work you enjoy doing."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {['Who I Am', 'What I Do', 'What I Value'].map((title, index) => (
              <article
                key={title}
                className="rounded-3xl bg-slate-50 p-6 transition hover:-translate-y-1 hover:bg-teal-50"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-100 font-bold text-teal-700">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-bold text-slate-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  Add a concise paragraph here. Keep it specific, professional, and easy to scan.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Skills"
            title="Tools and technologies"
            description="Edit this list to match your strongest technical and professional skills."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <div
                key={skill}
                className="rounded-3xl border border-slate-100 bg-white p-6 font-semibold text-slate-800 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-100"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Projects"
            title="Featured work"
            description="Showcase your best projects with short descriptions, technologies used, and links."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-200"
              >
                <div className="mb-6 h-40 rounded-3xl bg-gradient-to-br from-slate-100 to-teal-100 transition group-hover:scale-[1.02]" />
                <h3 className="text-xl font-bold text-slate-950">{project.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="mt-6 inline-flex text-sm font-bold text-teal-700 transition hover:text-slate-950"
                >
                  View project -&gt;
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 py-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-slate-950 p-8 text-center text-white shadow-2xl shadow-slate-300 sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-300">
            Contact
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Let's work together</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Have a project, role, or collaboration in mind? Replace the email below and invite visitors to reach out.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-sm sm:flex-row">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-white px-7 py-3 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-teal-200"
            >
              Email Me
            </a>
            <span className="text-slate-400">{profile.email}</span>
            <span className="hidden text-slate-600 sm:inline">/</span>
            <span className="text-slate-400">{profile.location}</span>
          </div>
        </div>
      </section>

      <footer className="px-5 py-8 text-center text-sm text-slate-500">
        Copyright {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </main>
  )
}

export default App
