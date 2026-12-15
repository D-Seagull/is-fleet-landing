import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { cx } from "@/lib/cx";
import ui from "@/styles/ui.module.css";
import styles from "./AiImport.module.css";
import { Flag } from "./Flag";
import { ArrowRightIcon, CheckIcon, FileIcon, MailIcon, PlusIcon, SparklesIcon } from "./icons";

// AI order import (web app: new-trip dialog → "fill from order"). The demo plays three different orders in
// turn — a Polish forwarder's PDF, a German one, a client's e-mail — and turns each into the trip draft the
// app shows: Motion.tsx reads it ([data-ai-src]) and fills the draft ([data-ai-out]), holds, then moves on.
// The orders are made up (parties redacted) and stay the same in every language, like the plates and names in
// the other mockups; each driver's notes are in that driver's language, whatever language the page is in, and
// never carry the freight price. Don't name the AI vendor here (the privacy policy does); never advertise chat
// translation.
const points = ["file", "stops", "notes", "check"] as const;

type Stop = { kind: "loading" | "waypoint" | "unloading"; date: string; time: string; place: string; ref: string };
type Order = {
  id: string;
  file: { name: string; mail?: boolean };
  doc: ReactNode;
  stops: Stop[];
  notes: { lng: "pl" | "uk" | "lt"; driver: string; text: string };
};

const Redact = ({ w }: { w: string }) => <i className={styles.redact} style={{ width: w }} />;

