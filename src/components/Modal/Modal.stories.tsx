import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@/components/Button/Button";
import {
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
} from "./Modal";

const meta = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Accessible modal dialog built on Radix Dialog. Compose `Modal` with `ModalTrigger`, `ModalContent`, `ModalHeader`, `ModalTitle`, `ModalDescription` and `ModalFooter`. `ModalContent` accepts a `size` variant (sm / md / lg / xl) and renders a close (X) button by default.",
      },
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button>Open modal</Button>
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Delete project</ModalTitle>
          <ModalDescription>
            This action cannot be undone. This will permanently delete the
            project and remove all associated data.
          </ModalDescription>
        </ModalHeader>
        <ModalFooter>
          <ModalClose asChild>
            <Button variant="outline" tone="secondary">
              Cancel
            </Button>
          </ModalClose>
          <ModalClose asChild>
            <Button tone="danger">Delete</Button>
          </ModalClose>
        </ModalFooter>
      </ModalContent>
    </Modal>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(["sm", "md", "lg", "xl"] as const).map((size) => (
        <Modal key={size}>
          <ModalTrigger asChild>
            <Button variant="outline">Size {size}</Button>
          </ModalTrigger>
          <ModalContent size={size}>
            <ModalHeader>
              <ModalTitle>Size: {size}</ModalTitle>
              <ModalDescription>
                The <code>{size}</code> size constrains the dialog max-width.
              </ModalDescription>
            </ModalHeader>
            <ModalFooter>
              <ModalClose asChild>
                <Button>Got it</Button>
              </ModalClose>
            </ModalFooter>
          </ModalContent>
        </Modal>
      ))}
    </div>
  ),
};

export const FormInModal: Story = {
  render: () => (
    <Modal>
      <ModalTrigger asChild>
        <Button>Edit profile</Button>
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>
          <ModalTitle>Edit profile</ModalTitle>
          <ModalDescription>
            Make changes to your profile here. Click save when you are done.
          </ModalDescription>
        </ModalHeader>
        <form
          className="grid gap-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-1.5">
            <label htmlFor="modal-name" className="text-sm font-medium">
              Name
            </label>
            <input
              id="modal-name"
              defaultValue="Giridhar"
              className="h-10 rounded-md border bg-input px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="modal-email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="modal-email"
              type="email"
              defaultValue="giridhar@divami.com"
              className="h-10 rounded-md border bg-input px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          </div>
          <ModalFooter>
            <ModalClose asChild>
              <Button variant="outline" tone="secondary" type="button">
                Cancel
              </Button>
            </ModalClose>
            <Button type="submit">Save changes</Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  ),
};
