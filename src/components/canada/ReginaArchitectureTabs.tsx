"use client";

import React, { useId, useRef, useState } from "react";
import { CheckCircle2, Cpu, Factory, ShieldCheck } from "lucide-react";
import styles from "./CanadaRegional.module.css";

type TabKey = "industry" | "architecture" | "compliance";

const tabs: { key: TabKey; label: string }[] = [
  { key: "industry", label: "By Industry" },
  { key: "architecture", label: "By Architecture" },
  { key: "compliance", label: "By Compliance" },
];

export const ReginaArchitectureTabs: React.FC = () => {
  const [active, setActive] = useState<TabKey>("industry");
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <div className={styles.tabs}>
      <div
        className={styles.tabList}
        role="tablist"
        aria-label="Regina modernization views"
      >
        {tabs.map((tab, index) => {
          const isActive = active === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`${id}-${tab.key}`}
              aria-controls={`${id}-panel`}
              tabIndex={isActive ? 0 : -1}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              aria-selected={isActive}
              onClick={() => setActive(tab.key)}
              onKeyDown={(event) => {
                let next = index;
                if (event.key === "ArrowRight")
                  next = (index + 1) % tabs.length;
                else if (event.key === "ArrowLeft")
                  next = (index + tabs.length - 1) % tabs.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = tabs.length - 1;
                else return;
                event.preventDefault();
                setActive(tabs[next].key);
                tabRefs.current[next]?.focus();
              }}
              className={`${styles.tab} ${isActive ? styles.activeTab : ""}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-${active}`}
        tabIndex={0}
        className={styles.tabPanel}
      >
        {active === "industry" && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#F5F6F8] p-6 flex flex-col md:flex-row gap-5 items-start">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <Factory className="w-6 h-6 text-[#0D9488]" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#111827] mb-1.5">
                  Agribusiness &amp; Input Suppliers
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">
                  Replace disconnected Access databases and Excel lot trackers
                  with cloud inventory, grower portals, and automated
                  seeding/harvest peak scaling.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#0D9488] px-3 py-1 text-[11px] font-semibold text-white">
                    Field Order Capture
                  </span>
                  <span className="rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-semibold text-white">
                    Farm-Input PST Rules
                  </span>
                  <span className="rounded-full bg-[#7C3AED] px-3 py-1 text-[11px] font-semibold text-white">
                    Cloud Inventory
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F5F6F8] p-6 flex flex-col md:flex-row gap-5 items-start">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <Cpu className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#111827] mb-1.5">
                  Advanced Manufacturing &amp; Fabrication
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">
                  Bridge shop-floor job travelers, CAD/BOM revisions, and legacy
                  accounting (Sage, Dynamics, or SherpaERP) into a single
                  real-time production console.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#0D9488] px-3 py-1 text-[11px] font-semibold text-white">
                    WIP Telemetry
                  </span>
                  <span className="rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-semibold text-white">
                    BOM Revision Sync
                  </span>
                  <span className="rounded-full bg-[#7C3AED] px-3 py-1 text-[11px] font-semibold text-white">
                    QA Audit Trails
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F5F6F8] p-6 flex flex-col md:flex-row gap-5 items-start">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#7C3AED]" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#111827] mb-1.5">
                  GTH Freight &amp; Energy Services
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">
                  Eliminate double-entry between dispatch sheets, bill-of-lading
                  PDFs, and invoicing for operators around Regina&apos;s Global
                  Transportation Hub.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#0D9488] px-3 py-1 text-[11px] font-semibold text-white">
                    AI BOL Extraction
                  </span>
                  <span className="rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-semibold text-white">
                    REST / Webhook ERP Sync
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {active === "architecture" && (
          <div className="grid gap-6 md:grid-cols-2 items-center rounded-2xl bg-[#F5F6F8] p-6 md:p-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#111827]">
                Strangler-Fig Migration: Zero Big-Bang Cutover Risk
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Instead of shutting down your legacy desktop or on-premise SQL
                system, we wrap it with a typed API bridge, sync operational
                records in parallel, and migrate one high-friction module at a
                time.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                  <div className="font-mono text-[11px] font-semibold text-[#0D9488]">
                    STAGE 01
                  </div>
                  <div className="text-sm font-bold text-[#111827]">
                    Read-Only API Mirror
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                  <div className="font-mono text-[11px] font-semibold text-[#2563EB]">
                    STAGE 02
                  </div>
                  <div className="text-sm font-bold text-[#111827]">
                    Cloud Web Portal
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                  <div className="font-mono text-[11px] font-semibold text-[#7C3AED]">
                    STAGE 03
                  </div>
                  <div className="text-sm font-bold text-[#111827]">
                    Two-Way ERP Sync
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3.5">
                  <div className="font-mono text-[11px] font-semibold text-[#E11D48]">
                    STAGE 04
                  </div>
                  <div className="text-sm font-bold text-[#111827]">
                    Legacy Decommission
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 font-mono text-xs text-slate-700 space-y-2.5">
              <div className="text-[#0D9488] font-bold mb-2">
                / ORTHOGONAL MIGRATION TOPOLOGY
              </div>
              <div className="rounded-lg bg-[#F5F6F8] border border-slate-200 px-3.5 py-2.5 flex justify-between">
                <span>[Legacy On-Prem SQL / Desktop ERP]</span>
                <span className="text-amber-600 font-bold">READ/WRITE</span>
              </div>
              <div className="pl-5 text-slate-400">
                ├─── Typed Sync Worker (Node.js)
              </div>
              <div className="rounded-lg bg-[#ECFDF5] border border-[#0D9488]/30 px-3.5 py-2.5 flex justify-between">
                <span>[Next.js Cloud Portal + PostgreSQL]</span>
                <span className="text-[#0D9488] font-bold">ACTIVE</span>
              </div>
              <div className="pl-5 text-slate-400">
                └─── Automated Regression Suite
              </div>
              <div className="rounded-lg bg-[#EFF6FF] border border-[#2563EB]/30 px-3.5 py-2.5 flex justify-between">
                <span>[SK 11% Tax + PIPEDA Audit Log]</span>
                <span className="text-[#2563EB] font-bold">VERIFIED</span>
              </div>
            </div>
          </div>
        )}

        {active === "compliance" && (
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl bg-[#FDF8E8] p-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-3 py-1 text-[11px] font-semibold text-white mb-3">
                TAX ENGINE
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">
                Saskatchewan 11% (5% GST + 6% PST)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Configurable line-item tax rules supporting 5% federal GST + 6%
                provincial PST, agricultural exemption certificates, and
                interprovincial shipping overrides.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F5EEFF] p-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED] px-3 py-1 text-[11px] font-semibold text-white mb-3">
                PRIVACY
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">
                PIPEDA Commercial Data Controls
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Role-based access control (RBAC), encrypted transit/storage,
                consent capture, and breach-logging structures aligned with
                Canada&apos;s federal PIPEDA requirements.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FFF1F2] p-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D48] px-3 py-1 text-[11px] font-semibold text-white mb-3">
                OWNERSHIP
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">
                100% Source Code &amp; Data Ownership
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                No vendor lock-in or per-seat SaaS escalation. Your Regina team
                receives full Git repository ownership, architecture docs,
                automated tests, and handover training.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
