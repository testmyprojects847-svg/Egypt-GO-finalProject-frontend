'use client'

import { useEffect, useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'

type ImagePickerProps = {
  value?: string
  onChange: (value: string) => void
  label?: string
  className?: string
}

export function ImagePicker({ value, onChange, label = 'Image', className = '' }: ImagePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState(value ?? '')

  useEffect(() => setPreview(value ?? ''), [value])

  const readFile = (file?: File) => {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : ''
      setPreview(result)
      onChange(result)
    }
    reader.readAsDataURL(file)
  }

  const remove = () => {
    setPreview('')
    onChange('')
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div
      className={`relative flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border-2 border-dashed border-border bg-muted/40 p-4 text-center ${className}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault()
        readFile(event.dataTransfer.files[0])
      }}
      role="button"
      tabIndex={0}
      aria-label={`${label}. Click or drop an image`}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click()
      }}
    >
      {preview ? <img src={preview} alt={`${label} preview`} className="absolute inset-0 size-full object-cover" /> : null}
      <div className="relative z-10 flex flex-col items-center gap-2 rounded-xl bg-background/85 p-3">
        <ImagePlus className="size-6" aria-hidden="true" />
        <span className="text-sm font-semibold">{preview ? 'Replace image' : 'Upload image'}</span>
        <span className="text-xs text-muted-foreground">Click or drag and drop · JPG, PNG, WebP</span>
      </div>
      {preview ? (
        <button
          type="button"
          className="absolute right-3 top-3 z-20 rounded-full bg-background/90 p-2 text-destructive shadow"
          onClick={(event) => {
            event.stopPropagation()
            remove()
          }}
          aria-label={`Remove ${label}`}
        >
          <X className="size-4" />
        </button>
      ) : null}
      <input ref={inputRef} type="file" accept="image/*" className="sr-only" onChange={(event) => readFile(event.target.files?.[0])} />
    </div>
  )
}
