import { useState, type ComponentProps } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/Input/Input";

type SearchSize = "sm" | "md" | "lg";

export interface SearchProps
  extends Omit<ComponentProps<"form">, "onSubmit" | "onChange"> {
  /** Controlled value. Omit for uncontrolled usage (use `defaultValue`). */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  /** Fires on every keystroke (controlled usage). */
  onChange?: (value: string) => void;
  /** Fires when the form is submitted, with the current value. */
  onSearch?: (value: string) => void;
  /** Fires when the clear (X) button is pressed. */
  onClear?: () => void;
  /** Placeholder text for the field. */
  placeholder?: string;
  /** Accessible label for the search field. */
  label?: string;
  /** Visual size of the control. */
  searchSize?: SearchSize;
  disabled?: boolean;
}

const iconSize: Record<SearchSize, string> = {
  sm: "size-4",
  md: "size-4",
  lg: "size-5",
};

const padding: Record<SearchSize, string> = {
  sm: "pl-8 pr-8",
  md: "pl-9 pr-9",
  lg: "pl-11 pr-11",
};

const iconInset: Record<SearchSize, string> = {
  sm: "left-2.5",
  md: "left-3",
  lg: "left-3.5",
};

const clearInset: Record<SearchSize, string> = {
  sm: "right-1",
  md: "right-1.5",
  lg: "right-2",
};

/**
 * Accessible search field: a `<form role="search">` wrapping an `Input` with a
 * leading search icon and a clear button that appears when there is text.
 * Supports controlled (`value` + `onChange`) and uncontrolled (`defaultValue`)
 * usage. Calls `onSearch(value)` on submit and `onClear` when cleared.
 */
export function Search({
  value,
  defaultValue = "",
  onChange,
  onSearch,
  onClear,
  placeholder = "Search…",
  label = "Search",
  searchSize = "md",
  disabled,
  className,
  ...props
}: SearchProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = isControlled ? value : internal;

  const setValue = (next: string) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const handleClear = () => {
    setValue("");
    onClear?.();
  };

  return (
    <form
      data-slot="search"
      role="search"
      className={cn("relative w-full", className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSearch?.(current ?? "");
      }}
      {...props}
    >
      <SearchIcon
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
          iconSize[searchSize],
          iconInset[searchSize],
        )}
      />
      <Input
        type="search"
        role="searchbox"
        aria-label={label}
        inputSize={searchSize}
        placeholder={placeholder}
        disabled={disabled}
        value={current}
        onChange={(e) => setValue(e.target.value)}
        className={cn(
          "[&::-webkit-search-cancel-button]:appearance-none",
          padding[searchSize],
        )}
      />
      {current ? (
        <button
          type="button"
          data-slot="search-clear"
          aria-label="Clear search"
          onClick={handleClear}
          disabled={disabled}
          className={cn(
            "absolute top-1/2 flex -translate-y-1/2 items-center justify-center rounded-sm p-1 text-muted-foreground transition-colors",
            "hover:text-foreground",
            "focus-visible:outline-none focus-visible:shadow-focus",
            "disabled:pointer-events-none disabled:opacity-60",
            clearInset[searchSize],
          )}
        >
          <X className={iconSize[searchSize]} />
        </button>
      ) : null}
    </form>
  );
}
