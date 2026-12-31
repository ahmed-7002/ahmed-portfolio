import { AmbientGlow } from '../components/ui/AmbientGlow'
import { Field } from '../components/ui/Field'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SubmitButton } from '../components/ui/SubmitButton'
import { useContactForm } from '../hooks/useContactForm'
import type { ToastType } from '../hooks/useToast'

export function Contact({ notify }: { notify: (message: string, type: ToastType) => void }) {
  const form = useContactForm(notify)
  const field = (name: 'name' | 'email' | 'message') => ({
    name,
    value: form.values[name],
    error: form.errorFor(name),
    disabled: form.status === 'sending',
    onChange: form.onChange,
  })

  return (
    <section id="contact" className="py-24 px-4 relative overflow-hidden bg-sand">
      <AmbientGlow tone="amber" className="-top-24 -left-24 size-[32rem] animate-blob-drift-a" />
      <AmbientGlow tone="orange" className="-bottom-24 -right-24 size-[32rem] animate-blob-drift-b" />
      <div className="absolute inset-0 opacity-20 bg-dot-grid" />

      <Reveal className="max-w-xl mx-auto relative z-10">
        <SectionHeader eyebrow="Let's Talk" title="Get In Touch" className="mb-10">
          <p className="text-stone-600 mt-6 text-body max-w-md mx-auto text-balance">
            Ready to bring your ideas to life? Let's collaborate and create something amazing together.
          </p>
        </SectionHeader>

        <form
          noValidate
          data-scene-anchor="form"
          onSubmit={form.onSubmit}
          onKeyDown={form.onKeyDown}
          className="bg-white rounded-3xl p-6 md:p-10 border border-stone-100 shadow-form space-y-6 relative"
        >
          <Field {...field('name')} label="Your Name" placeholder="Enter your full name" autoComplete="name" />
          <Field
            {...field('email')}
            type="email"
            label="Your Email"
            placeholder="your.email@example.com"
            autoComplete="email"
          />
          <Field
            {...field('message')}
            rows={5}
            label="Message"
            placeholder="Tell me about your project or just say hello..."
          />
          {/* Honeypot: people never see this field, so only bots fill it. */}
          <div aria-hidden className="absolute -left-[9999px]">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" {...form.honeypot} />
            </label>
          </div>
          <SubmitButton status={form.status} />
        </form>
      </Reveal>
    </section>
  )
}
