# UI primitives

Rules for `src/components/ui/`. A primitive has no product meaning. `Button` belongs here and `CreateLinkButton` doesn't.

| Rule | Detail |
|---|---|
| Exports | One `export { … }` at the end, with the component and its variants |
| Variants | `tv` from `tailwind-variants`. Only the options the UI uses |
| Override | `className` goes last, `buttonVariants({ variant, size, className })`, so the consumer wins. `tv` already merges it |
| Types | `ComponentProps<"button">` or `ComponentProps<typeof Dialog.Content>`, plus `VariantProps` |
| Names | `variant`: default, secondary, outline, ghost, destructive. `size`: sm, md, lg, icon. `md` is the default |
| Element | Use the native one when it is enough. Use Radix for focus traps, portals and keyboard behavior |
| Next.js | Add `"use client"` only to primitives that use state or a stateful Radix part |

`assets/shared/src/components/ui/button.tsx` is the model for a single element.

## Composition

When the consumer decides which parts appear, export the parts, named `Component + Part`, all in one file:

```tsx
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const inputVariants = tv({
	base: "w-full rounded-lg border border-input bg-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive",
	variants: {
		size: {
			sm: "h-8 px-2 text-sm",
			md: "h-10 px-3 text-base",
		},
	},
	defaultVariants: { size: "md" },
});

function InputRoot({ className, ...props }: ComponentProps<"div">) {
	return <div className={cn("flex flex-col gap-2", className)} {...props} />;
}

function InputLabel({ className, ...props }: ComponentProps<"label">) {
	return <label className={cn("text-sm font-medium", className)} {...props} />;
}

function InputControl({
	className,
	size,
	...props
}: Omit<ComponentProps<"input">, "size"> & VariantProps<typeof inputVariants>) {
	return <input className={inputVariants({ size, className })} {...props} />;
}

function InputError({ className, ...props }: ComponentProps<"p">) {
	return <p className={cn("text-sm text-destructive", className)} {...props} />;
}

export { InputControl, InputError, InputLabel, InputRoot, inputVariants };
```

- The root does layout. Variants go on the part that draws the visible surface.
- `size` is also an HTML attribute of `input` and `select`, which is why it is omitted from the props.
- An input smaller than 16px (`text-base`) makes iOS zoom in on focus. Use `sm` only in desktop interfaces.

## Slots

When one component draws several nodes that share variants, such as the track and the indicator of a progress bar, define `slots` in a single `tv` call. Apply `className` to the outermost node only.

## Accessibility

- Every interactive element has a `focus-visible` style that uses `ring-ring`.
- Disabled: `disabled:pointer-events-none disabled:opacity-50`.
- Invalid: set `aria-invalid` and style from it.
- An icon-only button needs an `aria-label`.
- Don't repeat ARIA attributes or key handlers that Radix already sets.
