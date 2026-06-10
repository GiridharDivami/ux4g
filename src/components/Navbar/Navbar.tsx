import {
  type ComponentProps,
  createContext,
  useContext,
  useId,
  useState,
} from "react";
import { Slot } from "@radix-ui/react-slot";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * UX4G Navbar — a native, responsive top navigation bar. Government-style:
 * brand on the left, navigation links in the middle, optional right-aligned
 * actions. On narrow screens `NavbarToggle` shows a hamburger that opens the
 * collapsible menu (`NavbarContent`) and flips `aria-expanded`.
 */
interface NavbarContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  menuId: string;
}

const NavbarContext = createContext<NavbarContextValue | null>(null);

function useNavbar() {
  const ctx = useContext(NavbarContext);
  if (!ctx) throw new Error("Navbar components must be used within <Navbar>");
  return ctx;
}

export function Navbar({ className, children, ...props }: ComponentProps<"nav">) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  return (
    <NavbarContext.Provider value={{ open, setOpen, menuId }}>
      <nav
        data-slot="navbar"
        data-state={open ? "open" : "closed"}
        className={cn(
          "flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border bg-card px-4 py-3 text-card-foreground",
          className,
        )}
        {...props}
      >
        {children}
      </nav>
    </NavbarContext.Provider>
  );
}

export interface NavbarBrandProps extends ComponentProps<"a"> {
  asChild?: boolean;
}

export function NavbarBrand({
  className,
  asChild = false,
  ...props
}: NavbarBrandProps) {
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      data-slot="navbar-brand"
      className={cn(
        "mr-2 flex items-center gap-2 text-base font-semibold text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function NavbarToggle({
  className,
  onClick,
  "aria-label": ariaLabel = "Toggle navigation menu",
  ...props
}: ComponentProps<"button">) {
  const { open, setOpen, menuId } = useNavbar();
  return (
    <button
      type="button"
      data-slot="navbar-toggle"
      aria-label={ariaLabel}
      aria-expanded={open}
      aria-controls={menuId}
      onClick={(e) => {
        setOpen(!open);
        onClick?.(e);
      }}
      className={cn(
        "ml-auto inline-flex size-10 items-center justify-center rounded-md text-foreground md:hidden",
        "transition-colors hover:bg-muted",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "[&_svg]:size-5",
        className,
      )}
      {...props}
    >
      {open ? <X aria-hidden /> : <Menu aria-hidden />}
    </button>
  );
}

export function NavbarContent({ className, ...props }: ComponentProps<"div">) {
  const { open, menuId } = useNavbar();
  return (
    <div
      id={menuId}
      data-slot="navbar-content"
      data-state={open ? "open" : "closed"}
      className={cn(
        "w-full flex-col gap-1 md:flex md:w-auto md:flex-1 md:flex-row md:items-center md:gap-2",
        open ? "flex" : "hidden",
        className,
      )}
      {...props}
    />
  );
}

export interface NavbarItemProps extends ComponentProps<"a"> {
  asChild?: boolean;
  active?: boolean;
}

export function NavbarItem({
  className,
  asChild = false,
  active = false,
  ...props
}: NavbarItemProps) {
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      data-slot="navbar-item"
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-md px-3 py-2 text-sm/5 font-medium text-muted-foreground transition-colors",
        "hover:bg-muted hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "data-[active]:text-primary data-[active]:bg-primary/10",
        className,
      )}
      {...props}
    />
  );
}
