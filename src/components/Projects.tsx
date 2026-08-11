
import { motion } from 'framer-motion';
import {
  Code2,
  Sparkles,
  Clock,
  Github,
  ExternalLink,
} from 'lucide-react';

import {
  SectionHeading,
  containerVariants,
  itemVariants,
} from '@/components/ui/Section';

import { Reveal } from '@/components/ui/Reveal';

const projects = [
  {
    icon: Code2,
    title: 'AI JOB PORTAL',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description:
      'An AI-powered job portal that connects job seekers, employers, and administrators through a role-based recruitment platform for posting jobs, applying for opportunities, managing applications, and streamlining the hiring process.',
    github: 'https://github.com/khathijarafida/jobportal',
    available: true,
  },
  {
    icon: Sparkles,
    title: 'FOOD LABEL ANALYZER',
    stack: ['React', 'TypeScript', 'JavaScript'],
    description:
      'A smart food label analyzer that scans food products, evaluates nutritional information, and provides a health score with clear nutrition insights and healthier food recommendations.',
    github: 'https://github.com/khathijarafida/food_label_analyzer',
    available: true,
  },
  {
    icon: Code2,
    title: 'Project Three',
    stack: ['Full Stack', 'SQL'],
    description:
      'An upcoming full-stack application currently under development.',
    available: false,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20">
      <Reveal>
        <SectionHeading
          eyebrow="My Work"
          title="Featured Projects"
          description="A collection of projects I have built and projects currently in development."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 mt-8 max-w-2xl rounded-2xl glass-strong px-6 py-5 text-center"
        >
          <h3 className="text-lg font-bold text-gradient">
            Building my development journey.
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Explore my projects and follow my journey as I continue building
            real-world applications and expanding my technical skills.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl glass transition-all duration-300 hover:shadow-glow hover:border-purple-soft/35"
            >
              {/* Top section */}
              <div className="relative h-32 overflow-hidden bg-purple-gradient">
                <div
                  className="absolute inset-0 opacity-30 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 30% 40%, #fff 0, transparent 40%), radial-gradient(circle at 70% 70%, #fff 0, transparent 35%)',
                  }}
                />

                <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-white/15 blur-2xl" />

                <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm text-white">
                  <project.icon className="h-6 w-6" />
                </div>

                {!project.available && (
                  <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    <Clock className="h-3 w-3" />
                    Coming Soon
                  </span>
                )}

                {project.available && (
                  <span className="absolute right-5 top-5 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    Featured
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="p-6">
                <h4 className="text-lg font-bold text-ink">
                  {project.title}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-purple-soft/15 bg-white/[0.04] px-3 py-1 font-mono text-xs font-medium text-purple-light"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* GitHub button */}
                {project.available && (
                  <div className="mt-5 flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-purple-gradient px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-glow"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-purple-soft/20 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-ink transition-all hover:bg-white/[0.08]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      View
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Reveal>
    </section>
  );
}
