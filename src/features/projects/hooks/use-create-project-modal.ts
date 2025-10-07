import { useQueryState, parseAsBoolean } from "nuqs";

import { useTransition } from "react";

export const useCreateProjectModal = () => {
  const [isOpen, setIsOpen] = useQueryState(
    "create-project",
    parseAsBoolean.withDefault(false).withOptions({ clearOnDefault: true })
  );

  const [, startTransition] = useTransition();

  const open = () => setIsOpen(true);
  const close = () =>
    startTransition(() => {
      setIsOpen(false);
    });

  return {
    isOpen,
    open,
    close,
    setIsOpen,
  };
};
