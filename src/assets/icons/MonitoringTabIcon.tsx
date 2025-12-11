import * as React from "react"
import Svg, { Path } from "react-native-svg"

type MonitoringTabIconProps = {
    color: string;
}

const MonitoringTabIcon = ({color}: MonitoringTabIconProps) => {
  return (
    <Svg
      width="54px"
      height="54px"
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M9 20H7a2 2 0 01-2-2v-7.08A2 2 0 015.698 9.4l5-4.285a2 2 0 012.604 0l5 4.285A2 2 0 0119 10.92V18a2 2 0 01-2 2h-2m-6 0v-6a1 1 0 011-1h4a1 1 0 011 1v6m-6 0h6"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default MonitoringTabIcon;
