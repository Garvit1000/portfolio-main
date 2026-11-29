import { SparkleIcon } from '../icons';

/* A hairline stitched with one drawn sparkle: the only divider on the page,
   between two sections that share the same white. */
export function SectionMark() {
  return (
    <div className="container-page section-mark" aria-hidden="true">
      <span />
      <SparkleIcon className="h-[18px] w-[18px]" />
      <span />
    </div>
  );
}
