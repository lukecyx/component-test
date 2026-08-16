import type { Meta, StoryObj } from "@storybook/react-vite";

import image1 from "../../../assets/image1.jpg";
import image2 from "../../../assets/image2.jpg";
import stag from "../../../assets/stag.jpg";
import stag2 from "../../../assets/stag2.jpg";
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

export const Product: Story = {
  name: "Use case — product listing",
  render: () => (
    <Card className="max-w-sm">
      <Card.Image
        src={image1}
        alt="A standing desk with a laptop and monitor, set up for coding"
      />

      <Card.Header title="Standing Desk" headingLevel="h2" />

      <Card.Body>
        <p>
          Electric height adjustment, cable management channel, oak veneer
          top.
        </p>

        <p className="font-semibold text-gray-900">$449</p>
      </Card.Body>

      <Card.Footer>
        <button
          type="button"
          className="w-full rounded bg-gray-900 px-4 py-2 text-white"
        >
          Add to cart
        </button>
      </Card.Footer>
    </Card>
  ),
};

export const ArticlePreview: Story = {
  name: 'Use case — article preview (as="article")',
  render: () => (
    <Card as="article" className="max-w-sm">
      <Card.Image
        src={image2}
        alt="A close-up of a code editor showing Svelte component source"
      />

      <Card.Header title="Reading the Diff" headingLevel="h2" />

      <Card.Body>
        <p>
          Why we treat every pull request as a chance to leave the codebase a
          little more legible than we found it.
        </p>
      </Card.Body>

      <Card.Footer>
        <p className="text-sm text-gray-500">5 min read · Aug 16, 2026</p>
      </Card.Footer>
    </Card>
  ),
};

export const PhotoCaption: Story = {
  name: "Use case — photo with caption",
  render: () => (
    <Card className="max-w-sm">
      <Card.Image
        src={stag}
        alt="A whitetail buck standing in a grassy field at sunset"
      />

      <Card.Body>
        <p className="font-semibold text-gray-900">Whitetail at Dawn</p>

        <p>Spotted this buck grazing just after sunrise near the tree line.</p>
      </Card.Body>
    </Card>
  ),
};

export const Notification: Story = {
  name: "Use case — notification",
  render: () => (
    <Card className="max-w-sm">
      <Card.Header title="Deployment succeeded" headingLevel="h2" />

      <Card.Body>
        <p>main was deployed to production 2 minutes ago.</p>
      </Card.Body>

      <Card.Footer>
        <button
          type="button"
          className="text-sm font-medium text-gray-700 underline"
        >
          Dismiss
        </button>
      </Card.Footer>
    </Card>
  ),
};

export const Minimal: Story = {
  name: "Use case — minimal (body only)",
  render: () => (
    <Card className="max-w-sm">
      <Card.Body>
        <p>A card doesn&apos;t need a header, footer, or image — just a body.</p>
      </Card.Body>
    </Card>
  ),
};

export const ImageAtTop: Story = {
  name: "Corner rounding — image is first child (top rounded)",
  render: () => (
    <Card className="max-w-sm">
      <Card.Image src={image1} alt="A laptop on a desk showing a code editor" />

      <Card.Header title="Developer Setup" headingLevel="h2" />

      <Card.Body>
        <p>
          The image is the first child, so only its top corners round to
          match the card&apos;s boundary.
        </p>
      </Card.Body>
    </Card>
  ),
};

export const ImageAtBottom: Story = {
  name: "Corner rounding — image is last child (bottom rounded)",
  render: () => (
    <Card className="max-w-sm">
      <Card.Header title="Whitetail Buck" headingLevel="h2" />

      <Card.Body>
        <p>
          The image is the last child here, so only its bottom corners round
          to match the card&apos;s boundary.
        </p>
      </Card.Body>

      <Card.Image
        src={stag}
        alt="A whitetail buck standing in a grassy field at sunset"
      />
    </Card>
  ),
};

export const ImageInMiddle: Story = {
  name: "Corner rounding — image is a middle child (square corners)",
  render: () => (
    <Card className="max-w-sm">
      <Card.Header title="Reading the Diff" headingLevel="h2" />

      <Card.Image
        src={image2}
        alt="A close-up of a code editor showing Svelte component source"
      />

      <Card.Body>
        <p>
          Sandwiched between the header and body, neither edge of the image
          touches the card&apos;s boundary, so it stays square-cornered.
        </p>
      </Card.Body>
    </Card>
  ),
};

export const ImageOnly: Story = {
  name: "Corner rounding — image is the only child (all corners rounded)",
  render: () => (
    <Card className="max-w-sm">
      <Card.Image
        src={stag2}
        alt="A close-up portrait of a stag's head and antlers"
      />
    </Card>
  ),
};
