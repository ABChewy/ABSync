type PlaceholderTextProps = {
  children: string;
};

export function PlaceholderText({ children }: PlaceholderTextProps) {
  return (
    <p className="rounded-xl border border-dashed border-border/80 bg-background/40 px-4 py-6 text-center text-sm leading-relaxed text-muted">
      {children}
    </p>
  );
}
