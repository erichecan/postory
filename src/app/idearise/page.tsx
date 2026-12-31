import { getLocale } from "next-intl/server";
import { SiteHeader } from "@/components/idearise/site-header";
import { SiteFooter } from "@/components/idearise/site-footer";
import { Hero } from "@/components/idearise/sections/hero";
import { CoverWall } from "@/components/idearise/sections/cover-wall";
import { Leak } from "@/components/idearise/sections/leak";
import { Stages } from "@/components/idearise/sections/stages";
import { Plans } from "@/components/idearise/sections/plans";
import { Howto } from "@/components/idearise/sections/howto";
import { Faq } from "@/components/idearise/sections/faq";
import { FinalCta } from "@/components/idearise/sections/final-cta";
import "@/components/idearise/idearise-theme.css";
export async function generateMetadata(){const en=(await getLocale())==="en";return {title:en?"Postory — Get found. Bring guests back.":"Postory — 让更多人进店，让来过的再来",description:en?"Local business marketing in Toronto.":"大多伦多本地生意的获客与回头客。"};}
export default function IdeaRiseCampaign(){return <div className="idearise-campaign"><SiteHeader/><main><Hero/><CoverWall/><Leak/><Stages/><Plans/><Howto/><Faq/><FinalCta/></main><SiteFooter/></div>}
