"use client";

import { useState } from "react";
import Image from "next/image";
import { foundation, givingOptions, rupees } from "@/lib/config/foundation";

type Option = (typeof givingOptions)[number];

const bank = [
  ["Account name", "WHO IS FATIMA FOUNDATION"],
  ["Account number", "923010056415480"],
  ["Bank", "Axis Bank"],
  ["IFSC", "UTIB0003024"],
  ["Branch", "Orlem, Malad West"],
];

const stepNumber = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson font-semibold text-white";

export function DonationFlow() {
  const [selected, setSelected] = useState<Option | null>(null);
  const [copyStatus, setCopyStatus] = useState("");

  async function copyBank() {
    try {
      await navigator.clipboard.writeText(bank.map(([label, value]) => `${label}: ${value}`).join("\n"));
      setCopyStatus("Bank details copied.");
    } catch {
      setCopyStatus("Copy is unavailable. Please select and copy the details below.");
    }
  }

  function select(option: Option) {
    setSelected(option);
    document.getElementById("ways-to-donate")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    document.getElementById("donation-instructions")?.focus({ preventScroll: true });
  }

  const mailSubject = selected ? `Donation: ${selected.title} — ${rupees(selected.amount)}` : "Donation confirmation";

  return (
    <>
      <section aria-labelledby="purpose-heading" className="bg-paper py-16 lg:py-20">
        <div className="site-container">
          <div className="flex items-center gap-4">
            <span className={stepNumber} aria-hidden="true">1</span>
            <h2 id="purpose-heading" className="display-3 text-ink">Choose how to help</h2>
          </div>
          <p className="mt-3 max-w-[40rem] text-ink-soft">Pick a sponsorship, or skip this step and give any amount.</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {givingOptions.map((option) => {
              const active = selected?.title === option.title;
              return (
                <li key={option.title} className={`flex flex-col rounded-3xl border p-6 transition-colors ${active ? "border-crimson bg-blush" : "border-line bg-paper"}`}>
                  <p className="font-display text-4xl leading-none text-crimson">{rupees(option.amount)}</p>
                  <p className="mt-1 text-sm text-ink-soft">{option.interval}</p>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{option.title}</h3>
                  <p className="mb-5 mt-1 grow text-sm leading-snug text-ink-soft">{option.detail}</p>
                  <button type="button" onClick={() => select(option)} aria-pressed={active} aria-label={`Choose ${option.title}`} className="btn-quiet w-full justify-center">
                    {active ? "Chosen" : "Choose this purpose"}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="ways-to-donate" className="scroll-mt-28 bg-blush py-16 lg:py-20">
        <div className="site-container">
          <div className="flex items-center gap-4">
            <span className={stepNumber} aria-hidden="true">2</span>
            <h2 id="donation-instructions" tabIndex={-1} className="display-3 text-ink focus:outline-none">Transfer your donation</h2>
          </div>
          <p className="mt-3 max-w-[40rem] text-ink-soft">
            Transfer directly using the bank details or the UPI QR code below. You complete
            payment in your banking or UPI app; nothing is paid on this website.
          </p>
          <p className="mt-4 font-semibold text-ink" aria-live="polite">
            {selected ? `${selected.title}: ${rupees(selected.amount)} (${selected.interval})` : "You can contribute any amount or choose a sponsorship above."}
          </p>
          {selected && (
            <button type="button" onClick={() => setSelected(null)} className="mt-1 inline-flex min-h-11 items-center text-crimson underline underline-offset-4">Clear selected purpose</button>
          )}

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div id="bank-transfer" className="soft-card p-7 sm:p-9">
              <h3 className="display-3 text-ink">Bank transfer</h3>
              <dl className="mt-6">
                {bank.map(([label, value]) => (
                  <div key={label} className="flex flex-col gap-1 border-b border-line py-3 first:pt-0 sm:flex-row sm:justify-between">
                    <dt className="text-sm text-ink-soft">{label}</dt>
                    <dd className="break-words font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" onClick={copyBank} className="btn-quiet mt-6">Copy bank details</button>
              <p role="status" className="mt-2 min-h-5 text-sm text-ink-soft">{copyStatus}</p>
            </div>

            <div className="soft-card p-7 text-center sm:p-9">
              <h3 className="display-3 text-ink">UPI QR code</h3>
              <p className="mt-3 text-ink-soft">Scan with your UPI app and check the recipient name before confirming.</p>
              <a href="/images/common/qr.jpg" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block">
                <Image src="/images/common/qr.jpg" alt="Foundation donation UPI QR code; open full size" width={240} height={240} className="mx-auto h-auto w-48 rounded-2xl border border-line sm:w-60" />
              </a>
              <p className="mt-4 text-sm text-ink-soft">
                <a href="/images/common/qr.jpg" download className="underline underline-offset-4">Save QR image</a> to use from your UPI app, or use bank transfer.
              </p>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <span className={stepNumber} aria-hidden="true">3</span>
            <h2 className="display-3 text-ink">Tell us about your transfer</h2>
          </div>
          <p className="mt-3 max-w-[44rem] text-ink-soft">
            Keep your transaction reference. Contact the foundation with the amount, date,
            reference and intended purpose to confirm your donation and ask about
            acknowledgement or receipt requirements.
          </p>
          <a className="btn-primary mt-6" href={`mailto:${foundation.email}?subject=${encodeURIComponent(mailSubject)}`}>Email {foundation.email}</a>
        </div>
      </section>
    </>
  );
}
