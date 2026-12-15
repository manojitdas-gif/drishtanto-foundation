import { BilingualString } from '../data/foundationData';

interface BilingualTextProps {
  text: BilingualString;
  enClassName?: string;
  bnClassName?: string;
  stackClassName?: string;
}

export function BilingualText({
  text,
  enClassName = '',
  bnClassName = 'font-bn text-[var(--brand-emerald)]',
  stackClassName = 'space-y-1',
}: BilingualTextProps) {
  return (
    <span className={`block ${stackClassName}`}>
      <span className={`block ${enClassName}`}>{text.en}</span>
      <span className={`block ${bnClassName}`}>{text.bn}</span>
    </span>
  );
}
