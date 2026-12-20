import { Appearance } from "@renderer/appearance/Appearance";
import { appCopy } from "@renderer/app/appCopy";
import { Column } from "@renderer/ui/primitives/Column/Column";
import { Heading } from "@renderer/ui/primitives/Heading/Heading";
import { Page } from "@renderer/ui/primitives/Page/Page";
import { Stack } from "@renderer/ui/primitives/Stack/Stack";

/** The app's window: its name, then each feature, top to bottom. */
export function App() {
  return (
    <Page>
      <Column as="main" paddingBlock="xxl">
        <Stack gap="xl">
          <Heading level={1}>{appCopy.name}</Heading>
          <Appearance />
        </Stack>
      </Column>
    </Page>
  );
}
