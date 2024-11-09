import { cn } from '@/lib/utils';
import { FC, PropsWithChildren } from 'react';

type TTypographyTags =
  | 'p'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'blockquote'
  | 'code'
  | 'label'
  | 'span';
type TTypographyVariants =
  | 'display'
  | 'headline'
  | 'title'
  | 'body'
  | 'bodyBold'
  | 'bodyItalic'
  | 'bodyBoldItalic'
  | 'label'
  | 'button'
  | 'muted'
  | 'code'
  | 'blockquote';
type TTypographySizes = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';

const SizesStyles = {
  xsmall: 'text-xs',
  small: 'text-sm',
  medium: 'text-base',
  large: 'text-lg',
  xlarge: 'text-xl',
  x2large: 'text-2xl',
  x3large: 'text-3xl',
  x4large: 'text-4xl',
  x5large: 'text-5xl',
};

const VariantsStyles: Record<TTypographyVariants, string> = {
  display: 'font-normal not-italic tracking-normal',
  headline: 'font-black not-italic tracking-normal',
  title: 'font-semibold not-italic tracking-normal',
  body: 'font-normal not-italic tracking-normal',
  bodyBold: 'font-bold not-italic tracking-normal',
  bodyItalic: 'font-normal italic tracking-normal',
  bodyBoldItalic: 'font-bold italic tracking-normal',
  label: 'font-normal not-italic tracking-normal',
  button: 'font-bold not-italic tracking-normal',
  muted: 'font-normal not-italic text-muted-foreground',
  code: 'font-semibold font-mono not-italic rounded bg-muted px-[0.3rem] py-[0.2rem]',
  blockquote: 'font-normal mt-6 border-l-2 pl-6 italic',
};

const TypographyVariants: Record<
  TTypographyVariants,
  Record<TTypographySizes, string>
> = {
  display: {
    xsmall: cn(VariantsStyles.display, SizesStyles.xlarge),
    small: cn(VariantsStyles.display, SizesStyles.x2large),
    medium: cn(VariantsStyles.display, SizesStyles.x3large),
    large: cn(VariantsStyles.display, SizesStyles.x4large),
    xlarge: cn(VariantsStyles.display, SizesStyles.x5large),
  },
  headline: {
    xsmall: cn(VariantsStyles.headline, SizesStyles.large),
    small: cn(VariantsStyles.headline, SizesStyles.xlarge),
    medium: cn(VariantsStyles.headline, SizesStyles.x2large),
    large: cn(VariantsStyles.headline, SizesStyles.x3large),
    xlarge: cn(VariantsStyles.headline, SizesStyles.x4large),
  },
  title: {
    xsmall: cn(VariantsStyles.title, SizesStyles.medium),
    small: cn(VariantsStyles.title, SizesStyles.large),
    medium: cn(VariantsStyles.title, SizesStyles.xlarge),
    large: cn(VariantsStyles.title, SizesStyles.x2large),
    xlarge: cn(VariantsStyles.title, SizesStyles.x3large),
  },
  body: {
    xsmall: cn(VariantsStyles.body, SizesStyles.xsmall),
    small: cn(VariantsStyles.body, SizesStyles.small),
    medium: cn(VariantsStyles.body, SizesStyles.medium),
    large: cn(VariantsStyles.body, SizesStyles.large),
    xlarge: cn(VariantsStyles.body, SizesStyles.xlarge),
  },
  bodyBold: {
    xsmall: cn(VariantsStyles.bodyBold, SizesStyles.xsmall),
    small: cn(VariantsStyles.bodyBold, SizesStyles.small),
    medium: cn(VariantsStyles.bodyBold, SizesStyles.medium),
    large: cn(VariantsStyles.bodyBold, SizesStyles.large),
    xlarge: cn(VariantsStyles.bodyBold, SizesStyles.xlarge),
  },
  bodyItalic: {
    xsmall: cn(VariantsStyles.bodyItalic, SizesStyles.xsmall),
    small: cn(VariantsStyles.bodyItalic, SizesStyles.small),
    medium: cn(VariantsStyles.bodyItalic, SizesStyles.medium),
    large: cn(VariantsStyles.bodyItalic, SizesStyles.large),
    xlarge: cn(VariantsStyles.bodyItalic, SizesStyles.xlarge),
  },
  bodyBoldItalic: {
    xsmall: cn(VariantsStyles.bodyBoldItalic, SizesStyles.xsmall),
    small: cn(VariantsStyles.bodyBoldItalic, SizesStyles.small),
    medium: cn(VariantsStyles.bodyBoldItalic, SizesStyles.medium),
    large: cn(VariantsStyles.bodyBoldItalic, SizesStyles.large),
    xlarge: cn(VariantsStyles.bodyBoldItalic, SizesStyles.xlarge),
  },
  label: {
    xsmall: cn(VariantsStyles.label, SizesStyles.xsmall),
    small: cn(VariantsStyles.label, SizesStyles.small),
    medium: cn(VariantsStyles.label, SizesStyles.medium),
    large: cn(VariantsStyles.label, SizesStyles.large),
    xlarge: cn(VariantsStyles.label, SizesStyles.xlarge),
  },
  button: {
    xsmall: cn(VariantsStyles.button, SizesStyles.small),
    small: cn(VariantsStyles.button, SizesStyles.medium),
    medium: cn(VariantsStyles.button, SizesStyles.large),
    large: cn(VariantsStyles.button, SizesStyles.xlarge),
    xlarge: cn(VariantsStyles.button, SizesStyles.x2large),
  },
  muted: {
    xsmall: cn(VariantsStyles.muted, SizesStyles.xsmall),
    small: cn(VariantsStyles.muted, SizesStyles.small),
    medium: cn(VariantsStyles.muted, SizesStyles.medium),
    large: cn(VariantsStyles.muted, SizesStyles.large),
    xlarge: cn(VariantsStyles.muted, SizesStyles.xlarge),
  },
  code: {
    xsmall: cn(VariantsStyles.code, SizesStyles.xsmall),
    small: cn(VariantsStyles.code, SizesStyles.small),
    medium: cn(VariantsStyles.code, SizesStyles.medium),
    large: cn(VariantsStyles.code, SizesStyles.large),
    xlarge: cn(VariantsStyles.code, SizesStyles.xlarge),
  },
  blockquote: {
    xsmall: cn(VariantsStyles.blockquote, SizesStyles.xsmall),
    small: cn(VariantsStyles.blockquote, SizesStyles.small),
    medium: cn(VariantsStyles.blockquote, SizesStyles.medium),
    large: cn(VariantsStyles.blockquote, SizesStyles.large),
    xlarge: cn(VariantsStyles.blockquote, SizesStyles.xlarge),
  },
};

type Props = PropsWithChildren & {
  tag?: TTypographyTags;
  variant?: TTypographyVariants;
  size?: TTypographySizes;
  className?: string;
};

const Typography: FC<Props> = ({
  tag: Tag = 'p',
  variant = 'body',
  size = 'medium',
  children,
  className,
}) => {
  const classNames = TypographyVariants[variant][size];
  return <Tag className={`${classNames} ${className}`}>{children}</Tag>;
};

export { Typography };
