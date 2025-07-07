"use client";

import SectionGrid from "../components/SectionGrid";
import PaymentHistoryTable from "./PaymentHistoryTable";

const PaymentHistory = () => {
  return (
    <SectionGrid title="Payment History">
      <PaymentHistoryTable />
    </SectionGrid>
  );
};

export default PaymentHistory;
