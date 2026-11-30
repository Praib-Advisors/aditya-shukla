import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { TextLink } from "@/components/parts";
import { Reveal } from "@/components/Reveal";

/**
 * The Ananya Foundation feature: an illustration on one side, the foundation's details on a navy panel on the
 * other. Everything stated here comes from Dr. Shukla's CV and biodata: the foundation's name, that he founded
 * it, that it is a non-profit organisation and that its stated purpose is women's empowerment.
 */
export function AnanyaFeature({ lang, link = false, as: Tag = "h2" }: { lang: Lang; link?: boolean; as?: "h1" | "h2" }) {
  const t = (en: string, hi: string) => (lang === "en" ? en : hi);
  const facts = [
    { k: t("Foundation", "संस्था"), v: t("Ananya Foundation", "अनन्या फाउंडेशन") },
    { k: t("Founder", "संस्थापक"), v: t("Dr. Aditya Shukla", "डॉ. आदित्य शुक्ला") },
    { k: t("Purpose", "उद्देश्य"), v: t("Women's empowerment", "महिला सशक्तिकरण") },
    { k: t("Type", "स्वरूप"), v: t("Non-profit organisation", "गैर-लाभकारी संगठन") },
  ];

  return (
    <section className="bg-[#F7F3EC]">
      <div className="wrap py-20 md:py-28">
        <div className="grid lg:grid-cols-12">
          <Reveal variant="mask" className="relative lg:col-span-6 lg:col-start-1 lg:row-start-1">
            {/* The illustration, with a thin gold frame offset behind it. Below lg it is the artwork as supplied. From lg
                up it runs the full height of the card beside it, which is much taller than the artwork is: stretching or
                cropping it would cut the words and the faces, so its three parts (cut out by
                scripts/split_women_art.py) are laid out again on the same background colour and sized to fit.
                Images have width and height, not `fill`: the Cloudflare build (vinext) serves a `fill` image 360px wide. */}
            <div className="relative h-full" role="img" aria-label={t("Illustration of women of different backgrounds standing together, with the words “Women Empowerment”", "विभिन्न पृष्ठभूमियों की महिलाओं का एक साथ खड़े होने का चित्रण, साथ में “Women Empowerment” शब्द")}>
              <span aria-hidden className="absolute -bottom-3 -left-3 top-3 right-3 hidden border border-[#B58A43]/60 lg:block" />
              <Image
                src="/photos/women-empowerment-illustration.jpg"
                alt=""
                width={1024}
                height={595}
                sizes="100vw"
                quality={85}
                className="relative z-10 h-auto w-full shadow-[0_40px_70px_-40px_rgba(23,43,64,.6)] lg:hidden"
              />
              <div className="relative z-10 hidden h-full min-h-[36rem] flex-col overflow-hidden bg-[#EDCEB2] shadow-[0_40px_70px_-40px_rgba(23,43,64,.6)] lg:flex">
                <span aria-hidden className="absolute -right-1/4 -top-[12%] aspect-square w-3/4 rounded-full bg-[#F8E6D8]" />
                <span aria-hidden className="absolute -bottom-[18%] -left-1/4 aspect-square w-[110%] rounded-full bg-[#F8E6D8]/70" />
                <Image src="/photos/women-title.png" alt="" width={493} height={158} sizes="40vw" quality={85} className="relative mx-auto mt-[9%] h-auto w-[84%]" />
                <div className="relative mt-6 min-h-0 flex-1">
                  <Image src="/photos/women-group.png" alt="" width={477} height={595} sizes="50vw" quality={85} className="absolute inset-0 size-full object-contain object-left-bottom" />
                  <Image src="/photos/women-march.png" alt="" width={359} height={238} sizes="20vw" quality={85} className="absolute bottom-3 right-2 hidden h-auto w-[30%] xl:block" />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="left" delay={200} className="relative z-10 mt-5 mx-4 sm:mx-10 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0">
            <div className="border border-[#B58A43]/30 bg-[#E8E0D2] p-8 text-navy shadow-[0_40px_80px_-44px_rgba(23,43,64,.5)] sm:p-12 lg:py-14 lg:pl-14 lg:pr-12">
              <p className="font-serif text-lg italic text-[#8a6b3a]">{t("Social initiatives", "सामाजिक पहल")}</p>
              <Tag className="mt-3 text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.08]">
                {t("Empowering Women.", "महिलाओं को सशक्त बनाना।")}<br />
                <span className="text-[#8a6b3a]">{t("Creating Opportunities.", "अवसरों का सृजन।")}</span>
              </Tag>
              <p className="para mt-6 text-[1.02rem] leading-relaxed text-[#3f4a55]">
                {t("Ananya Foundation is a non-profit organisation founded by Dr. Aditya Shukla, working for the empowerment of women.",
                   "अनन्या फाउंडेशन एक गैर-लाभकारी संगठन है, जिसकी स्थापना डॉ. आदित्य शुक्ला ने की। यह महिलाओं के सशक्तिकरण के लिए कार्यरत है।")}
              </p>

              <dl className="mt-9 grid border-t border-[#8a6b3a]/50 sm:grid-cols-2">
                {facts.map((f, i) => (
                  <div key={f.k} className={`border-b border-navy/15 py-5 ${i % 2 ? "sm:border-l sm:border-navy/15 sm:pl-6" : "sm:pr-6"}`}>
                    <dt className="text-[.68rem] font-medium uppercase tracking-[.22em] text-[#8a6b3a]">{f.k}</dt>
                    <dd className="mt-1.5 font-serif text-xl text-navy">{f.v}</dd>
                  </div>
                ))}
              </dl>

              {link && (
                <div className="mt-8">
                  <TextLink lang={lang} to="ananya-foundation">{t("About the foundation", "फाउंडेशन के बारे में")}</TextLink>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
