// Button.tsx
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Pressable } from 'react-native';
import { TextClassContext } from '~/components/ui/text';
import CustomText from '~/components/common/CustomText';
import { cn } from '~/lib/utils';

const buttonVariants = cva(
  'group flex items-center justify-center rounded-md web:ring-offset-background web:transition-colors web:focus-visible:outline-none web:focus-visible:ring-2 web:focus-visible:ring-ring web:focus-visible:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'bg-white text-black border-slate-200 border-2 border-b-4 active:border-b-2 hover:bg-slate-100 text-slate-500',
        primary:
          'bg-sky-400 text-primary-foreground hover:bg-sky-400/90 border-sky-500 border-b-4  active:border-b-0',
        primaryOutline:
          'bg-transparent text-sky-500 border border-sky-500 active:bg-slate-300',
        secondary:
          'bg-green-500 text-primary-foreground hover:bg-green-500/90 border-green-600 border-b-4 active:border-b-0',
        secondaryOutline:
          'bg-transparent text-green-500 border border-green-500 active:bg-slate-300',
        danger:
          'bg-rose-500 text-primary-foreground hover:bg-rose-500/90 border-rose-600 border-b-4 active:border-b-0',
        dangerOutline:
          'bg-transparent text-rose-500 border border-rose-500 active:bg-slate-300',
        super:
          'bg-indigo-500 text-primary-foreground hover:bg-indigo-500/90 border-indigo-600 border-b-4 active:border-b-0',
        superOutline:
          'bg-transparent text-indigo-500 border border-indigo-500 active:bg-slate-300',
        ghost:
          'bg-transparent text-slate-500 border-transparent border-0 active:bg-slate-300',
        sidebar:
          'bg-transparent text-slate-500 border-2 border-transparent hover:bg-slate-100 transition-none',
        sidebarOutline:
          'bg-transparent text-sky-500 border border-sky-300 active:bg-slate-200 transition-none',
        locked:
          'bg-neutral-200 text-primary-foreground hover:bg-neutral-200/90 border-neutral-400 border-b-4 active:border-b-0',
      },
      size: {
        default: 'h-11 px-4 py-2 has-[>svg]:px-3',
        sm: 'h-9 gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-12 px-6 has-[>svg]:px-4',
        icon: 'h-10 w-10',
        rounded: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

type ButtonSize = "default" | "sm" | "lg" | "icon" | "rounded" |any;

type ButtonProps = Omit<VariantProps<typeof buttonVariants>, 'size'> & {
  size?: ButtonSize | null;
} & React.ComponentPropsWithoutRef<typeof Pressable> & {
  children: React.ReactNode;
};

const buttonTextVariants = cva(
  'web:whitespace-nowrap text-sm native:text-base font-medium text-foreground web:transition-colors',
  {
    variants: {
      variant: {
        default: 'text-primary-foreground font-lalezar',
        primary: 'text-primary-foreground font-lalezar',
        primaryOutline: 'text-sky-500 font-lalezar',
        secondary: 'text-primary-foreground font-lalezar',
        secondaryOutline: 'text-green-500 font-lalezar',
        danger: 'text-primary-foreground font-lalezar',
        dangerOutline: 'text-rose-500 font-lalezar',
        super: 'text-primary-foreground font-lalezar',
        superOutline: 'text-indigo-500 font-lalezar',
        ghost: 'text-slate-500 font-lalezar',
        sidebar: 'text-slate-500 font-lalezar',
        sidebarOutline: 'text-sky-500 font-lalezar',
        locked: 'text-primary-foreground font-lalezar',
      },
      size: {
        default: '',
        sm: '',
        lg: 'native:text-lg',
        icon: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const Button = React.forwardRef<React.ElementRef<typeof Pressable>, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <TextClassContext.Provider
        value={cn(
          props.disabled && 'pointer-events-none',
          buttonTextVariants({ variant, size})
        )}
      >
        <Pressable
          ref={ref}
          accessibilityRole="button"
          className={cn(
            props.disabled && 'opacity-50 pointer-events-none',
            buttonVariants({ variant, size: size || 'default', className })
          )}
          {...props}
        >
          <CustomText>{children}</CustomText>
        </Pressable>
      </TextClassContext.Provider>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };
