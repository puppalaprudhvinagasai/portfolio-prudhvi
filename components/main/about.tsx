import Image from "next/image";

// Second photo of him lives here. Swap this file for the one he sends; the alt
// text and the ImageObject in app/layout.tsx carry his name and the COO line.
const SECOND_PHOTO_SRC = "/puppala-prudhvi-naga-sai-2.jpg";

export const About = () => {
  return (
    <section
      id="profile"
      className="relative flex flex-col items-center justify-center px-6 md:px-20 z-[20]"
    >
      <div className="w-full max-w-6xl grid gap-10 md:grid-cols-[320px_1fr] items-center">
        <div className="mx-auto">
          <Image
            src={SECOND_PHOTO_SRC}
            alt="Puppala Prudhvi Naga Sai, Chief Operating Officer at Salow Technologies"
            width={320}
            height={427}
            unoptimized
            className="h-[427px] w-[320px] rounded-2xl border border-[#7042f88b] object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-white">
            About
          </h2>
          <p className="mt-3 text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Puppala Prudhvi Naga Sai, Chief Operating Officer at Salow Technologies
          </p>
          <p className="mt-5 max-w-[640px] leading-relaxed text-gray-400">
            I lead product development, operations and the team at Salow
            Technologies, a software company building websites, mobile apps, ERP,
            CRM and AI tools for growing businesses. I also build Salow IDE, an
            AI-native development environment, and the developer tools for Salow
            OS.
          </p>
        </div>
      </div>
    </section>
  );
};
