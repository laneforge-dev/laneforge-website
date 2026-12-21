import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CrossFade } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Specimen } from "@/components/ui/stories/Specimen";

function CrossFadeDemo() {
  const [count, setCount] = useState(0);
  return (
    <Specimen label="Rise on change">
      <Button onClick={() => setCount((value) => value + 1)}>Next</Button>
      <CrossFade value={count} className="font-mono text-[13px] text-text">
        {`Lane ${count + 1}`}
      </CrossFade>
    </Specimen>
  );
}

const meta = {
  title: "Building blocks/Motion/CrossFade",
  component: CrossFadeDemo,
} satisfies Meta<typeof CrossFadeDemo>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
