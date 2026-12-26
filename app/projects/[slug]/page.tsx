import {notFound} from "next/navigation";
import type {Metadata} from "next";
import projects from "../../../content/projects.json";
import {CaseStudy} from "../../../components/portfolio";
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=projects.find(p=>p.slug===slug);return p?{title:p.title+" | Md Rabby Hasan",description:p.summary,openGraph:{title:p.title+" | Md Rabby Hasan",description:p.summary,images:[p.image||"/images/og.png"]}}:{}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const project=projects.find(p=>p.slug===slug);if(!project)notFound();return <CaseStudy project={project}/>}
