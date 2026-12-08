import { FloatingShapes } from "@/components/floating-shapes";
import { ConvexTasks } from "./convex-tasks";

export default function Home() {
  return (
    <div className="isolate flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <FloatingShapes />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-12">
        <section
          aria-labelledby="convex-tasks-heading"
          className="w-full max-w-md rounded-xl border border-border bg-card p-6 text-card-foreground"
        >
          <h1 id="convex-tasks-heading" className="mb-3 text-xl font-semibold">
            Convex quickstart tasks
          </h1>
          {process.env.NEXT_PUBLIC_CONVEX_URL ? (
            <ConvexTasks />
          ) : (
            <p className="text-muted-foreground">
              Set NEXT_PUBLIC_CONVEX_URL to load sample tasks.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
