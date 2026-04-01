// app/live/page.tsx
import { decodeToken } from "@/app/lib/decodeToken";
import ShareLiveLocation from "@/app/components/ShareLiveLocation/ShareLiveLocation";
async function getLiveData(decoded: any) {
  const res = await fetch(`https://your-backend/api/live`, {
    method: "POST",
    body: JSON.stringify({ id: decoded?.id }),
    cache: "no-store", // important for live data
  });

  return res.json();
}

export default async function LivePage({
  searchParams,
}: {
  searchParams: { token?: string };
}) {
  const token = searchParams?.token;

  // if (!token) {
  //   return <div>No token provided</div>;
  // }

  // const decoded = decodeToken(token);

  // if (!decoded) {
  //   return <div>Invalid token</div>;
  // }

  // const liveData = await getLiveData(decoded);

  return <ShareLiveLocation />;
}
