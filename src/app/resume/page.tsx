'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Download, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { personalInfo, experienceData, educationData, awardData } from '@/data/personalData';
import { projectsData } from '@/data/projectsData';

type ResumeType = 'va' | 'engineering';

const resumeOptions: Record<ResumeType, {
  label: string;
  title: string;
  fileName: string;
  url: string;
}> = {
  va: {
    label: 'Virtual Assistant',
    title: 'Graphic Design & Remote Support',
    fileName: personalInfo.resumeFileName,
    url: personalInfo.resumeUrl,
  },
  engineering: {
    label: 'Computer Engineer',
    title: 'Computer Engineering & Systems',
    fileName: 'Jhosua_Carl_Camacho_Computer_Engineering_Resume.pdf',
    url: '/documents/Jhosua_Carl_Camacho_Computer_Engineering_Resume.pdf',
  },
};

const vaExperienceIds = ['school-publications', 'xaviery-computer'];
const engineeringExperienceIds = ['ligaya-tech', 'xaviery-computer'];

const vaProjects = [
  {
    id: 'editorial-layout-portfolio',
    label: 'Portfolio',
    description: 'Selected school publication and editorial-layout work from 2017–2020.',
  },
  {
    id: 'hydro-flask-social-content',
    label: 'Social content sample',
    description: 'Brand-check exercise and two social graphic concepts; not commissioned, approved, or published by Hydro Flask.',
  },
  {
    id: 'ember-property-management',
    label: 'Remote Ready training simulation',
    description: '50 simulated guest scenarios covering listing research, guest messages, prioritization, and escalation.',
  },
  {
    id: 'ember-email-customer-support',
    label: 'Remote Ready training simulation',
    description: '50 simulated email-support tickets covering customer replies, order research, internal notes, and escalation.',
  },
];

const engineeringProjects = [
  {
    id: 'anailytics',
    label: 'Computer Engineering Thesis',
    description: 'Biomedical screening prototype integrating Raspberry Pi 5, camera and lighting control, embedded firmware, Python/Kivy interface, and an EfficientNetB0 image-classification workflow.',
  },
  {
    id: 'navguino-rover',
    label: 'Robotics & Embedded Systems',
    description: 'Built and integrated an Arduino Uno 4WD rover with ultrasonic sensing, servo scanning, motor control, and autonomous obstacle-avoidance behavior.',
  },
  {
    id: 'arduino-gas-leak',
    label: 'Embedded Control System',
    description: 'Integrated MQ-2 sensing, Arduino control, alarms, LCD telemetry, and relay-driven solenoid shutoff with a manual reset.',
  },
  {
    id: 'lts-systems',
    label: 'Web & Systems Development',
    description: 'Contributed to client-focused web systems, management portals, database solutions, and technical deployments.',
  },
];

const vaSkills = [
  {
    category: 'Graphic Design',
    skills: 'Adobe InDesign, Adobe Photoshop, Canva, editorial layout, typography, visual hierarchy, print-ready design',
  },
  {
    category: 'Social Media Content',
    skills: 'Social post concepts, product promotion, lifestyle-led content, brand research, Adobe Premiere Pro',
  },
  {
    category: 'Remote Assistance',
    skills: 'Guest messaging, listing research, email support, ticket triage, documentation, escalation',
  },
];

const engineeringSkills = [
  {
    category: 'Embedded & Hardware',
    skills: 'Arduino, Raspberry Pi, C/C++, sensor interfacing, PWM control, circuit prototyping, PCB design, hardware diagnostics',
  },
  {
    category: 'Software & Computer Vision',
    skills: 'Python, OpenCV, TensorFlow/Keras, JavaScript/TypeScript, PHP, HTML/CSS, Flask, REST APIs',
  },
  {
    category: 'Systems & Tools',
    skills: 'MySQL/MariaDB, SQLite, Linux, Git, system integration, troubleshooting, technical documentation',
  },
];

