import { useId, useRef } from 'react'


export default function SearchBar({
    value,
    onChange,
    onSubmit = (_value) => {},
    placeholder = 'Search',
    label = 'Search',
    disabled = false,
    autoFocus = false,
    className = '',
}) {
    const id = useId()
    const inputRef = useRef(null)

    function handleSubmit(e) {
        e.preventDefault()
        onSubmit?.(value)
    }

    function handleKeyDown(e) {
        if (e.key === 'Escape' && value) {
            e.preventDefault()
            onChange('')
        }
    }

    function clear() {
        onChange('')
        inputRef.current?.focus()
    }

    return (
        <form role="search" onSubmit={handleSubmit} className={`relative ${className}`}>
            <label htmlFor={id} className="sr-only">
                {label}
            </label>

            <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
            >
                <circle cx="9" cy="9" r="6" />
                <path d="m14 14 4 4" />
            </svg>

            <input
                ref={inputRef}
                id={id}
                type="search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                disabled={disabled}
                autoFocus={autoFocus}
                autoComplete="off"
                className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-9 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:opacity-60 [&::-webkit-search-cancel-button]:appearance-none"
            />

            {value && !disabled && (
                <button
                    type="button"
                    onClick={clear}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="size-4"
                    >
                        <path d="M5 5l10 10M15 5L5 15" />
                    </svg>
                </button>
            )}
        </form>
    )
}