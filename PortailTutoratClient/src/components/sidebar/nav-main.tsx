'use client';

import { ChevronRight } from 'lucide-react';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { TNavItem } from './app-sidebar.types';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { LanguageToggle } from '../i18n-toggle/language-toggle';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { useAuthentication } from '../auth/use-authentication';
import { Role } from '@/enums/roles';

export function NavMain({ items }: { items: TNavItem[] }) {
  const { t } = useTranslation();
  const { user } = useAuthentication();
  const location = useLocation();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Menu</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item, i) => {
          {
            if (i == 1 && !user?.role.includes(Role.Tutor)) {
              return '';
            }
          }

          if (!item.items) {
            return (
              <SidebarMenuItem>
                <Link to={item.url} className="w-full">
                  <SidebarMenuButton
                    isActive={location.pathname == item.url}
                    tooltip={t(`sidebar.${item.title}`)}
                  >
                    {item.icon && <item.icon />}
                    <span>{t(`sidebar.${item.title}`)}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          }

          return (
            <Collapsible
              key={item.title}
              asChild
              defaultOpen={item.isActive}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger className="flex w-full items-center gap-2">
                  <Link to={item.url} className="w-full">
                    <SidebarMenuButton
                      isActive={location.pathname == item.url}
                      tooltip={t(`sidebar.${item.title}`)}
                    >
                      {item.icon && <item.icon />}
                      <span>{t(`sidebar.${item.title}`)}</span>
                    </SidebarMenuButton>
                  </Link>
                  <ChevronRight
                    size={18}
                    className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
                  />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.items?.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton
                          isActive={location.pathname == subItem.url}
                          asChild
                        >
                          <Link to={subItem.url}>
                            <span>{t(`sidebar.${subItem.title}`)}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
        <SidebarSeparator />
        <ThemeToggle />
        <LanguageToggle />
      </SidebarMenu>
    </SidebarGroup>
  );
}
