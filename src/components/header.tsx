"use client";

import { SignInButton, SignUpButton, useAuth, UserButton } from "@clerk/nextjs";
import { Authenticated, Unauthenticated } from "convex/react";
import { ArrowUpRight, LayoutDashboard, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BarLoader } from "react-spinners";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useStoreUserEffect } from "@/hooks/use-store-user-effect";

const isConvexConfigured = Boolean(process.env.NEXT_PUBLIC_CONVEX_URL);

const homeLinks = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

function HomeNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 48rem)");
    function closeAtDesktopWidth() {
      if (desktop.matches) setMenuOpen(false);
    }

    desktop.addEventListener("change", closeAtDesktopWidth);
    closeAtDesktopWidth();
    return () => desktop.removeEventListener("change", closeAtDesktopWidth);
  }, [menuOpen]);

  return (
    <>
      <nav
        aria-label="Main"
        className="hidden items-center gap-0.5 rounded-full border border-border bg-muted/45 p-1 md:flex"
      >
        {homeLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring lg:px-4"
          >
            {label}
          </Link>
        ))}
      </nav>
      <DropdownMenu modal={false} open={menuOpen} onOpenChange={setMenuOpen}>
        <DropdownMenuTrigger
          render={<Button variant="ghost" size="icon" />}
          aria-label="Main navigation"
          className="size-11 rounded-xl border border-border text-muted-foreground md:hidden"
        >
          <Menu aria-hidden="true" className="size-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={8}
          className="w-40 rounded-xl md:hidden"
        >
          {homeLinks.map(({ href, label }) => (
            <DropdownMenuItem
              key={href}
              render={<Link href={href} />}
              className="min-h-11 px-3"
            >
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

function AccountControls() {
  const { isLoaded, isSignedIn } = useAuth();
  const signedOutControls = (
    <>
      <SignInButton mode="modal">
        <Button
          type="button"
          variant="ghost"
          className="h-11 rounded-xl px-1.5 text-xs sm:px-3 sm:text-sm"
        >
          Sign In
        </Button>
      </SignInButton>
      <SignUpButton mode="modal">
        <Button
          type="button"
          variant="primary"
          className="h-11 rounded-xl px-2 text-xs sm:px-3 sm:text-sm"
        >
          Get Started
          <ArrowUpRight aria-hidden="true" className="hidden sm:block" />
        </Button>
      </SignUpButton>
    </>
  );
  const signedInControls = (
    <>
      <Link
        href="/dashboard"
        aria-label="Dashboard"
        className={buttonVariants({
          variant: "ghost",
          className: "size-11 rounded-xl md:w-auto md:px-3",
        })}
      >
        <LayoutDashboard aria-hidden="true" />
        <span className="hidden md:inline">Dashboard</span>
      </Link>
      <UserButton
        appearance={{
          elements: {
            userButtonTrigger:
              "size-11 justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-ring",
            avatarBox: "size-8 rounded-lg border border-border",
          },
        }}
      />
    </>
  );

  return (
    <div className="col-start-3 flex items-center gap-0.5 justify-self-end sm:gap-1.5">
      {isConvexConfigured ? (
        <>
          <Unauthenticated>{signedOutControls}</Unauthenticated>
          <Authenticated>{signedInControls}</Authenticated>
        </>
      ) : (
        isLoaded && (isSignedIn ? signedInControls : signedOutControls)
      )}
    </div>
  );
}

function AccountLoadingBar() {
  const { isLoading } = useStoreUserEffect();

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
      <span role="status" className="sr-only">
        {isLoading ? "Loading account…" : ""}
      </span>
      <BarLoader
        loading={isLoading}
        width="95%"
        color="#06b6d4"
        aria-hidden="true"
      />
    </div>
  );
}

const Header = () => {
  const isHome = usePathname() === "/";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 text-foreground backdrop-blur-lg">
      <div className="mx-auto grid min-h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-1.5 px-3 py-2 sm:gap-3 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 min-w-0 items-center gap-1.5 justify-self-start rounded-xl text-xs/tight font-semibold tracking-tight outline-offset-2 transition-colors hover:text-foreground/75 focus-visible:outline-2 focus-visible:outline-ring sm:gap-2.5 sm:text-sm/tight"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={36}
            height={36}
            className="size-7 shrink-0 rounded-lg bg-muted p-0.5 ring-1 ring-border sm:size-9 sm:p-1"
          />
          <span>AI Image Generator</span>
        </Link>

        {isHome && <HomeNavigation />}

        <AccountControls />
      </div>
      {isConvexConfigured && <AccountLoadingBar />}
    </header>
  );
};

export default Header;
