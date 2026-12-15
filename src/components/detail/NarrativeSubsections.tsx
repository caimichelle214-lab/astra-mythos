export interface NarrativeSubsection {
  id: string;
  title: string;
  paragraphs: string[];
  subsections?: NarrativeSubsection[];
}

export function NarrativeSubsections({
  subsections,
}: {
  subsections: NarrativeSubsection[];
}) {
  return (
    <div className="narrative-subsections">
      {subsections.map((subsection) => (
        <section
          className="narrative-subsection"
          key={subsection.id}
          aria-labelledby={`${subsection.id}-title`}
        >
          <h3 className="narrative-subsection__title" id={`${subsection.id}-title`}>
            <span className="narrative-subsection__dot" aria-hidden="true">
              ·
            </span>
            {subsection.title}
          </h3>
          <div className="narrative-subsection__body">
            {subsection.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {subsection.subsections?.length ? (
              <div className="narrative-subsections">
                {subsection.subsections.map((child) => (
                  <section
                    className="narrative-subsection"
                    key={child.id}
                    aria-labelledby={`${child.id}-title`}
                  >
                    <h4
                      className="narrative-subsection__title"
                      id={`${child.id}-title`}
                    >
                      {child.title}
                    </h4>
                    <div className="narrative-subsection__body">
                      {child.paragraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ))}
    </div>
  );
}
