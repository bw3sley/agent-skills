import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
	base: "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
			outline: "border border-border bg-background hover:bg-accent",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			destructive:
				"bg-destructive text-destructive-foreground hover:bg-destructive/90",
		},
		size: {
			sm: "h-8 px-3 text-xs",
			md: "h-10 px-4 text-sm",
			lg: "h-12 px-6 text-base",
			icon: "size-10",
		},
	},
	defaultVariants: { variant: "default", size: "md" },
});

function Button({
	className,
	variant,
	size,
	asChild = false,
	type = "button",
	...props
}: ComponentProps<"button"> &
	VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
	const Component = asChild ? Slot.Root : "button";

	return (
		<Component
			className={buttonVariants({ variant, size, className })}
			type={asChild ? undefined : type}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
