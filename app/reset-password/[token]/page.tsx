import { redirect } from "next/navigation";

type Params = Promise<{ token: string }>;
export default async function Page(props: { params: Params }) {
  const params = await props.params;
  const { token } = params;

  return redirect(`/en?reset-password=${token}`);
}
