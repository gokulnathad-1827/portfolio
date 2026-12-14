import profile from "./assets/profile.jpg"
import resume from "./assets/resume.pdf"
import {
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaFacebook,
  FaKaggle,
  FaAws,
  FaGraduationCap,
  FaSchool,
  FaAward,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useEffect, useState } from "react"
import "./App.css"

const NAV_LINKS = [
  { id: "home", href: "#home", label: "Home" },
  { id: "about", href: "#about", label: "About" },
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "certifications", href: "#certifications", label: "Certifications" },
  { id: "contact", href: "#contact", label: "Contact" },
]

const PROJECTS = [
  {
    title: "EduPathAI – AI-Powered Student Support Platform",
    description:
      "AI-powered platform predicting student dropout risk (Low, Medium, High) from 16 academic and behavioural features, with FastAPI/Ollama career recommendations, Spring Boot APIs, and Dockerized deployment.",
    techStack: [
      "React.js",
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "Scikit-learn",
      "MySQL",
      "MongoDB",
      "Docker",
    ],
    githubUrl: "https://github.com/gokulnathad-1827/edupath-ai",
  },
  {
    title: "MediTrack – Health Companion App",
    description:
      "Healthcare management app for tracking daily vitals, medications, symptoms, and medical reports, built with Spring Boot REST APIs, MySQL (JPA), and an Android Capacitor build.",
    techStack: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "MySQL",
      "Capacitor",
    ],
    githubUrl: "https://github.com/gokulnathad-1827/meditrack-health-companion",
  },
]

const DIRECT_CONTACT_ITEMS = [
  {
    label: "Email",
    value: "gokulnath.ad.1827@gmail.com",
    href: "mailto:gokulnath.ad.1827@gmail.com",
    icon: FaEnvelope,
  },
  {
    label: "Phone",
    value: "+91 7639499348",
    href: "tel:+917639499348",
    icon: FaPhone,
  },
  {
    label: "WhatsApp",
    value: "+91 7639499348",
    href: "https://wa.me/917639499348",
    external: true,
    icon: FaWhatsapp,
  },
]

const SOCIAL_PROFILES = [
  {
    label: "LinkedIn",
    value: "@gokulnathad1827",
    href: "https://www.linkedin.com/in/gokulnathad1827/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    value: "@gokulnathad-1827",
    href: "https://github.com/gokulnathad-1827/",
    icon: FaGithub,
  },
  {
    label: "Instagram",
    value: "@nath__g__1827",
    href: "https://www.instagram.com/nath__g__1827",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    value: "Gokulnath D",
    href: "https://www.facebook.com/profile.php?id=100091428470236",
    icon: FaFacebook,
  },
  {
    label: "X",
    value: "@GokulnathAD",
    href: "https://x.com/GokulnathAD",
    icon: FaXTwitter,
  },
  {
    label: "Kaggle",
    value: "@gokulnathad",
    href: "https://www.kaggle.com/gokulnathad",
    icon: FaKaggle,
  },
  {
    label: "AWS",
    value: "@gokulnathad",
    href: "https://builder.aws.com/community/@gokulnathad",
    icon: FaAws,
  },
]

const ABOUT_INTRO = [
  "I'm Gokulnath D, a B.Tech student in Artificial Intelligence and Data Science at Karpagam College of Engineering, Coimbatore, with a passion for Full Stack Development and Artificial Intelligence.",
  "I enjoy developing practical applications that combine modern web technologies with intelligent solutions. My technical interests include Java, Spring Boot, React.js, Python, and Artificial Intelligence and Machine Learning.",
  "Beyond technology and development, I'm passionate about organizing technical events and bringing student communities together. I enjoy planning and coordinating initiatives that encourage learning, collaboration, and innovation. My involvement in organizing IEEE SmartAIthon 2K26 has further strengthened my interest in technical event management, teamwork, and community engagement.",
  "I'm always eager to explore new technologies, enhance my problem-solving abilities, and transform innovative ideas into meaningful real-world solutions.",
]

