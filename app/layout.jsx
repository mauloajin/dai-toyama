import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "だい｜富山・大手町・店舗案内", "description": "富山市大手町の日本料理「だい」。旬の食材を織り込むおまかせコースを、昼と夜に。国際会議場前から徒歩約1分、木のカウンターと個室を備えた店で、季節の料理をお楽しみください。", "alternates": {"canonical": "https://dai-toyama.vercel.app/"}, "robots": {"index": true, "follow": true}, "openGraph": {"title": "だい｜富山・大手町", "description": "富山市大手町の日本料理「だい」。旬の食材を織り込むおまかせコースを、昼と夜に。国際会議場前から徒歩約1分、木のカウンターと個室を備えた店で、季節の料理をお楽しみください。", "url": "https://dai-toyama.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://dai-toyama.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "だい", "description": "富山市大手町の日本料理「だい」。旬の食材を織り込むおまかせコースを、昼と夜に。国際会議場前から徒歩約1分、木のカウンターと個室を備えた店で、季節の料理をお楽しみください。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"日本料理 だい 富山｜Omakase和食", openGraph:{...originalMetadata.openGraph,title:"日本料理 だい 富山｜Omakase和食"},twitter:{...originalMetadata.twitter,title:"日本料理 だい 富山｜Omakase和食"}};
