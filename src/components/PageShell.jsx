import Seo from './Seo'
import PageHero from './PageHero'

export default function PageShell({
  title,
  description,
  path,
  eyebrow,
  heroTitle,
  heroDescription,
  primaryCta,
  secondaryCta,
  children,
}) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <PageHero
        eyebrow={eyebrow}
        title={heroTitle || title}
        description={heroDescription || description}
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
      />
      <div className="section-pad">
        <div className="section-wrap">{children}</div>
      </div>
    </>
  )
}
