import { Palette, Typography } from "./Tokens";
export default {
  title: "Foundation/Semantic",
  parameters: { layout: "padded" },
};
export const Overview = {
  name: "Обзор",
  render: () => <Palette semantic={true} />,
};
