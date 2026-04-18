"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/careers", "Careers"],
  ["/events", "Events"],
  ["/contact", "Contact"],
  ["/support", "Support"],
  ["/admin", "Admin"]
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  const isHeroRoute = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 24);

      if (menuOpen || currentScrollY <= 24) {
        setNavVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      const scrollingDown = currentScrollY > lastScrollY.current + 4;
      const scrollingUp = currentScrollY < lastScrollY.current - 4;

      if (scrollingDown && currentScrollY > 120) {
        setNavVisible(false);
      } else if (scrollingUp) {
        setNavVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setNavVisible(true);
  }, [pathname]);

  useEffect(() => {
    const prefetchLinks = () => {
      links.forEach(([href]) => router.prefetch(href));
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(prefetchLinks);
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(prefetchLinks, 250);
    return () => window.clearTimeout(timeoutId);
  }, [router]);

  const shellStyles = useMemo(
    () => ({
      backgroundColor:
        scrolled || !isHeroRoute ? "rgba(255, 255, 255, 0.96)" : "rgba(255, 255, 255, 0.82)",
      borderColor:
        scrolled || !isHeroRoute ? "rgba(15, 23, 42, 0.08)" : "rgba(15, 23, 42, 0.05)",
      boxShadow:
        scrolled || !isHeroRoute
          ? "0 24px 60px rgba(15, 23, 42, 0.14)"
          : "0 12px 32px rgba(15, 23, 42, 0.08)"
    }),
    [isHeroRoute, scrolled]
  );

  return (
    <motion.header
      className="sticky top-0 z-50 pt-4"
      animate={{
        y: navVisible ? 0 : -120,
        opacity: navVisible ? 1 : 0
      }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container-shell">
        <motion.div
          className="premium-nav-shell"
          animate={shellStyles}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href="/" className="premium-brandmark">
            <Image
              src="/brand/elintz-logo.svg"
              alt="ELintz"
              width={180}
              height={60}
              priority
              className="premium-brandmark-logo"
            />
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {links.map(([href, label]) => {
              const active = pathname === href;

              return (
                <motion.div key={href} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href={href}
                    prefetch
                    onMouseEnter={() => router.prefetch(href)}
                    onFocus={() => router.prefetch(href)}
                    className={`premium-nav-link ${active ? "premium-nav-link-active" : ""}`}
                  >
                    {label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <button
            type="button"
            className="premium-menu-button md:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="premium-mobile-nav md:hidden"
            >
              <nav className="grid gap-2">
                {links.map(([href, label]) => (
                  <Link
                    key={href}
                    href={href}
                    prefetch
                    onMouseEnter={() => router.prefetch(href)}
                    onFocus={() => router.prefetch(href)}
                    className={`premium-mobile-link ${pathname === href ? "premium-mobile-link-active" : ""}`}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
