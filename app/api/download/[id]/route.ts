import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET(_req: Request, { params }: { params: Promise<{id:string}> }) {
  const {id}=await params;
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url || !service) return NextResponse.json({error:"Download service is not configured."},{status:503});
  const db=createClient(url,service);
  const {data,error}=await db.from("resources").select("asset_path,is_free,is_published").eq("id",id).single();
  if (error) {
  console.error("SUPABASE DOWNLOAD ERROR:", error);
  return NextResponse.json({ error: error.message }, { status: 500 });
}

if (!data || !data.is_published) {
  return NextResponse.json({ error: "Resource not found." }, { status: 404 });
}
  if(!data.is_free) return NextResponse.json({error:"This resource is premium. Paid access is not enabled yet."},{status:403});
  const {data:link,error:linkError}=await db.storage.from("creator-assets").createSignedUrl(data.asset_path,60,{download:true});
  if(linkError || !link) return NextResponse.json({error:"Could not create download link."},{status:500});
  return NextResponse.redirect(link.signedUrl);
}
