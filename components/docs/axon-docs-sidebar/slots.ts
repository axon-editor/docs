import {
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "fumadocs-ui/layouts/docs/slots/sidebar";
import { AxonDocsSidebar } from "./AxonDocsSidebar";

export const axonDocsSidebarSlots = {
  provider: SidebarProvider,
  root: AxonDocsSidebar,
  trigger: SidebarTrigger,
  useSidebar,
};
