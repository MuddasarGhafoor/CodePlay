import { miniweb } from "@/lib/data"

export default function Miniweb() {
  return (
    <div className="miniweb-page">
      <p>A collection of only 1 page or 1 section website created for learning using simple HTML, CSS and JS.</p>
        <div className="miniweb-cards">
          {miniweb.map((web) => (
            <div key={web.id} className="miniweb-card">
              <div className="card-img">
                <img src={web.image} alt={web.title} className="img-box" />
              </div>

              <div className="card-content">
                <h2 className="card-title">{web.title}</h2>
                <p className="card-desc">{web.description}</p>
              </div>
              <div className="tech-icons">
                {web.tech.map((icon, index) => (
                  <i key={index} className={icon}></i>
                ))}
              </div>
            </div>
          ))}
        </div>
    </div>
  )
}
