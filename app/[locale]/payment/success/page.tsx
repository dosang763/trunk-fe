import { redirect } from "next/navigation";

export default function PaymentSuccessLoginPage(props: unknown) {
  const { params, searchParams } = props as {
    params: { locale: string };
    searchParams?: Record<string, string | string[] | undefined>;
  };

  const locale = params.locale ?? "en";

  const query = new URLSearchParams();
  if (searchParams) {
    Object.entries(searchParams).forEach(([key, value]) => {
      if (typeof value === "string") {
        query.append(key, value);
      } else if (Array.isArray(value)) {
        value.forEach((v) => query.append(key, v));
      }
    });
  }

  const queryString = query.toString();
  redirect(queryString ? `/${locale}?${queryString}` : `/${locale}`);
}
