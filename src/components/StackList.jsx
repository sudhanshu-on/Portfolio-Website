import { motion } from 'framer-motion'

const groups = [
  ['Languages', 'JavaScript, TypeScript, Python, C++, Java, SQL'],
  ['Frontend', 'React, Vite, HTML5, CSS3, 3D (three.js basics)'],
  ['Backend', 'Flask, Express, Node.js, REST APIs'],
  ['Database', 'PostgreSQL, MongoDB, Cassandra, Neo4j, Schema Design'],
  ['Tools', 'Git, Razorpay, Cloudinary, Linux, Docker, AWS (S3, EC2)'],
]

function StackList() {
  return (
    <section className="section-grid stack-section" aria-labelledby="stack-title">
      <motion.div
        className="terminal-printout"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <p className="stack-command" id="stack-title">
          $ cat skills.txt
        </p>
        <dl className="stack-list">
          {groups.map(([category, values]) => (
            <div className="stack-row" key={category}>
              <dt className="stack-category">{category}</dt>
              <dd className="stack-values">{values}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  )
}

export default StackList
