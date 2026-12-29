import { useEffect, useState } from "react";
import { PROJECTS_FILE_URL, TIMELINE_FILE_URL } from "../constants";
import localProjects from "../constants/Projects.json";
import localTimeline from "../constants/Experiance.json";

// Each catalog file is downloaded once and shared by every page.
const cache = {};

const load = (url, fallback) => {
  if (!cache[url]) {
    const entry = { data: null };
    entry.promise = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${url}`);
        return res.json();
      })
      // The copy bundled with the site keeps it working if GitHub is unreachable.
      .catch(() => fallback)
      .then((data) => (entry.data = data));
    cache[url] = entry;
  }
  return cache[url];
};

const useCatalog = (url, fallback) => {
  const [data, setData] = useState(() => load(url, fallback).data);

  useEffect(() => {
    let active = true;
    load(url, fallback).promise.then((d) => active && setData(d));
    return () => {
      active = false;
    };
  }, [url, fallback]);

  return data; // null while loading
};

export const useProjects = () => useCatalog(PROJECTS_FILE_URL, localProjects);
export const useTimeline = () => useCatalog(TIMELINE_FILE_URL, localTimeline);

// "Rough Shinobi (GlobalGameJam2026)" -> { title: "Rough Shinobi", event: "GlobalGameJam2026" }
export const splitName = (name = "") => {
  const match = name.match(/^(.*?)\s*\((.+)\)\s*$/);
  return match
    ? { title: match[1], event: match[2].replace(/_/g, " ") }
    : { title: name, event: "" };
};

// Categories in catalog order, with how many projects each one has.
export const countCategories = (projects) => {
  const counts = new Map();
  projects.forEach(({ category }) => {
    if (category) counts.set(category, (counts.get(category) || 0) + 1);
  });
  return [...counts];
};
