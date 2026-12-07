import { Link } from "react-router";
import CoffeeCup from "./CoffeeCup";

export default function Sidebar({ totalTime, saved }) {
  return (
    <aside className="space-y-4 md:sticky md:top-4 self-start">
      {/*A coffee cup that fills as you read. */}
      <CoffeeCup minutes={totalTime} />
    </aside>
  );
}
