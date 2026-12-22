import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
export default function robots():MetadataRoute.Robots{return {rules:["*","GPTBot","OAI-SearchBot","ChatGPT-User","ClaudeBot","PerplexityBot","Google-Extended","Applebot-Extended"].map(userAgent=>({userAgent,allow:"/",disallow:["/admin","/api/"]})),sitemap:`${siteUrl}/sitemap.xml`};}
