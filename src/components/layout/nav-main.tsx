import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  ChartColumnIncreasing,
  LayoutDashboard,
  LayoutGrid,
  Receipt,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function NavMain() {
  const navData = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      url: "/",
    },
    {
      title: "Transactions",
      icon: Receipt,
      url: "/transactions",
    },
    {
      title: "Categories",
      icon: LayoutGrid,
      url: "/categories",
    },
    {
      title: "Analytics",
      icon: ChartColumnIncreasing,
      url: "/analytics",
    },
  ];

  const {pathname} = useLocation();
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Menu</SidebarGroupLabel>
       <SidebarMenu>
      {navData.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton isActive={pathname === item.url} render={<Link to={item.url} />} tooltip={item.title}>
            {item.icon && <item.icon />}
              <span>{item.title}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
    </SidebarGroup>
   
  );
}

export default NavMain;
