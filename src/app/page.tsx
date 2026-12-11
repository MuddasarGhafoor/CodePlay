import Link from "next/link";
import TypingHero from '@/components/TypingHero';
import { PORTFOLIO_URL } from "@/lib";

/* what the rotating line under the wordmark cycles through */
const buildWords = ["Web Apps", "Mobile Apps", "Desktop Apps"];

export default function Home() {
  return (
    <div>
      <div className="hero-section">
        <h1 className="hero-title">CODEPLAY</h1>

        <p
          className="hero-tagline"
          aria-label={`I build ${buildWords.slice(0, -1).join(", ")} and ${buildWords.at(-1)}`}
        >
          I build <TypingHero words={buildWords} />
        </p>

        <p className="hero-desc">
          A growing collection of my major projects, from full web apps to mobile
          apps, with machine learning and more on the way.
        </p>

        <div className="quick-link">
          <Link href="/projects">
            <button className="button">
              Projects
            </button>
          </Link>
          {/* MiniWeb is its own site now, so this leaves CodePlay */}
          <a
            href="https://muddasarghafoor.github.io/Mini-Web/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="button">
              MiniWeb
            </button>
          </a>
        </div>

        <a
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-cta"
        >
          Explore my portfolio
          <span className="portfolio-cta-icon" aria-hidden="true">
            <i className="fa-solid fa-arrow-up"></i>
          </span>
        </a>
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
