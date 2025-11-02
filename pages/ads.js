import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect } from "react";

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
  const router = useRouter();
  const defaultImage = "https://pjqdblnpbalnwpulqqbn.supabase.co/storage/v1/object/public/adimages/dawapp.png";
  const adImage = ad.images_urls && ad.images_urls.length > 0 ? ad.images_urls[0] : defaultImage;

  useEffect(() => {
    // Deep link وتوجيه المستخدم مباشرة للتطبيق إذا فعلت Universal/App Links
    const adId = router.query.id;
    if (!adId) return;

    // استخدم رابط الموقع الرسمي
    const adUrl = `https://dawappp-app.netlify.app/ads?id=${adId}`;
    const playStore = "https://play.google.com/store/apps/details?id=com.dawapp.app";
    const appStore = "https://apps.apple.com/app/idYOUR_APPLE_ID";
    const userAgent = window.navigator.userAgent;

    if (/android/i.test(userAgent)) {
      window.location = adUrl;
      setTimeout(() => { window.location = playStore }, 1200);
    } else if (/iPad|iPhone|iPod/.test(userAgent)) {
      window.location = adUrl;
      setTimeout(() => { window.location = appStore }, 1200);
    }
    // يظل التطبيق يدعم استقبال الرابط رسمياً من إعدادات FlutterFlow
  }, [router.query.id]);

  return (
    <>
      <Head>
        <title>{ad.title || "إعلان دواب"}</title>
        <meta name="description" content={ad.description || ""} />
        <meta property="og:title" content={ad.title} />
        <meta property="og:description" content={ad.description} />
        <meta property="og:image" content={adImage} />
        {/* يمكنك إضافة og:url لو حبيت */}
      </Head>
      <h1>{ad.title}</h1>
      <p>{ad.description}</p>
      <img src={adImage} alt="صورة الإعلان" width="300" />
    </>
  );
}
