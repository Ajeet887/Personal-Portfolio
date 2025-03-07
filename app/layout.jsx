// components/layout/Layout.jsx (or .js/tsx/ts)
import "./globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "My-Portfolio",
  description: "Portfolio",
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
      <Navbar className="md:flex hidden"/>
        <SidebarProvider className="md:hidden" >
          <AppSidebar className="md:hidden" />
          <main> 
            <SidebarTrigger className="md:hidden flex fixed right-8 top-[45px] text-white bg-green-500 hover:bg-green-700" />
          </main>
        </SidebarProvider>
        <main>{children}</main>
      </body>
    </html>
  );
}
