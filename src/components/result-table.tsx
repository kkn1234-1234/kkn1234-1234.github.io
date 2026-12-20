/** Plain data table. Scrolls inside its own frame if a screen is too narrow. */
export function ResultTable({
  columns,
  rows,
  caption,
  note,
  large = false,
}: {
  columns: readonly string[];
  rows: readonly (readonly string[])[];
  caption: string;
  note: string;
  large?: boolean;
}) {
  return (
    <figure>
      <div role="region" aria-label={caption} tabIndex={0} className="overflow-x-auto">
        <table className="w-full border-collapse border-y border-line-strong text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="text-sm text-muted">
              {columns.map((column, i) => (
                <th key={column} scope="col" className={`py-3 font-normal ${i ? "pl-4 text-right" : ""}`}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, ...values]) => (
              <tr key={name} className="border-t border-line">
                <th scope="row" className="py-3 font-medium">
                  {name}
                </th>
                {values.map((value, i) => (
                  <td
                    key={i}
                    className={`py-3 pl-4 text-right ${large ? "font-display text-2xl font-semibold sm:text-3xl" : ""}`}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-sm text-muted">{note}</figcaption>
    </figure>
  );
}
