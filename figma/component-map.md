# Component mapping

Generated from `figma/components.json` (edit that file, not this table). Variant property names are what a Figma component set should expose so Code Connect can map them to React props. **No Figma library exists yet** — see `figma/README.md`.

| Figma component | Variant properties | React exports | Storybook | Auto Layout |
|---|---|---|---|---|
| Button | Variant: Primary, Secondary, Subtle, Danger, Ghost; Size: Small, Medium, Large; State: Default, Hover, Focus, Pressed, Disabled, Loading; Leading icon: boolean | Button, IconButton | Components/Button | Horizontal, hug contents, centre/centre, gap component.button.gap, padding-x component.button.padding-x-*, min-height component.button.height-* |
| Icon | Name: one variant per icon name; Size: 16, 20, 24 | Icon | Components/Icon | Fixed square, no padding; vector uses currentColor via fill variable |
| TextField | State: Default, Hover, Focus, Disabled; Invalid: boolean; Required: boolean; Helper text: boolean; Size: Small, Medium, Large | TextField | Components/TextField | Vertical, fill container, gap component.field.gap; input row horizontal, padding-x component.field.padding-x, min-height component.field.height |
| TextArea | State: Default, Focus, Disabled; Invalid: boolean; Required: boolean | TextArea | Components/TextArea | Vertical, fill container, gap component.field.gap |
| Checkbox | Checked: Unchecked, Checked, Indeterminate; State: Default, Hover, Focus, Disabled; Invalid: boolean; Description: boolean | Checkbox | Components/Checkbox | Horizontal, hug height, gap 10, top-aligned box |
| RadioButton | Checked: boolean; State: Default, Hover, Focus, Disabled; Description: boolean | RadioButton, RadioGroup | Components/RadioButton | Horizontal, gap 10; RadioGroup is vertical (or horizontal) with gap 8 |
| Select | State: Default, Focus, Disabled; Invalid: boolean; Size: Small, Medium, Large | Select | Components/Select | Same as TextField with trailing chevron icon |
| Switch | Checked: boolean; State: Default, Hover, Focus, Disabled; Label position: End, Start | Switch | Components/Switch | Horizontal, gap 10, centre aligned; track 38x24, thumb 18, padding 3 |
| Message | Tone: Neutral, Info, Positive, Negative, Warning | Message | Components/Message | Horizontal, fill container, gap 12, padding component.message.padding, top-aligned icon |
| Alert | Tone: Neutral, Info, Positive, Negative, Warning; Dismissible: boolean; Actions: boolean; Title: boolean | Alert | Components/Alert | Horizontal, fill container, gap 12, padding 12/14, 4px start border |
| Avatar | Tone: Neutral, Blue, Pale; Size: Small, Medium, Large; Content: Initials, Icon, Image | Avatar | Components/Avatar | Fixed square, centre/centre, corner radius full |
| Badge | Tone: Neutral, Info, Positive, Negative, Warning, Purple; Style: Soft, Solid, Outline; Size: Small, Medium | Badge | Components/Badge | Horizontal, hug contents, padding 2/8, radius full |
| Label | Tone: Blue, Green, Purple; Appearance: Solid, Soft; Dot: Filled, Hollow; Count: boolean | Label | Components/Label | Horizontal, hug contents, gap 8, padding 6/10 |
| Surface | Subtle: boolean; Padding: None, Small, Medium, Large; Elevation: Flat, Raised, Overlay | Surface | Components/Surface | Vertical, fill container, padding by variant |
| Card | Elevation: Flat, Raised; Footer: boolean; Actions: boolean | Card, CardHeader, CardBody, CardFooter | Components/Card | Vertical, fill container, no gap; header/body/footer each horizontal or vertical with padding component.card.padding |
| Tooltip | Placement: Top, Bottom, Left, Right | Tooltip | Components/Tooltip | Vertical, hug contents, padding 6/8, max width component.tooltip.max-width |
| ActionMenu | — | ActionMenu | Components/ActionMenu | Vertical, fixed width component.menu.width, item min-height component.menu.item-height; item states Default/Hover/Selected/Disabled |
| Dropdown | Open: boolean; Align: Start, End; Variant: Secondary, Primary, Ghost | Dropdown | Components/Dropdown | Trigger is a Button; menu reuses ActionMenu items, absolutely positioned 4px below trigger |
| Modal | Size: Small, Medium, Large; Description: boolean; Footer: boolean | Modal, ModalFrame | Components/Modal | Vertical, fixed width component.modal.width; header horizontal space-between, body padding 16, footer horizontal end-aligned gap 8 |
| Dialog | Tone: Default, Danger | Dialog | Components/Dialog | As Modal (small); two footer buttons |
| Tabs | Selected: boolean; State: Default, Hover, Focus, Disabled | Tabs, TabList, TabPanel, Tab | Components/Tabs | TabList horizontal, gap 4, bottom border; Tab padding 8/16 min-height 40 |
| Table | Density: Default, Dense; Striped: boolean; Sorted column: None, Ascending, Descending | Table | Components/Table | Vertical table; rows horizontal fill; cell padding component.table.* |
| Typography | Variant: Display, Heading 4xl, Heading 3xl, Heading 2xl, Heading xl, Body lg, Body md, Body sm, Caption; Tone: Default, Muted, Info, Positive, Negative, Warning | Typography | Components/Typography | Text layer using the Typography/* text style (figma/styles.json) |
| Spinner | Size: Small, Medium, Large | Spinner | Components/Spinner | Fixed square, arc stroke uses action fill |
| Skeleton | Variant: Text, Rect, Circle | Skeleton | Components/Skeleton | Fill container or fixed size |
| Pagination | Current: boolean; State: Default, Hover, Focus, Disabled | Pagination | Components/Pagination | Horizontal, gap 4; page button min 34x34 |

All variable bindings use the **Semantic** and **Component** collections; never bind to Primitives directly. Hover, focus and pressed are CSS interaction states in code and variant values in Figma.
