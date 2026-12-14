export function SvgPixelFilters() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id="pxS1" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="4" y="4" width="2" height="2" />
          <feComposite x="0" y="0" width="10" height="10" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="5" />
        </filter>
        <filter id="pxS2" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="3" y="3" width="2" height="2" />
          <feComposite x="0" y="0" width="8" height="8" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="4" />
        </filter>
        <filter id="pxS3" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="2" y="2" width="2" height="2" />
          <feComposite x="0" y="0" width="6" height="6" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="3" />
        </filter>
        <filter id="pxS4" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="1" y="1" width="2" height="2" />
          <feComposite x="0" y="0" width="4" height="4" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="2" />
        </filter>
        <filter id="pxS5" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="0" y="0" width="2" height="2" />
          <feComposite x="0" y="0" width="2" height="2" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="1" />
        </filter>

        <filter id="pxM1" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="7" y="7" width="2" height="2" />
          <feComposite x="0" y="0" width="16" height="16" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="8" />
        </filter>
        <filter id="pxM2" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="5" y="5" width="2" height="2" />
          <feComposite x="0" y="0" width="12" height="12" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="6" />
        </filter>
        <filter id="pxM3" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="3" y="3" width="2" height="2" />
          <feComposite x="0" y="0" width="8" height="8" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="4" />
        </filter>
        <filter id="pxM4" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="1" y="1" width="2" height="2" />
          <feComposite x="0" y="0" width="4" height="4" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="2" />
        </filter>
        <filter id="pxM5" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="0" y="0" width="2" height="2" />
          <feComposite x="0" y="0" width="2" height="2" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="1" />
        </filter>

        <filter id="pxL1" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="11" y="11" width="2" height="2" />
          <feComposite x="0" y="0" width="24" height="24" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="12" />
        </filter>
        <filter id="pxL2" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="7" y="7" width="2" height="2" />
          <feComposite x="0" y="0" width="16" height="16" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="8" />
        </filter>
        <filter id="pxL3" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="5" y="5" width="2" height="2" />
          <feComposite x="0" y="0" width="12" height="12" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="6" />
        </filter>
        <filter id="pxL4" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="3" y="3" width="2" height="2" />
          <feComposite x="0" y="0" width="8" height="8" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="4" />
        </filter>
        <filter id="pxL5" x="-25%" y="-35%" width="150%" height="170%" colorInterpolationFilters="sRGB">
          <feFlood x="1" y="1" width="2" height="2" />
          <feComposite x="0" y="0" width="4" height="4" />
          <feTile result="t" />
          <feComposite in="SourceGraphic" in2="t" operator="in" />
          <feMorphology operator="dilate" radius="2" />
        </filter>
      </defs>
    </svg>
  );
}
