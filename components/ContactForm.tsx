"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, Loader2, CheckCircle, X } from "lucide-react";
import { contactFormSchema, type ContactFormData } from "@/lib/validations/contact";
import { submitContactForm, type ContactFormState } from "@/app/actions/contact";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export function ContactForm() {
  const [formState, setFormState] = useState<ContactFormState | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const submitButton = useRef<HTMLButtonElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setFormState(null);
    let result: ContactFormState;
    try {
      result = await submitContactForm(data);
    } catch {
      result = { success: false, message: "We could not send your submission. Your answers are still in the form. Please try again." };
    }
    setFormState(result);
    setShowPopup(true);

    if (result.success) {
      reset();
    }
  };

  return (
    <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-lg border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <MessageSquare className="w-6 h-6 text-brand-red" />
        <h3 className="text-2xl font-bold text-brand-navy">Send a Message</h3>
      </div>

      <Dialog open={showPopup} onOpenChange={setShowPopup}>
        {formState && (
          <DialogContent className="max-w-sm rounded-3xl text-center [&>button:last-child]:h-11 [&>button:last-child]:w-11 [&>button:last-child]:flex [&>button:last-child]:items-center [&>button:last-child]:justify-center" onCloseAutoFocus={(event) => {
            event.preventDefault();
            submitButton.current?.focus();
          }}>
            <div aria-hidden="true" className={`w-16 h-16 ${formState.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"} rounded-full flex items-center justify-center mx-auto`}>
              {formState.success ? <CheckCircle className="w-8 h-8" /> : <X className="w-8 h-8" />}
            </div>
            <DialogTitle className="text-xl font-bold text-brand-navy">{formState.success ? "Thank you!" : "Submission unsuccessful"}</DialogTitle>
            <DialogDescription className="text-gray-600">{formState.message}</DialogDescription>
            <Button type="button" onClick={() => setShowPopup(false)} className="w-full bg-brand-navy hover:bg-brand-navy/90 text-white rounded-xl h-11">
              {formState.success ? "Done" : "Return to form"}
            </Button>
          </DialogContent>
        )}
      </Dialog>

      <form noValidate onSubmit={handleSubmit(onSubmit)} aria-busy={isSubmitting} className="space-y-4">
        <p className="text-sm text-gray-600">All fields are required.</p>
        <p className="sr-only" role="status">{isSubmitting ? "Sending your submission. Please wait." : ""}</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="text-sm font-medium text-brand-navy">Name</label>
            <Input
              autoComplete="name" placeholder="Your Name"
              id="contact-name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              required
              {...register("name")}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className="text-sm text-red-700">{errors.name.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <label htmlFor="contact-email" className="text-sm font-medium text-brand-navy">Email</label>
            <Input
              autoComplete="email" placeholder="your@email.com"
              type="email"
              id="contact-email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              required
              {...register("email")}
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="text-sm text-red-700">{errors.email.message}</p>
            )}
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-subject" className="text-sm font-medium text-brand-navy">Subject</label>
          <Input
            placeholder="How can we help?"
            id="contact-subject"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            required
            {...register("subject")}
            className={errors.subject ? "border-red-500" : ""}
          />
          {errors.subject && (
            <p id="contact-subject-error" role="alert" className="text-sm text-red-700">{errors.subject.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-message" className="text-sm font-medium text-brand-navy">Message</label>
          <Textarea
            placeholder="Write your message here..."
            className={`min-h-[120px] ${errors.message ? "border-red-500" : ""}`}
            id="contact-message"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            required
            {...register("message")}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="text-sm text-red-700">{errors.message.message}</p>
          )}
        </div>
        <Button
          ref={submitButton}
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-red-dark hover:bg-brand-navy text-white h-12"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </Button>
      </form>
    </div>
  );
}
