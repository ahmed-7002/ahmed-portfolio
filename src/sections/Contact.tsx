import { Mail } from 'lucide-react'
import { Field } from '../components/ui/Field'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeader } from '../components/ui/SectionHeader'
import { useContactForm } from '../hooks/useContactForm'
import type { ToastType } from '../hooks/useToast'

export function Contact({ notify }: { notify: (message: string, type: ToastType) => void }) {
  const form = useContactForm(notify)
  const field = (name: 'name' | 'email' | 'message') => ({
    name,
    value: form.values[name],
    error: form.errorFor(name),
    disabled: form.isSubmitting,
    onChange: form.onChange,
  })

  return (
    <section id="contact" className="py-24 px-4 relative overflow-hidden bg-sand">
      <div className="absolute top-12 left-12 w-56 h-56 rounded-full blur-3xl animate-blob-drift-a bg-amber-400/10" />
      <div className="absolute bottom-12 right-12 w-64 h-64 rounded-full blur-3xl animate-blob-drift-b bg-orange-300/8" />
      <div className="absolute inset-0 opacity-20 bg-dot-grid" />

      <Reveal className="max-w-xl mx-auto relative z-10">
        <SectionHeader eyebrow="Let's Talk" title="Get In Touch" className="mb-10">
          <p className="text-stone-500 mt-6 text-base md:text-lg max-w-md mx-auto leading-relaxed">
            Ready to bring your ideas to life? Let's collaborate and create something amazing together.
          </p>
        </SectionHeader>

        <form
          noValidate
          data-scene-anchor="form"
          onSubmit={form.onSubmit}
          onKeyDown={form.onKeyDown}
          className="bg-white rounded-3xl p-7 md:p-10 border border-stone-100 shadow-form space-y-5 relative"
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
          <button
            type="submit"
            disabled={form.isSubmitting}
            className="group w-full flex items-center justify-center bg-stone-800 text-white py-4 px-8 rounded-xl font-semibold text-base hover:bg-stone-700 hover:-translate-y-0.5 transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-md"
          >
            {form.isSubmitting ? (
              <>
                <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
                Sending…
              </>
            ) : (
              <>
                Send Message
                <Mail
                  className="w-4 h-4 ml-2.5 group-hover:translate-x-1 transition-transform duration-300"
                  aria-hidden
                />
              </>
            )}
          </button>
        </form>
      </Reveal>
    </section>
  )
}
