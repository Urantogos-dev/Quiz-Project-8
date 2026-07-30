"use client";

import { useEffect, useState } from "react";
import { ArticleType } from "@/lib/type";
import { Trash2 } from "lucide-react";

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

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();

    if (!confirm("Энэ түүхийг устгах уу?")) return;

    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setHistory((prev) => prev.filter((item) => item.id !== id));
      } else {
        alert("Устгахад алдаа гарлаа");
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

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
                  <SidebarMenuItem
                    key={item.id}
                    className="group/item relative"
                  >
                    <SidebarMenuButton tooltip={item.title} className="pr-8">
                      <span className="truncate">{item.title}</span>
                    </SidebarMenuButton>
                    <button
                      onClick={(e) => handleDelete(e, item.id)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover/item:opacity-100 transition-opacity rounded-md hover:bg-gray-100"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
