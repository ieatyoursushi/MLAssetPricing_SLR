interface Props {
  lhs: string;
  rhs: string;
}

export default function InsightCallout({ lhs, rhs }: Props) {
  return (
    <div className="callout">
      <span className="callout-lhs">{lhs}</span>
      <div className="callout-sym">
        <div className="neq-glyph">
          <span className="slash" />
        </div>
      </div>
      <span className="callout-rhs">{rhs}</span>
    </div>
  );
}
