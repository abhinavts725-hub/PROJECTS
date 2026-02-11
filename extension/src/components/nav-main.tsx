import {
  CloudSun,
  Flame,
  FlaskConical,
  History,
  Home,
  Search,
} from "lucide-react";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "react-router";

export function NavMain() {
  const { pathname } = useLocation();

  const isActive = (path: string) => pathname === path;
  return (
    <SidebarGroup>
      <SidebarMenu>
        <SidebarMenuItem>
          <Link to={"/home"}>
            <SidebarMenuButton
              tooltip={"Home"}
              className={isActive("/home") ? "bg-accent text-white" : ""}
            >
              <Home />
              <span>Home</span>
            </SidebarMenuButton>
          </Link>

          <Link to={"/search"}>
            <SidebarMenuButton
              tooltip={"Search"}
              className={isActive("/search") ? "bg-accent text-white" : ""}
            >
              <Search />
              <span>Search</span>
            </SidebarMenuButton>
          </Link>

          <Link to={"/trend"}>
            <SidebarMenuButton
              tooltip={"Trending"}
              className={isActive("/trend") ? "bg-accent text-white" : ""}
            >
              <Flame />
              <span>Trending</span>
            </SidebarMenuButton>
          </Link>

          <Link to={"/labs"}>
            <SidebarMenuButton
              tooltip={"Labs"}
              className={isActive("/labs") ? "bg-accent text-white" : ""}
            >
              <FlaskConical />
              <span>Labs</span>
            </SidebarMenuButton>
          </Link>

          <Link to={"/history"}>
            <SidebarMenuButton
              tooltip={"History"}
              className={isActive("/history") ? "bg-accent text-white" : ""}
            >
              <History />
              <span>History</span>
            </SidebarMenuButton>
          </Link>

          <Link to={"/weather"}>
            <SidebarMenuButton
              tooltip={"Weather"}
              className={isActive("/weather") ? "bg-accent text-white" : ""}
            >
              <CloudSun />
              <span>Weather</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
