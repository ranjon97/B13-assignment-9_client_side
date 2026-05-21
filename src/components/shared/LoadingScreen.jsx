export const LoadingScreen = () => (
  <div className="flex min-h-screen items-center justify-center bg-white dark:bg-ink-950">
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 rounded-full border-4 border-brand-100 dark:border-ink-800" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-brand-600" />
      </div>
      <p className="text-sm font-medium text-ink-500 dark:text-ink-400">
        Loading...
      </p>
    </div>
  </div>
);

export const Spinner = ({ size = "md" }) => {
  const sizeMap = { sm: "h-4 w-4 border-2", md: "h-6 w-6 border-2", lg: "h-10 w-10 border-[3px]" };
  return (
    <span
      className={`inline-block animate-spin rounded-full border-brand-200 border-t-brand-600 ${sizeMap[size]}`}
      role="status"
      aria-label="Loading"
    />
  );
};
