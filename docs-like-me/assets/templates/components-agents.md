# UI Components

<!-- Written for React 19, tailwind-variants, and Radix. Adapt the types and imports to the installed versions, and keep only the patterns the project uses. -->

Rules for `src/components/ui/`. Primitives are generic: anything with {{project}} meaning belongs in `src/components/`.

## Core Rules

| Rule | Detail |
|---|---|
| **File names** | `kebab-case.tsx` |
| **Exports** | Named exports only |
| **Functions** | `function Name() {}` declarations. Variant configs still use `const` |
| **Styling** | `tailwind-variants` (`tv`) and `cn()`, with semantic tokens only |
| **Variants** | Expose `variant` and `size` when the primitive has a visual choice |
| **Types** | Extend `ComponentProps<"element">` or `ComponentProps<typeof Primitive.X>`. No `forwardRef` |
| **Overrides** | Call `cn(variants(...), className)` in that order so the consumer wins |
| **Accessibility** | Use Radix for focus traps, portals, and complex keyboard behavior |
| **Icons** | `lucide-react` only |

## Pattern 1: Simple

For one element, such as `Button` or `Badge`.

```tsx
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

export const badgeVariants = tv({
  base: "inline-flex items-center gap-1 border font-medium",
  variants: {
    variant: {
      default: "border-transparent bg-primary text-primary-foreground",
      outline: "border-border bg-transparent text-foreground",
    },
    size: {
      sm: "px-1.5 py-0.5 text-xs",
      md: "px-2 py-0.5 text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
});

export type BadgeVariants = VariantProps<typeof badgeVariants>;

export interface BadgeProps extends ComponentProps<"span">, BadgeVariants {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}
```

## Pattern 2: Composition

For parts the consumer assembles. Name each export `ComponentName + PartName`:

```tsx
<InputRoot>
  <InputControl id="email" type="email" />
  <InputDescription>{{helper text}}</InputDescription>
  <InputError>{{error text}}</InputError>
</InputRoot>
```

- The Root handles layout. Put variants on the part that draws the visible surface.
- When `size` conflicts with an HTML attribute, use `Omit<ComponentProps<"input">, "size">`.

## Pattern 3: Slots

For several nodes that share variants, such as the track and indicator of `Progress`. Define `slots` in one `tv()` call and apply `className` only to the outermost element.

## Variant Names

- **`variant`:** {{names used in the project, such as default, secondary, outline, ghost, destructive}}
- **`size`:** {{names used in the project, such as sm, md, lg}}. `md` is the default.

Reuse these names before adding a new one.

## Design Tokens

Token values and visual rules live in `DESIGN.md`. Do not repeat them here.

## Accessibility

- Every interactive element has a visible `focus-visible` style based on `ring-ring`.
- Disabled controls use `disabled:pointer-events-none disabled:opacity-50`.
- Invalid fields set `aria-invalid` and use the `destructive` token.
- Do not repeat ARIA attributes or keyboard handlers that Radix already provides.
