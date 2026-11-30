import type { ReactNode } from "react";
import "./styles/Pane.css";
import { SearchBar } from "./SearchBar";

interface PagePaneProps {
  placeholder?: string;
  children?: ReactNode;
}

export const PagePane = ({
  placeholder = "results...",
  children,
}: PagePaneProps) => {
  return (
    <div className="page-pane">
      <SearchBar />
      <main id="dashboard-content" className="page-pane-content" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
};
