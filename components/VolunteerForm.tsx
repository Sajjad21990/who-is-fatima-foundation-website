"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, CheckCircle, X } from "lucide-react";
import { volunteerFormSchema, type VolunteerFormData } from "@/lib/validations/volunteer";
import { submitVolunteerForm, type VolunteerFormState } from "@/app/actions/volunteer";

import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export function VolunteerForm() {
  const [formState, setFormState] = useState<VolunteerFormState | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const submitButton = useRef<HTMLButtonElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerFormData>({
    resolver: zodResolver(volunteerFormSchema),
  });

  const onSubmit = async (data: VolunteerFormData) => {
    setFormState(null);
    let result: VolunteerFormState;
    try {
      result = await submitVolunteerForm(data);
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
      <h3 className="text-2xl font-bold text-brand-navy mb-6">Volunteer Sign Up</h3>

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
        <p className="text-sm text-gray-600">All fields are required. Applicants must be at least 16 years old.</p>
        <p className="sr-only" role="status">{isSubmitting ? "Sending your submission. Please wait." : ""}</p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="volunteer-name" className="text-sm font-medium text-brand-navy">Full Name</label>
            <Input
              autoComplete="name" placeholder="Your Name"
              id="volunteer-name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "volunteer-name-error" : undefined}
              required
              {...register("name")}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && (
              <p id="volunteer-name-error" role="alert" className="text-sm text-red-700">{errors.name.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <label htmlFor="volunteer-age" className="text-sm font-medium text-brand-navy">Age</label>
            <Input
              min={16} max={100} step={1} placeholder="25"
              type="number"
              id="volunteer-age"
              aria-invalid={Boolean(errors.age)}
              aria-describedby={errors.age ? "volunteer-age-error" : undefined}
              required
              {...register("age")}
              className={errors.age ? "border-red-500" : ""}
            />
            {errors.age && (
              <p id="volunteer-age-error" role="alert" className="text-sm text-red-700">{errors.age.message}</p>
            )}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="volunteer-phone" className="text-sm font-medium text-brand-navy">Phone</label>
            <Input
              type="tel" autoComplete="tel" placeholder="+91 98765 43210"
              id="volunteer-phone"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "volunteer-phone-error" : undefined}
              required
              {...register("phone")}
              className={errors.phone ? "border-red-500" : ""}
            />
            {errors.phone && (
              <p id="volunteer-phone-error" role="alert" className="text-sm text-red-700">{errors.phone.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <label htmlFor="volunteer-email" className="text-sm font-medium text-brand-navy">Email</label>
            <Input
              autoComplete="email" placeholder="your@email.com"
              type="email"
              id="volunteer-email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "volunteer-email-error" : undefined}
              required
              {...register("email")}
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && (
              <p id="volunteer-email-error" role="alert" className="text-sm text-red-700">{errors.email.message}</p>
            )}
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="volunteer-location" className="text-sm font-medium text-brand-navy">Location</label>
          <Input
            autoComplete="address-level2" placeholder="Your City, Country"
            id="volunteer-location"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "volunteer-location-error" : undefined}
            required
            {...register("location")}
            className={errors.location ? "border-red-500" : ""}
          />
          {errors.location && (
            <p id="volunteer-location-error" role="alert" className="text-sm text-red-700">{errors.location.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label htmlFor="volunteer-areaOfInterest" className="text-sm font-medium text-brand-navy">Area of Interest</label>
          <Input
            placeholder="Choose a role or describe your skills"
            list="volunteer-role-options"
            id="volunteer-areaOfInterest"
            aria-invalid={Boolean(errors.areaOfInterest)}
            aria-describedby={errors.areaOfInterest ? "volunteer-areaOfInterest-error" : undefined}
            required
            {...register("areaOfInterest")}
            className={errors.areaOfInterest ? "border-red-500" : ""}
          />
          <datalist id="volunteer-role-options">
            {["Teaching", "Computer education", "English and career workshops", "Event organization", "Fundraising"].map(role => <option key={role} value={role} />)}
          </datalist>
          {errors.areaOfInterest && (
            <p id="volunteer-areaOfInterest-error" role="alert" className="text-sm text-red-700">{errors.areaOfInterest.message}</p>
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
              Submitting...
            </>
          ) : (
            "Submit Application"
          )}
        </Button>
      </form>
    </div>
  );
}
