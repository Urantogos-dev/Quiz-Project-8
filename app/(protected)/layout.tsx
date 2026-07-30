"use client";

import { SignedIn, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import Navbar from "@/components/Navbar";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !user) {
      router.push("/login");
    }
  }, [user, isLoaded, router]);

  if (!isLoaded || !user) {
    return null;
  }

  return (
    <SignedIn>
      <Navbar />

      <SidebarProvider>
        <div className="flex w-full min-h-screen pt-20">
          <AppSidebar />

          <div className="flex-1 flex flex-col">
            <div className="p-2">
              <SidebarTrigger />
            </div>

            <main className="w-full flex-1 flex justify-center items-start pt-6 pb-20">
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </SignedIn>
  );
}
