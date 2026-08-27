import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import ProjectVisual from './ProjectVisual'

function ProjectSection({ project }) {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { amount: 0.42, once: true })

  return (
    <section className="section-grid project-section" ref={sectionRef}>
      <div className="project-inner">
        <motion.div
          className="project-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <p className="project-kicker">{project.sequence} project</p>
          <h2 className="project-title">{project.title}</h2>
          <p className="project-description">{project.description}</p>
          <ul className="tag-list" aria-label={`${project.title} tech stack`}>
            {project.stack.map((item) => (
              <li className="tag" key={item}>
                {item}
              </li>
            ))}
          </ul>
          <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
            view_repository
          </a>
        </motion.div>
        <ProjectVisual type={project.visual} active={inView} />
      </div>
    </section>
  )
}

export default ProjectSection
