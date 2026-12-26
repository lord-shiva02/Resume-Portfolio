"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Check, RotateCcw, Sparkles, Terminal, Layout, Server, Database, Wrench, Cloud } from "lucide-react";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export type WorkflowTheme = "auto" | "light" | "dark";
export type TechToolId =
  | "pulse-chat"
  | "relay-mail"
  | "vector-studio"
  | "motion-canvas"
  | "sprint-up"
  | "orbit-tasks";

export type WorkflowNodeId =
  | "client"
  | "task"
  | "notes"
  | "subtasks"
  | "subtask1"
  | "rolesPill"
  | "pm"
  | "ux";

export interface SkillGroupSummary {
  category: string;
  skills: Array<{ name: string; level: string }>;
}

export interface ProjectWorkflowTreeProps {
  clientName?: string;
  onboardedDate?: string;
  taskTitle?: string;
  notesUpdated?: string;
  notesPreview?: string;
  subtaskTitle?: string;
  animateFlow?: boolean;
  interactive?: boolean;
  showGrid?: boolean;
  theme?: WorkflowTheme;
  selectedCategory?: string;
  skillGroups?: SkillGroupSummary[];
  onNodeSelect?: (nodeId: WorkflowNodeId | null) => void;
  className?: string;
}

interface Point {
  x: number;
  y: number;
}

interface NodeSize {
  w: number;
  h: number;
}

const DESIGN_W = 780;
const DESIGN_H = 600;

const NODE_SIZES: Record<WorkflowNodeId, NodeSize> = {
  client: { w: 306, h: 56 },
  task: { w: 268, h: 128 },
  notes: { w: 250, h: 56 },
  subtasks: { w: 274, h: 118 },
  subtask1: { w: 266, h: 114 },
  rolesPill: { w: 146, h: 32 },
  pm: { w: 274, h: 118 },
  ux: { w: 274, h: 118 },
};

const INITIAL_OFFSETS: Record<WorkflowNodeId, Point> = {
  client: { x: 204, y: 16 },
  task: { x: 223, y: 102 },
  notes: { x: 516, y: 138 },
  subtasks: { x: 22, y: 276 },
  subtask1: { x: 38, y: 422 },
  rolesPill: { x: 500, y: 264 },
  pm: { x: 436, y: 318 },
  ux: { x: 436, y: 458 },
};

const INITIAL_Z: Record<WorkflowNodeId, number> = {
  client: 12,
  task: 14,
  notes: 13,
  subtasks: 16,
  subtask1: 18,
  rolesPill: 11,
  pm: 15,
  ux: 14,
};

