// Generated from tokens/design.tokens.json; do not edit.
// Units: durations, delays and staggers in SECONDS (Motion for React convention); distances in px; rotation in deg;
// easing as cubic-bezier control points; springs as { stiffness, damping, mass }.

/** Standard motion values. */
export const motionTokens = {
  "duration": {
    "instant": 0.05,
    "fast": 0.1,
    "base": 0.2,
    "slow": 0.3,
    "slower": 0.45,
    "slowest": 0.7
  },
  "easing": {
    "standard": [0.2, 0, 0, 1],
    "emphasized": [0.3, 0, 0, 1.2],
    "decelerate": [0.05, 0.7, 0.1, 1],
    "accelerate": [0.3, 0, 0.8, 0.15],
    "linear": [0, 0, 1, 1]
  },
  "spring": {
    "soft": {
      "stiffness": 170,
      "damping": 26,
      "mass": 1
    },
    "default": {
      "stiffness": 300,
      "damping": 30,
      "mass": 1
    },
    "snappy": {
      "stiffness": 500,
      "damping": 35,
      "mass": 1
    },
    "bouncy": {
      "stiffness": 400,
      "damping": 18,
      "mass": 1
    }
  },
  "delay": {
    "none": 0,
    "short": 0.1,
    "medium": 0.3,
    "long": 0.5
  },
  "stagger": {
    "tight": 0.02,
    "base": 0.04,
    "loose": 0.08
  },
  "distance": {
    "xs": 4,
    "sm": 8,
    "md": 16,
    "lg": 24
  },
  "scale": {
    "press": 0.97,
    "hover": 1.02,
    "enter": 0.96,
    "exit": 0.98
  },
  "opacity": {
    "hidden": 0,
    "dim": 0.4,
    "visible": 1
  },
  "rotation": {
    "quarter": 90,
    "half": 180,
    "full": 360
  },
  "semantic": {
    "stateDuration": 0.1,
    "stateEasing": [0.2, 0, 0, 1],
    "enterDuration": 0.2,
    "enterEasing": [0.05, 0.7, 0.1, 1],
    "exitDuration": 0.1,
    "exitEasing": [0.3, 0, 0.8, 0.15],
    "expressiveDuration": 0.3,
    "expressiveEasing": [0.3, 0, 0, 1.2],
    "overlayOffset": 8,
    "overlayScale": 0.96,
    "pressScale": 0.97,
    "listStagger": 0.04,
    "springStiffness": 300,
    "springDamping": 30,
    "springMass": 1,
    "chartDuration": 0.45,
    "tooltipDelay": 0.3,
    "spatialDuration": 0.2
  },
  "component": {
    "button": {
      "pressScale": 0.97
    },
    "checkbox": {
      "markScale": 0.5
    },
    "switch": {
      "thumbDuration": 0.2
    },
    "menu": {
      "enterDuration": 0.2,
      "exitDuration": 0.1,
      "enterOffset": 4
    },
    "modal": {
      "enterDuration": 0.2,
      "exitDuration": 0.1,
      "enterOffset": 8,
      "enterScale": 0.96
    },
    "tooltip": {
      "delay": 0.3,
      "enterDuration": 0.1
    },
    "card": {
      "hoverLift": 4,
      "hoverDuration": 0.1
    },
    "table": {
      "rowDuration": 0.1
    },
    "popover": {
      "enterDuration": 0.2,
      "exitDuration": 0.1,
      "enterOffset": 4
    },
    "accordion": {
      "duration": 0.2,
      "iconRotation": 180,
      "iconDuration": 0.2
    },
    "tabs": {
      "indicatorDuration": 0.2
    },
    "drawer": {
      "enterDuration": 0.2,
      "exitDuration": 0.1,
      "enterOffset": 100
    },
    "toast": {
      "enterDuration": 0.2,
      "exitDuration": 0.1,
      "enterOffset": 16,
      "autoDismiss": 6
    },
    "progress": {
      "duration": 0.3
    },
    "commandPalette": {
      "enterDuration": 0.2,
      "exitDuration": 0.1,
      "itemStagger": 0.02
    },
    "sidebar": {
      "duration": 0.2
    },
    "chart": {
      "drawDuration": 0.45,
      "stagger": 0.04
    },
    "skeleton": {
      "shimmerDuration": 1.4
    },
    "radio": {
      "markScale": 0.4
    }
  }
} as const;

