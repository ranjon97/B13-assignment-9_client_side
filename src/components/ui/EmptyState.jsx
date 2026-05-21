import { PawPrint } from "lucide-react";

export const EmptyState = ({
  icon: Icon = PawPrint,
  title = "Nothing here yet",
  description = "When data appears, it will show up here.",
  action,
}) => (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 mb-4">
      <Icon className="h-7 w-7" />
    </div>
    <h3 className="font-display text-xl font-bold text-ink-900 dark:text-ink-50">
      {title}
    </h3>
    <p className="mt-1 text-sm text-ink-500 dark:text-ink-400 max-w-md">
      {description}
    </p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);
