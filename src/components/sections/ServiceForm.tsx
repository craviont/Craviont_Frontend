import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Field } from "@/components/site/Field";
import { PhoneField } from "@/components/site/PhoneField";
import { SendFailed, Sent, SubmitButton } from "@/components/site/FormStatus";
import type { Practice } from "@/content/site";
import { sendEmail } from "@/lib/email";

const formSchema = z.object({
  service: z.string(),
  name: z.string().trim().min(1, "Enter your name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid phone number"),
  requirement: z.string().trim().min(1, "Tell us what you need"),
});
type FormValues = z.infer<typeof formSchema>;

/** The enquiry form at the end of each service page. */
export default function ServiceForm({ practice }: { practice: Practice }) {
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const defaults: FormValues = { service: practice.title, name: "", email: "", phone: "", requirement: "" };
  const { register, handleSubmit, control, reset, getValues, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: defaults,
  });

  const onSubmit = async (data: FormValues) => {
    setStatus("idle");
    try {
      // the service goes inside the text so it arrives without changing the EmailJS template
      await sendEmail("service", { ...data, requirement: `Service: ${data.service}\n\n${data.requirement}` });
      reset(defaults);
      setStatus("sent");
    } catch (error) {
      console.error("Service enquiry:", error);
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return <Sent title="Request sent" text="We'll contact you within 24 hours." action="Send another request" onAction={() => setStatus("idle")} />;
  }
  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="field full">
        <label className="label" htmlFor="service-choice">What do you need help with?</label>
        <select id="service-choice" className="input" {...register("service")}>
          <option value={practice.title}>{practice.short} in general</option>
          {practice.offers.map((o) => <option key={o.name} value={o.name}>{o.name}</option>)}
        </select>
      </div>
      <Field className="full" label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <Field label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <Controller name="phone" control={control} render={({ field }) => (
        <PhoneField id="service-phone" value={field.value} onChange={field.onChange} onBlur={field.onBlur} error={errors.phone?.message} />
      )} />
      <Field className="full" multiline label="Tell us about it" error={errors.requirement?.message} {...register("requirement")} />
      {status === "failed" && <SendFailed subject={`Enquiry: ${getValues("service")}`} message={getValues("requirement")} />}
      <div className="full"><SubmitButton busy={isSubmitting}>Send request</SubmitButton></div>
    </form>
  );
}
