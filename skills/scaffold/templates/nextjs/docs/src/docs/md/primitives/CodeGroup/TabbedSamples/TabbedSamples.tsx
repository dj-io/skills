import { CodeGroupTabs } from "@/docs/md/primitives/CodeGroup/TabbedSamples/CodeGroupTabs";
import { SampleTabs } from "@/docs/md/primitives/CodeGroup/TabbedSamples/SampleTabs";
import type { CodeSample } from "@/docs/md/codeSample";
import { CodeBlock } from "@/ui/code/CodeBlock";
import { CodeCard } from "@/ui/code/CodeCard/CodeCard";
import { CopyButton } from "@/ui/code/CopyButton";
import { TabPanel } from "@/ui/Tabs/TabPanel";
import { WhenTab } from "@/ui/Tabs/WhenTab";

/** Several code samples on one card, a tab each, the copy button copying the one shown; samples for an SDK language follow the reader's pick across the page. */
export function TabbedSamples({ samples }: { samples: ReadonlyArray<CodeSample> }) {
  return (
    <CodeGroupTabs options={samples.map((sample, index) => ({ value: String(index), label: sample.label, sdkLanguage: sample.sdkLanguage }))}>
      <CodeCard
        tabs={<SampleTabs samples={samples} />}
        actions={samples.map((sample, index) => (
          <WhenTab key={index} value={String(index)}>
            <CopyButton text={sample.code} />
          </WhenTab>
        ))}
      >
        {samples.map((sample, index) => (
          <TabPanel key={index} value={String(index)}>
            <CodeBlock code={sample.code} lang={sample.lang} />
          </TabPanel>
        ))}
      </CodeCard>
    </CodeGroupTabs>
  );
}
