import type { Meta, StoryObj } from "@storybook/react-vite";
import { Specimen, ThemePair } from "@/components/ui/stories/Specimen";
import { motionDuration } from "@/lib/motion";

const surfaces = ["bg-bg", "bg-surface", "bg-raised", "bg-soft"];
const texts = ["text-text", "text-muted-foreground"];

function Tokens() {
  return (
    <div className="grid gap-6">
      <ThemePair>
        <div className="grid gap-4">
          <Specimen label="Surfaces">
            {surfaces.map((surface) => (
              <div key={surface} className={`grid size-20 place-items-end rounded-md border border-line p-1.5 font-mono text-[10px] text-muted-foreground ${surface}`}>
                {surface}
              </div>
            ))}
          </Specimen>
          <Specimen label="Text">
            {texts.map((text) => (
              <span key={text} className={`text-[13px] ${text}`}>
                {text}
              </span>
            ))}
          </Specimen>
          <Specimen label="Lines">
            <div className="h-px w-24 bg-line" />
            <div className="h-px w-24 bg-line-strong" />
            <div className="h-px w-24 bg-divider" />
          </Specimen>
        </div>
      </ThemePair>
      <Specimen label="Motion">
        {Object.entries(motionDuration).map(([name, value]) => (
          <span key={name} className="font-mono text-[12px] text-muted-foreground">
            {name} {value}ms
          </span>
        ))}
      </Specimen>
    </div>
  );
}

const meta = {
  title: "Building blocks/Foundations/Tokens",
  component: Tokens,
} satisfies Meta<typeof Tokens>;

export default meta;

export const Overview: StoryObj<typeof meta> = {};
