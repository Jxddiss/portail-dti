import React, { FC, PropsWithChildren } from 'react';

type TTypographyTags = 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'blockquote' | 'code';
type TTypographyVariants = 'default' | 'lead' | 'large' | 'muted';

type Props = PropsWithChildren & {
  tag?: TTypographyTags;
  variant?: TTypographyVariants;
  className?: string;
};

type TTypographyClassnames = Record<
  TTypographyTags,
  Partial<Record<TTypographyVariants, string>>
>;

const typographyClassnames: TTypographyClassnames = {
  p: {
    default: 'leading-7 [&:not(:first-child)]:mt-6',
    lead: 'text-xl text-muted-foreground',
    large: 'text-lg font-semibold',
    muted: 'text-sm text-muted-foreground',
  },
  h1: {
    default: 'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl',
  },
  h2: {
    default:
      'scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0',
  },
  h3: {
    default: 'scroll-m-20 text-2xl font-semibold tracking-tight',
  },
  h4: {
    default: 'scroll-m-20 text-xl font-semibold tracking-tight',
  },
  blockquote: {
    default: 'mt-6 border-l-2 pl-6 italic',
  },
  code: {
    default:
      'relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold',
  },
};

const Typography: FC<Props> = ({
  tag: Tag = 'p',
  variant = 'default',
  children,
  className,
}) => {
  return (
    <Tag className={`${typographyClassnames[Tag][variant]} ${className}`}>
      {children}
    </Tag>
  );
};

export { Typography };
