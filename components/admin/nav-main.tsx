"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { ChevronRightIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/admin/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/admin/ui/sidebar"

type NavItem = { title: string; url: string; icon?: React.ReactNode }

export function NavMain({
  dashboard,
  items,
}: {
  dashboard: NavItem
  items: { title: string; icon?: React.ReactNode; items: { title: string; url: string }[] }[]
}) {
  const pathname = usePathname()
  const isActive = (url: string) => pathname === url || pathname.startsWith(`${url}/`)
  // Controlled: a group follows the current page until the user opens or closes it.
  const [toggled, setToggled] = useState<Record<string, boolean>>({})

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Manage</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            tooltip={dashboard.title}
            isActive={pathname === dashboard.url}
            render={<Link href={dashboard.url} />}
          >
            {dashboard.icon}
            <span>{dashboard.title}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        {items.map((item) => {
          const groupActive = item.items.some((sub) => isActive(sub.url))
          return (
            <Collapsible
              key={item.title}
              open={toggled[item.title] ?? groupActive}
              onOpenChange={(open) => setToggled((prev) => ({ ...prev, [item.title]: open }))}
              className="group/collapsible"
              render={<SidebarMenuItem />}
            >
              <CollapsibleTrigger
                render={<SidebarMenuButton tooltip={item.title} isActive={groupActive} />}
              >
                {item.icon}
                <span>{item.title}</span>
                <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton
                        isActive={isActive(subItem.url)}
                        render={<Link href={subItem.url} />}
                      >
                        <span>{subItem.title}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}
