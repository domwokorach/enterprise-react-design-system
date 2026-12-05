// url=https://www.figma.com/design/p10mbhdLv4HQcwVhKM7yfF/Enterprise-React-Design-System?node-id=1-253
// component=Badge

import figma from "figma"

const children = figma.selectedInstance.getString("Label")
const tone = figma.selectedInstance.getEnum("Tone", {
  Neutral: "neutral",
  Info: "info",
  Positive: "positive",
  Negative: "negative",
  Warning: "warning",
  Purple: "purple",
})

export default {
  id: "Badge",
  imports: [
    "import { Badge } from '@your-org/enterprise-react-design-system';",
  ],
  example: figma.code`<Badge${figma.helpers.react.renderProp(
    "tone",
    tone,
  )}>${figma.helpers.react.renderChildren(children)}</Badge>`,
  metadata: { nestable: true },
}