const orders: Order[] = [
  {
    id: "pl",
    file: { name: "zlecenie_48213.pdf" },
    doc: (
      <>
        <div className={styles.docTop}>
          <span className={styles.docLogo} />
          <span className={styles.docTitle}>
            <b>ZLECENIE TRANSPORTOWE</b>
            <span>Transport order · nr 48213/12/2026 · 10.12.2026</span>
          </span>
        </div>
        <div className={styles.parties}>
          <div>
            <b>Zleceniodawca / Client</b>
            <Redact w="78%" /><Redact w="60%" /><Redact w="44%" />
          </div>
          <div>
            <b>Przewoźnik / Carrier</b>
            <Redact w="70%" /><Redact w="52%" /><Redact w="40%" />
          </div>
        </div>
        <div className={styles.table}>
          <div className={styles.cell} data-ai-src="1">
            <b>1. Załadunek / Loading</b>
            <span>12.12.2026, godz. 08:00–10:00</span>
            <span>ul. Garbary 48, 61-131 Poznań, PL</span>
            <span>Nr ref.: 4471-PZ</span>
          </div>
          <div className={styles.cell} data-ai-src="3">
            <b>2. Rozładunek / Unloading</b>
            <span>14.12.2026, godz. 06:00–14:00</span>
            <span>Aston Hall Rd 12, Birmingham B6 7JJ, GB</span>
            <span>Ref.: GB-8823</span>
          </div>
          <div className={cx(styles.cell, styles.cellWide)} data-ai-src="2">
            <b>Przeprawa / Crossing</b>
            <span>Eurotunnel Calais → Folkestone · 13.12.2026, 15:20 · Booking ET-5521</span>
          </div>
          <div className={styles.cell} data-ai-src="4">
            <b>Towar / Goods</b>
            <span>33 palety EUR, 24 000 kg</span>
            <span>Nie ADR</span>
          </div>
          <div className={styles.cell}>
            <b>Pojazd / Vehicle</b>
            <span>Plandeka 13,6 m, 24 t</span>
            <span>Pasy, kątowniki</span>
          </div>
          <div className={cx(styles.cell, styles.cellWide)}>
            <b>Fracht / Freight</b>
            <span>1 850 EUR netto · płatność 45 dni od otrzymania oryginałów CMR</span>
          </div>
        </div>
        <div className={styles.terms}>
          <span className={styles.termsLines}><i /><i /><i /></span>
          <span className={styles.stamp}><i /></span>
        </div>
      </>
    ),
    stops: [
      { kind: "loading", date: "12.12", time: "08:00–10:00", place: "PL 61-131 Poznań, ul. Garbary 48", ref: "4471-PZ" },
      { kind: "waypoint", date: "13.12", time: "15:20", place: "Eurotunnel Calais → Folkestone", ref: "ET-5521" },
      { kind: "unloading", date: "14.12", time: "06:00–14:00", place: "GB B6 7JJ Birmingham, Aston Hall Rd 12", ref: "GB-8823" },
    ],
    notes: {
      lng: "pl",
      driver: "Tomasz Nowak",
      text: "33 palety EUR, 24 t. Eurotunel zarezerwowany na 13.12, 15:20 — rezerwacja ET-5521.",
    },
  },
  {
    id: "de",
    file: { name: "Transportauftrag_2026-11873.pdf" },
    doc: (
      <>
        <div className={styles.deHead}>
          <span className={styles.deSender}>
            <Redact w="70%" />
            <Redact w="54%" />
          </span>
          <span className={styles.deLogo} />
        </div>
        <span className={styles.deTitle}>
          <b>Transportauftrag Nr. 2026-11873</b>
          <span>Duisburg, 15.12.2026</span>
        </span>
        <div className={styles.deBlock} data-ai-src="1">
          <b>Ladestelle</b>
          <span>Hafenstraße 23, 47119 Duisburg, DE</span>
          <span>Ladetermin: 17.12.2026, 07:00–09:00 Uhr · Lade-Nr. LD-55102</span>
        </div>
        <div className={styles.deBlock} data-ai-src="3">
          <b>Entladestelle</b>
          <span>Via Toffetti 104, 20139 Milano, IT</span>
          <span>Entladetermin: 18.12.2026, 08:00–12:00 Uhr · Ref. MI-2210</span>
        </div>
        <dl className={styles.deList}>
          <div data-ai-src="4">
            <dt>Ware</dt>
            <dd>26 Gitterboxen, 18 400 kg, kein Gefahrgut</dd>
          </div>
          <div>
            <dt>Fahrzeug</dt>
            <dd>Megatrailer, 100 m³</dd>
          </div>
          <div>
            <dt>Frachtpreis</dt>
            <dd>1 420,00 EUR zzgl. MwSt., Zahlungsziel 60 Tage</dd>
          </div>
        </dl>
        <div className={styles.terms}>
          <span className={styles.termsLines}><i /><i /></span>
          <span className={styles.signature} />
        </div>
      </>
    ),
    stops: [
      { kind: "loading", date: "17.12", time: "07:00–09:00", place: "DE 47119 Duisburg, Hafenstraße 23", ref: "LD-55102" },
      { kind: "unloading", date: "18.12", time: "08:00–12:00", place: "IT 20139 Milano, Via Toffetti 104", ref: "MI-2210" },
    ],
    notes: {
      lng: "uk",
      driver: "Oleksandr Melnyk",
      text: "26 гітербоксів, 18,4 т. На завантаженні назвіть номер LD-55102.",
    },
  },
  {
    id: "mail",
    file: { name: "Booking 7/7 – Vilnius → Dublin", mail: true },
    doc: (
      <>
        <div className={styles.mailHead}>
          <span>
            <b>From</b> <Redact w="46%" />
          </span>
          <span>
            <b>Subject</b> Booking 7/7 – Vilnius → Dublin, 19.12
          </span>
        </div>
        <div className={styles.mailBody}>
          <p>Hi, please confirm a truck for the load below.</p>
          <p data-ai-src="1">
            <b>Collection:</b> 19.12, 08:00–11:00 · Savanorių pr. 178, LT-03154 Vilnius · ref. VNO-3391
          </p>
          <p data-ai-src="2">
            <b>Ferry:</b> Cherbourg → Rosslare, 21.12 dep. 21:30 · booking BF-80314
          </p>
          <p data-ai-src="3">
            <b>Delivery:</b> 22.12, 08:00–16:00 · Ballymount Rd 40, Dublin D12, IE · ref. DUB-7781
          </p>
          <p data-ai-src="4">
            <b>Goods:</b> 18 pallets, 9 t — tail-lift required
          </p>
          <p>
            <b>Rate:</b> 2 950 EUR all-in, 30 days.
          </p>
          <p>Thanks,</p>
          <Redact w="30%" />
        </div>
      </>
    ),
    stops: [
      { kind: "loading", date: "19.12", time: "08:00–11:00", place: "LT-03154 Vilnius, Savanorių pr. 178", ref: "VNO-3391" },
      { kind: "waypoint", date: "21.12", time: "21:30", place: "Cherbourg → Rosslare", ref: "BF-80314" },
      { kind: "unloading", date: "22.12", time: "08:00–16:00", place: "IE D12 Dublin, Ballymount Rd 40", ref: "DUB-7781" },
    ],
    notes: {
      lng: "lt",
      driver: "Darius Petrauskas",
      text: "18 palečių, 9 t, reikalingas hidraulinis bortas. Keltas Cherbourg → Rosslare 21.12, 21:30, rezervacija BF-80314.",
    },
  },
];

