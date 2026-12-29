import classes from '../Stylesheet/ImageComponent.module.css';
import { Link } from 'react-router-dom';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';

const formatCrumbLabel = (segment) => {
  if (!segment) return '';
  const cleaned = decodeURIComponent(segment).replace(/[-_]+/g, ' ');
  return cleaned
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

export default function ImageComponent({
  tamilContent,
  englishContent,
  pathName,
}) {
  const pathArray = ['Home', 'Category'];
  const LinkArray = ['/', '/category'];

  const segments = (pathName || '').split('/').filter(Boolean);
  for (let i = 0; i < segments.length; i++) {
    pathArray.push(formatCrumbLabel(segments[i]));
    if (segments[i].toLowerCase() === 'history') {
      LinkArray.push('/subcategory/history');
    } else if (segments[i].toLowerCase() === 'kings') {
      LinkArray.push('/subcategory/kings');
    } else {
      LinkArray.push('#');
    }
  }

  const eyebrowLabel = segments
    .map((s) => formatCrumbLabel(s))
    .join('  ·  ')
    .toUpperCase();

  return (
    <section
      className={classes.heroCanvas}
      style={{ backgroundImage: `url("/archive-hero-bg.jpg")` }}
    >
      {/* Atmospheric scrim: protects center readability while keeping both gopurams luminous */}
      <div className={classes.vignetteScrim} aria-hidden="true" />
      <div className={classes.centerAura} aria-hidden="true" />

      {/* Floating golden lamp embers */}
      <div className={classes.emberField} aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className={classes.ember} />
        ))}
      </div>

      {/* Top-Left Breadcrumb Pill */}
      <nav className={classes.breadcrumbBar} aria-label="Breadcrumb">
        <div className={classes.pathdescription}>
          {pathArray.map((item, index) => {
            const isLast = pathArray.length - 1 === index;
            const target = LinkArray[index];
            return (
              <span key={`${item}_${index}`} className={classes.crumbItem}>
                {isLast || target === '#' ? (
                  <span
                    className={`${classes.pathLink} ${isLast ? classes.pathCurrent : ''}`}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item}
                  </span>
                ) : (
                  <Link to={target} className={classes.pathLink}>
                    {item}
                  </Link>
                )}
                {!isLast && (
                  <span className={classes.crumbSep} aria-hidden="true">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      className={classes.svg}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.2}
                        d="m5.25 4.5 7.5 7.5-7.5 7.5m6-15 7.5 7.5-7.5 7.5"
                      />
                    </svg>
                  </span>
                )}
              </span>
            );
          })}
        </div>
      </nav>

      {/* Center Sanctuary Portal & Typography */}
      <div className={classes.centerStage} key={pathName}>
        {/* Open delicate floating side brackets (no solid box!) */}
        <span className={`${classes.bracket} ${classes.bracketLeft}`} aria-hidden="true" />
        <span className={`${classes.bracket} ${classes.bracketRight}`} aria-hidden="true" />

        <div className={classes.textStack}>
          {eyebrowLabel && (
            <div className={classes.eyebrowPill}>
              <span className={classes.eyebrowGem} aria-hidden="true" />
              <span className={classes.eyebrowText}>{eyebrowLabel}</span>
              <span className={classes.eyebrowGem} aria-hidden="true" />
            </div>
          )}

          <h1 className={classes.fontStyle}>{englishContent}</h1>

          {/* Custom Minimal Tamil Lotus Divider */}
          <div className={classes.lotusDivider} aria-hidden="true">
            <span className={classes.dividerLine} />
            <svg
              width="34"
              height="18"
              viewBox="0 0 34 18"
              fill="none"
              className={classes.lotusSvg}
            >
              <path
                d="M17 1.5C19.6 5.4 20.6 9.5 17 14.5C13.4 9.5 14.4 5.4 17 1.5Z"
                fill="#f4d88c"
              />
              <path
                d="M16 14C11.8 12.8 8.4 10.2 6.8 6.4C10.8 7 14 9.4 16 14Z"
                fill="#dfb155"
                opacity="0.9"
              />
              <path
                d="M18 14C22.2 12.8 25.6 10.2 27.2 6.4C23.2 7 20 9.4 18 14Z"
                fill="#dfb155"
                opacity="0.9"
              />
              <circle cx="17" cy="16" r="1.4" fill="#fff1bc" />
            </svg>
            <span className={classes.dividerLine} />
          </div>

          <p className={classes.gapBetweenText}>{tamilContent}</p>
        </div>
      </div>

      {/* Bottom Antique-Gold Architectural Seam + Centered Keystone */}
      <div className={classes.bottomBorder} aria-hidden="true">
        <span className={classes.seamLine} />
        <span className={classes.seamKeystone} />
        <span className={classes.seamLine} />
      </div>
    </section>
  );
}
