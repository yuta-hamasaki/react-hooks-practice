import { useMemo } from "react";

interface SortedListProps {
  names: string[];
  sortFunc: (a: string, b: string) => number;
}

export const SortedList = ({names, sortFunc}: SortedListProps) => {
  console.log("SortedList rendered");
  // namesやsortFuncが変わらない限り、sortedNamesは再計算されない
  // 不必要な再レンダリングを防ぐために使う
  // パフォーマンスの最適化に役立つ
  const sortedNames = useMemo(() =>
  {
    console.log("running sort");
    return [...names].sort(sortFunc);
  }, [names, sortFunc]);
  return (
    <div>
      <p>Sorted Names: {sortedNames.join(", ")}</p>
    </div>
  );
};
