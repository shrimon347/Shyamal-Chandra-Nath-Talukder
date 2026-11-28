"use client"

import * as React from "react"
import Link from "next/link"
import {
  BriefcaseIcon,
  FileTextIcon,
  GraduationCapIcon,
  LayoutDashboardIcon,
  LightbulbIcon,
  MailIcon,
  NewspaperIcon,
  Settings2Icon,
  SparklesIcon,
  UserIcon,
} from "lucide-react"

import { NavMain } from "@/components/admin/nav-main"
import { NavUser } from "@/components/admin/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/admin/ui/sidebar"
import { tables } from "@/lib/admin/tables"

const groupIcons: Record<string, React.ReactNode> = {
  Content: <FileTextIcon />,
  Hero: <SparklesIcon />,
  About: <UserIcon />,
  Expertise: <LightbulbIcon />,
  Career: <BriefcaseIcon />,
  Education: <GraduationCapIcon />,
  Contact: <MailIcon />,
  Articles: <NewspaperIcon />,
  Settings: <Settings2Icon />,
}

// Sidebar groups follow the `group` of each table in lib/admin/tables.ts.
const navMain = Object.entries(tables).reduce<
  { title: string; icon: React.ReactNode; items: { title: string; url: string }[] }[]
>((groups, [key, table]) => {
  let group = groups.find((g) => g.title === table.group)
  if (!group) {
    group = { title: table.group, icon: groupIcons[table.group], items: [] }
    groups.push(group)
  }
  group.items.push({ title: table.label, url: `/admin/${key}` })
  return groups
}, [])

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  user: { name: string; email: string }
  brand: { initials: string; name: string }
}

export function AppSidebar({ user, brand, ...props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/admin" />}>
              <div className="flex aspect-square size-8 items-center justify-center bg-sidebar-primary font-heading text-xs font-extrabold text-sidebar-primary-foreground">
                {brand.initials}
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-heading font-bold">{brand.name}</span>
                <span className="truncate text-xs opacity-70">Site admin</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain
          dashboard={{ title: "Dashboard", url: "/admin", icon: <LayoutDashboardIcon /> }}
          items={navMain}
        />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
