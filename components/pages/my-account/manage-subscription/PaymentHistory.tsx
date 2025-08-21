"use client";

import SectionGrid from "../components/SectionGrid";
import PaymentHistoryTable from "./PaymentHistoryTable";
import { useTranslations } from "next-intl";

const PaymentHistory = () => {
  const t = useTranslations("common");
  return (
    <SectionGrid title={t("manage-subscription.payment-history")}>
      <PaymentHistoryTable />
    </SectionGrid>
  );
};

export default PaymentHistory;
