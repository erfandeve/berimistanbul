import { ProductDetail, detailMetadata, detailStaticParams } from "@/components/site/ProductDetail";

export const generateStaticParams = detailStaticParams("car");
export const generateMetadata = detailMetadata("car");

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetail type="car" slug={slug} />;
}
