export default function SectionHeading({ number, eyebrow, title, id }) {
  return (
    <div className="section-heading" id={id}>
      <p className="eyebrow">
        <span className="section-number">{number}</span>
        <span>{eyebrow}</span>
      </p>
      <h2>{title}</h2>
    </div>
  );
}
