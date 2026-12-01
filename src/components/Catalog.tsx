"use client";
import {createContext,useContext,useMemo,type ReactNode} from "react";
import type {PublicQuestion} from "@/lib/study-client";

const Catalog = createContext<{questions:PublicQuestion[]; questionById:Map<string, PublicQuestion>} | null>(null);
export function CatalogProvider({questions,children}:{questions:PublicQuestion[];children:ReactNode}) {
  const catalog = useMemo(()=>({questions,questionById:new Map(questions.map(q=>[q.id,q]))}),[questions]);
  return <Catalog.Provider value={catalog}>{children}</Catalog.Provider>;
}
export function useCatalog() {
  const catalog = useContext(Catalog);
  if (!catalog) throw new Error("Catalog provider missing");
  return catalog;
}
