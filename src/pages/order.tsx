import { useRouter } from "next/router";
import Link from "next/link";
import { Button } from "@/components/Base/Button";

export default function OrderPage() {
  const router = useRouter();
  const { labelUrl, trackingUrl, productName } = router.query;

  if (!labelUrl) {
    return <p>Loading...</p>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cyberBg text-cyberText p-4">
      <h1 className="text-3xl font-bold text-neonMagenta mb-4">
        Order Confirmation
      </h1>
      <p className="mb-2">Product: {productName}</p>
      <Button variant="primary">
        <a
          href={labelUrl as string}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-2 px-4 py-2 bg-neonCyan text-cyberBg rounded hover:bg-neonMagenta transition-colors"
        >
          Download Shipping Label
        </a>
      </Button>

      {trackingUrl && (
        <Button variant="secondary">
          <a
            href={trackingUrl as string}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2 px-4 py-2 bg-neonMagenta text-cyberBg rounded hover:bg-neonCyan transition-colors"
          >
            Track Package
          </a>
        </Button>
      )}
      <Link href="/" className="mt-4 text-neonCyan hover:text-neonMagenta">
        Back to Store
      </Link>
    </div>
  );
}
