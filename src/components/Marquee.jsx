const skills = [
  'Product Design',
  'User Research',
  'Design Systems',
  'Fintech',
  'SaaS',
  'Data Visualization',
  'UX Strategy',
  'A/B Testing',
  'Prototyping',
  'Cross-functional Leadership',
  'Information Architecture',
  'Design-to-Dev',
]

export default function Marquee() {
  const doubled = [...skills, ...skills]

  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee-track">
        <div className="marquee-inner">
          {doubled.map((skill, i) => (
            <span key={i} className="marquee-item">
              {skill}
              <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
