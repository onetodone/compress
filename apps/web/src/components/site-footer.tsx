import { env } from '@/lib/env'

/** Page footer naming the agency behind the product, with a link to its site when one is configured. */
export function SiteFooter() {
  const agencyUrl = env.NEXT_PUBLIC_AGENCY_URL
  return (
    <footer className="mt-auto border-t border-zinc-200 pt-6 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
      <p>
        Compress OneToDone is made by OneToDone.
        {agencyUrl && (
          <>
            {' '}
            Need a product built? Visit{' '}
            <a
              href={agencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-zinc-950 dark:hover:text-white"
            >
              {new URL(agencyUrl).host}
            </a>
            .
          </>
        )}
      </p>
    </footer>
  )
}