const TOOL_META: Record<TechToolId, { label: string; bg: string }> = {
  "pulse-chat": { label: "VS Code", bg: "#1E293B" },
  "relay-mail": { label: "Git & GitHub", bg: "#FFFFFF" },
  "vector-studio": { label: "Figma", bg: "#18181B" },
  "motion-canvas": { label: "React & Vite", bg: "#0088FF" },
  "sprint-up": { label: "Postman", bg: "#FFFFFF" },
  "orbit-tasks": { label: "Firebase & Cloud", bg: "#F59E0B" },
};

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function buildVerticalCurve(x1: number, y1: number, x2: number, y2: number) {
  const dy = Math.max(24, Math.abs(y2 - y1) * 0.55);
  return `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
}

function buildHorizontalCurve(x1: number, y1: number, x2: number, y2: number) {
  const dx = Math.max(24, Math.abs(x2 - x1) * 0.5);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

function buildElbowPath(x1: number, y1: number, x2: number, y2: number) {
  const midY = y1 + clamp((y2 - y1) * 0.48, 18, 56);
  const dx = x2 - x1;
  if (Math.abs(dx) < 6) {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }
  const r = clamp(
    Math.min(Math.abs(dx) / 2, Math.abs(midY - y1), Math.abs(y2 - midY)),
    4,
    14
  );
  const dir = dx > 0 ? 1 : -1;
  const down1 = midY >= y1 ? 1 : -1;
  const down2 = y2 >= midY ? 1 : -1;
  return [
    `M ${x1} ${y1}`,
    `L ${x1} ${midY - r * down1}`,
    `Q ${x1} ${midY} ${x1 + r * dir} ${midY}`,
    `L ${x2 - r * dir} ${midY}`,
    `Q ${x2} ${midY} ${x2} ${midY + r * down2}`,
    `L ${x2} ${y2}`,
  ].join(" ");
}

function buildDashedBranch(x1: number, y1: number, x2: number, y2: number) {
  const c1x = x1 - (x1 - x2) * 0.14;
  const c1y = y1 + Math.max(36, (y2 - y1) * 0.55);
  const c2x = x2 + (x1 - x2) * 0.08;
  const c2y = y2 - Math.max(46, (y2 - y1) * 0.62);
  const angle = Math.atan2(y2 - c2y, x2 - c2x);
  const arrowLen = 6.5;
  const leftX = x2 - arrowLen * Math.cos(angle - Math.PI / 5.5);
  const leftY = y2 - arrowLen * Math.sin(angle - Math.PI / 5.5);
  const rightX = x2 - arrowLen * Math.cos(angle + Math.PI / 5.5);
  const rightY = y2 - arrowLen * Math.sin(angle + Math.PI / 5.5);
  return {
    path: `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`,
    arrow: `M ${leftX.toFixed(1)} ${leftY.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${rightX.toFixed(1)} ${rightY.toFixed(1)}`,
  };
}

function TechIcon({
  tool,
  interactive,
  isDark,
  isLight,
}: {
  tool: TechToolId;
  interactive: boolean;
  isDark: boolean;
  isLight: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const meta = TOOL_META[tool];

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        role="img"
        aria-label={meta.label}
        tabIndex={interactive ? 0 : -1}
        onFocus={() => interactive && setHovered(true)}
        onBlur={() => setHovered(false)}
        className={cn(
          "relative flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[7px] transition-transform duration-150",
          interactive &&
            "cursor-pointer hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400",
          tool === "relay-mail" || tool === "sprint-up"
            ? isDark
              ? "bg-zinc-800 ring-1 ring-white/10 shadow-sm"
              : isLight
                ? "bg-white ring-1 ring-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
                : "bg-white dark:bg-zinc-800 ring-1 ring-slate-200/90 dark:ring-white/10 shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
            : "shadow-[0_1px_3px_rgba(15,23,42,0.16)]"
        )}
        style={
          tool !== "relay-mail" && tool !== "sprint-up"
            ? { backgroundColor: meta.bg }
            : undefined
        }
      >
        {tool === "pulse-chat" && (
          <svg viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="none" aria-hidden="true">
            <rect x="4" y="9.5" width="6.5" height="3" rx="1.5" fill="#36C5F0" />
            <circle cx="9" cy="6.2" r="1.7" fill="#36C5F0" />
            <rect x="11.5" y="4" width="3" height="6.5" rx="1.5" fill="#2EB67D" />
            <circle cx="17.8" cy="9" r="1.7" fill="#2EB67D" />
            <rect x="13.5" y="11.5" width="6.5" height="3" rx="1.5" fill="#ECB22E" />
            <circle cx="15" cy="17.8" r="1.7" fill="#ECB22E" />
            <rect x="9.5" y="13.5" width="3" height="6.5" rx="1.5" fill="#E01E5A" />
            <circle cx="6.2" cy="15" r="1.7" fill="#E01E5A" />
          </svg>
        )}
        {tool === "relay-mail" && (
          <svg viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="none" aria-hidden="true">
            <path
              d="M4 7.5V17a1.5 1.5 0 0 0 1.5 1.5H7V11l5 3.6 5-3.6v7.5h1.5A1.5 1.5 0 0 0 20 17V7.5"
              stroke="#EA4335"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4 7.5a1.5 1.5 0 0 1 2.4-1.2L12 10.5l5.6-4.2A1.5 1.5 0 0 1 20 7.5"
              stroke="#4285F4"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M4 11v6a1.5 1.5 0 0 0 1.5 1.5H7V11H4Z" fill="#34A853" />
            <path d="M20 11v6a1.5 1.5 0 0 1-1.5 1.5H17V11h3Z" fill="#FBBC05" />
          </svg>
        )}
        {tool === "vector-studio" && (
          <svg viewBox="0 0 24 24" className="h-[13px] w-[13px]" fill="none" aria-hidden="true">
            <rect x="6" y="4" width="6" height="5.3" rx="2.65" fill="#F24E1E" />
            <rect x="12" y="4" width="6" height="5.3" rx="2.65" fill="#FF7262" />
            <rect x="6" y="9.35" width="6" height="5.3" rx="2.65" fill="#A259FF" />
            <circle cx="15" cy="12" r="2.65" fill="#1ABCFE" />
            <path
              d="M6 17.35A2.65 2.65 0 0 1 8.65 14.7H12v2.65a2.65 2.65 0 0 1-6 0Z"
              fill="#0ACF83"
            />
          </svg>
        )}
        {tool === "motion-canvas" && (
          <svg viewBox="0 0 24 24" className="h-[13px] w-[13px]" fill="none" aria-hidden="true">
            <path d="M6.5 5h11v4.6h-5.5L6.5 5Z" fill="#FFFFFF" />
            <path d="M6.5 9.6h5.5l5.5 4.7h-11V9.6Z" fill="#CFE8FF" />
            <path d="M6.5 14.3H12V19l-5.5-4.7Z" fill="#93C5FD" />
          </svg>
        )}
        {tool === "sprint-up" && (
          <svg viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="none" aria-hidden="true">
            <path
              d="M6.5 11.2 12 6.5l5.5 4.7"
              stroke="#F43F5E"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.5 15.8c1.6 1.7 3.5 2.5 5.5 2.5s3.9-.8 5.5-2.5"
              stroke="#6366F1"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        )}
        {tool === "orbit-tasks" && (
          <svg viewBox="0 0 24 24" className="h-[13px] w-[13px]" fill="none" aria-hidden="true">
            <circle cx="12" cy="7.5" r="2.7" fill="#FFFFFF" />
            <circle cx="7.4" cy="15.5" r="2.7" fill="#FFFFFF" fillOpacity="0.92" />
            <circle cx="16.6" cy="15.5" r="2.7" fill="#FFFFFF" fillOpacity="0.92" />
          </svg>
        )}
      </div>

      <span className="pointer-events-none absolute -top-7 left-1/2 z-50 -translate-x-1/2">
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{ opacity: 0, y: 4, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 3, scale: 0.94 }}
              transition={{ duration: 0.14 }}
              className="block whitespace-nowrap rounded-md bg-zinc-900 px-2 py-0.5 text-[10px] font-medium tracking-[-0.01em] text-white shadow-md dark:bg-zinc-100 dark:text-zinc-900"
            >
              {meta.label}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </div>
  );
}

function TechStackBadge({
  label = "Tech-Stack",
  isDark,
  isLight,
}: {
  label?: string;
  isDark: boolean;
  isLight: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-[24px] shrink-0 items-center rounded-[7px] px-2.5 text-[10.5px] font-semibold tracking-[-0.01em]",
        isDark
          ? "bg-amber-500/15 text-[#F5DE7A] ring-1 ring-[#D4AF37]/30"
          : isLight
            ? "bg-[#FEF7DF] text-[#C4921E] ring-1 ring-amber-200/50"
            : "bg-[#FEF7DF] text-[#C4921E] ring-1 ring-amber-200/50 dark:bg-amber-500/15 dark:text-[#F5DE7A] dark:ring-[#D4AF37]/30"
      )}
    >
      {label}
    </span>
  );
}

function SkillChips({
  items,
  isDark,
}: {
  items: Array<{ name: string; level: string }>;
  isDark: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {items.map((sk) => (
        <span
          key={sk.name}
          title={sk.level}
          className={cn(
            "inline-flex items-center rounded-md px-2 py-0.5 text-[10.5px] font-medium",
            isDark
              ? "bg-black/50 text-zinc-200 ring-1 ring-white/10"
              : "bg-slate-100 text-slate-800 ring-1 ring-slate-200"
          )}
        >
          {sk.name}
        </span>
      ))}
    </div>
  );
}

const NODE_CATEGORY_MAP: Record<WorkflowNodeId, string> = {
  client: "ALL",
  task: "Programming",
  notes: "Tools",
  subtasks: "Frontend",
  subtask1: "Backend",
  rolesPill: "ALL",
  pm: "Database",
  ux: "Deployment",
};

const ProjectWorkflowTree = React.forwardRef<HTMLDivElement, ProjectWorkflowTreeProps>(
  (
    {
      clientName = "S.M. Yuvaraj",
      onboardedDate = "21 Tech",
      taskTitle = "Programming",
      notesUpdated = "5 Tools",
      notesPreview = "VS Code (Primary IDE) • Git (Version Control) • GitHub (Collaboration) • Postman (API Testing) • Figma (UI/UX Wireframing)",
      subtaskTitle = "Backend",
      animateFlow = true,
      interactive = true,
      showGrid = true,
      theme = "dark",
      selectedCategory = "ALL",
      skillGroups = [],
      onNodeSelect,
      className,
    },
    ref
  ) => {
    const rawId = useId();
    const uid = rawId.replace(/:/g, "");
    const shouldReduceMotion = useReducedMotion();
    const motionEnabled = animateFlow && !shouldReduceMotion;

    const canvasRef = useRef<HTMLDivElement | null>(null);
    const [canvasSize, setCanvasSize] = useState<{ w: number; h: number }>({
      w: DESIGN_W,
      h: DESIGN_H,
    });

    const [nodeDeltas, setNodeDeltas] = useState<Record<WorkflowNodeId, Point>>({
      client: { x: 0, y: 0 },
      task: { x: 0, y: 0 },
      notes: { x: 0, y: 0 },
      subtasks: { x: 0, y: 0 },
      subtask1: { x: 0, y: 0 },
      rolesPill: { x: 0, y: 0 },
      pm: { x: 0, y: 0 },
      ux: { x: 0, y: 0 },
    });
    const [panOffset, setPanOffset] = useState<Point>({ x: 0, y: 0 });
    const [zOrders, setZOrders] = useState<Record<WorkflowNodeId, number>>(INITIAL_Z);
    const [draggingId, setDraggingId] = useState<WorkflowNodeId | null>(null);
    const [isPanning, setIsPanning] = useState(false);
    const [activeNode, setActiveNode] = useState<WorkflowNodeId | null>(null);
    const [backendDone, setBackendDone] = useState(false);
    const [hasMoved, setHasMoved] = useState(false);

    const topZRef = useRef(24);
    const dragMetaRef = useRef<{
      id: WorkflowNodeId;
      startX: number;
      startY: number;
      originDx: number;
      originDy: number;
      moved: boolean;
    } | null>(null);
    const panMetaRef = useRef<{
      startX: number;
      startY: number;
      originPanX: number;
      originPanY: number;
      moved: boolean;
    } | null>(null);

    const byCat = (cat: string) =>
      skillGroups.find((g) => g.category === cat)?.skills ?? [];

    const progSkills = byCat("Programming");
    const frontendSkills = byCat("Frontend");
    const backendSkills = byCat("Backend");
    const dbSkills = byCat("Database");
    const toolsSkills = byCat("Tools");
    const deploySkills = byCat("Deployment");

    useEffect(() => {
      const el = canvasRef.current;
      if (!el) return;
      const updateSize = () => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setCanvasSize({ w: rect.width, h: rect.height });
        }
      };
      updateSize();
      if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(updateSize);
        ro.observe(el);
        return () => ro.disconnect();
      }
      window.addEventListener("resize", updateSize);
      return () => window.removeEventListener("resize", updateSize);
    }, []);

    const isDark = theme === "dark";
    const isLight = theme === "light";

    const originX = Math.max(12, Math.round((canvasSize.w - DESIGN_W) / 2)) + panOffset.x;
    const originY = Math.max(16, Math.round((canvasSize.h - DESIGN_H) / 2)) + panOffset.y;

    const getPos = (id: WorkflowNodeId): Point => ({
      x: originX + INITIAL_OFFSETS[id].x + nodeDeltas[id].x,
      y: originY + INITIAL_OFFSETS[id].y + nodeDeltas[id].y,
    });

    const positions: Record<WorkflowNodeId, Point> = {
      client: getPos("client"),
      task: getPos("task"),
      notes: getPos("notes"),
      subtasks: getPos("subtasks"),
      subtask1: getPos("subtask1"),
      rolesPill: getPos("rolesPill"),
      pm: getPos("pm"),
      ux: getPos("ux"),
    };

    const bringToFront = useCallback((nodeId: WorkflowNodeId) => {
      topZRef.current += 1;
      const nextZ = topZRef.current;
      setZOrders((prev) => ({ ...prev, [nodeId]: nextZ }));
    }, []);

    const toggleSelect = useCallback(
      (nodeId: WorkflowNodeId) => {
        if (!interactive) return;
        bringToFront(nodeId);
        setActiveNode((prev) => {
          const next = prev === nodeId ? null : nodeId;
          onNodeSelect?.(next);
          return next;
        });
      },
      [interactive, bringToFront, onNodeSelect]
    );

    const handleNodePointerDown = useCallback(
      (nodeId: WorkflowNodeId, e: React.PointerEvent<HTMLDivElement>) => {
        if (!interactive) return;
        if ((e.target as HTMLElement).closest("button[data-no-drag='true']")) {
          return;
        }
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        bringToFront(nodeId);
        setDraggingId(nodeId);
        dragMetaRef.current = {
          id: nodeId,
          startX: e.clientX,
          startY: e.clientY,
          originDx: nodeDeltas[nodeId].x,
          originDy: nodeDeltas[nodeId].y,
          moved: false,
        };
      },
      [interactive, bringToFront, nodeDeltas]
    );

    const handleNodePointerMove = useCallback(
      (nodeId: WorkflowNodeId, e: React.PointerEvent<HTMLDivElement>) => {
        const meta = dragMetaRef.current;
        if (!meta || meta.id !== nodeId) return;
        const dx = e.clientX - meta.startX;
        const dy = e.clientY - meta.startY;
        if (!meta.moved && Math.hypot(dx, dy) > 4) {
          meta.moved = true;
          setHasMoved(true);
        }
        if (meta.moved) {
          const size = NODE_SIZES[nodeId];
          const baseX = originX + INITIAL_OFFSETS[nodeId].x;
          const baseY = originY + INITIAL_OFFSETS[nodeId].y;
          const nextAbsX = clamp(
            baseX + meta.originDx + dx,
            8,
            Math.max(8, canvasSize.w - size.w - 8)
          );
          const nextAbsY = clamp(
            baseY + meta.originDy + dy,
            8,
            Math.max(8, canvasSize.h - size.h - 8)
          );
          setNodeDeltas((prev) => ({
            ...prev,
            [nodeId]: {
              x: nextAbsX - baseX,
              y: nextAbsY - baseY,
            },
          }));
        }
      },
      [originX, originY, canvasSize.w, canvasSize.h]
    );

    const handleNodePointerUp = useCallback(
      (nodeId: WorkflowNodeId, e: React.PointerEvent<HTMLDivElement>) => {
        const meta = dragMetaRef.current;
        if (!meta || meta.id !== nodeId) return;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        const wasDragged = meta.moved;
        dragMetaRef.current = null;
        setDraggingId(null);
        if (!wasDragged) {
          toggleSelect(nodeId);
        }
      },
      [toggleSelect]
    );

    const handleCanvasPointerDown = useCallback(
      (e: React.PointerEvent<HTMLDivElement>) => {
        if (!interactive) return;
        if (e.target !== e.currentTarget) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        setIsPanning(true);
        panMetaRef.current = {
          startX: e.clientX,
          startY: e.clientY,
          originPanX: panOffset.x,
          originPanY: panOffset.y,
          moved: false,
        };
      },
      [interactive, panOffset]
    );

    const handleCanvasPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
      const meta = panMetaRef.current;
      if (!meta) return;
      const dx = e.clientX - meta.startX;
      const dy = e.clientY - meta.startY;
      if (!meta.moved && Math.hypot(dx, dy) > 4) {
        meta.moved = true;
        setHasMoved(true);
      }
      if (meta.moved) {
        setPanOffset({
          x: clamp(meta.originPanX + dx, -360, 360),
          y: clamp(meta.originPanY + dy, -220, 220),
        });
      }
    }, []);

    const handleCanvasPointerUp = useCallback(
      (e: React.PointerEvent<HTMLDivElement>) => {
        const meta = panMetaRef.current;
        if (!meta) return;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        const wasPanned = meta.moved;
        panMetaRef.current = null;
        setIsPanning(false);
        if (!wasPanned && activeNode !== null) {
          setActiveNode(null);
          onNodeSelect?.(null);
        }
      },
      [activeNode, onNodeSelect]
    );

    const handleResetLayout = useCallback(() => {
      setNodeDeltas({
        client: { x: 0, y: 0 },
        task: { x: 0, y: 0 },
        notes: { x: 0, y: 0 },
        subtasks: { x: 0, y: 0 },
        subtask1: { x: 0, y: 0 },
        rolesPill: { x: 0, y: 0 },
        pm: { x: 0, y: 0 },
        ux: { x: 0, y: 0 },
      });
      setPanOffset({ x: 0, y: 0 });
      setZOrders(INITIAL_Z);
      setHasMoved(false);
      setActiveNode(null);
      onNodeSelect?.(null);
    }, [onNodeSelect]);

    const surfaceClass = isDark
      ? "bg-[#111115]/95 border-[#D4AF37]/20 shadow-[0_1px_2px_rgba(0,0,0,0.4),0_12px_28px_-6px_rgba(0,0,0,0.65)]"
      : isLight
        ? "bg-white border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_28px_-6px_rgba(15,23,42,0.08)]"
        : "bg-white dark:bg-[#111115]/95 border-slate-200/80 dark:border-[#D4AF37]/20";

    const draggingClass = isDark
      ? "shadow-[0_20px_44px_-8px_rgba(212,175,55,0.28)] ring-2 ring-[#D4AF37]/80"
      : "shadow-[0_20px_44px_-8px_rgba(15,23,42,0.16)] ring-2 ring-amber-400/60";

    const titleClass = isDark ? "text-zinc-50" : "text-zinc-900 dark:text-zinc-50";
    const mutedClass = isDark ? "text-zinc-400" : "text-slate-400 dark:text-zinc-400";
    const subtleMutedClass = isDark ? "text-zinc-500" : "text-slate-400/85 dark:text-zinc-500";
    const activeRingClass = isDark
      ? "ring-2 ring-[#D4AF37]/85 border-[#D4AF37]/60"
      : "ring-2 ring-amber-400/65 border-amber-300";

    const portFillClass = isDark ? "fill-[#111115]" : "fill-white dark:fill-[#111115]";

    const springTransition = shouldReduceMotion
      ? { duration: 0.01 }
      : { type: "spring" as const, stiffness: 380, damping: 30, mass: 0.85 };

    const isHighlightedByFilter = (id: WorkflowNodeId) =>
      selectedCategory !== "ALL" && NODE_CATEGORY_MAP[id] === selectedCategory;

    const isDimmedByFilter = (id: WorkflowNodeId) =>
      selectedCategory !== "ALL" &&
      NODE_CATEGORY_MAP[id] !== "ALL" &&
      NODE_CATEGORY_MAP[id] !== selectedCategory;

    const isPathActive = (targets: WorkflowNodeId[]) =>
      (activeNode !== null && targets.includes(activeNode)) ||
      (draggingId !== null && targets.includes(draggingId)) ||
      targets.some((t) => isHighlightedByFilter(t));

    const clientPort = {
      x: positions.client.x + NODE_SIZES.client.w / 2,
      y: positions.client.y + NODE_SIZES.client.h,
    };
    const taskTop = {
      x: positions.task.x + NODE_SIZES.task.w / 2,
      y: positions.task.y,
    };
    const taskRight = {
      x: positions.task.x + NODE_SIZES.task.w,
      y: positions.task.y + NODE_SIZES.task.h / 2,
    };
    const notesLeft = {
      x: positions.notes.x,
      y: positions.notes.y + NODE_SIZES.notes.h / 2,
    };
    const taskBottom = {
      x: positions.task.x + NODE_SIZES.task.w / 2,
      y: positions.task.y + NODE_SIZES.task.h,
    };
    const subtasksTop = {
      x: positions.subtasks.x + NODE_SIZES.subtasks.w * 0.54,
      y: positions.subtasks.y + 4,
    };
    const subtasksBottom = {
      x: positions.subtasks.x + NODE_SIZES.subtasks.w / 2,
      y: positions.subtasks.y + NODE_SIZES.subtasks.h,
    };
    const subtask1Top = {
      x: positions.subtask1.x + NODE_SIZES.subtask1.w / 2,
      y: positions.subtask1.y,
    };
    const rolesPillTop = {
      x: positions.rolesPill.x + NODE_SIZES.rolesPill.w / 2,
      y: positions.rolesPill.y,
    };
    const rolesPillBottom = {
      x: positions.rolesPill.x + NODE_SIZES.rolesPill.w / 2,
      y: positions.rolesPill.y + NODE_SIZES.rolesPill.h,
    };
    const pmTop = {
      x: positions.pm.x + NODE_SIZES.pm.w / 2,
      y: positions.pm.y,
    };
    const pmBottom = {
      x: positions.pm.x + NODE_SIZES.pm.w / 2,
      y: positions.pm.y + NODE_SIZES.pm.h,
    };
    const uxTop = {
      x: positions.ux.x + NODE_SIZES.ux.w / 2,
      y: positions.ux.y,
    };

    const clientToTaskPath = buildVerticalCurve(clientPort.x, clientPort.y, taskTop.x, taskTop.y);
    const taskToNotesPath = buildHorizontalCurve(taskRight.x, taskRight.y, notesLeft.x, notesLeft.y);
    const dashedBranch = buildDashedBranch(taskBottom.x, taskBottom.y + 3, subtasksTop.x, subtasksTop.y - 6);
    const subtasksToSubtask1Path = buildVerticalCurve(
      subtasksBottom.x,
      subtasksBottom.y,
      subtask1Top.x,
      subtask1Top.y
    );
    const taskToRolesPath = buildElbowPath(taskBottom.x, taskBottom.y + 3, rolesPillTop.x, rolesPillTop.y);
    const rolesToPmPath = buildVerticalCurve(rolesPillBottom.x, rolesPillBottom.y, pmTop.x, pmTop.y);
    const pmToUxPath = buildVerticalCurve(pmBottom.x, pmBottom.y, uxTop.x, uxTop.y);

    const subtaskMoved = Math.hypot(nodeDeltas.subtasks.x, nodeDeltas.subtasks.y) > 10;
    const subtask1Moved = Math.hypot(nodeDeltas.subtask1.x, nodeDeltas.subtask1.y) > 10;

    return (
      <div
        ref={ref}
        role="region"
        aria-label={`Interactive technical skills workflow tree for ${clientName}`}
        className={cn(
          "relative h-full min-h-[620px] w-full select-none overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-[#08080a] antialiased",
          className
        )}
        style={{
          fontFamily:
            "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
        {showGrid && (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0",
              isDark ? "opacity-45" : "opacity-75"
            )}
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(212, 175, 55, 0.24) 1.25px, transparent 1.25px)",
              backgroundSize: "20px 20px",
              backgroundPosition: `${panOffset.x % 20}px ${panOffset.y % 20}px`,
            }}
          />
        )}

        {/* DESKTOP INTERACTIVE DRAG & PAN CANVAS */}
        <div
          ref={canvasRef}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onPointerCancel={handleCanvasPointerUp}
          className={cn(
            "relative hidden h-[620px] w-full overflow-hidden md:block",
            interactive && (isPanning ? "cursor-grabbing" : "cursor-grab")
          )}
          style={{ touchAction: "none" }}
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            {/* 1. Hub -> Programming */}
            <path
              d={clientToTaskPath}
              stroke={isPathActive(["client", "task"]) ? "#F5A623" : "#D4AF37"}
              strokeOpacity={isPathActive(["client", "task"]) ? 1 : 0.45}
              strokeWidth={isPathActive(["client", "task"]) ? "2.1" : "1.6"}
              strokeLinecap="round"
            />
            <circle
              cx={clientPort.x}
              cy={clientPort.y}
              r="3.8"
              className={portFillClass}
              stroke="#D4AF37"
              strokeWidth="1.75"
            />

            {/* 2. Programming -> Tools */}
            <path
              d={taskToNotesPath}
              stroke={isPathActive(["notes", "task"]) ? "#F5A623" : "#D4AF37"}
              strokeOpacity={isPathActive(["notes", "task"]) ? 1 : 0.45}
              strokeWidth={isPathActive(["notes", "task"]) ? "2.1" : "1.6"}
              strokeLinecap="round"
            />
            <circle
              cx={taskRight.x}
              cy={taskRight.y}
              r="3.8"
              className={portFillClass}
              stroke="#D4AF37"
              strokeWidth="1.75"
            />

            {/* 3. Programming -> Frontend dashed curved arrow */}
            <motion.path
              d={dashedBranch.path}
              stroke={isPathActive(["subtasks", "subtask1", "task"]) ? "#F5A623" : "#D4AF37"}
              strokeOpacity={isPathActive(["subtasks", "subtask1", "task"]) ? 1 : 0.55}
              strokeWidth={isPathActive(["subtasks", "subtask1", "task"]) ? "2.1" : "1.6"}
              strokeDasharray="4.5 4.5"
              strokeLinecap="round"
              animate={motionEnabled ? { strokeDashoffset: [0, -18] } : undefined}
              transition={
                motionEnabled
                  ? { duration: 1.8, repeat: Infinity, ease: "linear" }
                  : undefined
              }
            />
            <path
              d={dashedBranch.arrow}
              stroke={isPathActive(["subtasks", "subtask1", "task"]) ? "#F5A623" : "#D4AF37"}
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* 3B. Frontend -> Backend */}
            <path
              d={subtasksToSubtask1Path}
              stroke={isPathActive(["subtasks", "subtask1"]) ? "#F5A623" : "#D4AF37"}
              strokeOpacity={isPathActive(["subtasks", "subtask1"]) ? 1 : 0.45}
              strokeWidth={isPathActive(["subtasks", "subtask1"]) ? "2.1" : "1.6"}
              strokeLinecap="round"
            />
            <circle
              cx={subtasksBottom.x}
              cy={subtasksBottom.y}
              r="3.8"
              className={portFillClass}
              stroke="#D4AF37"
              strokeWidth="1.75"
            />

            {/* 4. Programming -> Data & Cloud branch */}
            <path
              d={taskToRolesPath}
              stroke={isPathActive(["rolesPill", "pm", "ux", "task"]) ? "#F5A623" : "#D4AF37"}
              strokeOpacity={isPathActive(["rolesPill", "pm", "ux", "task"]) ? 1 : 0.45}
              strokeWidth={isPathActive(["rolesPill", "pm", "ux", "task"]) ? "2.1" : "1.6"}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {motionEnabled && (
              <motion.path
                d={taskToRolesPath}
                stroke="#F5DE7A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="24 260"
                animate={{ strokeDashoffset: [284, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                opacity={0.78}
              />
            )}

            <circle
              cx={taskBottom.x}
              cy={taskBottom.y}
              r="3.8"
              className={portFillClass}
              stroke="#D4AF37"
              strokeWidth="1.75"
            />

            {/* 5. Data & Cloud -> Database */}
            <path
              d={rolesToPmPath}
              stroke={isPathActive(["rolesPill", "pm", "ux"]) ? "#F5A623" : "#D4AF37"}
              strokeOpacity={isPathActive(["rolesPill", "pm", "ux"]) ? 1 : 0.45}
              strokeWidth={isPathActive(["rolesPill", "pm", "ux"]) ? "2.1" : "1.6"}
              strokeLinecap="round"
            />

            {/* 6. Database -> Deployment */}
            <path
              d={pmToUxPath}
              stroke={isPathActive(["pm", "ux"]) ? "#F5A623" : "#D4AF37"}
              strokeOpacity={isPathActive(["pm", "ux"]) ? 1 : 0.45}
              strokeWidth={isPathActive(["pm", "ux"]) ? "2.1" : "1.6"}
              strokeLinecap="round"
            />
            <circle
              cx={pmBottom.x}
              cy={pmBottom.y}
              r="3.8"
              className={portFillClass}
              stroke="#D4AF37"
              strokeWidth="1.75"
            />
          </svg>

          {/* NODE 1: ENGINEERING STACK HUB */}
          <div
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={`Technical Skills Hub: ${clientName}`}
            aria-pressed={interactive ? activeNode === "client" : undefined}
            onPointerDown={(e) => handleNodePointerDown("client", e)}
            onPointerMove={(e) => handleNodePointerMove("client", e)}
            onPointerUp={(e) => handleNodePointerUp("client", e)}
            onPointerCancel={(e) => handleNodePointerUp("client", e)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (interactive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                toggleSelect("client");
              }
            }}
            style={{
              left: positions.client.x,
              top: positions.client.y,
              width: NODE_SIZES.client.w,
              height: NODE_SIZES.client.h,
              zIndex: zOrders.client,
              touchAction: "none",
            }}
            className={cn(
              "absolute flex items-center justify-between rounded-[16px] border px-4 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
              surfaceClass,
              activeNode === "client" && activeRingClass,
              draggingId === "client" && draggingClass,
              interactive ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            )}
          >
            <div className="flex items-center gap-2">
              <span className={cn("text-[12px] font-medium tracking-[-0.01em]", mutedClass)}>
                Stack:
              </span>
              <span
                className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[7px] bg-gradient-to-br from-[#D4AF37] to-[#F5A623] text-black shadow-[0_2px_8px_rgba(212,175,55,0.4)]"
                aria-hidden="true"
              >
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className={cn("text-[14px] font-semibold tracking-[-0.025em]", titleClass)}>
                {clientName}
              </span>
            </div>
            <span className={cn("tabular-nums whitespace-nowrap text-[11px] font-mono font-medium text-[#D4AF37]")}>
              {onboardedDate}
            </span>
          </div>

          {/* NODE 2: PROGRAMMING (4 Technologies) */}
          <div
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={`Category: ${taskTitle}`}
            aria-pressed={interactive ? activeNode === "task" : undefined}
            onPointerDown={(e) => handleNodePointerDown("task", e)}
            onPointerMove={(e) => handleNodePointerMove("task", e)}
            onPointerUp={(e) => handleNodePointerUp("task", e)}
            onPointerCancel={(e) => handleNodePointerUp("task", e)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (interactive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                toggleSelect("task");
              }
            }}
            style={{
              left: positions.task.x,
              top: positions.task.y,
              width: NODE_SIZES.task.w,
              height: NODE_SIZES.task.h,
              zIndex: zOrders.task,
              touchAction: "none",
            }}
            className={cn(
              "absolute flex flex-col justify-between rounded-[18px] border px-[16px] py-[13px] text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
              surfaceClass,
              (activeNode === "task" || isHighlightedByFilter("task")) && activeRingClass,
              isDimmedByFilter("task") && "opacity-40",
              draggingId === "task" && draggingClass,
              interactive ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#D4AF37]" />
                <h3 className={cn("text-[14.5px] font-semibold tracking-[-0.025em]", titleClass)}>
                  {taskTitle}
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#D4AF37]">4 Tech</span>
            </div>

            <SkillChips items={progSkills} isDark={isDark} />

            <div className="flex items-center gap-1.5">
              <TechStackBadge label="Core Logic" isDark={isDark} isLight={isLight} />
              <div className="flex items-center gap-1">
                <TechIcon tool="pulse-chat" interactive={interactive} isDark={isDark} isLight={isLight} />
                <TechIcon tool="relay-mail" interactive={interactive} isDark={isDark} isLight={isLight} />
              </div>
            </div>
          </div>

          {/* NODE 3: TOOLS (5 Technologies) */}
          <div
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={`Tools, ${notesUpdated}`}
            aria-pressed={interactive ? activeNode === "notes" : undefined}
            onPointerDown={(e) => handleNodePointerDown("notes", e)}
            onPointerMove={(e) => handleNodePointerMove("notes", e)}
            onPointerUp={(e) => handleNodePointerUp("notes", e)}
            onPointerCancel={(e) => handleNodePointerUp("notes", e)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (interactive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                toggleSelect("notes");
              }
            }}
            style={{
              left: positions.notes.x,
              top: positions.notes.y,
              width: NODE_SIZES.notes.w,
              height: NODE_SIZES.notes.h,
              zIndex: activeNode === "notes" ? 45 : zOrders.notes,
              touchAction: "none",
            }}
            className={cn(
              "absolute flex items-center justify-between gap-2 rounded-[16px] border px-3.5 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
              surfaceClass,
              (activeNode === "notes" || isHighlightedByFilter("notes")) && activeRingClass,
              isDimmedByFilter("notes") && "opacity-40",
              draggingId === "notes" && draggingClass,
              interactive ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            )}
          >
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#D4AF37]" />
              <span className={cn("whitespace-nowrap text-[13.5px] font-semibold tracking-[-0.02em]", titleClass)}>
                Tools
              </span>
            </div>
            <div className="flex items-center gap-1">
              <TechIcon tool="pulse-chat" interactive={interactive} isDark={isDark} isLight={isLight} />
              <TechIcon tool="relay-mail" interactive={interactive} isDark={isDark} isLight={isLight} />
              <TechIcon tool="sprint-up" interactive={interactive} isDark={isDark} isLight={isLight} />
              <TechIcon tool="vector-studio" interactive={interactive} isDark={isDark} isLight={isLight} />
            </div>
            <span className="whitespace-nowrap text-[10.5px] font-mono text-[#D4AF37]">
              {notesUpdated}
            </span>

            <AnimatePresence>
              {activeNode === "notes" && interactive && draggingId !== "notes" && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.97 }}
                  transition={springTransition}
                  className={cn(
                    "pointer-events-none absolute left-0 top-[64px] w-[258px] rounded-xl border p-3 text-[11.5px] leading-relaxed",
                    surfaceClass,
                    mutedClass
                  )}
                >
                  <div className={cn("mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold", titleClass)}>
                    <Sparkles className="h-3 w-3 text-[#D4AF37]" />
                    Daily Engineering Tools
                  </div>
                  <SkillChips items={toolsSkills} isDark={isDark} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* NODE 4A: FRONTEND (4 Technologies) */}
          <div
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label="Category: Frontend"
            aria-pressed={interactive ? activeNode === "subtasks" : undefined}
            onPointerDown={(e) => handleNodePointerDown("subtasks", e)}
            onPointerMove={(e) => handleNodePointerMove("subtasks", e)}
            onPointerUp={(e) => handleNodePointerUp("subtasks", e)}
            onPointerCancel={(e) => handleNodePointerUp("subtasks", e)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (interactive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                toggleSelect("subtasks");
              }
            }}
            style={{
              left: positions.subtasks.x,
              top: positions.subtasks.y,
              width: NODE_SIZES.subtasks.w,
              height: NODE_SIZES.subtasks.h,
              zIndex: zOrders.subtasks,
              touchAction: "none",
              transform: `rotate(${draggingId === "subtasks" ? 1.2 : subtaskMoved ? 0 : 2.5}deg)`,
            }}
            className={cn(
              "absolute flex flex-col justify-between rounded-[18px] border px-[16px] py-[13px] text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
              surfaceClass,
              (activeNode === "subtasks" || isHighlightedByFilter("subtasks")) && activeRingClass,
              isDimmedByFilter("subtasks") && "opacity-40",
              draggingId === "subtasks" && draggingClass,
              interactive ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            )}
          >
            {interactive && !hasMoved && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 right-6 flex h-7 w-7 items-center justify-center drop-shadow-sm"
              >
                <svg viewBox="0 0 28 28" className="h-[22px] w-[22px]" fill="none">
                  <path
                    d="M9.5 14.5v-5a1.6 1.6 0 0 1 3.2 0v3.2m0-4.4a1.6 1.6 0 0 1 3.2 0v4.4m0-3.5a1.6 1.6 0 0 1 3.2 0v4.2m0-2.4a1.6 1.6 0 0 1 3.1.5v4.3c0 4-2.8 6.8-6.8 6.8h-1.6c-2.8 0-4.6-1.4-6-3.7l-1.9-3.1a1.5 1.5 0 0 1 2.4-1.8l1.2 1.3v-3.2Z"
                    fill="#FFFFFF"
                    stroke="#111827"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layout className="h-4 w-4 text-[#D4AF37]" />
                <h4 className={cn("text-[14.5px] font-semibold tracking-[-0.025em]", titleClass)}>
                  Frontend
                </h4>
              </div>
              <span className="text-[10px] font-mono text-[#D4AF37]">4 Tech</span>
            </div>

            <SkillChips items={frontendSkills} isDark={isDark} />

            <div className="flex items-center gap-1.5">
              <TechStackBadge label="Client UI" isDark={isDark} isLight={isLight} />
              <TechIcon tool="motion-canvas" interactive={interactive} isDark={isDark} isLight={isLight} />
              <TechIcon tool="vector-studio" interactive={interactive} isDark={isDark} isLight={isLight} />
            </div>
          </div>

          {/* NODE 4B: BACKEND (2 Technologies) */}
          <div
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={`Category: ${subtaskTitle}`}
            aria-pressed={interactive ? activeNode === "subtask1" : undefined}
            onPointerDown={(e) => handleNodePointerDown("subtask1", e)}
            onPointerMove={(e) => handleNodePointerMove("subtask1", e)}
            onPointerUp={(e) => handleNodePointerUp("subtask1", e)}
            onPointerCancel={(e) => handleNodePointerUp("subtask1", e)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (interactive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                toggleSelect("subtask1");
              }
            }}
            style={{
              left: positions.subtask1.x,
              top: positions.subtask1.y,
              width: NODE_SIZES.subtask1.w,
              height: NODE_SIZES.subtask1.h,
              zIndex: zOrders.subtask1,
              touchAction: "none",
              transform: `rotate(${draggingId === "subtask1" ? 1.2 : subtask1Moved ? 0 : 2.8}deg)`,
            }}
            className={cn(
              "absolute flex flex-col justify-between rounded-[18px] border px-[16px] py-[13px] text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
              surfaceClass,
              (activeNode === "subtask1" || isHighlightedByFilter("subtask1")) && activeRingClass,
              isDimmedByFilter("subtask1") && "opacity-40",
              draggingId === "subtask1" && draggingClass,
              interactive ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4 text-[#D4AF37]" />
                <h4
                  className={cn(
                    "text-[14px] font-semibold leading-snug tracking-[-0.025em]",
                    titleClass,
                    backendDone && "text-emerald-400"
                  )}
                >
                  {subtaskTitle}
                </h4>
              </div>
              {interactive && (
                <button
                  type="button"
                  data-no-drag="true"
                  aria-label={backendDone ? "Mark backend active" : "Verify backend runtime"}
                  onClick={(e) => {
                    e.stopPropagation();
                    setBackendDone((prev) => !prev);
                  }}
                  className={cn(
                    "mt-0.5 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border transition-colors",
                    backendDone
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-zinc-700 hover:border-[#D4AF37]"
                  )}
                >
                  {backendDone && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                </button>
              )}
            </div>

            <SkillChips items={backendSkills} isDark={isDark} />

            <div className="flex items-center gap-1.5">
              <TechStackBadge label="Server & APIs" isDark={isDark} isLight={isLight} />
              <TechIcon tool="sprint-up" interactive={interactive} isDark={isDark} isLight={isLight} />
            </div>
          </div>

          {/* NODE 5: DATA & CLOUD PILL */}
          <div
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label="Data & Cloud Pipelines"
            onPointerDown={(e) => handleNodePointerDown("rolesPill", e)}
            onPointerMove={(e) => handleNodePointerMove("rolesPill", e)}
            onPointerUp={(e) => handleNodePointerUp("rolesPill", e)}
            onPointerCancel={(e) => handleNodePointerUp("rolesPill", e)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (interactive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                toggleSelect("rolesPill");
              }
            }}
            style={{
              left: positions.rolesPill.x,
              top: positions.rolesPill.y,
              width: NODE_SIZES.rolesPill.w,
              height: NODE_SIZES.rolesPill.h,
              zIndex: zOrders.rolesPill,
              touchAction: "none",
            }}
            className={cn(
              "absolute flex items-center justify-center rounded-[10px] border px-3 text-[11px] font-mono font-medium tracking-[-0.01em] text-[#D4AF37] transition-shadow duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
              surfaceClass,
              activeNode === "rolesPill" && activeRingClass,
              draggingId === "rolesPill" && draggingClass,
              interactive ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            )}
          >
            Data &amp; Cloud
          </div>

          {/* NODE 6: DATABASE (3 Technologies) */}
          <div
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label="Category: Database"
            aria-pressed={interactive ? activeNode === "pm" : undefined}
            onPointerDown={(e) => handleNodePointerDown("pm", e)}
            onPointerMove={(e) => handleNodePointerMove("pm", e)}
            onPointerUp={(e) => handleNodePointerUp("pm", e)}
            onPointerCancel={(e) => handleNodePointerUp("pm", e)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (interactive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                toggleSelect("pm");
              }
            }}
            style={{
              left: positions.pm.x,
              top: positions.pm.y,
              width: NODE_SIZES.pm.w,
              height: NODE_SIZES.pm.h,
              zIndex: zOrders.pm,
              touchAction: "none",
            }}
            className={cn(
              "absolute flex flex-col justify-between rounded-[18px] border px-[16px] py-[13px] text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
              surfaceClass,
              (activeNode === "pm" || isHighlightedByFilter("pm")) && activeRingClass,
              isDimmedByFilter("pm") && "opacity-40",
              draggingId === "pm" && draggingClass,
              interactive ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-[#D4AF37]" />
                <h4 className={cn("text-[14.5px] font-semibold tracking-[-0.025em]", titleClass)}>
                  Database
                </h4>
              </div>
              <span className="text-[10px] font-mono text-[#D4AF37]">3 Tech</span>
            </div>

            <SkillChips items={dbSkills} isDark={isDark} />

            <div className="flex items-center gap-1.5">
              <TechStackBadge label="SQL & NoSQL" isDark={isDark} isLight={isLight} />
              <TechIcon tool="orbit-tasks" interactive={interactive} isDark={isDark} isLight={isLight} />
            </div>
          </div>

          {/* NODE 7: DEPLOYMENT (3 Technologies) */}
          <div
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label="Category: Deployment"
            aria-pressed={interactive ? activeNode === "ux" : undefined}
            onPointerDown={(e) => handleNodePointerDown("ux", e)}
            onPointerMove={(e) => handleNodePointerMove("ux", e)}
            onPointerUp={(e) => handleNodePointerUp("ux", e)}
            onPointerCancel={(e) => handleNodePointerUp("ux", e)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (interactive && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                toggleSelect("ux");
              }
            }}
            style={{
              left: positions.ux.x,
              top: positions.ux.y,
              width: NODE_SIZES.ux.w,
              height: NODE_SIZES.ux.h,
              zIndex: zOrders.ux,
              touchAction: "none",
            }}
            className={cn(
              "absolute flex flex-col justify-between rounded-[18px] border px-[16px] py-[13px] text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
              surfaceClass,
              (activeNode === "ux" || isHighlightedByFilter("ux") || draggingId === "ux") && activeRingClass,
              isDimmedByFilter("ux") && "opacity-40",
              draggingId === "ux" && draggingClass,
              interactive ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cloud className="h-4 w-4 text-[#D4AF37]" />
                <h4 className={cn("text-[14.5px] font-semibold tracking-[-0.025em]", titleClass)}>
                  Deployment
                </h4>
              </div>
              <span className="text-[10px] font-mono text-[#D4AF37]">3 Tech</span>
            </div>

            <SkillChips items={deploySkills} isDark={isDark} />

            <div className="flex items-center gap-1.5">
              <TechStackBadge label="CI/CD & Hosting" isDark={isDark} isLight={isLight} />
              <TechIcon tool="orbit-tasks" interactive={interactive} isDark={isDark} isLight={isLight} />
              <TechIcon tool="motion-canvas" interactive={interactive} isDark={isDark} isLight={isLight} />
            </div>
          </div>

          {/* Reset Canvas Button */}
          <AnimatePresence>
            {interactive && hasMoved && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.95 }}
                transition={{ duration: 0.16 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleResetLayout();
                }}
                aria-label="Reset canvas layout"
                className={cn(
                  "absolute bottom-4 left-4 z-50 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-[-0.01em] backdrop-blur-sm transition-colors hover:text-[#D4AF37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
                  surfaceClass,
                  mutedClass
                )}
              >
                <RotateCcw className="h-3 w-3" />
                Reset Canvas
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* MOBILE STACKED TREE (< 768px) */}
        <div className="relative flex w-full flex-col items-center gap-3 px-4 py-6 md:hidden">
          <div className={cn("flex w-full max-w-[340px] items-center justify-between rounded-2xl border px-4 py-3", surfaceClass)}>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#D4AF37] to-[#F5A623] text-black">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className={cn("text-sm font-semibold", titleClass)}>{clientName}</span>
            </div>
            <span className="text-[11px] font-mono text-[#D4AF37]">{onboardedDate}</span>
          </div>

          {skillGroups
            .filter((g) => selectedCategory === "ALL" || g.category === selectedCategory)
            .map((group) => (
              <div key={group.category} className="flex w-full max-w-[340px] flex-col items-center gap-2">
                <div className="h-3 w-0.5 bg-[#D4AF37]/50" aria-hidden="true" />
                <div className={cn("w-full rounded-2xl border p-4", surfaceClass)}>
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className={cn("text-sm font-semibold", titleClass)}>{group.category}</h3>
                    <span className="text-[10px] font-mono text-[#D4AF37]">
                      {group.skills.length} Technologies
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {group.skills.map((s) => (
                      <div
                        key={s.name}
                        className="flex items-center justify-between rounded-lg bg-black/40 px-3 py-1.5 text-xs border border-white/5"
                      >
                        <span className="font-medium text-white">{s.name}</span>
                        <span className="font-mono text-[10px] text-zinc-400">{s.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    );
  }
);

ProjectWorkflowTree.displayName = "ProjectWorkflowTree";

export {
  ProjectWorkflowTree,
  ProjectWorkflowTree as component,
  ProjectWorkflowTree as Component,
};
export default ProjectWorkflowTree;
