import type { Meta, StoryObj } from "@storybook/react-vite";
import { Inbox, Star, Archive } from "lucide-react";
import { ListGroup, ListGroupItem } from "./ListGroup";
import { Badge } from "@/components/Badge/Badge";

const meta = {
  title: "Components/ListGroup",
  component: ListGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "UX4G list group — a flexible container for a series of related items. Items support `active`/`disabled` states, a contextual `tone`, link/button rendering via `asChild`, click handlers, and a trailing slot for badges.",
      },
    },
  },
  argTypes: {
    flush: { control: "boolean" },
    numbered: { control: "boolean" },
    ordered: { control: "boolean" },
  },
  args: { flush: false, numbered: false },
} satisfies Meta<typeof ListGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <ListGroup {...args} className="w-72">
      <ListGroupItem>Cras justo odio</ListGroupItem>
      <ListGroupItem>Dapibus ac facilisis in</ListGroupItem>
      <ListGroupItem>Morbi leo risus</ListGroupItem>
      <ListGroupItem>Porta ac consectetur ac</ListGroupItem>
    </ListGroup>
  ),
};

export const ActiveDisabled: Story = {
  name: "Active / Disabled",
  render: (args) => (
    <ListGroup {...args} className="w-72">
      <ListGroupItem active>Active item</ListGroupItem>
      <ListGroupItem>Default item</ListGroupItem>
      <ListGroupItem disabled>Disabled item</ListGroupItem>
      <ListGroupItem>Another item</ListGroupItem>
    </ListGroup>
  ),
};

export const Tones: Story = {
  render: (args) => (
    <ListGroup {...args} className="w-72">
      <ListGroupItem>Default</ListGroupItem>
      <ListGroupItem tone="primary">Primary</ListGroupItem>
      <ListGroupItem tone="success">Success</ListGroupItem>
      <ListGroupItem tone="info">Info</ListGroupItem>
      <ListGroupItem tone="warning">Warning</ListGroupItem>
      <ListGroupItem tone="danger">Danger</ListGroupItem>
    </ListGroup>
  ),
};

export const Flush: Story = {
  args: { flush: true },
  render: (args) => (
    <ListGroup {...args} className="w-72">
      <ListGroupItem>Cras justo odio</ListGroupItem>
      <ListGroupItem>Dapibus ac facilisis in</ListGroupItem>
      <ListGroupItem>Morbi leo risus</ListGroupItem>
    </ListGroup>
  ),
};

export const Numbered: Story = {
  args: { numbered: true },
  render: (args) => (
    <ListGroup {...args} className="w-72">
      <ListGroupItem>First item</ListGroupItem>
      <ListGroupItem>Second item</ListGroupItem>
      <ListGroupItem>Third item</ListGroupItem>
    </ListGroup>
  ),
};

export const Actionable: Story = {
  render: (args) => (
    <ListGroup {...args} className="w-72">
      <ListGroupItem asChild active>
        <a href="#inbox">
          <Inbox /> Inbox
        </a>
      </ListGroupItem>
      <ListGroupItem asChild>
        <a href="#starred">
          <Star /> Starred
        </a>
      </ListGroupItem>
      <ListGroupItem asChild disabled>
        <a href="#archive" aria-disabled="true">
          <Archive /> Archive
        </a>
      </ListGroupItem>
    </ListGroup>
  ),
};

export const WithBadges: Story = {
  render: (args) => (
    <ListGroup {...args} className="w-72">
      <ListGroupItem trailing={<Badge tone="primary" pill>14</Badge>}>
        Inbox
      </ListGroupItem>
      <ListGroupItem trailing={<Badge tone="secondary" variant="subtle" pill>2</Badge>}>
        Drafts
      </ListGroupItem>
      <ListGroupItem
        active
        trailing={<Badge tone="dark" variant="solid" pill>99+</Badge>}
      >
        Spam
      </ListGroupItem>
    </ListGroup>
  ),
};
