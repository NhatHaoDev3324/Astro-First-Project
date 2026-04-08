import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="m-0 text-stone-600">React component có state</p>
      <button
        className="cursor-pointer rounded-2xl bg-slate-800 px-5 py-3 text-white transition-colors hover:bg-slate-900"
        onClick={() => setCount(count + 1)}
      >
        Bạn đã bấm {count} lần
      </button>
    </div>
  );
}
