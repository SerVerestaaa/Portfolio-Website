import Image from 'next/image';
import SpotlightCard from './SpotlightCard';

const focusAreas = ['Embedded Systems', 'Computer Vision', 'VA Ready'];

export default function PortraitHeroCard() {
  return (
    <SpotlightCard
      aria-label="Portrait and professional focus areas"
      className="portrait-card rounded-3xl border border-[var(--border-main)] shadow-xl"
      spotlightColor="rgba(168, 85, 247, 0.16)"
    >
      <div className="portrait-artboard">
        <div className="portrait-image-frame">
          <div className="portrait-image-stage">
            <Image
              src="/images/jhosua-carl-camacho.jpg"
              alt="Portrait of Jhosua Carl Camacho"
              fill
              priority
              sizes="300px"
              className="object-contain"
            />
            <span className="portrait-index">PROFILE / 01</span>
            <span className="portrait-frame-corner portrait-frame-corner--tl" />
            <span className="portrait-frame-corner portrait-frame-corner--tr" />
            <span className="portrait-frame-corner portrait-frame-corner--bl" />
            <span className="portrait-frame-corner portrait-frame-corner--br" />
          </div>
        </div>

        <div className="portrait-details">
          <div className="portrait-details-heading">
            <span className="portrait-status-dot" />
            <span>FOCUS AREAS</span>
            <span className="portrait-details-rule" />
            <span className="portrait-details-code">01—03</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {focusAreas.map((area) => (
              <span key={area} className="portrait-focus-tag">
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
