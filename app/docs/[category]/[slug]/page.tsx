export default async function DynamicSegment({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;

  return (
    <div>
      Dynamic Segment: {category} / {slug}
    </div>
  );
}
