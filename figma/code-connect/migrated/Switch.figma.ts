// url=https://www.figma.com/design/p10mbhdLv4HQcwVhKM7yfF/Enterprise-React-Design-System?node-id=1-238
// component=Switch

import figma from "figma"

const checked = figma.selectedInstance.getEnum("Checked", {
  On: true,
  Off: false,
})
const disabled = figma.selectedInstance.getEnum("State", {
  Disabled: true,
})

export default {
  id: "Switch",
  imports: [
    "import { Switch } from '@your-org/enterprise-react-design-system';",
  ],
  example: figma.code`<Switch label="Setting"${figma.helpers.react.renderProp(
    "defaultChecked",
    checked,
  )}${figma.helpers.react.renderProp("disabled", disabled)}/>`,
  metadata: { nestable: true },
}
