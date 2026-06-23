export function Section({
  id,
  kicker,
  title,
  description,
  children
}: {
  id?: string;
  kicker?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="container-lux py-20 sm:py-28">
      {(kicker || title || description) && (
        <div className="mb-12 max-w-3xl">
          {kicker && <p className="section-kicker">{kicker}</p>}
          {title && <h2 className="heading-lg">{title}</h2>}
          {description && <p className="muted-copy mt-5">{description}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
