import { redirect } from "next/navigation";

type Params = Promise<{ locale: string; token: string }>;
export default async function Page(props: { params: Params }) {
  const params = await props.params;
  // const { locale, token } = params;

  // const localeStr = locale ?? "en";

  // redirect(`/${localeStr}?reset-password=${token}`);
}
