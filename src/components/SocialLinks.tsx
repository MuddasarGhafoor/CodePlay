const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muddasar-ali-ghafoor",
    icon: "fab fa-linkedin-in",
  },
  {
    label: "GitHub",
    href: "https://github.com/MuddasarGhafoor",
    icon: "fab fa-github",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/muddasaralighafoor/",
    icon: "fab fa-instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61574487827038",
    icon: "fab fa-facebook",
  },
];

/* a footer at the end of every page on small screens,
   a rail fixed to the left edge on large ones (see chrome.css) */
export default function SocialLinks() {
  return (
    <footer className="social-bar">
      <ul className="social-list">
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="social-link"
            >
              <i className={social.icon}></i>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
