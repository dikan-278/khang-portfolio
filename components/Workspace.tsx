"use client";

import { useEffect } from "react";
import { RunProvider, useRun } from "@/lib/RunContext";
import { SECTION_ORDER, type SectionId } from "@/lib/surface";
import ScrollCraftMount from "./ScrollCraftMount";
import Sidebar from "./surface/Sidebar";
import TopBar from "./surface/TopBar";
import StatusBar from "./surface/StatusBar";
import Overview from "./surface/Overview";
import Inbox from "./surface/Inbox";
import AgentRun from "./surface/AgentRun";
import Records from "./surface/Records";
import History from "./surface/History";
import Credentials from "./surface/Credentials";
import Composer from "./surface/Composer";

function ActiveSectionWatcher() {
  const { setActive } = useRun();
  useEffect(() => {
    const els = SECTION_ORDER.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    // A section counts as current while it crosses the middle band of the
    // viewport, which is where the reader's eye is.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [setActive]);
  return null;
}

export default function Workspace() {
  return (
    <RunProvider>
      <span data-sc-progress aria-hidden="true" />
      <div className="ws">
        <Sidebar />
        <div className="ws-main">
          <TopBar />
          <main id="top" className="ws-content">
            <Overview />
            <Inbox />
            <AgentRun />
            <Records />
            <History />
            <Credentials />
            <Composer />
          </main>
        </div>
      </div>
      <StatusBar />
      <ActiveSectionWatcher />
      <ScrollCraftMount />
    </RunProvider>
  );
}
