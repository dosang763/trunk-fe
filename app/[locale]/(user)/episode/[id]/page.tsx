import ContentDetail from "@/components/pages/episode/ContentDetail";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return <ContentDetail id={id} />;
};

export default Page;
