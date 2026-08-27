function Footer() {
  return (
    <footer className="section-grid contact-section">
      <div className="contact-footer">
        <p className="footer-log">commit: let's_build_something</p>
        <nav className="contact-links" aria-label="Contact links">
          <a href="mailto:sudhanshubagde1234@gmail.com">email</a>
          <a href="https://github.com/sudhanshu-on" target="_blank" rel="noreferrer">
            github
          </a>
          <a href="https://www.linkedin.com/in/sudhanshu-on" target="_blank" rel="noreferrer">
            linkedin
          </a>
        </nav>
        <p className="availability">
          <span className="status-dot" aria-hidden="true" />
          Paid ? "Available for work" : "Free Lunch and Coffee"
        </p>
      </div>
    </footer>
  )
}

export default Footer
