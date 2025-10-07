import { cn } from "@/lib/utils";
import { format, isValid, differenceInCalendarDays } from "date-fns";

interface TaskDateProps {
  value: string | Date;
  className?: string;
}

export const TaskDate = ({ value, className }: TaskDateProps) => {
  const today = new Date();
  const endDate = new Date(value);
  const isDateValid = isValid(endDate);

  let textColor = "text-muted-foreground";

  if (isDateValid) {
    const diffInDays = differenceInCalendarDays(endDate, today);

    if (diffInDays <= 3) {
      textColor = "text-red-500";
    } else if (diffInDays <= 7) {
      textColor = "text-orange-500";
    } else if (diffInDays <= 14) {
      textColor = "text-yellow-500";
    }
  }

  return (
    <div className={cn(textColor, className)}>
      {isDateValid ? format(endDate, "PPP") : "Data inválida"}
    </div>
  );
};
