import "../src/tokens/index.css";
import "../src/components/ui.css";
import "./catalog.css";
import { definePreview } from "@storybook/react-vite";
import addonDocs from "@storybook/addon-docs";

export default definePreview({
  addons: [addonDocs()],
  decorators: [
    (Story) => (
      <div className="budgera">
        <Story />
      </div>
    ),
  ],
  parameters: {
    options: {
      storySort: {
        order: [
          "Foundation",
          ["Primitive", "Semantic", "Typography"],
          "Components",
          "Sandboxes",
          "EdgeCases",
        ],
      },
    },
    docs: { source: { type: "dynamic" } },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
