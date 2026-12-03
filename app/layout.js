import WorkspaceSidebar from "./WorkspaceSidebar";
import "./workspace-sidebar.css";

export const metadata = {
  title: "AI Atlas · Learn visually",
  description:
    "Animated, narrated courses on AI agents, Azure, operations, algorithms and system design.",
  icons: { icon: "/brand/cft-logo.jpg", apple: "/brand/icon-180.png" },
  manifest: "/manifest.webmanifest",
};
export const viewport = { viewportFit: "cover", themeColor: "#f4f8fc" };
export default function Layout({ children }) {
  return (
    <html
      lang="en"
      data-palette="ocean"
      data-theme="light"
      data-font="jakarta"
      data-size="m"
      suppressHydrationWarning
    >
      <body><WorkspaceSidebar/><div className="atlas-surface">{children}</div></body>
    </html>
  );
}
