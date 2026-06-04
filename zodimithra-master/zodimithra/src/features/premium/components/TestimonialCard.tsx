interface TestimonialCardProps {
  quote: string;
  author: string;
}

export default function TestimonialCard({ quote, author }: TestimonialCardProps) {
  return (
    <div
      className="bg-[#faf8f5] rounded-2xl p-4 relative"
      style={{ border: '1px solid #e0d4c2' }}
    >
      {/* Stars */}
      <div className="flex gap-0.5 mb-3">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 1l1.236 2.506L10 3.927l-2 1.948.472 2.752L6 7.2l-2.472 1.427L4 5.875 2 3.927l2.764-.421L6 1z"
              fill="#c49a2a"
            />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <p className="font-sans italic font-normal text-[11px] leading-[17.88px] text-[#6b6157] mb-3">
        "{quote}"
      </p>

      {/* Author */}
      <p className="font-sans font-normal text-[10px] tracking-[0.25px] text-[#6b6157]">
        {author}
      </p>
    </div>
  );
}
