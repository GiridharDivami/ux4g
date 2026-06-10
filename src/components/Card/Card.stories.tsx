import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./Card";
import { Button } from "../Button/Button";
import { Badge } from "../Badge/Badge";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Flexible surface container composed of Header, Title, Description, Content and Footer sub-components.",
      },
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Aadhaar Update</CardTitle>
        <CardDescription>Keep your demographic details current.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          You can update your address, mobile number and email through the
          self-service portal.
        </p>
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="ghost">Later</Button>
        <Button>Update now</Button>
      </CardFooter>
    </Card>
  ),
};

export const WithBadge: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Service status</CardTitle>
          <Badge tone="success" variant="subtle" pill>
            Operational
          </Badge>
        </div>
        <CardDescription>All systems normal.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Last checked a few seconds ago.
      </CardContent>
    </Card>
  ),
};
