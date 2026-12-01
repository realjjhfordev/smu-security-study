import {publicCatalog} from "@/lib/server/catalog";
import {CatalogProvider} from "@/components/Catalog";
import StudyApp from "@/components/StudyApp";
export default function LearnPage(){return <CatalogProvider questions={publicCatalog}><StudyApp initialTab="개념학습"/></CatalogProvider>;}
