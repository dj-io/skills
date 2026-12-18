import { codeGroupCopy } from "@/docs/md/primitives/CodeGroup/TabbedSamples/codeGroupCopy";
import type { CodeSample } from "@/docs/md/codeSample";
import { LanguageMark } from "@/ui/code/LanguageMark";
import { Tab } from "@/ui/Tabs/Tab";
import { TabList } from "@/ui/Tabs/TabList";

/** A code group's tabs across its card's top: a cell per sample, its language's mark and its label. */
export function SampleTabs({ samples }: { samples: ReadonlyArray<CodeSample> }) {
  return (
    <TabList label={codeGroupCopy.tabsLabel} tone="cells">
      {samples.map((sample, index) => (
        <Tab key={index} value={String(index)} tone="cells">
          <LanguageMark lang={sample.sdkLanguage ?? sample.lang} />
          {sample.label}
        </Tab>
      ))}
    </TabList>
  );
}
