# Component mapping

| Figma component | Variant properties | React export / Storybook |
|---|---|---|
| Button | Variant: Primary, Secondary, Subtle; State: Default, Hover, Focus, Pressed, Disabled | Button / Components/Button |
| Form field | State: Default, Focus, Invalid, Disabled; Helper: yes/no; Required: yes/no | TextField / Components/TextField |
| Message | Tone: Neutral, Info, Positive, Negative, Warning | Message / Components/Message |
| Avatar | Tone: Neutral, Blue, Pale; Content: Initials, Icon | Avatar / Components/Avatar |
| Label | Tone: Blue, Green, Purple; Appearance: Solid, Soft | Label / Components/Label |
| Surface | Subtle: yes/no | Surface / Components/Surface |
| Action menu | Selected: yes/no; Disabled: yes/no | ActionMenu / Components/ActionMenu |
| Switch | Checked: yes/no; Disabled: yes/no | Switch / Components/Switch |
| Modal | Open: yes/no; Footer: optional | Modal / Components/Modal |
| Icon | Name | Icon / Foundations/Icon |

Use auto layout, hug contents for labels and buttons, fill container for fields/messages, and vertical auto layout for menus. The screenshot's layout is approximated in Overview/Design System. Focus/hover are CSS interaction states rather than React props.
