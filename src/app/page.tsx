import {publicCatalog} from "@/lib/server/catalog";
import {CatalogProvider} from "@/components/Catalog";
import StudyApp from "@/components/StudyApp";
export default function HomePage(){return <CatalogProvider questions={publicCatalog}><StudyApp/></CatalogProvider>;}
