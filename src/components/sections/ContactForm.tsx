import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Field } from "@/components/site/Field";
import { PhoneField } from "@/components/site/PhoneField";
import { SendFailed, Sent, SubmitButton } from "@/components/site/FormStatus";
import { sendEmail } from "@/lib/email";

const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid phone number"),
  company: z.string().optional(),
  currency: z.string(),
  budget: z.string().optional(),
  message: z.string().trim().min(1, "Tell us a little about your project"),
});
type ContactFormValues = z.infer<typeof contactSchema>;

const currencies = [
  { code: "USD", symbol: "$" }, { code: "INR", symbol: "₹" }, { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" }, { code: "JPY", symbol: "¥" }, { code: "AUD", symbol: "A$" },
  { code: "CAD", symbol: "C$" }, { code: "SGD", symbol: "S$" }, { code: "AED", symbol: "AED" },
];
const defaults: ContactFormValues = { fullName: "", email: "", phone: "", company: "", currency: "USD", budget: "", message: "" };

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const { register, handleSubmit, control, reset, getValues, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: defaults,
  });

  const onSubmit = async ({ fullName, ...rest }: ContactFormValues) => {
    setStatus("idle");
    try {
      await sendEmail("contact", { name: fullName, ...rest });
      reset(defaults);
      setStatus("sent");
    } catch (error) {
      console.error("Contact form:", error);
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return <Sent title="Message sent" text="We'll get back to you within 24 hours." action="Send another message" onAction={() => setStatus("idle")} />;
  }
  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Field label="Full name" autoComplete="name" error={errors.fullName?.message} data-testid="input-name" {...register("fullName")} />
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} data-testid="input-email" {...register("email")} />
      <Controller name="phone" control={control} render={({ field }) => (
        <PhoneField id="contact-phone" value={field.value} onChange={field.onChange} onBlur={field.onBlur} error={errors.phone?.message} />
      )} />
      <Field label="Company (optional)" autoComplete="organization" data-testid="input-company" {...register("company")} />
      <div className="field">
        <label className="label" htmlFor="contact-currency">Currency</label>
        <select id="contact-currency" className="input" {...register("currency")}>
          {currencies.map((c) => <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>)}
        </select>
      </div>
      <Field label="Budget (optional)" placeholder="Estimated amount" data-testid="input-budget" {...register("budget")} />
      <Field className="full" multiline label="How can we help?" placeholder="Your goals, what exists today, and any deadline" error={errors.message?.message} data-testid="textarea-message" {...register("message")} />
      {status === "failed" && <SendFailed subject="Project enquiry" message={getValues("message")} />}
      <div className="full"><SubmitButton busy={isSubmitting}>Send message</SubmitButton></div>
    </form>
  );
}
