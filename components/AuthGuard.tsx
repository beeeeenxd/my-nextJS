"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isAdminAuthenticated } from "../lib/adminAuth";

const publicPaths = ["/login", "/signup"];

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const isPublic = publicPaths.includes(pathname);
    const authenticated = isAdminAuthenticated();

    if (!authenticated && !isPublic) {
      router.replace("/login");
      return;
    }

    if (authenticated && pathname === "/login") {
      router.replace("/admin/dashboard");
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return null;
  }

  return <>{children}</>;
}
