import type { Metadata } from "next";
import Link from "next/link";
import { LinkButton } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "De apotheker als leefstijlpartner",
  description:
    "Minder koolhydraten eten en medicijnen gebruiken? Lees wat leefstijlapothekers voor je kunnen doen en waarom overleg over je medicatie belangrijk is.",
  ...canonical("/professionals/leefstijlapothekers"),
};

const AANBOD = [
  "Meedenken over leefstijl en medicatie",
  "Helpen bij verantwoord afbouwen van medicijnen",
  "Je bloeddruk, bloedsuiker en buikomvang meten",
];

export default function LeefstijlapothekersPage() {
  return (
    <>
      <section className="section bg-forest-50/40">
        <div className="container-page max-w-3xl">
          <Link
            href="/professionals"
            className="mb-8 inline-block text-sm text-forest-800 hover:underline"
          >
            ← Terug naar alle professionals
          </Link>
          <h1 className="font-serif text-4xl font-semibold text-forest-900">
            De apotheker als leefstijlpartner
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-700">
            Minder koolhydraten eten kan je bloedsuiker en bloeddruk verlagen.
            Goed nieuws, maar je medicijnen moeten dan soms wel mee veranderen.
            Juist daar is de apotheker onmisbaar.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page max-w-3xl space-y-10">
          <Card className="border-2 !border-amber-400 !bg-amber-50">
            <h2 className="mb-2 font-serif text-xl font-semibold text-forest-900">
              Let op
            </h2>
            <p className="leading-relaxed text-ink-900">
              Gebruik je insuline, andere diabetesmedicijnen, bloeddrukverlagers
              of plaspillen? Overleg met je arts of apotheker voordat je
              koolhydraten gaat beperken.{" "}
              <strong>Stop nooit op eigen houtje.</strong>
            </p>
          </Card>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest-900">
              Wie zijn de leefstijlapothekers?
            </h2>
            <p className="mt-3 leading-relaxed text-ink-700">
              De Leefstijlapotheker is een beweging van ruim 680 apothekers, plus
              apothekersassistenten. Hun uitgangspunt: een apotheek houdt zich
              ook bezig met gezond blijven, niet alleen met ziek zijn.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest-900">
              Wat kunnen ze voor je doen?
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink-700">
              {AANBOD.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-500">
              Het aanbod kan per apotheek verschillen.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest-900">
              Waar vinden we elkaar?
            </h2>
            <p className="mt-3 leading-relaxed text-ink-700">
              Wij richten ons op koolhydraatbeperking, insulineresistentie en
              metabole gezondheid. Zij kijken breder en brengen kennis van
              medicijnen mee.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <LinkButton href="https://www.deleefstijlapotheker.nl" external>
              Naar De Leefstijlapotheker
            </LinkButton>
            <LinkButton
              href="https://deleefstijlapotheker.nl/fto-leefstijl/"
              variant="outline"
              external
            >
              Voor professionals: FTO-databank
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
