import { ExternalLink } from "lucide-react";

export default function Home() {
  return (
    <div className="sm:max-w-1/2 mx-auto w-full p-4">
      {/* Hero Section */}
      <section className="grid grid-cols-1 sm:grid-cols-[2fr_1fr] gap-6 my-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs px-2 py-1 bg-slate-100 rounded font-semibold w-fit">
            Available for work
          </span>
          <h1 className="text-4xl font-black mt-2 bg-gradient-to-l from-gray-400 to-black text-transparent bg-clip-text">
            Hi, I&apos;m Accuman
          </h1>
          <p className="text-gray-600 text-base mt-2">
            Creative Designer | Mobile App Developer | WordPress Developer |
            UIUX Designer
          </p>
          <p className="text-gray-600 mt-2">
            I craft exceptional digital experiences through innovative design
            and clean code. Passionate about creating solutions that make a
            difference.
          </p>
          <div className="flex gap-4 mt-2">
            <button className="bg-black text-white px-4 py-2 rounded flex gap-1 flex-nowrap items-center">
              View My work <ExternalLink size={16} />
            </button>
            <button className="border border-gray-200 px-4 py-2 rounded">
              Download CV
            </button>
          </div>
          <div className="flex items-center mt-4 text-gray-600 divide-x divide-gray-300">
            <p className="pr-4">
              <span className="font-bold">523</span> Projects
            </p>
            <p className="pl-4">
              <span className="font-bold">1,300</span> Followers
            </p>
          </div>
        </div>
        <div className="">
          <h2 className="text-xl font-bold mb-2">Column 2</h2>
          <p>This is the second column content.</p>
        </div>
      </section>
    </div>
  );
}
