# UI Components

<!-- Written for React 19, tailwind-variants, and Radix. Adapt the types and imports to the installed versions, and keep only the patterns the project uses. -->

Rules for `src/components/ui/`. Primitives are generic: anything with {{project}} meaning belongs in `src/components/`.

## Core Rules

| Rule | Detail |
|---|---|
| **File names** | `kebab-case.tsx`, one component per file. The parts of a composition share a file |
| **Exports** | Named exports only. With more than one component or variant in the file, one `export { … }` at the end |
| **Functions** | `function Name() {}` declarations. Variant configs still use `const` |
| **Styling** | `tailwind-variants` (`tv`) and `cn()`, with semantic tokens only |
| **Sizes** | Tailwind's default scale. No fixed values such as `size-[32px]`: use the closest step |
| **Variants** | Expose `variant` and `size`. Add only the options that the UI uses |
| **Types** | Extend `ComponentProps<"element">` or `ComponentProps<typeof Primitive.X>`. No `forwardRef` |
| **Overrides** | Pass `className` last, as in `xVariants({ variant, size, className })`, so the consumer wins |
| **Accessibility** | Use the native element when it is enough. Use Radix for focus traps, portals, and complex keyboard behavior |
| **Icons** | `lucide-react` only |

## Pattern 1: Simple

For one element, such as `Button` or `Badge`.

```tsx
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const badgeVariants = tv({
  base: "inline-flex items-center gap-1 border font-medium",
  variants: {
    variant: {
      default: "border-transparent bg-primary text-primary-foreground",
      outline: "border-border bg-transparent text-foreground",
    },
    size: {
      sm: "px-1 text-xs",
      md: "px-2 text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
});

function Badge({
  className,
  variant,
  size,
  ...props
}: ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={badgeVariants({ variant, size, className })} {...props} />;
}

export { Badge, badgeVariants };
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
