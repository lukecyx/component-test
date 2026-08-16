import type { Meta, StoryObj } from "@storybook/react-vite";

import image1 from "../../../assets/image1.jpg";
import Card from "./Card";

const meta = {
  title: "Atoms/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="max-w-sm">
      <Card.Header title="Card title" headingLevel="h2" />

      <Card.Body>
        <p>Some body copy that lives inside the card.</p>
      </Card.Body>

      <Card.Footer>Footer content</Card.Footer>
    </Card>
  ),
};

export const BleedImage: Story = {
  render: () => (
    <Card className="max-w-sm">
      <Card.Image src={image1} alt="Decorative hero artwork" />

      <Card.Body>
        <p>
          The image bleeds flush to the card&apos;s edges, with its corners
          rounded to match instead of poking past them.
        </p>
      </Card.Body>
    </Card>
  ),
};
