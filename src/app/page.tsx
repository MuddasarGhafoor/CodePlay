import Link from "next/link";
import TypingHero from '@/components/TypingHero';


export default function Home() {
  return (
    <div>
      <div className="hero-section">
        <h1 className="title">Welcome, It's <TypingHero /></h1>
        <p>A Gallery of Web Projects and single page website templates...</p>

        <div className="quick-link">
          <Link href="/projects">
            <button className="button">
              Projects
            </button>
          </Link>
          <Link href="/miniweb">
            <button className="button">
              MiniWeb
            </button>
          </Link>
        </div>

        <div className="social">
          <p>Follow me here</p>
          <div className="icons">
            <a href="https://www.linkedin.com/in/muddasar-ali-ghafoor" target="_blank" aria-label="LinkedIn" className="social-link">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://github.com/MuddasarGhafoor" target="_blank" aria-label="GitHub" className="social-link">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.instagram.com/muddasaralighafoor/" target="_blank" aria-label="Instagram" className="social-link">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61574487827038" target="_blank" aria-label="Facebook" className="social-link">
              <i className="fab fa-facebook"></i>
            </a>
          </div>
        </div>
        <p>
          <a href="https://muddasar-ali.vercel.app/" target="_blank" aria-label="Portfolio" className="portfolio-link">
            Explore My Portfolio
          </a>
        </p>
      </div>


      {/* 
      
      <h1 className="heading">Services</h1>
      <div className="services-section">
        <div className="card">
          <h2>Web Development</h2>
          <p>Build responsive and dynamic websites using modern technologies.</p>
        </div>
        <div className="card">
          <h2>UI/UX Design</h2>
          <p>Design intuitive user interfaces and user experiences.</p>
        </div>
        <div className="card">
          <h2>Database Management</h2>
          <p>Design and manage efficient databases for scalable applications.</p>
        </div>
        <div className="card">
          <h2>App Integration</h2>
          <p>Integrate applications with third-party services and APIs.</p>
        </div>
        <div className="card">
          <h2>Backend APIs</h2>
          <p>Develop robust backend services and APIs.</p>
        </div>
      </div>
      <h1 className="heading">Skills</h1>
      <div className="skills-section">
        <div className="skills">
          <div className="skill">
            <span>HTML5</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>TypeScript</span>
            <span>React.js</span>
            <span>Next.js</span>
          </div>
          <div className="title">Frontend</div>
        </div>
        <div className="skills">
          <div className="skill">
            <span>Node.js</span>
            <span>Express.js</span>
            <span>APIs Integration</span>
            <span>SQL</span>
            <span>MongoDB</span>
          </div>
          <div className="title">Backend/Database</div>
        </div>
        <div className="skills">
          <div className="skill">
            <span>C</span>
            <span>C++</span>
            <span>Java</span>
            <span>Python</span>
            <span>OOP</span>
            <span>DSA</span>
          </div>
          <div className="title">Other</div>
        </div>
        <div className="skills">
          <div className="skill">
            <span>VS Code</span>
            <span>Git</span>
            <span>NPM/PNPM</span>
            <span>Vercel</span>
            <span>Figma</span>
            <span>Canva</span>
          </div>
          <div className="title">Tools</div>
        </div>
      </div> 

      */}


    </div>
  );
}
