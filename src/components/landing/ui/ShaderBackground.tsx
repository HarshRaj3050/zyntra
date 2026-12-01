interface LinearBackgroundProps {
  className?: string
}

export default function LinearBackground({
  className = "",
}: LinearBackgroundProps) {
  return (
    <div
      className={`absolute inset-0 -z-10 ${className}`}
      style={{
        background:
          "linear-gradient(180deg, #000159 00%, #5476FF 100%)",
      }}
    />
  )
}