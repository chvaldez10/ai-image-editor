import { FloatingShapes } from "@/components/floating-shapes";

export default function Home() {
  return (
    <div className="isolate flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <FloatingShapes />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center"></div>
    </div>
  );
}
