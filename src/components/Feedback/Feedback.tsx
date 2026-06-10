import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/Button/Button";

const MAX_RATING = 5;

const feedbackSchema = z.object({
  rating: z
    .number()
    .min(1, "Please select a rating")
    .max(MAX_RATING),
  comment: z
    .string()
    .max(500, "Comment must be 500 characters or fewer")
    .optional(),
});

export type FeedbackValues = z.infer<typeof feedbackSchema>;

export interface FeedbackWidgetProps {
  /** Heading shown above the rating. */
  title?: string;
  /** Whether to show the comment field. */
  showComment?: boolean;
  /** Max length for the comment field. */
  maxLength?: number;
  /** Called with the validated feedback values on submit. */
  onSubmit?: (values: FeedbackValues) => void;
  className?: string;
}

/* ------------------------------------------------------------------ */
/* StarRating — keyboard-accessible 1–5 rating                         */
/* ------------------------------------------------------------------ */

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
  invalid?: boolean;
}

function StarRating({ value, onChange, invalid }: StarRatingProps) {
  const [hover, setHover] = useState(0);
  const active = hover || value;
  return (
    <div
      role="radiogroup"
      aria-label="Rating"
      aria-invalid={invalid || undefined}
      className="flex items-center gap-1"
      data-slot="feedback-rating"
    >
      {Array.from({ length: MAX_RATING }, (_, i) => i + 1).map((star) => {
        const filled = star <= active;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            className={cn(
              "rounded-sm p-0.5 transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
            )}
          >
            <Star
              className={cn(
                "size-7 transition-colors",
                filled
                  ? "fill-warning text-warning"
                  : "fill-transparent text-muted-foreground",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FeedbackWidget                                                      */
/* ------------------------------------------------------------------ */

/**
 * UX4G feedback widget: a 1–5 star rating, an optional comment field and a
 * submit button, wired with react-hook-form + zod. Rating is required;
 * comment is optional. Shows a thank-you state after a successful submit.
 */
export function FeedbackWidget({
  title = "Was this page helpful?",
  showComment = true,
  maxLength = 500,
  onSubmit,
  className,
}: FeedbackWidgetProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    control,
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<FeedbackValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: { rating: 0 as unknown as number, comment: "" },
    mode: "onSubmit",
  });

  const submit = (values: FeedbackValues) => {
    onSubmit?.(values);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        data-slot="feedback"
        role="status"
        className={cn(
          "rounded-lg border border-border bg-success-subtle p-6 text-center",
          className,
        )}
      >
        <p className="text-base font-semibold text-foreground">Thank you!</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Your feedback helps us improve.
        </p>
      </div>
    );
  }

  return (
    <form
      data-slot="feedback"
      noValidate
      onSubmit={handleSubmit(submit)}
      className={cn(
        "flex flex-col gap-4 rounded-lg border border-border bg-card p-6 text-card-foreground",
        className,
      )}
    >
      <p className="text-base font-semibold">{title}</p>

      <Controller
        control={control}
        name="rating"
        render={({ field }) => (
          <StarRating
            value={field.value || 0}
            onChange={field.onChange}
            invalid={!!errors.rating}
          />
        )}
      />
      {errors.rating ? (
        <p className="text-sm font-medium text-destructive" role="alert">
          {errors.rating.message}
        </p>
      ) : null}

      {showComment ? (
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="feedback-comment"
            className="text-sm font-medium text-foreground"
          >
            Comments (optional)
          </label>
          <textarea
            id="feedback-comment"
            data-slot="feedback-comment"
            rows={3}
            maxLength={maxLength}
            placeholder="Tell us more…"
            aria-invalid={!!errors.comment}
            className={cn(
              "flex w-full resize-y rounded-lg border border-input bg-background px-3 py-[0.6rem] text-base/6 text-foreground transition-[color,border-color,box-shadow] duration-150",
              "placeholder:text-muted-foreground",
              "focus-visible:outline-none focus-visible:border-primary focus-visible:shadow-focus",
              "disabled:cursor-not-allowed disabled:opacity-60 disabled:resize-none",
              "aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:shadow-[0_0_0_4px_rgba(183,19,26,0.3)]",
            )}
            {...register("comment")}
          />
          {errors.comment ? (
            <p className="text-sm font-medium text-destructive" role="alert">
              {errors.comment.message}
            </p>
          ) : null}
        </div>
      ) : null}

      <Button type="submit" className="self-start">
        Submit feedback
      </Button>
    </form>
  );
}
