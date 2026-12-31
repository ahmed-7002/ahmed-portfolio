import type { ChangeEvent } from 'react'
import type { ContactField } from '../../../shared/contactSchema'

interface FieldProps {
  name: ContactField
  label: string
  placeholder: string
  value: string
  error: string | null
  disabled: boolean
  autoComplete?: string
  type?: 'text' | 'email'
  /** Renders a textarea with this many rows instead of an input. */
  rows?: number
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

const base =
  'w-full px-4 py-3 border rounded-xl text-stone-800 placeholder-stone-500 text-body transition-[border-color,background-color,box-shadow] duration-200 outline-none disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2'
const valid =
  'border-stone-200 bg-stone-50 hover:border-stone-300 focus:ring-amber-200 focus:border-amber-400 focus:bg-white'
const invalid = 'border-red-300 bg-red-50/40 focus:ring-red-200 focus:border-red-400'

export function Field({ label, error, type = 'text', rows, ...control }: FieldProps) {
  const errorId = `${control.name}-error`
  const shared = {
    ...control,
    id: control.name,
    'aria-required': true,
    'aria-invalid': error !== null,
    'aria-describedby': error ? errorId : undefined,
    className: `${base} ${error ? invalid : valid}`,
  }

  return (
    <div>
      <label htmlFor={control.name} className="block text-caption font-semibold text-stone-700 mb-2">
        {label} *
      </label>
      {rows ? (
        <textarea {...shared} rows={rows} className={`${shared.className} resize-none`} />
      ) : (
        <input {...shared} type={type} />
      )}
      {error && (
        <p id={errorId} className="text-red-700 text-caption mt-2 font-medium">
          {error}
        </p>
      )}
    </div>
  )
}
