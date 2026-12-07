export default function CoffeeCup({ minutes, goal = 20 }) {
  const percent = Math.min((minutes / goal) * 100, 100);
  return (
    <div className="rounded-box bg-base-100 p-4 text-center">
      <div className="mx-auto w-28 h-32 border-4 border-base-content rounded-b-3xl overflow-hidden flex items-end">
        <div className="w-full transition-all duration-700"
          style={{ height: `${percent}%`, background: "#8a5a3b" }} />
      </div>
      <p className="mt-3">{minutes} of {goal} minutes read</p>
      <p className="font-semibold">
        {percent === 100 ? "Cup full. Goal reached!" : "Read more to fill your cup."}
      </p>
    </div>
  );
}