/** Values for reduced motion: spatial tokens are zero/identity, durations are capped. */
export const reducedMotionTokens = {
  "duration": {
    "instant": 0.05,
    "fast": 0.1,
    "base": 0.1,
    "slow": 0.1,
    "slower": 0.1,
    "slowest": 0.1
  },
  "easing": {
    "standard": [0.2, 0, 0, 1],
    "emphasized": [0.3, 0, 0, 1.2],
    "decelerate": [0.05, 0.7, 0.1, 1],
    "accelerate": [0.3, 0, 0.8, 0.15],
    "linear": [0, 0, 1, 1]
  },
  "spring": {
    "soft": {
      "stiffness": 170,
      "damping": 26,
      "mass": 1
    },
    "default": {
      "stiffness": 300,
      "damping": 30,
      "mass": 1
    },
    "snappy": {
      "stiffness": 500,
      "damping": 35,
      "mass": 1
    },
    "bouncy": {
      "stiffness": 400,
      "damping": 18,
      "mass": 1
    }
  },
  "delay": {
    "none": 0,
    "short": 0.1,
    "medium": 0.3,
    "long": 0.5
  },
  "stagger": {
    "tight": 0,
    "base": 0,
    "loose": 0
  },
  "distance": {
    "xs": 0,
    "sm": 0,
    "md": 0,
    "lg": 0
  },
  "scale": {
    "press": 1,
    "hover": 1,
    "enter": 1,
    "exit": 1
  },
  "opacity": {
    "hidden": 0,
    "dim": 0.4,
    "visible": 1
  },
  "rotation": {
    "quarter": 90,
    "half": 180,
    "full": 360
  },
  "semantic": {
    "stateDuration": 0.1,
    "stateEasing": [0.2, 0, 0, 1],
    "enterDuration": 0.1,
    "enterEasing": [0.05, 0.7, 0.1, 1],
    "exitDuration": 0.1,
    "exitEasing": [0.3, 0, 0.8, 0.15],
    "expressiveDuration": 0.1,
    "expressiveEasing": [0.3, 0, 0, 1.2],
    "overlayOffset": 0,
    "overlayScale": 1,
    "pressScale": 1,
    "listStagger": 0,
    "springStiffness": 300,
    "springDamping": 30,
    "springMass": 1,
    "chartDuration": 0.1,
    "tooltipDelay": 0.3,
    "spatialDuration": 0
  },
  "component": {
    "button": {
      "pressScale": 1
    },
    "checkbox": {
      "markScale": 1
    },
    "switch": {
      "thumbDuration": 0
    },
    "menu": {
      "enterDuration": 0.1,
      "exitDuration": 0.1,
      "enterOffset": 0
    },
    "modal": {
      "enterDuration": 0.1,
      "exitDuration": 0.1,
      "enterOffset": 0,
      "enterScale": 1
    },
    "tooltip": {
      "delay": 0.3,
      "enterDuration": 0.1
    },
    "card": {
      "hoverLift": 0,
      "hoverDuration": 0.1
    },
    "table": {
      "rowDuration": 0.1
    },
    "popover": {
      "enterDuration": 0.1,
      "exitDuration": 0.1,
      "enterOffset": 0
    },
    "accordion": {
      "duration": 0.1,
      "iconRotation": 180,
      "iconDuration": 0
    },
    "tabs": {
      "indicatorDuration": 0
    },
    "drawer": {
      "enterDuration": 0.1,
      "exitDuration": 0.1,
      "enterOffset": 0
    },
    "toast": {
      "enterDuration": 0.1,
      "exitDuration": 0.1,
      "enterOffset": 0,
      "autoDismiss": 6
    },
    "progress": {
      "duration": 0
    },
    "commandPalette": {
      "enterDuration": 0.1,
      "exitDuration": 0.1,
      "itemStagger": 0
    },
    "sidebar": {
      "duration": 0
    },
    "chart": {
      "drawDuration": 0.1,
      "stagger": 0
    },
    "skeleton": {
      "shimmerDuration": 1.4
    },
    "radio": {
      "markScale": 1
    }
  }
} as const;

export type MotionTokens = typeof motionTokens;
