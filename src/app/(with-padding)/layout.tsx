export default function LayoutWithPadding({ children }: LayoutProps<"/">) {
  return (
    <div className="mt-4 px-4 tracking-tighter md:px-20 lg:px-38">
      {children}
    </div>
  );
}
