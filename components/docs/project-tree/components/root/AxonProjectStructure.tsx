import { axonProject, AXON_PROJECT_DEFAULT_OPEN_PATHS } from "../../model/axonProject";
import { ProjectTree } from "../tree/ProjectTree";

export function AxonProjectStructure() {
  return (
    <ProjectTree
      root={axonProject}
      defaultOpenPaths={AXON_PROJECT_DEFAULT_OPEN_PATHS}
    />
  );
}
