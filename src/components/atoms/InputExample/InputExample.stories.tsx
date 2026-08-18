import type { Meta, StoryObj } from "@storybook/react-vite";

import InputExample from "./InputExample";

const meta = {
  title: "Atoms/InputExample",
  component: InputExample,
  tags: ["autodocs"],
} satisfies Meta<typeof InputExample>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <InputExample aria-label="Full name" placeholder="Jane Doe" />
  ),
};

export const Disabled: Story = {
  render: () => (
    <InputExample
      aria-label="Full name"
      placeholder="Jane Doe"
      disabled
      disabledReason="Editing your name requires contacting support."
      defaultValue="Jane Doe"
    />
  ),
};

export const Invalid: Story = {
  render: () => (
    <InputExample
      aria-label="Full name"
      defaultValue="j"
      invalid
      aria-describedby="invalid-example-error"
    />
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <InputExample
      aria-label="Account ID"
      defaultValue="acct_9f31c2"
      readOnly
    />
  ),
};

export const Sizes: Story = {
  name: "sizes (sm / md / lg)",
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <InputExample aria-label="Small input" placeholder="Small" size="sm" />

      <InputExample aria-label="Medium input" placeholder="Medium" size="md" />

      <InputExample aria-label="Large input" placeholder="Large" size="lg" />
    </div>
  ),
};