export function AiImport({ lng }: { lng: Locale }) {
  const t = getT(lng);
  return (
    <section className={styles.section} id="ai">
      <div className={styles.head} data-reveal>
        <div className={styles.copy}>
          <span className={cx(ui.eyebrow, styles.eyebrow)}>
            <SparklesIcon size={15} />
            {t("ai.eyebrow")}
          </span>
          <h2 className={cx(ui.display, ui.h2)}>{t("ai.title")}</h2>
          <p className={ui.muted}>{t("ai.sub")}</p>
        </div>
        <ul className={styles.points}>
          {points.map((id) => (
            <li key={id}>
              <CheckIcon size={16} />
              {t(`ai.points.${id}`)}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.demo} data-ai-demo role="img" aria-label={t("ai.demo.aria")}>
        {/* Every order and its draft sit in one grid cell; Motion.tsx shows one pair at a time
            (without motion only the first pair shows) */}
        <div className={styles.stack} aria-hidden="true">
          {orders.map((o) => (
            <div key={o.id} className={cx(styles.doc, o.file.mail && styles.mail)} data-ai-order={o.id}>
              <span className={styles.scan} data-ai-scan />
              <div className={styles.docFile}>
                {o.file.mail ? <MailIcon size={13} /> : <FileIcon size={13} />}
                <span>{o.file.name}</span>
              </div>
              {o.doc}
            </div>
          ))}
        </div>

        <div className={styles.bridge} aria-hidden="true">
          <span className={styles.bridgeChip}>
            <SparklesIcon size={15} />
            AI
          </span>
          <span className={styles.bridgeText}>{t("ai.demo.reading")}</span>
          <ArrowRightIcon size={20} className={styles.bridgeArrow} />
        </div>

        <div className={styles.stack} aria-hidden="true">
          {orders.map((o) => (
            <div key={o.id} className={styles.trip} data-ai-trip={o.id}>
              <div className={styles.tripHead}>
                <b>{t("ai.demo.newTrip")}</b>
                <span className={styles.draft}>
                  <SparklesIcon size={12} />
                  {t("ai.demo.draft")}
                </span>
              </div>
              <span className={styles.label}>{t("ai.demo.route")}</span>
              <ol className={styles.stops}>
                {o.stops.map((s) => (
                  <li
                    key={s.kind}
                    className={cx(styles.stop, s.kind === "waypoint" && styles.stopWaypoint)}
                    data-ai-out={s.kind === "loading" ? 1 : s.kind === "waypoint" ? 2 : 3}
                  >
                    <span className={styles.dot} />
                    <span className={styles.stopBody}>
                      <span className={styles.stopTop}>
                        <b>{t(`ai.demo.${s.kind}`)}</b>
                        <span className={styles.when}>
                          {s.date} · {s.time}
                        </span>
                      </span>
                      <span className={styles.place}>{s.place}</span>
                      <span className={styles.ref}># {s.ref}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className={styles.notes} data-ai-out="4">
                <span className={styles.label}>
                  {t("ai.demo.notes")}
                  <span className={styles.forDriver}>
                    <Flag lng={o.notes.lng} />
                    {o.notes.driver}
                  </span>
                </span>
                <p lang={o.notes.lng}>{o.notes.text}</p>
              </div>
              <span className={styles.create} data-ai-out="5">
                <PlusIcon size={14} />
                {t("ai.demo.create")}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className={styles.availability} data-reveal>{t("ai.availability")}</p>
    </section>
  );
}
