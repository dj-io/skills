import { RadioGroup } from "@base-ui/react/radio-group";
import * as stylex from "@stylexjs/stylex";

import { SegmentedOption } from "@renderer/ui/SegmentedControl/SegmentedOption";
import { color } from "@renderer/ui/tokens/color.stylex";
import { radius } from "@renderer/ui/tokens/radius.stylex";
import { space } from "@renderer/ui/tokens/space.stylex";

type SegmentedControlProps<V extends string> = {
  /** Its accessible name: what is being chosen. */
  label: string;
  value: V;
  options: ReadonlyArray<{ value: V; label: string }>;
  onChange: (value: V) => void;
};

/**
 * One choice out of a few, side by side in a pill. It is a radio group, on
 * Base UI's, so arrow keys move between the options and a screen reader
 * announces each one's place in the set.
 */
export function SegmentedControl<V extends string>({ label, value, options, onChange }: SegmentedControlProps<V>) {
  return (
    <RadioGroup aria-label={label} value={value} onValueChange={(next) => onChange(next as V)} {...stylex.props(styles.root)}>
      {options.map((option) => (
        <SegmentedOption key={option.value} value={option.value} selected={option.value === value}>
          {option.label}
        </SegmentedOption>
      ))}
    </RadioGroup>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    gap: space.xxs,
    padding: space.xxs,
    borderRadius: radius.pill,
    backgroundColor: color.surfaceRaised,
  },
});