const ABOUT_CARDS = [
  {
    category: "Education",
    title: "B.Tech – Artificial Intelligence and Data Science",
    subtitle: "Karpagam College of Engineering, Coimbatore",
    icon: FaGraduationCap,
  },
  {
    category: "Schooling",
    title: "Sri Venkateswara Matriculation Higher Secondary School",
    subtitle: "Higher Secondary Certificate (HSC)",
    icon: FaSchool,
  },
  {
    category: "Leadership & Responsibilities",
    title: "Treasurer – IEEE KCE Student Branch Computer Society",
    description:
      "Contributing to IEEE student initiatives and technical growth.",
    icon: FaAward,
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState("dark")
  const [activeSection, setActiveSection] = useState("home")
  const themeClass = theme === "light" ? "light-theme" : "dark-theme"
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"))
  }

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollBottom = window.innerHeight + window.scrollY
      const docHeight = document.documentElement.scrollHeight
      if (scrollBottom >= docHeight - 8) {
        setActiveSection("contact")
        return
      }

      const offset = 90
      let current = NAV_LINKS[0].id
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id
        }
      }
      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener("scroll", updateActiveSection, { passive: true })
    return () => window.removeEventListener("scroll", updateActiveSection)
  }, [])

  const handleNavClick = (id) => {
    setActiveSection(id)
    setMenuOpen(false)
  }

  return (
    <div className={`${themeClass} w-full max-w-full min-h-screen overflow-x-clip`}>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full h-[64px] flex justify-between items-center px-[16px] sm:px-[20px] md:px-[32px] lg:px-[48px] backdrop-blur-md">

        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="text-[clamp(18px,2.2vw,24px)] font-bold text-green-400 leading-none whitespace-nowrap shrink-0"
        >
          GOKULNATH D
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center lg:gap-[22px] xl:gap-[32px]">

          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.href} className="flex items-center">
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-[clamp(14px,1.05vw,15px)] font-medium leading-none whitespace-nowrap transition-colors pb-1 ${
                    isActive
                      ? "text-green-400 border-b-2 border-green-400"
                      : "text-gray-300 hover-glow"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}

          {/* Theme Button */}
          <li className="flex items-center">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-[40px] h-[40px] inline-flex items-center justify-center rounded-full border border-green-400/30 text-base hover:bg-green-400 hover:text-black transition shrink-0"
            >
              {theme === "light" ? "☀️" : "🌙"}
            </button>
          </li>

        </ul>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 lg:hidden">

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="w-[40px] h-[40px] inline-flex items-center justify-center rounded-full border border-green-400/30 text-base hover:bg-green-400 hover:text-black transition shrink-0"
          >
            {theme === "light" ? "☀️" : "🌙"}
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="w-[40px] h-[40px] inline-flex items-center justify-center text-2xl text-green-400 hover-glow"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-[64px] left-0 w-full max-h-[calc(100svh-64px)] overflow-y-auto bg-black flex flex-col items-center gap-5 py-6 lg:hidden border-b border-green-400/20 shadow-lg">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-[clamp(15px,4vw,17px)] font-medium transition-colors ${
                    isActive ? "text-green-400" : "text-gray-300 hover-glow"
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </div>
        )}

      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative scroll-mt-[64px] h-auto flex flex-col items-center justify-center text-center min-h-[calc(100svh-64px)] overflow-x-clip px-[20px] md:px-[32px] lg:px-[48px] py-[20px] md:py-[28px] lg:py-[32px]"
      >

        {/* Glow Effect */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center">
          <div className="w-72 h-72 md:w-80 md:h-80 bg-green-500 rounded-full blur-[120px] opacity-20"></div>
        </div>

        <div className="z-10 max-w-[1280px] mx-auto w-full flex flex-col items-center">

          {/* Profile Image */}
          <img
            src={profile}
            alt="Profile"
            className="mt-2 p-1.5 aspect-square shrink-0 w-[min(170px,24svh)] h-[min(170px,24svh)] md:w-[min(230px,28svh)] md:h-[min(230px,28svh)] lg:w-[min(290px,30svh)] lg:h-[min(290px,30svh)] rounded-full object-cover border-4 border-green-400 shadow-[0_0_25px_rgba(74,222,128,0.5)] hover:shadow-[0_0_40px_rgba(74,222,128,0.8)] transition-all duration-500 float-animation mb-4 md:mb-6"
          />

          <h2 className="text-[clamp(20px,min(2.2vw,3.4svh),28px)] font-semibold mb-3 md:mb-4 leading-[1.25] max-w-full">
            Hi, I'm <br />
            <span className="text-green-400 text-[clamp(28px,min(5vw,6.8svh),72px)] font-extrabold leading-[1.12] block mt-1">
              Gokulnath D
            </span>
          </h2>

          <p className="text-gray-300 text-[clamp(14px,min(1.15vw,2.2svh),16px)] font-normal w-full max-w-[760px] leading-[1.7]">
            Full Stack Developer & AI Enthusiast passionate about
            building modern web applications and intelligent solutions.
          </p>

          {/* Button */}
          <div className="flex justify-center mt-5 md:mt-6 w-full">
            <a
              href={resume}
              download
              className="inline-flex w-full max-w-[260px] sm:w-auto items-center justify-center gap-2 rounded-full border border-green-400 px-6 py-2.5 text-[clamp(13px,1.05vw,15px)] font-semibold text-green-400 transition-all duration-300 hover:bg-green-400 hover:text-black hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(74,222,128,0.5)]"
            >
              Download Resume
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-5 md:mt-7">

            <a
              href="https://github.com/gokulnathad-1827"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-3xl md:text-4xl text-gray-300 hover-glow"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/gokulnathad1827"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-3xl md:text-4xl text-gray-300 hover-glow"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-[64px] h-auto min-h-[calc(100svh-64px)] px-[20px] md:px-[32px] lg:px-[48px] pt-[16px] pb-[28px] md:pt-[20px] md:pb-[36px] bg-black">

        <div className="max-w-[1280px] mx-auto w-full">

          <h2 className="text-[clamp(26px,3.2vw,44px)] font-bold leading-[1.2] text-center mb-4 md:mb-5 text-green-400">
            About Me
          </h2>

          {/* Two-Column Overview: Intro + Event Organizing (Left) & Education/Schooling/Leadership Cards (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-stretch">

            {/* Left Column: Who I Am Introduction Card */}
            <div className="lg:col-span-7 flex min-w-0">

              <div className="bg-[#111] p-5 sm:p-6 md:p-7 rounded-3xl border border-green-400/20 hover:border-green-400 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300 w-full flex flex-col">
                <h3 className="text-green-400 text-[clamp(18px,1.6vw,22px)] font-semibold leading-[1.3] mb-3.5">
                  Who I Am
                </h3>

                <div className="space-y-3.5">
                  {ABOUT_INTRO.map((paragraph, index) => (
                    <p
                      key={index}
                      className={`${index === 0 ? "text-gray-200" : "text-gray-400"} text-[clamp(14px,1.1vw,16px)] font-normal leading-[1.7]`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Separate Cards for Education, Schooling & Leadership */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3.5 md:gap-4 min-w-0">

              {ABOUT_CARDS.map((card) => {
                const Icon = card.icon
                return (
                  <div
                    key={card.category}
                    className="bg-[#111] p-4 sm:p-5 rounded-3xl border border-green-400/20 hover:border-green-400 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300 flex-1 flex flex-col justify-center"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-xl bg-green-400/10 text-green-400 flex items-center justify-center text-lg shrink-0 mt-0.5">
                        <Icon />
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-green-400 text-[clamp(12px,0.95vw,13px)] font-medium uppercase tracking-wide">
                          {card.category}
                        </p>

                        <h3 className="text-gray-200 text-[clamp(16px,1.4vw,19px)] font-semibold leading-[1.35] mt-1">
                          {card.title}
                        </h3>

                        {card.subtitle && (
                          <p className="text-gray-400 text-[clamp(14px,1.1vw,15px)] font-normal leading-[1.6] mt-1">
                            {card.subtitle}
                          </p>
                        )}

                        {card.description && (
                          <p className="text-gray-400 text-[clamp(14px,1.1vw,15px)] font-normal leading-[1.65] mt-2">
                            {card.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}

            </div>

          </div>

        </div>

      </section>

      {/* Skills Section */}
      <section id="skills" className="scroll-mt-[64px] h-auto min-h-[calc(100svh-64px)] px-[20px] md:px-[32px] lg:px-[48px] pt-[24px] pb-[32px] md:pt-[28px] md:pb-[40px] bg-black">
        <div className="max-w-[1280px] mx-auto w-full">

          <h2 className="text-[clamp(26px,3.2vw,44px)] font-bold leading-[1.2] text-center text-green-400 mb-4 md:mb-6">
            Technical Skills
          </h2>

          <div className="bg-[#111] border border-green-400/20 rounded-3xl p-5 md:p-6 lg:p-7 shadow-lg hover:border-green-400 hover:-translate-y-1 hover:shadow-green-500/20 transition duration-300">

            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">

              <div className="min-w-0">
                <h3 className="text-[clamp(18px,1.6vw,22px)] font-semibold leading-[1.3] text-green-400 mb-2.5">
                  🎨 Frontend
                </h3>
                <ul className="space-y-1 text-[clamp(14px,1.1vw,16px)] font-normal leading-[1.7] text-gray-300">
                  <li>❖ HTML</li>
                  <li>❖ CSS</li>
                  <li>❖ JavaScript</li>
                  <li>❖ React.js</li>
                  <li>❖ Tailwind CSS</li>
                </ul>
              </div>

              <div className="min-w-0">
                <h3 className="text-[clamp(18px,1.6vw,22px)] font-semibold leading-[1.3] text-green-400 mb-2.5">
                  ⚙️ Backend & Database
                </h3>
                <ul className="space-y-1 text-[clamp(14px,1.1vw,16px)] font-normal leading-[1.7] text-gray-300">
                  <li>❖ Node.js</li>
                  <li>❖ MongoDB</li>
                  <li>❖ MySQL</li>
                </ul>
              </div>

              <div className="min-w-0">
                <h3 className="text-[clamp(18px,1.6vw,22px)] font-semibold leading-[1.3] text-green-400 mb-2.5">
                  🛠️ Tools & Technologies
                </h3>
                <ul className="space-y-1 text-[clamp(14px,1.1vw,16px)] font-normal leading-[1.7] text-gray-300">
                  <li>❖ Git</li>
                  <li>❖ GitHub</li>
                  <li>❖ n8n Automation</li>
                </ul>
              </div>

              <div className="min-w-0">
                <h3 className="text-[clamp(18px,1.6vw,22px)] font-semibold leading-[1.3] text-green-400 mb-2.5">
                  💻 Programming Languages
                </h3>
                <ul className="space-y-1 text-[clamp(14px,1.1vw,16px)] font-normal leading-[1.7] text-gray-300">
                  <li>❖ Java</li>
                  <li>❖ Python</li>
                  <li>❖ JavaScript</li>
                </ul>
              </div>

            </div>

            <div className="mt-5 border-t border-green-400/20 pt-4">
              <h3 className="text-[clamp(18px,1.6vw,22px)] font-semibold leading-[1.3] text-green-400 mb-2">
                🤝 Soft Skills
              </h3>
              <ul className="flex flex-wrap gap-x-8 gap-y-1 text-[clamp(14px,1.1vw,16px)] font-normal leading-[1.7] text-gray-300">
                <li>❖ Problem Solving</li>
                <li>❖ Team Collaboration</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="scroll-mt-[64px] h-auto min-h-[calc(100svh-64px)] px-[20px] md:px-[32px] lg:px-[48px] pt-[24px] pb-[32px] md:pt-[28px] md:pb-[40px] bg-black">

        <div className="max-w-[1280px] mx-auto w-full">

          <h2 className="text-[clamp(26px,3.2vw,44px)] font-bold leading-[1.2] text-center mb-4 md:mb-6 text-green-400">
            My Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="min-w-0 bg-black rounded-3xl border border-green-400/20 hover:border-green-400 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300 flex flex-col"
              >

                <div className="p-6 md:p-7 flex flex-col flex-1">

                  <h3 className="text-[clamp(18px,1.6vw,22px)] font-semibold leading-[1.3] mb-2.5 text-green-400">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 text-[clamp(14px,1.1vw,16px)] font-normal leading-[1.7]">
                    {project.description}
                  </p>

                  <div className="flex gap-2 mt-4 flex-wrap">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-green-400/10 text-green-400 px-3 py-1.5 rounded-xl text-[clamp(12px,0.95vw,13px)] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-5 flex gap-3 flex-wrap">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-green-400/30 px-5 py-2 text-[clamp(13px,1.05vw,15px)] font-semibold text-gray-400 hover:bg-green-400 hover:text-black hover:border-green-400 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300"
                    >
                      <FaGithub className="text-base shrink-0" />
                      <span>GitHub</span>
                    </a>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Certifications Section */}
      <section id="certifications" className="scroll-mt-[64px] h-auto min-h-[calc(100svh-64px)] px-[20px] md:px-[32px] lg:px-[48px] pt-[24px] pb-[32px] md:pt-[28px] md:pb-[40px] bg-black">
        <div className="w-full max-w-[1440px] mx-auto">

          <h2 className="text-[clamp(26px,3.2vw,44px)] font-bold leading-[1.2] text-center mb-4 md:mb-6 text-green-400">
            Certifications
          </h2>

          <div className="bg-[#111] border border-green-400/20 rounded-3xl p-[16px] md:p-[22px] lg:p-[26px] shadow-lg hover:border-green-400 hover:-translate-y-1 hover:shadow-green-500/20 transition duration-300">

            {/* Certification 1 */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 py-2.5 md:py-3 border-b border-green-400/10">
              <div className="min-w-0">
                <h3 className="text-green-400 font-semibold text-[clamp(16px,1.5vw,22px)] leading-[1.3]">
                  Internet of Things
                </h3>
                <p className="text-gray-300 text-[clamp(12px,0.95vw,13px)] font-medium mt-0.5">
                  NPTEL (IIT Kharagpur)
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
                <span className="text-gray-400 text-[clamp(12px,0.95vw,13px)] font-medium whitespace-nowrap">
                  Jan – Apr 2026
                </span>

                <a
                  href="https://drive.google.com/file/d/18flX9X44qix_uotVy77PPlCgF9ZanFeG/view?usp=drive_link"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-green-400/30 px-4 py-1.5 text-[clamp(13px,1.05vw,15px)] font-semibold text-gray-400 hover:bg-green-400 hover:text-black hover:border-green-400 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300"
                >
                  View
                </a>
              </div>
            </div>

            {/* Certification 2 */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 py-2.5 md:py-3 border-b border-green-400/10">
              <div className="min-w-0">
                <h3 className="text-green-400 font-semibold text-[clamp(16px,1.5vw,22px)] leading-[1.3]">
                  AI & Machine Learning
                </h3>
                <p className="text-gray-300 text-[clamp(12px,0.95vw,13px)] font-medium mt-0.5">
                  Remark Skill Education & Pragyan, NIT Trichy
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
                <span className="text-gray-400 text-[clamp(12px,0.95vw,13px)] font-medium whitespace-nowrap">
                  Feb 2026
                </span>

                <a
                  href="https://drive.google.com/file/d/1baw0DHLCwynIopi-v6bA89azz67RJID7/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-green-400/30 px-4 py-1.5 text-[clamp(13px,1.05vw,15px)] font-semibold text-gray-400 hover:bg-green-400 hover:text-black hover:border-green-400 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300"
                >
                  View
                </a>
              </div>
            </div>

            {/* Certification 3 */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 py-2.5 md:py-3 border-b border-green-400/10">
              <div className="min-w-0">
                <h3 className="text-green-400 font-semibold text-[clamp(16px,1.5vw,22px)] leading-[1.3]">
                  n8n Automation
                </h3>
                <p className="text-gray-300 text-[clamp(12px,0.95vw,13px)] font-medium mt-0.5">
                  LetsUpgrade Edtech Pvt. Ltd.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
                <span className="text-gray-400 text-[clamp(12px,0.95vw,13px)] font-medium whitespace-nowrap">
                  May 2026
                </span>

                <a
                  href="https://drive.google.com/file/d/1iaSuziCub3u2MniPrNLLvax7zoO1Lkqt/view?usp=drive_link"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-green-400/30 px-4 py-1.5 text-[clamp(13px,1.05vw,15px)] font-semibold text-gray-400 hover:bg-green-400 hover:text-black hover:border-green-400 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300"
                >
                  View
                </a>
              </div>
            </div>

            {/* Certification 4 */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 py-2.5 md:py-3 border-b border-green-400/10">
              <div className="min-w-0">
                <h3 className="text-green-400 font-semibold text-[clamp(16px,1.5vw,22px)] leading-[1.3]">
                  Public Speaking
                </h3>
                <p className="text-gray-300 text-[clamp(12px,0.95vw,13px)] font-medium mt-0.5">
                  NPTEL – IIT Roorkee
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
                <span className="text-gray-400 text-[clamp(12px,0.95vw,13px)] font-medium whitespace-nowrap">
                  July – October 2026
                </span>

                <a
                  href="https://drive.google.com/file/d/1FRdrpU4EwJv0Q8W8-y2aK7o3MqL67leX/view?usp=drive_link"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-green-400/30 px-4 py-1.5 text-[clamp(13px,1.05vw,15px)] font-semibold text-gray-400 hover:bg-green-400 hover:text-black hover:border-green-400 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300"
                >
                  View
                </a>
              </div>
            </div>

            {/* Certification 5 */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 py-2.5 md:py-3">
              <div className="min-w-0">
                <h3 className="text-green-400 font-semibold text-[clamp(16px,1.5vw,22px)] leading-[1.3]">
                  VIT Mapathon 2k26
                </h3>
                <p className="text-gray-300 text-[clamp(12px,0.95vw,13px)] font-medium mt-0.5">
                  Vellore Institute of Technology (VIT)
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
                <span className="text-gray-400 text-[clamp(12px,0.95vw,13px)] font-medium whitespace-nowrap">
                  October 2026
                </span>

                <a
                  href="https://drive.google.com/file/d/1unf5INpSt3eX6anONMU9mgq2h46uKt6D/view?usp=drive_link"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-green-400/30 px-4 py-1.5 text-[clamp(13px,1.05vw,15px)] font-semibold text-gray-400 hover:bg-green-400 hover:text-black hover:border-green-400 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300"
                >
                  View
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Research & Publications */}
      <section className="scroll-mt-[64px] h-auto px-[20px] md:px-[32px] lg:px-[48px] py-[28px] md:py-[36px] lg:py-[48px] bg-black">

        <div className="max-w-[1280px] mx-auto w-full">

          <h2 className="text-[clamp(26px,3.2vw,44px)] font-bold leading-[1.2] text-center mb-4 md:mb-6 text-green-400">
            Research & Publications
          </h2>

          <div className="bg-[#111] p-6 md:p-8 rounded-3xl border border-green-400/20 hover:border-green-400 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300">

            <h3 className="text-[clamp(18px,1.6vw,22px)] font-semibold leading-[1.3] text-green-400 mb-3 md:mb-4">
              📘 Deep Learning-Driven Solar Power Forecasting for Smart Grid Optimization
            </h3>

            <p className="text-gray-300 text-[clamp(14px,1.1vw,16px)] font-normal leading-[1.7]">
              Published in IEEE Conference Proceedings, focusing on deep learning
              techniques for renewable energy forecasting and smart grid optimization.
            </p>

            <div className="mt-5 md:mt-6 flex justify-center">
              <a
                href="https://ieeexplore.ieee.org/document/11416716"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-green-400/30 px-5 py-2 text-[clamp(13px,1.05vw,15px)] font-semibold text-gray-400 hover:bg-green-400 hover:text-black hover:border-green-400 hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-green-500/20 transition duration-300"
              >
                View Publication
              </a>
            </div>

          </div>

        </div>

      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-[64px] h-auto min-h-[calc(100svh-180px)] flex flex-col justify-center px-[20px] md:px-[32px] lg:px-[48px] pt-[24px] pb-[28px] md:pt-[32px] md:pb-[36px] bg-[#0a0a0a]">
        <div className="max-w-[1280px] mx-auto w-full text-center">

          <h2 className="text-[clamp(26px,3.2vw,44px)] font-bold leading-[1.2] mb-2 md:mb-3 text-green-400">
            Contact Me
          </h2>

          <p className="max-w-2xl mx-auto text-[clamp(14px,1.1vw,16px)] font-normal text-gray-300 leading-[1.7] mb-5 md:mb-7">
            Feel free to connect with me for collaborations, projects, or internship opportunities.
          </p>

          <div className="max-w-5xl mx-auto bg-[#111] border border-green-400/20 rounded-3xl p-4 sm:p-6 md:p-7 shadow-lg hover:border-green-400 transition duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 text-left">
              {DIRECT_CONTACT_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="group flex items-center gap-3.5 rounded-2xl border border-green-400/20 bg-black/40 px-4 py-3 hover:border-green-400 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/15 transition duration-300 min-w-0"
                  >
                    <span className="w-10 h-10 rounded-xl bg-green-400/10 text-green-400 flex items-center justify-center text-lg shrink-0 group-hover:bg-green-400 group-hover:text-black transition duration-300">
                      <Icon />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-[clamp(12px,0.95vw,13px)] font-medium text-gray-400 leading-tight">
                        {item.label}
                      </p>
                      <p className="text-[clamp(13px,1.05vw,15px)] font-semibold text-gray-200 mt-0.5 break-all md:truncate">
                        {item.value}
                      </p>
                    </div>
                  </a>
                )
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-green-400/15 flex flex-wrap justify-center gap-3 text-left">
              {SOCIAL_PROFILES.map((profileItem) => {
                const Icon = profileItem.icon
                return (
                  <a
                    key={profileItem.label}
                    href={profileItem.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-green-400/20 bg-black/40 px-3.5 py-2.5 w-full min-[380px]:w-[calc(50%-6px)] sm:w-[calc(33.333%-8px)] lg:w-[calc(25%-9px)] hover:border-green-400 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/15 transition duration-300 min-w-0"
                  >
                    <span className="w-9 h-9 rounded-xl bg-green-400/10 text-green-400 flex items-center justify-center text-base shrink-0 group-hover:bg-green-400 group-hover:text-black transition duration-300">
                      <Icon />
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-[clamp(12px,0.95vw,13px)] font-semibold text-gray-200 leading-tight truncate">
                        {profileItem.label}
                      </p>
                      <p className="text-[11px] sm:text-[12px] font-medium text-gray-400 mt-0.5 truncate">
                        {profileItem.value}
                      </p>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-[20px] md:px-[32px] lg:px-[48px] py-4 md:py-5 text-center bg-black">
        <div className="max-w-[1280px] mx-auto w-full">
          <h2 className="text-[clamp(16px,1.3vw,18px)] font-semibold text-green-400">
            Gokulnath D
          </h2>

          <p className="text-gray-400 mt-1 text-[clamp(12px,0.95vw,13px)] font-medium">
            Full Stack Developer & AI Enthusiast
          </p>

          <p className="text-gray-500 mt-1.5 text-[clamp(12px,0.95vw,13px)] font-medium">
            © 2026 Gokulnath D. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default App