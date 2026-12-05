// url=https://www.figma.com/design/p10mbhdLv4HQcwVhKM7yfF/Enterprise-React-Design-System?node-id=1-208
// component=Button

import figma from "figma"

const children = figma.selectedInstance.getString("Label")
const variant = figma.selectedInstance.getEnum("Variant", {
  Primary: "primary",
  Secondary: "secondary",
  Subtle: "subtle",
  Danger: "danger",
  Ghost: "ghost",
})
const disabled = figma.selectedInstance.getEnum("State", {
  Disabled: true,
})

export default {
  id: "Button",
  imports: [
    "import { Button } from '@your-org/enterprise-react-design-system';",
  ],
  example: figma.code`<Button${figma.helpers.react.renderProp(
    "variant",
    variant,
  )}${figma.helpers.react.renderProp(
    "disabled",
    disabled,
  )}>${figma.helpers.react.renderChildren(children)}</Button>`,
  metadata: { nestable: true },
}
