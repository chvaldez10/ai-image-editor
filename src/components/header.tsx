"use client";

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { LayoutDashboard } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";

const homeLinks = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background text-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-2.5 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg px-1.5 text-sm font-semibold tracking-tight outline-offset-2 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring sm:px-2 sm:text-base"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={32}
            height={32}
            className="size-8 shrink-0"
          />
          <span>AI Image Generator</span>
        </Link>

        {pathname === "/" && (
          <nav
            aria-label="Main"
            className="hidden items-center gap-2 md:flex lg:gap-4"
          >
            {homeLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="rounded-md px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                {label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button
                type="button"
                variant="ghost"
                className="hidden sm:inline-flex"
              >
                Sign In
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button type="button" variant="primary">
                Get Started
              </Button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <Link
              href="/dashboard"
              aria-label="Dashboard"
              className={buttonVariants({
                variant: "ghost",
                className: "hidden sm:inline-flex",
              })}
            >
              <LayoutDashboard aria-hidden="true" />
              <span className="hidden md:inline">Dashboard</span>
            </Link>
            <UserButton
              appearance={{
                elements: { avatarBox: "size-8 rounded-lg border border-border" },
              }}
            />
          </Show>
        </div>
      </div>
    </header>
  );
};

export default Header;
