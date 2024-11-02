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
  SidebarTrigger,
} from './components/ui/sidebar';
import Layout from './components/sidebar/layout';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Layout>
        <H2>Plateforme de tutorat en React avec shadcn</H2>
        <P>Compteur de clic: {count}</P>
        <Button
          onClick={() => setCount((prev) => prev + 1)}
          variant={'default'}
        >
          Bouton shadcn
        </Button>
      </Layout>
    </>
  );
}

export default App;
