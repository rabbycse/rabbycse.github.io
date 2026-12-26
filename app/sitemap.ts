import type {MetadataRoute} from "next";
import projects from "../content/projects.json";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{const origin=(process.env.NEXT_PUBLIC_SITE_URL||process.env.RENDER_EXTERNAL_URL)?.replace(/\/$/,"");return origin?[{url:origin+"/"},...projects.map(p=>({url:origin+"/projects/"+p.slug+"/"}))]:[]}
