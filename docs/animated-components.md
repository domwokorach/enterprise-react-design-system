# Animated components

Animation is built into the core components, so there is one implementation of each instead of a plain and an "Animated" copy. `src/animated` therefore holds only `AnimatedIcon`. Optional decorative effects stay in the isolated `./effects` entry.

The mapping from the names in the design brief to real exports lives in `apps/showcase/src/animatedCoverage.ts` and is verified by a test against the actual exports. It is shown in the portal under **Animated components → coverage**.

| Brief name | Status | Export |
|---|---|---|
| AnimatedIcon | Core | `AnimatedIcon` |
| AnimatedButton | Core | `Button`, `IconButton` (press scale, loading) |
| AnimatedNumber, AnimatedCounter | Optional effects | `NumberTicker` from `./effects` |
| AnimatedTabs | Core | `Tabs` (sliding indicator) |
| AnimatedList | Core | `SortableList` |
| AnimatedText | Optional effects | `AnimatedGradientText` (decorative); no core component |
| AnimatedCard | Core | `Card interactive` |
| AnimatedAccordion | Core | `Accordion` |
| AnimatedTooltip, AnimatedPopover | Core | `Tooltip`, `Popover` |
| AnimatedDialog, AnimatedDrawer | Core | `Modal`/`Dialog`, `Drawer` |
| AnimatedProgress | Core | `Progress`, `CircularProgress` |
| AnimatedNotification | Core | `ToastProvider`, `useToast` |
| AnimatedSkeleton | Core | `Skeleton`, `Spinner` |
| AnimatedChart | Core | `BarChart`, `LineChart` |

## Not adopted

Animate UI and Motion Primitives were evaluated and not added to the package: Animate UI needs React 19 and a newer `motion` major, and Motion Primitives ignore reduced motion. Magic UI and Aceternity are not installed. See [dependency-inventory.md](dependency-inventory.md).

## Controls and reduced motion

The **Motion playground** page provides duration, easing, spring, distance, scale, opacity, rotation and stagger controls, replay and copyable code. Every animated component follows `prefers-reduced-motion`, the `MotionProvider` preference or `data-motion="reduced"`. Spatial motion collapses, durations are capped, and state is applied instantly, so function never depends on animation. Tests: `tests/e2e/motion.spec.ts`.
