"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuIcon } from "lucide-react";

import { BrandWordmark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mainNav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon-lg" aria-label="Open menu" className="lg:hidden">
            <MenuIcon />
          </Button>
        }
      />
      <SheetContent side="right" className="w-[86vw] max-w-sm">
        <SheetHeader className="border-b">
          <SheetTitle className="text-left">
            <BrandWordmark className="h-10 max-w-[9rem] sm:h-11" />
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 p-4" aria-label="Mobile">
          <Link
            href="/"
            onClick={close}
            className={cn(
              "rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted",
              pathname === "/" && "bg-muted text-primary"
            )}
          >
            Home
          </Link>
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className={cn(
                "rounded-lg px-3 py-2.5 transition-colors hover:bg-muted",
                pathname.startsWith(item.href) && "bg-muted text-primary"
              )}
            >
              <span className="block text-base font-medium">{item.title}</span>
              {item.description ? (
                <span className="block text-xs text-muted-foreground">
                  {item.description}
                </span>
              ) : null}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={close}
            className="mt-3 rounded-lg bg-primary px-3 py-2.5 text-center text-base font-semibold text-primary-foreground"
          >
            List Your Property or Business
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
