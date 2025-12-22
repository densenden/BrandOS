/**
 * Contexts
 *
 * Centralized exports for BrandOS React contexts.
 */
export { NavigationProvider, useNavigation } from "./NavigationContext";
export {
  ModalProvider,
  useModalContext,
  useIsAnyModalOpen,
} from "./ModalContext";
export {
  DocumentProvider,
  useDocumentContext,
  type PendingDraft,
} from "./DocumentContext";
