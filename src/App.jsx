import { landingContent } from './content.js'
import './App.css'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.5 10h10m-4-4 4 4-4 4" />
    </svg>
  )
}

function Header() {
  const { brand, navigation, hero } = landingContent

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label={brand.homeLabel}>
          <span className="brand-mark" aria-hidden="true">
            P
          </span>
          <span>{brand.name}</span>
        </a>
        <nav className="main-nav" aria-label={navigation.ariaLabel}>
          {navigation.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={hero.ctaHref}>
          {hero.cta}
          <ArrowIcon />
        </a>
      </div>
    </header>
  )
}

function StudyPreview() {
  const { preview } = landingContent.hero

  return (
    <div className="preview-wrap" aria-label={preview.ariaLabel}>
      <div className="preview-glow" />
      <div className="study-card">
        <div className="study-card-top">
          <span className="study-kicker">{preview.kicker}</span>
          <span className="study-status">
            <span />
            {preview.status}
          </span>
        </div>
        <div className="study-title-row">
          <div>
            <p className="study-caption">{preview.greeting}</p>
            <h2>{preview.title}</h2>
          </div>
          <div className="study-calendar" aria-hidden="true">
            <span>{preview.calendarMonth}</span>
            <strong>{preview.calendarDay}</strong>
          </div>
        </div>
        <div className="study-progress">
          <div className="progress-heading">
            <span>{preview.progressLabel}</span>
            <strong>{preview.progressValue}</strong>
          </div>
          <div className="progress-track">
            <span />
          </div>
          <p>{preview.progressNote}</p>
        </div>
        <div className="study-subjects">
          {preview.subjects.map((subject) => (
            <div className="subject-row" key={subject.name}>
              <span className="subject-dot" aria-hidden="true" />
              <span>{subject.name}</span>
              <strong>{subject.detail}</strong>
            </div>
          ))}
        </div>
        <div className="study-card-footer">
          <span className="footer-check" aria-hidden="true">
            ✓
          </span>
          <span>{preview.footer}</span>
        </div>
      </div>
      <div className="floating-note">
        <span className="floating-icon" aria-hidden="true">
          ↗
        </span>
        <span>
          <strong>{preview.floatingTitle}</strong>
          <small>{preview.floatingDetail}</small>
        </span>
      </div>
      <span className="preview-orbit orbit-one" />
      <span className="preview-orbit orbit-two" />
    </div>
  )
}

function HeroSection() {
  const { hero } = landingContent

  return (
    <section className="hero-section section-anchor" id="top">
      <div className="hero-inner page-width">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {hero.eyebrow}
          </span>
          <h1>{hero.title}</h1>
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={hero.ctaHref}>
              {hero.cta}
              <ArrowIcon />
            </a>
            <a className="text-link" href={hero.secondaryHref}>
              {hero.secondaryCta}
              <ArrowIcon />
            </a>
          </div>
          <div className="hero-proof">
            <span className="proof-icon" aria-hidden="true">
              ✓
            </span>
            <span>{hero.proof}</span>
          </div>
        </div>
        <StudyPreview />
      </div>
      <div className="hero-bottom page-width">
        <span>{hero.bottomLabel}</span>
        <div className="hero-subjects">
          {hero.subjectTags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div className={`section-heading${centered ? ' is-centered' : ''}`}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

function ChallengesSection() {
  const { challenges } = landingContent

  return (
    <section
      className="challenges-section section-anchor"
      id="challenges"
      aria-labelledby="challenges-title"
    >
      <div className="page-width">
        <SectionHeading
          id="challenges-title"
          eyebrow={challenges.eyebrow}
          title={challenges.title}
          description={challenges.description}
        />
        <div className="challenge-grid">
          {challenges.items.map((item, index) => (
            <article className="challenge-card" key={item.title}>
              <span className={`challenge-icon challenge-icon-${index + 1}`}>
                {item.icon}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="card-index">0{index + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FlowSection() {
  const { flow } = landingContent

  return (
    <section
      className="flow-section section-anchor"
      id="flow"
      aria-labelledby="flow-title"
    >
      <div className="page-width">
        <SectionHeading
          id="flow-title"
          eyebrow={flow.eyebrow}
          title={flow.title}
          description={flow.description}
          centered
        />
        <div className="flow-grid">
          {flow.steps.map((step, index) => (
            <article className="flow-step" key={step.title}>
              <div className="step-number">
                <span>0{index + 1}</span>
                <span className="step-icon" aria-hidden="true">
                  {step.icon}
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {index < flow.steps.length - 1 && (
                <span className="step-connector" aria-hidden="true">
                  <ArrowIcon />
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const { features } = landingContent

  return (
    <section
      className="features-section section-anchor"
      id="features"
      aria-labelledby="features-title"
    >
      <div className="page-width">
        <SectionHeading
          id="features-title"
          eyebrow={features.eyebrow}
          title={features.title}
          description={features.description}
          centered
        />
        <div className="feature-grid">
          {features.items.map((item, index) => (
            <article className="feature-card" key={item.title}>
              <div className={`feature-icon feature-icon-${index + 1}`}>
                <span aria-hidden="true">{item.icon}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqSection() {
  const { faq } = landingContent

  return (
    <section
      className="faq-section section-anchor"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="page-width">
        <SectionHeading
          id="faq-title"
          eyebrow={faq.eyebrow}
          title={faq.title}
          description={faq.description}
          centered
        />
        <div className="faq-list">
          {faq.items.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function ClosingSection() {
  const { closing } = landingContent

  return (
    <section
      className="closing-section section-anchor"
      id="closing"
      aria-labelledby="closing-title"
    >
      <div className="closing-decoration closing-decoration-one" />
      <div className="closing-decoration closing-decoration-two" />
      <div className="closing-content">
        <span className="closing-eyebrow">{closing.eyebrow}</span>
        <h2 id="closing-title">{closing.title}</h2>
        <p>{closing.description}</p>
        <a className="button button-light" href={closing.ctaHref}>
          {closing.cta}
          <ArrowIcon />
        </a>
      </div>
    </section>
  )
}

function Footer() {
  const { brand, footer } = landingContent

  return (
    <footer className="site-footer">
      <div className="footer-inner page-width">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            P
          </span>
          <span>{brand.name}</span>
        </a>
        <p>{footer.note}</p>
        <span className="footer-copyright">{footer.copyright}</span>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ChallengesSection />
        <FlowSection />
        <FaqSection />
        <FeaturesSection />
        <ClosingSection />
      </main>
      <Footer />
    </>
  )
}

export default App
