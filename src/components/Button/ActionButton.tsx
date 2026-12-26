import { ArrowRight } from 'lucide-react';

interface ActionButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function ActionButton({
  label,
  href,
  onClick,
  variant = 'primary',
  className = '',
}: ActionButtonProps) {
  const content =
    variant === 'primary' ? (
      <>
        <span>{label}</span>
        <span className="btn-circle" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={2.2} />
        </span>
      </>
    ) : (
      <span>{label}</span>
    );

  const classes = `${variant === 'primary' ? 'btn-primary' : 'btn-secondary'} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  );
}
