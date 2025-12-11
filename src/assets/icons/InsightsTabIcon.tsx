import * as React from "react"
import Svg, { Path } from "react-native-svg"

type InsightsTabIconProps = {
    color: string,
}

const insightsTabIcon = ({color}: InsightsTabIconProps) => {
  return (
    <Svg
      fill="#000"
      width="44px"
      height="44px"
      viewBox="0 0 24 24"
      data-name="Flat Line"
    >
      <Path
        d="M3 19L21 19"
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
      <Path
        data-name="primary"
        d="M3 15L8 9 14 12 21 5"
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
      <Path
        data-name="primary"
        d="M21 10L21 5 16 5"
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </Svg>
  )
}

export default insightsTabIcon;
