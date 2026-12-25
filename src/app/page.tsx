import Image from "next/image";

export default function YucatanPage() {
  return (
    <main className="holiday-page">
      <h1>¡Feliz Navidad, Yucatán!</h1>

      <Image
        src="/yucatanSanta.jpg"
        alt="Santa Claus llegando a Yucatán"
        width={1536}
        height={1024}
        priority
        className="holiday-image"
        sizes="(max-width: 768px) 100vw, 1200px"
      />
    </main>
  );
}