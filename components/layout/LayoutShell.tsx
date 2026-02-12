import type { ReactNode } from "react";
import { HeaderNav } from "./HeaderNav";
import { FooterBasic } from "./FooterBasic";

interface LayoutShellProps {
  children: ReactNode;
}

export function LayoutShell({ children }: LayoutShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <HeaderNav />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
      <FooterBasic />
    </div>
  );
}

