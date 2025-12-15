"use client";

import { Activity, useState } from "react";

import PaymentConfirmation from "@/component/payment-confirmation";
import PaymentSummary from "@/component/payment-summary";

export default function Home() {
  const [sent, setSent] = useState(false);

  const changeStatus = (val: boolean) => {
    setSent(val);
    window.scrollTo(0, 0);
  };

  return (
    <section className="min-h-screen lg:py-4 grid place-items-center bg-white lg:bg-zinc-50">
      <Activity mode={sent ? "hidden" : "visible"}>
        <PaymentSummary handleSent={() => changeStatus(true)} />
      </Activity>
      <Activity mode={sent ? "visible" : "hidden"}>
        <PaymentConfirmation handleBack={() => changeStatus(false)} />
      </Activity>
    </section>
  );
}
