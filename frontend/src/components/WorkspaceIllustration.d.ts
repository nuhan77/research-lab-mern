import type { ReactElement } from "react";

export interface WorkspaceIllustrationProps {
  className?: string;
  animated?: boolean;
  intensity?: number;
  speed?: number;
  ariaLabel?: string;
}

declare function WorkspaceIllustration(
  props: WorkspaceIllustrationProps
): ReactElement;

export default WorkspaceIllustration;
