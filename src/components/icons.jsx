import { HugeiconsIcon } from '@hugeicons/react';
import { GithubIcon as GithubMark, Linkedin01Icon, NewTwitterIcon } from '@hugeicons/core-free-icons';
import KubaiCopy from 'kubai-icons-react/duotone/icons/copy';
import KubaiFile from 'kubai-icons-react/duotone/icons/file-text';
import KubaiBranch from 'kubai-icons-react/duotone/icons/git-branch';
import KubaiGradCap from 'kubai-icons-react/duotone/icons/graduation-cap';
import KubaiLayers from 'kubai-icons-react/duotone/icons/layers';
import KubaiMail from 'kubai-icons-react/duotone/icons/mail';
import KubaiMedal from 'kubai-icons-react/duotone/icons/medal';
import KubaiPackage from 'kubai-icons-react/duotone/icons/package';

/* The site's custom UI glyphs (draw-icons, see icons.yaml) are
   built into src/assets/icons/*.svg. 1.5 stroke, squircle corners, round ends,
   and a soft duotone tint inside each body. Icons take the text colour
   (currentColor) and default to 1em; pass className to size them.

   Tint: set --icon-tint (and optionally --icon-tint-opacity) on any parent to
   colour the inside of the icons, e.g. a pastel behind a dark stroke. */

const files = import.meta.glob('../assets/icons/*.svg', { query: '?raw', import: 'default', eager: true });

const inner = (name) => {
  const raw = files[`../assets/icons/${name}.svg`];
  if (!raw) throw new Error(`icon "${name}" is not built (src/assets/icons)`);
  return raw
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace('<g fill="currentColor" stroke="none" opacity=', '<g class="icon-tint" stroke="none" data-o=');
};

const make = (name, displayName) => {
  const html = { __html: inner(name) };
  const Icon = ({ className = 'h-[1em] w-[1em]', ...props }) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon ${className}`}
      aria-hidden="true"
      focusable="false"
      {...props}
      dangerouslySetInnerHTML={html}
    />
  );
  Icon.displayName = displayName;
  return Icon;
};

const brand = (icon, name) => {
  const Icon = ({ className = 'h-[1em] w-[1em]', ...props }) => (
    <HugeiconsIcon icon={icon} className={className} strokeWidth={1.5} aria-hidden="true" {...props} />
  );
  Icon.displayName = name;
  return Icon;
};

const twoTone = (Icon, trigger) => function TwoToneIcon({ className = 'h-[1em] w-[1em]', ...props }) {
  return <Icon className={`icon ${className}`} trigger={trigger} aria-hidden="true" focusable="false" {...props} />;
};

export const MailIcon = twoTone(KubaiMail, 'parent');
export const ArrowRightIcon = make('arrow-right', 'ArrowRightIcon');
export const ArrowLeftIcon = make('arrow-left', 'ArrowLeftIcon');
export const ArrowUpRightIcon = make('arrow-up-right', 'ArrowUpRightIcon');
export const ArrowDownIcon = make('arrow-down', 'ArrowDownIcon');
export const ArrowUpIcon = make('arrow-up', 'ArrowUpIcon');
export const CopyIcon = twoTone(KubaiCopy, 'parent');
export const CheckIcon = make('check', 'CheckIcon');
export const FileIcon = twoTone(KubaiFile, 'parent');
export const MenuIcon = make('menu', 'MenuIcon');
export const CloseIcon = make('close', 'CloseIcon');
export const PinIcon = make('map-pin', 'PinIcon');
export const ArchiveIcon = twoTone(KubaiPackage, 'parent');

export const GithubIcon = brand(GithubMark, 'GithubIcon');
export const LinkedinIcon = brand(Linkedin01Icon, 'LinkedinIcon');
export const XIcon = brand(NewTwitterIcon, 'XIcon');

export const GradCapIcon = twoTone(KubaiGradCap, 'none');
export const FlagIcon = make('flag', 'FlagIcon');
export const TerminalIcon = make('terminal', 'TerminalIcon');
export const MedalIcon = twoTone(KubaiMedal, 'none');
export const BranchIcon = twoTone(KubaiBranch, 'none');
export const LayersIcon = twoTone(KubaiLayers, 'none');
export const SparkleIcon = make('sparkle', 'SparkleIcon');
