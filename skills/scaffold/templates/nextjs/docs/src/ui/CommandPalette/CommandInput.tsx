import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";

import { VisuallyHidden } from "@/ui/primitives/VisuallyHidden/VisuallyHidden";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { color } from "@/ui/tokens/color.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

type CommandInputProps = {
  /** The field's accessible name. */
  label: string;
  placeholder: string;
  /** The close button's name: it's there for screen readers, Esc or a click beside the panel closing it for everyone else. */
  closeLabel: string;
};

/** A <CommandPalette>'s search field across its top, large and plain. */
export function CommandInput({ label, placeholder, closeLabel }: CommandInputProps) {
  return (
    <Stack direction="row" align="center" gap="sm" paddingInline="lg" height={60} ruled="bottom">
      <Autocomplete.Input aria-label={label} placeholder={placeholder} {...stylex.props(styles.input)} />
      <Dialog.Close render={<VisuallyHidden as="button" />}>{closeLabel}</Dialog.Close>
    </Stack>
  );
}

const styles = stylex.create({
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: "100%",
    borderWidth: 0,
    backgroundColor: "transparent",
    color: color.ink,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.lg,
    outline: "none",
    "::placeholder": { color: color.inkSubtle },
  },
});
