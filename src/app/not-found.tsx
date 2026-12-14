import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pb-20 pt-40">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-6 max-w-3xl text-display-lg font-medium">This road doesn&rsquo;t lead anywhere.</h1>
      <p className="mt-6 max-w-lg text-lg text-silver">
        The page you were looking for has moved or never existed. Head back to the service catalog or start from the
        home page.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/services">View services</ButtonLink>
        <ButtonLink href="/" variant="ghost">
          Back home
        </ButtonLink>
      </div>
    </section>
  );
}