function ResumeSection({ type }: { type: ResumeType }) {
  const isEngineering = type === 'engineering';
  const experienceIds = isEngineering ? engineeringExperienceIds : vaExperienceIds;
  const projects = isEngineering ? engineeringProjects : vaProjects;
  const skills = isEngineering ? engineeringSkills : vaSkills;
  const experiences = experienceIds
    .map((id) => experienceData.find((experience) => experience.id === id))
    .filter((experience) => experience !== undefined);

  return (
    <>
      <section className="resume-section">
        <h3 className="resume-heading">Professional Summary</h3>
        <p className="text-sm leading-relaxed text-[var(--text-body)]">
          {isEngineering
            ? 'Computer Engineering graduate with hands-on experience in embedded systems, hardware-software integration, robotics, computer vision, and web application development. Contributed to client systems at Ligaya Technology Solutions and completed a computer systems support internship. Interested in practical engineering work that connects reliable hardware, software, and user needs.'
            : 'Graphic designer with three years of school publication layout experience, creating newspaper pages and collaborative desktop-publishing layouts. Skilled in Adobe InDesign, Photoshop, Canva, typography, and visual hierarchy. Builds on this design foundation with social-content samples and Ember Academy Remote Ready training in guest messaging and customer email support. Brings additional hands-on experience assisting customers with computer troubleshooting.'}
        </p>
      </section>

      <section className="resume-section">
        <h3 className="resume-heading">Core Skills</h3>
        <div className="space-y-2">
          {skills.map((group) => (
            <p key={group.category} className="text-sm leading-relaxed text-[var(--text-body)]">
              <strong className="text-[var(--text-heading)]">{group.category}:</strong>{' '}
              {group.skills}
            </p>
          ))}
        </div>
      </section>

      <section className="resume-section">
        <h3 className="resume-heading">Relevant Experience</h3>
        <div className="space-y-4">
          {experiences.map((experience) => (
            <div key={experience.id} className="resume-item">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4">
                <h4 className="text-sm font-bold">
                  {experience.role} · {experience.organization}
                </h4>
                <span className="shrink-0 text-xs text-[var(--text-muted)]">
                  {experience.timeframe}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-body)]">
                {experience.id === 'school-publications'
                  ? 'Designed school newspaper pages and publication spreads, collaborating with writers, photographers, and advisers. Served three years as layout editor and contributed to collaborative desktop-publishing work that reached regional-qualifier level.'
                  : experience.id === 'xaviery-computer'
                    ? 'Supported walk-in customers with computer troubleshooting, hardware diagnostics, software setup, and basic network configuration during a computer engineering internship.'
                    : 'Developed and integrated client-focused web applications, management portals, and database systems. Contributed to hardware-software projects, troubleshooting, and deployment preparation.'}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section">
        <h3 className="resume-heading">
          {isEngineering ? 'Selected Engineering Projects' : 'Selected Portfolio & Training'}
        </h3>
        <div className="space-y-3">
          {projects.map((item) => {
            const project = projectsData.find((entry) => entry.id === item.id);
            if (!project) return null;

            return (
              <div key={project.id} className="resume-item">
                <h4 className="text-sm font-bold">
                  <Link href={`/projects/${project.slug}`} className="resume-project-link">
                    {project.title}
                  </Link>
                  <span className="ml-2 text-xs font-medium text-[var(--text-muted)]">
                    {item.label}
                  </span>
                </h4>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-body)]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="resume-section">
        <h3 className="resume-heading">Education</h3>
        {educationData.slice(0, 1).map((education) => (
          <div key={education.institution} className="resume-item">
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4">
              <h4 className="text-sm font-bold">{education.degree}</h4>
              <span className="shrink-0 text-xs text-[var(--text-muted)]">
                {education.timeframe}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[var(--text-body)]">{education.institution}</p>
            <p className="mt-1 text-xs text-[var(--text-body)]">
              Four-time Director’s Lister
            </p>
            {isEngineering && education.thesisTitle && (
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-body)]">
                <strong>Thesis:</strong> {education.thesisTitle}
              </p>
            )}
          </div>
        ))}
      </section>

      {isEngineering && awardData[0] && (
        <section className="resume-section">
          <h3 className="resume-heading">Award</h3>
          <p className="text-sm leading-relaxed text-[var(--text-body)]">
            <strong>{awardData[0].title}</strong>, {awardData[0].event} ({awardData[0].year})
          </p>
        </section>
      )}
    </>
  );
}

export default function ResumePage() {
  const [activeResume, setActiveResume] = useState<ResumeType>('va');
  const resume = resumeOptions[activeResume];
  const headline = activeResume === 'engineering'
    ? 'COMPUTER ENGINEERING | EMBEDDED SYSTEMS | SOFTWARE & SYSTEMS'
    : 'GRAPHIC DESIGN | SOCIAL MEDIA CONTENT | EDITORIAL LAYOUT';
  const supportingLine = activeResume === 'engineering'
    ? 'Hardware-software integration, robotics, computer vision, and web systems'
    : 'Remote-ready support training in property management and customer email support';

  const handlePrint = () => window.print();

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="no-print mb-6 border-b border-[var(--border-main)] pb-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-violet)]">
              Choose a resume
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--text-heading)] sm:text-3xl">
              {resume.title}
            </h1>
            <p className="mt-1 text-sm text-[var(--text-body)]">
              Select the version that best fits the role, then preview, print, or download it.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-main)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-semibold text-[var(--text-heading)]"
            >
              <Printer className="h-4 w-4" />
              Print
            </button>
            <a
              href={resume.url}
              download={resume.fileName}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-rose-500 px-4 py-2.5 text-sm font-bold text-white"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label="Resume type">
          {(['va', 'engineering'] as const).map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={activeResume === type}
              onClick={() => setActiveResume(type)}
              className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                activeResume === type
                  ? 'border-[var(--accent-violet)] bg-[var(--badge-bg)] text-[var(--text-heading)]'
                  : 'border-[var(--border-main)] bg-[var(--bg-card)] text-[var(--text-body)] hover:border-[var(--accent-violet)]'
              }`}
            >
              <span className="block text-sm font-bold">{resumeOptions[type].label}</span>
              <span className="mt-0.5 block text-xs">
                {type === 'va'
                  ? 'Graphic design, social content, property management & customer support'
                  : 'Embedded systems, software development, robotics & technical support'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <article
        data-resume-document
        className="resume-document space-y-6 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] p-6 text-[var(--text-heading)] shadow-xl sm:p-10"
      >
        <header className="border-b border-[var(--border-main)] pb-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {personalInfo.name}
              </h2>
              <p className="mt-2 text-sm font-bold uppercase tracking-wide text-[var(--accent-violet)]">
                {headline}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{supportingLine}</p>
            </div>
            <address className="not-italic text-xs leading-6 text-[var(--text-body)] sm:text-right">
              <a className="flex items-center gap-2 sm:justify-end" href={`mailto:${personalInfo.email}`}>
                <Mail className="h-3.5 w-3.5 shrink-0" />
                {personalInfo.email}
              </a>
              {personalInfo.phone && (
                <a className="flex items-center gap-2 sm:justify-end" href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}>
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  {personalInfo.phone}
                </a>
              )}
              <p className="flex items-center gap-2 sm:justify-end">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                {personalInfo.location}
              </p>
              <p>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                {' · '}
                <a href={personalInfo.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </p>
            </address>
          </div>
        </header>

        <ResumeSection type={activeResume} />
      </article>
    </main>
  );
}
