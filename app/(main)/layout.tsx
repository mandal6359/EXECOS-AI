import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import { auth, currentUser } from "@clerk/nextjs/server";
import { HomeIcon, MailIcon, SettingsIcon, ZapIcon } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { UpgradeButton } from "@/components/ui/upgrade-button";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  //check if user is authenticated
  const { userId } = await auth();
  if (!userId) {
    redirect("/auth/sign-in");
  }

  //if not, redirect to login
  // if authenticated, show the children
  let clerkUser = null;
  try {
    clerkUser = await currentUser();
  } catch (error) {
    console.error("Failed to fetch current user:", error);
    // Continue without user details, we have userId from auth()
  }

  //isPaiduser

  const isPaidUser = true; // Temporarily set to true for development

  const navItems = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: HomeIcon,
    },
    {
      label: "Monitoring",
      href: "/monitoring",
      icon: MailIcon,
    },
    {
      label: "Settings",
      href: "/setting",
      icon: SettingsIcon,
    },
  ];

  return (
    <div className="layout-wrapper">
      <aside className="sidebar-container">
        <div className="sidebar-inner">
          <div className="logo-container">
            <Link href="/">
              <span className="logo-text">ExecOS</span>
            </Link>
          </div>
          <nav className="sidebar-nav">
            {navItems.map((item) => (
              <Link href={item.href} key={item.href}>
                <Button variant="ghost" className="sidebar-nav-button">
                  <item.icon className="sidebar-icon" />
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
          {!isPaidUser && (
            <div className="sidebar-section">
              <div className="upgrade-card">
                <div className="upgrade-card-header">
                  <ZapIcon className="sidebar-icon" />
                  <span className="font-semibold">Upgrade to Pro</span>
                </div>
                <p className="upgrade-card-text">Unlock autonomous AI agents</p>
                <UpgradeButton variant="secondary" className="w-full">
                  Upgrade Now
                </UpgradeButton>
              </div>
            </div>
          )}

          <div className="sidebar-section">
            <div className="user-profile">
              <UserButton />
              {isPaidUser && <Badge>Pro</Badge>}
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div className="main-content-inner">{children}</div>
      </main>
    </div>
  );
}