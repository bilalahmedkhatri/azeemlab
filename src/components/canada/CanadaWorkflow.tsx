"use client";

import { useEffect, useId, useRef } from "react";
import { gsap } from "gsap";
import {
  BarChart3,
  Bell,
  BriefcaseBusiness,
  Check,
  ClipboardCheck,
  Code2,
  Cog,
  Home,
  Mail,
  MessageSquare,
  PencilRuler,
  Rocket,
  Search,
  Users,
} from "lucide-react";
import styles from "./CanadaWorkflow.module.css";

type WorkflowConnection = { from: string; to: string; side?: 'top' | 'right'; targetX?: number };
const workflowConnections: WorkflowConnection[] = [
  { from: styles.growthTile, to: styles.personThree },
  { from: styles.clipboard, to: styles.personFour },
  { from: styles.personThree, to: styles.gearNode },
  { from: styles.personFour, to: styles.chatNode },
  { from: styles.clipboard, to: styles.checkNode, side: 'right' },
  { from: styles.checkNode, to: styles.teamNode },
  { from: styles.gearNode, to: styles.personOne },
  { from: styles.chatNode, to: styles.personOne, targetX: 0.8 },
  { from: styles.teamNode, to: styles.personTwo },
  { from: styles.personOne, to: styles.dashboard, targetX: 0.25 },
  { from: styles.personTwo, to: styles.dashboard, targetX: 0.8 },
];

