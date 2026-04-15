import { PaddingWrapper } from "@/components/padding-wrapper";

export default function LayoutWithPadding({
  children,
}: LayoutProps<"/[locale]">) {
  return <PaddingWrapper className="mt-24">{children}</PaddingWrapper>;
}
