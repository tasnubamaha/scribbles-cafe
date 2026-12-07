import { useEffect, useState } from "react";

// id-গুলোর list রাখে এবং localStorage-এ save করে
export default function useStoredList(key) {
  const [list, setList] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) || []; }
    catch { return []; }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(list)), [key, list]);
  return [list, setList];
}
