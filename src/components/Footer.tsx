/**
 * Global footer with lightweight app and campus context.
 */
function Footer() {
  return (
    <footer className="uncw-footer">
      <div className="app-container uncw-footer-inner">
        {/* Keep the footer copy grouped on the left so the icon can anchor the far right. */}
        <div className="uncw-footer-copy-block">
          <p className="uncw-footer-brand">HawksRFit</p>
          <p className="uncw-footer-copy">
            Fitness planning and rec center tools for UNCW students.
          </p>
          <p className="uncw-footer-meta">UNCW Recreation Center</p>
        </div>

        {/* External repo link lives on the outer edge for a cleaner footer layout. */}
        <a
          href="https://github.com/UNCW-CSC-450/450project-team-3"
          target="_blank"
          rel="noreferrer"
          className="uncw-footer-icon-link"
          aria-label="Open HawksRFit GitHub repository"
          title="Open HawksRFit GitHub repository"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-6 w-6 fill-current"
          >
            <path d="M12 2C6.48 2 2 6.59 2 12.24C2 16.76 4.87 20.59 8.84 21.94C9.34 22.03 9.52 21.72 9.52 21.45C9.52 21.21 9.51 20.42 9.51 19.58C6.73 20.2 6.14 18.22 6.14 18.22C5.68 17.03 5.03 16.72 5.03 16.72C4.12 16.08 5.1 16.1 5.1 16.1C6.1 16.17 6.63 17.15 6.63 17.15C7.52 18.72 8.97 18.27 9.54 18C9.63 17.34 9.89 16.89 10.18 16.63C7.96 16.37 5.62 15.48 5.62 11.5C5.62 10.37 6.01 9.45 6.65 8.73C6.55 8.47 6.2 7.41 6.75 5.98C6.75 5.98 7.59 5.7 9.5 7.04C10.3 6.81 11.15 6.69 12 6.69C12.85 6.69 13.7 6.81 14.5 7.04C16.41 5.7 17.25 5.98 17.25 5.98C17.8 7.41 17.45 8.47 17.35 8.73C17.99 9.45 18.38 10.37 18.38 11.5C18.38 15.49 16.03 16.37 13.81 16.63C14.17 16.96 14.49 17.61 14.49 18.61C14.49 20.04 14.48 21.14 14.48 21.45C14.48 21.72 14.66 22.03 15.17 21.94C19.13 20.59 22 16.76 22 12.24C22 6.59 17.52 2 12 2Z" />
          </svg>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
