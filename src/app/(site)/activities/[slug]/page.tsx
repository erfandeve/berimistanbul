import { ProductDetail, detailMetadata, detailStaticParams } from "@/components/site/ProductDetail";

export const generateStaticParams = detailStaticParams("activity");
export const generateMetadata = detailMetadata("activity");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetail type="activity" slug={slug} />;
}
