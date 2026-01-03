// lib/searchKnowledge.ts
import Fuse from "fuse.js";
import { knowledgeBase } from "@/data/chatdata";

const fuse = new Fuse(knowledgeBase, {
  keys: ["question"],
  includeScore: true,
  threshold: 0.3, // Make it stricter, lower = more exact
});



export const findBestMatch = (input: string) => {
  const result = fuse.search(input.trim().toLowerCase());
  return result.length ? result[0].item.answer : "Sorry, I don't know that yet!";
};
