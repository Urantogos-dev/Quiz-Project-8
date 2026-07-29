"use client";

import { useEffect, useState } from "react";
import { ArticleType } from "@/lib/type";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const [history, setHistory] = useState<ArticleType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getArticles = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/articles");

      if (!res.ok) return;

      const data = await res.json();

      if (Array.isArray(data)) {
        setHistory(data);
      }
    } catch (error) {
      console.error("Failed to fetch articles history:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getArticles();
  }, []);

  return (
    <Sidebar collapsible="icon">
      <SidebarContent className="mt-20">
        <SidebarGroup>
          <SidebarGroupLabel>History</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {loading ? (
                <div className="p-2 text-xs text-gray-400">Loading...</div>
              ) : history.length === 0 ? (
                <div className="p-2 text-xs text-gray-400">No history yet</div>
              ) : (
                history.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton tooltip={item.title}>
                      <span className="truncate">{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