function useWorkflowMotion() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scene = element.querySelector<HTMLElement>(`.${styles.scene}`);
    const select = (name: string) => element.querySelector<HTMLElement>(`.${name}`);
    const layoutWires = () => {
      if (!scene || !scene.clientWidth || !scene.clientHeight) return;
      workflowConnections.forEach((connection, index) => {
        const source = select(connection.from), target = select(connection.to);
        if (!source || !target) return;
        const anchor = (node: HTMLElement, side: 'top' | 'bottom' | 'right', fraction = 0.5) => ({
          x: (node.offsetLeft + node.offsetWidth * (side === 'right' ? 1 : fraction)) * 800 / scene.clientWidth,
          y: (node.offsetTop + node.offsetHeight * (side === 'right' ? fraction : side === 'bottom' ? 1 : 0)) * 1000 / scene.clientHeight,
        });
        const start = anchor(source, connection.side ?? 'top');
        const end = anchor(target, 'bottom', connection.targetX);
        const lead = Math.max(24, Math.abs(start.y - end.y) * 0.55);
        const d = ['M', start.x, start.y, 'C', start.x + (connection.side === 'right' ? lead : 0), start.y - (connection.side === 'right' ? 0 : lead), end.x, end.y + lead, end.x, end.y].join(' ');
        element.querySelectorAll(`[data-wire="${index}"], [data-flow="${index}"]`).forEach(path => path.setAttribute('d', d));
      });
    };
    layoutWires();
    const resize = new ResizeObserver(layoutWires);
    if (scene) resize.observe(scene);
    let context: gsap.Context | undefined;
    let timeline: gsap.core.Timeline | undefined;
    let played = false;
    if (!reduced.matches) {
      context = gsap.context(() => {
        timeline = gsap.timeline({ paused: true });
        const nodes = element.querySelectorAll('[data-lift]');
        gsap.set(nodes, { autoAlpha: 0, y: 18 });
        const reveal = (name: string) => {
          const node = select(name);
          if (node) timeline!.to(node, { autoAlpha: 1, y: 0, duration: 0.22, ease: 'power2.out' });
        };
        if (scene) {
          gsap.set(element.querySelectorAll('[data-wire], [data-flow]'), { autoAlpha: 0, strokeDasharray: 1, strokeDashoffset: 1 });
          const connect = (index: number) => {
            const base = element.querySelectorAll(`[data-wire="${index}"]`);
            const signal = element.querySelectorAll(`[data-flow="${index}"]`);
            timeline!.set(base, { autoAlpha: 1 }).to(base, { strokeDashoffset: 0, duration: 0.1, ease: 'none' });
            timeline!.set(signal, { autoAlpha: 1 }).to(signal, { strokeDashoffset: 0, duration: 0.22, ease: 'power1.inOut' });
          };
          reveal(styles.growthTile); reveal(styles.clipboard);
          connect(0); reveal(styles.personThree);
          connect(1); reveal(styles.personFour);
          connect(2); reveal(styles.gearNode);
          connect(3); reveal(styles.chatNode);
          connect(4); reveal(styles.checkNode);
          connect(5); reveal(styles.teamNode);
          connect(6); reveal(styles.personOne);
          connect(7);
          connect(8); reveal(styles.personTwo);
          connect(9); connect(10); reveal(styles.dashboard);
        } else {
          nodes.forEach(node => timeline!.to(node, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' }));
        }
      }, element);
    }
    const observer = new IntersectionObserver(entries => {
      if (!played && entries.some(entry => entry.isIntersecting)) {
        played = true;
        timeline?.play();
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(element);
    const onPreference = () => { if (reduced.matches) { context?.revert(); observer.disconnect(); } };
    reduced.addEventListener('change', onPreference);
    return () => { observer.disconnect(); resize.disconnect(); reduced.removeEventListener('change', onPreference); context?.revert(); };
  }, []);
  return root;
}

function Avatar({ large = false }: { large?: boolean }) {
  return (
    <span className={`${styles.avatar} ${large ? styles.largeAvatar : ""}`}>
      <i />
      <b />
    </span>
  );
}

function IdentityCard({ className }: { className: string }) {
  return (
    <div data-lift className={`${styles.identity} ${className}`}>
      <Avatar />
      <div className={styles.identityLines}>
        <i />
        <i />
        <span>
          <b />
          <b />
          <b />
        </span>
      </div>
    </div>
  );
}

export function WorkflowScene() {
  const root = useWorkflowMotion();
  const flowId = useId().replace(/:/g, "");
  return (
    <div
      ref={root}
      className={styles.workflowArt}
      aria-hidden="true"
      data-workflow-scene
    >
      <div className={styles.scene}>
        <svg className={styles.pipes} viewBox="0 0 800 1000" preserveAspectRatio="none" fill="none">
          <defs><linearGradient id={flowId} gradientUnits="userSpaceOnUse" x1="400" y1="1000" x2="400" y2="0"><stop stopColor="#f0b569" /><stop offset="0.48" stopColor="#df9865" /><stop offset="1" stopColor="#00868a" /></linearGradient></defs>
          <g className={styles.pipeShadow}>{workflowConnections.map((_, index) => <path key={index} data-wire={index} pathLength="1" />)}</g>
          <g className={styles.pipeWhite}>{workflowConnections.map((_, index) => <path key={index} data-wire={index} pathLength="1" />)}</g>
          <g className={styles.pipeOrange}>{workflowConnections.map((_, index) => <path key={index} data-flow={index} pathLength="1" stroke={`url(#${flowId})`} />)}</g>
        </svg>
        <div data-lift className={styles.dashboard}>
          <div className={styles.sidebar}>
            <Home />
            <Users />
            <BriefcaseBusiness />
            <Bell />
            <Mail />
          </div>
          <div className={styles.dashboardContent}>
            <div className={styles.profile}>
              <Avatar large />
              <div className={styles.skeleton}>
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className={styles.chart}>
              <svg viewBox="0 0 300 160" fill="none">
                <path
                  className={styles.chartGrid}
                  d="M25 15V145M80 15V145M135 15V145M190 15V145M245 15V145M25 145H285M25 100H285M25 55H285"
                />
                <path
                  className={styles.chartLine}
                  d="M25 125Q45 60 70 95T120 65T170 60T220 45T280 22"
                />
                {[
                  [25, 125],
                  [70, 95],
                  [120, 65],
                  [170, 60],
                  [220, 45],
                  [280, 22],
                ].map(([cx, cy]) => (
                  <circle key={cx} cx={cx} cy={cy} r="4" fill="#f3ad61" />
                ))}
              </svg>
            </div>
            <div className={styles.dashboardList}>
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className={styles.donut}>
              <span />
            </div>
            <div className={styles.dashboardList}>
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className={styles.bars}>
              {[30, 52, 40, 70, 48, 82, 67, 94, 76, 110].map((height, i) => (
                <i key={i} style={{ height: `${height / 1.4}%` }} />
              ))}
            </div>
          </div>
        </div>
        <IdentityCard className={styles.personOne} />
        <IdentityCard className={styles.personTwo} />
        <IdentityCard className={styles.personThree} />
        <IdentityCard className={styles.personFour} />
        <div data-lift className={`${styles.roundNode} ${styles.gearNode}`}>
          <Cog />
        </div>
        <div data-lift className={`${styles.roundNode} ${styles.chatNode}`}>
          <MessageSquare />
        </div>
        <div data-lift className={`${styles.roundNode} ${styles.teamNode}`}>
          <Users />
        </div>
        <div data-lift className={`${styles.roundNode} ${styles.checkNode}`}>
          <Check />
        </div>
        <div data-lift className={styles.growthTile}>
          <BarChart3 />
          <svg viewBox="0 0 100 70">
            <path
              d="M12 58L38 38L56 48L87 12M67 12H87V32"
              fill="none"
              stroke="#efa759"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div data-lift className={styles.clipboard}>
          <span />
          <ClipboardCheck />
          <div className={styles.checklist}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i}>
                <i />
                <b />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export type DeliveryStep = { n: string; t: string; d: string };

export function LiquidProcess({ steps }: { steps: DeliveryStep[] }) {
  const root = useWorkflowMotion();
  const icons = [Search, PencilRuler, Code2, Rocket];
  return (
    <div ref={root} className={styles.liquidPanel}>
      <svg
        className={styles.liquidArrows}
        viewBox="0 0 1000 300"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M190 100Q255 60 290 160M435 190Q500 140 555 185M705 155Q750 75 815 100"
          stroke="#b8cdd5"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M275 155L292 163L294 143M539 175L558 186L542 198M798 90L817 99L800 112"
          stroke="#b8cdd5"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <ol className={styles.liquidSteps}>
        {steps.map((step, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li key={step.n}>
              <div data-lift className={styles.blob}>
                <Icon aria-hidden="true" size={48} />
                <span>{step.n}</span>
              </div>
              <h3>{step.t}</h3>
              <p>{step.d}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
