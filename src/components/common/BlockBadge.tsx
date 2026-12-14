import { BlockId } from '../../types';
import { BLOCK_MAP } from '../../data/blocks';

interface BlockBadgeProps {
  blockId: BlockId;
  short?: boolean;
  className?: string;
}

export function BlockBadge({ blockId, short = true, className = '' }: BlockBadgeProps) {
  const meta = BLOCK_MAP[blockId];
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold tracking-tight ${meta.badgeClasses} ${className}`}
    >
      {short ? meta.code : meta.title}
    </span>
  );
}
