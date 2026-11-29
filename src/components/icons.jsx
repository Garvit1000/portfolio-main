import { HugeiconsIcon } from '@hugeicons/react';
import { GithubIcon as GithubMark, Linkedin01Icon, NewTwitterIcon } from '@hugeicons/core-free-icons';

/* The site's one icon set: drawn for this site (draw-icons, see icons.yaml),
   built into src/assets/icons/*.svg. 1.5 stroke, squircle corners, round ends,
   and a soft duotone tint inside each body. Icons take the text colour
   (currentColor) and default to 1em; pass className to size them.
   Only the brand marks (GitHub, LinkedIn, X) stay as their official logos.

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

export const MailIcon = make('envelope', 'MailIcon');
export const ArrowRightIcon = make('arrow-right', 'ArrowRightIcon');
export const ArrowLeftIcon = make('arrow-left', 'ArrowLeftIcon');
export const ArrowUpRightIcon = make('arrow-up-right', 'ArrowUpRightIcon');
export const ArrowDownIcon = make('arrow-down', 'ArrowDownIcon');
export const ArrowUpIcon = make('arrow-up', 'ArrowUpIcon');
export const CopyIcon = make('copy', 'CopyIcon');
export const CheckIcon = make('check', 'CheckIcon');
export const FileIcon = make('document', 'FileIcon');
export const MenuIcon = make('menu', 'MenuIcon');
export const CloseIcon = make('close', 'CloseIcon');
export const PinIcon = make('map-pin', 'PinIcon');
export const ArchiveIcon = make('box', 'ArchiveIcon');

export const GithubIcon = brand(GithubMark, 'GithubIcon');
export const LinkedinIcon = brand(Linkedin01Icon, 'LinkedinIcon');
export const XIcon = brand(NewTwitterIcon, 'XIcon');

export const GradCapIcon = make('graduation-cap', 'GradCapIcon');
export const FlagIcon = make('flag', 'FlagIcon');
export const TerminalIcon = make('terminal', 'TerminalIcon');
export const MedalIcon = make('medal', 'MedalIcon');
export const BranchIcon = make('git-branch', 'BranchIcon');
export const LayersIcon = make('layers', 'LayersIcon');
export const SparkleIcon = make('sparkle', 'SparkleIcon');
