import { ProductDetail, detailMetadata, detailStaticParams } from "@/components/site/ProductDetail";

export const generateStaticParams = detailStaticParams("hotel");
export const generateMetadata = detailMetadata("hotel");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetail type="hotel" slug={slug} />;
}
