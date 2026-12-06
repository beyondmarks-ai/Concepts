import WorkspaceSidebar from "./WorkspaceSidebar";

export default function AtlasShell({ children, showSidebar = true }) {
  return <>
    {showSidebar && <WorkspaceSidebar />}
    <div className="atlas-surface" data-with-sidebar={showSidebar ? "" : undefined}>{children}</div>
  </>;
}
