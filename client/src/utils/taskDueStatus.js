export const getDueStatus = (dueDate) => {
  if (!dueDate) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [year, month, day] = dueDate.split("-").map(Number);
  const due = new Date(year, month - 1, day);
  due.setHours(0, 0, 0, 0);

  const diffDays =
    (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

  if (diffDays < 0) {
    return { label: "Overdue", type: "overdue" };
  }

  if (diffDays <= 1) {
    return { label: "Due Soon", type: "dueSoon" };
  }

  return null;
};