import { useQueryState, parseAsString } from "nuqs";

import { useTransition } from "react";

export const useEditTaskModal = () => {
  const [taskId, setTaskId] = useQueryState(
    "edit-task",
    parseAsString
  );

  const [, startTransition] = useTransition();

  const open = (id: string) => setTaskId(id);

  const close = () =>
    startTransition(() => {
      setTaskId(null);
    });

  return {
    taskId,
    open,
    close,
    setTaskId,
  };
};
