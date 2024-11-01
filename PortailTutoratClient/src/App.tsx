import { useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { H2, P } from './components/ui/typography';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from './components/ui/sidebar';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader></SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Mon espace</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <a>
                        <span>Mes rendez-vous</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup></SidebarGroup>
          </SidebarContent>
          <SidebarFooter></SidebarFooter>
        </Sidebar>
        <div>
          <H2>Plateforme de tutorat en React avec shadcn</H2>
          <P>Compteur de clic: {count}</P>
          <Button
            onClick={() => setCount((prev) => prev + 1)}
            variant={'default'}
          >
            Bouton shadcn
          </Button>
        </div>
      </SidebarProvider>
    </>
  );
}

export default App;
