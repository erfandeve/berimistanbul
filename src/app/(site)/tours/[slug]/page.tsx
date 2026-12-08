import { ProductDetail, detailMetadata, detailStaticParams } from "@/components/site/ProductDetail";

export const generateStaticParams = detailStaticParams("tour");
export const generateMetadata = detailMetadata("tour");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetail type="tour" slug={slug} />;
}
