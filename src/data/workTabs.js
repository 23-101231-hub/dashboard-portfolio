export const WORK_TABS = ["Websites", "Mobile Apps", "Smart TV", "Smart Watch"];

const NAMES = [
  [/^web ?sites?$/i, "Websites"],
  [/^mobile( apps?)?$|^apps?$/i, "Mobile Apps"],
  [/^smart ?tvs?$/i, "Smart TV"],
  [/^smart ?watch(es)?$/i, "Smart Watch"],
];

export const workTab = (type) => NAMES.find(([name]) => name.test((type || "").trim()))?.[1] || type || "";
