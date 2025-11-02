import Head from "next/head";

export async function getServerSideProps({ query }) {
  const id = query.id;
  if (!id) return { notFound: true };

  const SUPABASE_URL = "https://pjqdblnpbalnwpulqqbn.supabase.co";
  const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBqcWRibG5wYmFsbndwdWxxcWJuIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MTMxNzYwOSwiZXhwIjoyMDY2ODkzNjA5fQ.Cj1wLk-jgJ44VxdDKAGO8BtSNEvDh01Djzt0AjB3DY4"; // استبدل بالمفتاح الحقيقي

  const res = await fetch(`${SUPABASE_URL}/rest/v1/ad_full_info?ad_id=eq.${id}&select=*`, {
    headers: {
      apikey: SUPABASE_KEY,
    },
  });

  const data = await res.json();
  const ad = data[0];
  if (!ad) return { notFound: true };

  return { props: { ad } };
}

export default function Ads({ ad }) {
  const defaultImage = "https://pjqdblnpbalnwpulqqbn.supabase.co/storage/v1/object/public/adimages/dawapp.png";
  const adImage = ad.images_urls && ad.images_urls.length > 0 ? ad.images_urls[0] : defaultImage;

  return (
    <>
      <Head>
        <title>{ad.title || "إعلان دواب"}</title>
        <meta name="description" content={ad.description || ""} />
        <meta property="og:title" content={ad.title} />
        <meta property="og:description" content={ad.description} />
        <meta property="og:image" content={adImage} />
      </Head>
      <h1>{ad.title}</h1>
      <p>{ad.description}</p>
      <img src={adImage} alt="صورة الإعلان" width="300" />
    </>
  );
}
