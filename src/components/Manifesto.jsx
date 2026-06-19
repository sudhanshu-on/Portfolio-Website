import { motion } from 'framer-motion'

function Manifesto() {
  return (
    <section className="section-grid manifesto-section" aria-labelledby="manifesto-title">
      <motion.div
        className="manifesto-copy"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <h1 id="manifesto-title">Me, me and meee...</h1>
        <p>
          I can make websites if internet is available and can solve 2 + 2 = 4.
        </p>
        <p>
          Competitive programming guy who can solve 2 out of 4 problems in a contest.
        </p>
        <p>
          Crazy about how big companies make their way out to handle huge traffic and how they manage to keep their services up and running. Hats off!
        </p>
        <p>
          Other pull chicks i pull code. We are not same bro.
        </p>
        <p>
          Want to die without regrets, love to embaress myself like i am doing right now.
        </p>
      </motion.div>
    </section>
  )
}

export default Manifesto
