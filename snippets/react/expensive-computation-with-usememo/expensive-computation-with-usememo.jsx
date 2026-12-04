import { useMemo } from "react";

export default function Report({ transactions }) {
  const totals = useMemo(() => {
    return transactions.reduce(
      (acc, t) => {
        acc.total += t.amount;
        acc.count += 1;
        return acc;
      },
      { total: 0, count: 0 },
    );
  }, [transactions]);

  return (
    <div>
      <p>Total: ${totals.total}</p>
      <p>Count: {totals.count}</p>
    </div>
  );
}
