"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const options = [
  { title: "Sponsor a Child (Tuition)", amount: 10500, interval: "yearly", description: "₹9,000 tuition + ₹1,500 term fees at Edulight Global Academy." },
  { title: "Full Child Sponsorship", amount: 13000, interval: "yearly", description: "Tuition and term fees, plus ₹2,500 for books, bag, uniform and stationery." },
  { title: "Donate a Classroom", amount: 500000, interval: "one time", description: "Support classroom construction at Edulight Global Academy." },
  { title: "Sponsor a SERC Centre", amount: 48000, interval: "monthly", description: "Support a Sakina Education & Research Center." },
];
const bank = [
  ["Account name", "WHO IS FATIMA FOUNDATION"],
  ["Account number", "923010056415480"],
  ["Bank", "Axis Bank"],
  ["IFSC", "UTIB0003024"],
  ["Branch", "Orlem, Malad West"],
];
const currency = (amount: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

export function DonationFlow() {
  const [selected, setSelected] = useState<(typeof options)[number] | null>(null);
  const [copyStatus, setCopyStatus] = useState("");

  async function copyBank() {
    try {
      await navigator.clipboard.writeText(bank.map(([label, value]) => `${label}: ${value}`).join("\n"));
      setCopyStatus("Bank details copied.");
    } catch {
      setCopyStatus("Copy is unavailable. Please select and copy the details below.");
    }
  }

  function select(option: (typeof options)[number]) {
    setSelected(option);
    document.getElementById("ways-to-donate")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    document.getElementById("donation-instructions")?.focus({ preventScroll: true });
  }

  return (
    <>
      <section className="py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <h2 className="text-3xl font-semibold text-brand-navy mb-6">Choose how to help</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {options.map(option => (
              <div key={option.title} className="flex flex-col p-6 rounded-2xl border border-gray-200 shadow-sm">
                <h3 className="text-xl font-semibold text-brand-navy mb-3">{option.title}</h3>
                <p className="text-2xl font-bold text-brand-navy">{currency(option.amount)} <span className="text-sm font-normal">{option.interval}</span></p>
                <p className="text-brand-blue text-sm my-4 grow">{option.description}</p>
                <Button onClick={() => select(option)} className="w-full bg-brand-navy text-white hover:bg-brand-navy/90" aria-label={`Choose ${option.title}`}>Choose this purpose</Button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="ways-to-donate" className="py-12 lg:py-20 bg-brand-cream scroll-mt-28">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 space-y-8">
          <div className="bg-white p-6 rounded-2xl">
            <h2 id="donation-instructions" tabIndex={-1} className="text-2xl font-semibold text-brand-navy mb-3">Donation instructions</h2>
            <p className="text-brand-blue">Transfer directly using the bank details or the existing UPI QR code below. You complete payment in your banking or UPI app.</p>
            <p className="mt-4 font-medium text-brand-navy" aria-live="polite">{selected ? `${selected.title}: ${currency(selected.amount)} (${selected.interval})` : "You can contribute any amount or choose a sponsorship above."}</p>
            {selected && <Button variant="ghost" onClick={() => setSelected(null)} className="mt-2">Clear selected purpose</Button>}
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            <div id="bank-transfer" className="bg-white p-6 sm:p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold text-brand-navy mb-6">Bank transfer</h3>
              <dl className="space-y-4 text-sm">
                {bank.map(([label, value]) => <div key={label} className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-gray-100 pb-3"><dt className="text-gray-600">{label}</dt><dd className="font-medium text-brand-navy break-words">{value}</dd></div>)}
              </dl>
              <Button onClick={copyBank} variant="outline" className="mt-6">Copy bank details</Button>
              <p role="status" className="mt-2 text-sm text-brand-blue">{copyStatus}</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl text-center">
              <h3 className="text-2xl font-semibold text-brand-navy mb-3">UPI QR code</h3>
              <p className="text-brand-blue mb-6">Scan with your UPI app and check the recipient name before confirming.</p>
              <a href="/images/common/qr.jpg" target="_blank" rel="noopener noreferrer" className="inline-block"><Image src="/images/common/qr.jpg" alt="Foundation donation UPI QR code; open full size" width={240} height={240} className="w-48 sm:w-60 h-auto mx-auto rounded-xl border border-gray-200" /></a>
              <p className="mt-4 text-sm text-brand-blue"><a href="/images/common/qr.jpg" download className="underline underline-offset-4">Save QR image</a> to use from your UPI app, or use bank transfer.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl text-brand-blue space-y-3">
            <h3 className="text-xl font-semibold text-brand-navy">After your transfer</h3>
            <p>Keep your transaction reference. Contact the foundation with the amount, date, reference and intended purpose to confirm your donation and ask about acknowledgement or receipt requirements.</p>
            <a className="inline-block underline underline-offset-4" href={`mailto:admin@whoisfatima.org?subject=${encodeURIComponent(selected ? `Donation: ${selected.title} — ${currency(selected.amount)}` : "Donation confirmation")}`}>Email admin@whoisfatima.org</a>
          </div>
        </div>
      </section>
    </>
  );
}
