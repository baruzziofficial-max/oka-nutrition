import { OLD_PRICES } from '@/lib/offers';

export default function Price({
  offerId,
  price,
  insteadOf,
  className = 'text-4xl',
  oldClassName = 'text-[#0b1b5c]/75',
}: {
  offerId: string;
  price: number;
  insteadOf: string;
  className?: string;
  oldClassName?: string;
}) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3">
      <span dir="ltr" className={`font-heading font-bold whitespace-nowrap ${className}`}>{price} DH</span>
      <span className={`text-sm font-medium whitespace-nowrap ${oldClassName}`}>
        {insteadOf} <s dir="ltr" className="inline-block">{OLD_PRICES[offerId]} DH</s>
      </span>
    </p>
  );
}
