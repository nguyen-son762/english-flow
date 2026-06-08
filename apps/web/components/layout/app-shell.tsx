import Link from "next/link";
import { BookMarked, BookOpen, Layers3, LayoutDashboard, LibraryBig, LogOut, ShieldCheck } from "lucide-react";
import { FormSubmitButton } from "@/components/form-submit-button";
import { Button } from "@/components/ui/button";
import { signOutAction } from "@/lib/auth-actions";
import { routes } from "@/lib/routes";

const navItems = [
  { href: routes.dashboard, label: "Dashboard", icon: LayoutDashboard },
  { href: routes.vocabulary, label: "Vocabulary", icon: BookOpen },
  { href: routes.notebook, label: "Notebook", icon: BookMarked },
  { href: routes.adminDashboard, label: "Admin", icon: ShieldCheck },
  { href: routes.adminTopics, label: "Topics", icon: Layers3 },
  { href: routes.adminVocabularies, label: "Words", icon: LibraryBig }
];

export function AppShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-[100dvh]">
      <a className="skip-link" href="#main-content">
        Bỏ qua điều hướng
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-white/82 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link
            className="flex min-w-0 items-center gap-3 rounded-md font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            href={routes.home}
            translate="no"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-sm text-primary-foreground">
              EF
            </span>
            <span className="hidden sm:inline">EnglishFlow</span>
          </Link>
          <nav aria-label="Điều hướng chính" className="flex min-w-0 gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button asChild className="shrink-0 text-muted-foreground hover:text-foreground" key={item.href} variant="ghost">
                  <Link href={item.href}>
                    <Icon aria-hidden="true" data-icon="inline-start" />
                    {item.label}
                  </Link>
                </Button>
              );
            })}
            <form action={signOutAction}>
              <FormSubmitButton
                className="shrink-0 text-muted-foreground hover:text-foreground"
                pendingLabel="Đang đăng xuất"
                variant="ghost"
              >
                <LogOut aria-hidden="true" data-icon="inline-start" />
                Đăng xuất
              </FormSubmitButton>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-6 md:py-8" id="main-content">
        {children}
      </main>
    </div>
  );
}
