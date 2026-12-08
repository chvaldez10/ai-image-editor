import { FloatingShapes } from "@/components/floating-shapes";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="isolate flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <FloatingShapes />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
        <h1 className="text-4xl font-bold">AI Image Generator</h1>
        <Button variant="primary">Generate Image</Button>
      </div>
    </div>
  );
}
