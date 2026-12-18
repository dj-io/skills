import type { CodeSample } from "@/docs/md/codeSample";
import { SampleCard } from "@/docs/md/primitives/CodeGroup/SampleCard";
import { TabbedSamples } from "@/docs/md/primitives/CodeGroup/TabbedSamples/TabbedSamples";

/** Code samples in one card, highlighted on the server: one sample on a card of its own, several behind a tab each. */
export function CodeGroup({ samples }: { samples: ReadonlyArray<CodeSample> }) {
  return samples.length === 1 ? <SampleCard sample={samples[0]} /> : <TabbedSamples samples={samples} />;
}
