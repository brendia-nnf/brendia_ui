"use client";

import { Container } from "@/components/ui";
import { Link } from "@/i18n/routing";
import { ACCEPTED_CARDS } from "@/lib/constants/company";

export default function TermsPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-heading text-primary mb-6">
              Opći uvjeti kupnje
            </h1>
            <p className="text-primary/60">Zadnje ažuriranje: Studeni 2026.</p>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-32 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto prose prose-lg prose-primary">
            <h2>1. Uvodne odredbe</h2>
            <p>
              Ovi Opći uvjeti kupnje („Uvjeti") uređuju korištenje web stranice brendiapro.hr,
              mobilne aplikacije i online edukacijske platforme Brendia Pro® („Platforma")
              u vlasništvu društva OMEGA-NI d.o.o., Ulica Ladislava Šabana 24, 10360 Sesvete,
              OIB: 24477900978 („Organizator").
            </p>
            <p>
              Korištenjem Platforme ili kupnjom Edukacije pristajete na ove Uvjete.
              Ako se ne slažete s ovim Uvjetima, molimo vas da ne koristite Platformu.
            </p>

            <h2>2. Opis usluge</h2>
            <p>Brendia Pro® je online edukacijski program za tehniku ugradnje kose koji uključuje:</p>
            <ul>
              <li>Pristup online edukacijskim modulima</li>
              <li>Pristup Brendia Pro® aplikaciji/platformi</li>
              <li>Video edukacije</li>
              <li>Edukacijske materijale</li>
              <li>Live online masterclass (ovisno o paketu)</li>
              <li>Individualni feedback i pregled radova</li>
              <li>Certifikat nakon ispunjenja uvjeta</li>
            </ul>

            <h2>3. Registracija i korisnički račun</h2>
            <p>
              Pristupni podaci su strogo osobni i povjerljivi. Ne smijete ih dijeliti,
              ustupati, prodavati ili davati na korištenje trećim osobama.
            </p>
            <p>
              Ne smijete omogućiti da treća osoba gleda, sluša, prati, preuzima, snima ili
              na bilo koji drugi način pristupa Edukaciji putem vašeg korisničkog računa.
            </p>
            <p>
              Dužni ste bez odgode obavijestiti Organizatora ako posumnjate da su pristupni
              podaci kompromitirani ili da je treća osoba neovlašteno pristupila računu.
            </p>

            <h2>4. Trajanje pristupa</h2>
            <p>
              Pristup snimljenim online materijalima traje <strong>36 mjeseci</strong> od aktivacije pristupa,
              osim ako je u Programu edukacije navedeno drukčije. Nakon isteka
              tog razdoblja pristup možete produljiti prema tada važećim
              uvjetima i cjeniku Akademije.
            </p>
            <p>
              Nakon isteka razdoblja pristupa, Organizator nije dužan omogućiti daljnji pristup Materijalima.
            </p>

            <h2>5. Naručivanje, plaćanje i cijene</h2>
            <p>
              Edukacija se naručuje elektroničkim obrascem narudžbe na web
              stranici. Kupcem se smatra svaka osoba koja popuni tražene
              podatke, prihvati ove Uvjete i pošalje narudžbu. Sve cijene
              izražene su u eurima (EUR) s uključenim PDV-om. Narudžba se
              smatra zaprimljenom u trenutku kada kupac odabere i potvrdi
              način plaćanja, a Organizator kupcu e-mailom šalje potvrdu
              narudžbe najkasnije u roku od jednog radnog dana.
            </p>
            <p>
              Naknada se plaća jednokratno, na temelju ponude ili računa Organizatora,
              najkasnije do datuma dospijeća navedenog na ponudi ili računu.
              Kada je na stranici za plaćanje ponuđena mogućnost obročnog
              plaćanja (na rate), naknada se može platiti i obročno — uvjeti
              obročne otplate prikazuju se kupcu prilikom odabira te opcije,
              odvojeno od ovih Uvjeta.
            </p>
            <p>
              Plaćanje je moguće debitnim i kreditnim karticama {ACCEPTED_CARDS},
              putem sustava za online naplatu. Više o sigurnosti plaćanja
              pročitajte na stranici{" "}
              <Link href="/legal/payment-security">Sigurnost plaćanja</Link>.
            </p>
            <p>
              Organizator nije dužan omogućiti pristup Edukaciji prije evidentiranja plaćanja cjelokupne naknade.
            </p>

            <h3>Dostava Brendia Pro® Education Kita</h3>
            <p>
              Uz edukacije koje uključuju Brendia Pro® Education Kit, Kit se
              dostavlja kurirskom službom na adresu navedenu prilikom
              narudžbe, bez dodatnih troškova dostave za kupca, a najkasnije
              u roku od 30 dana od sklapanja ugovora. Kupac je dužan
              prilikom preuzimanja provjeriti pošiljku te vidljiva oštećenja
              odmah reklamirati dostavljaču, odnosno obavijestiti
              Organizatora. Education Kit nije moguće kupiti zasebno, isporučuje
              se isključivo kao dio edukacije.
            </p>

            <h3>Politika povrata i otkazivanja</h3>
            <p>
              <strong>Online edukacija — aktivacija pristupa i pravo na raskid.</strong>{" "}
              Pristup online edukaciji aktivira se odmah nakon uplate, uz vaš izričit
              pristanak na trenutnu aktivaciju i potvrdu da aktivacijom gubite pravo na
              jednostrani raskid ugovora. Nakon aktivacije uplate nisu povratne. Ako ste
              potrošač, a pristup još nije aktiviran, imate zakonsko pravo na raskid
              ugovora u roku od 14 dana.
            </p>
            <p>
              <strong>Edukacije uživo — rezervacija i promjena termina.</strong>{" "}
              Termin edukacije uživo potvrđuje se uplatom predujma od 30 %. Termin
              možete jednom besplatno promijeniti ako promjenu zatražite najmanje
              14 dana unaprijed. Kod otkazivanja predujam se ne vraća, ali ga uz
              obavijest najmanje 14 dana prije termina možete prenijeti na drugi termin.
            </p>

            <h2>6. Certifikacija</h2>
            <p>Certifikat Brendia Pro® izdaje se isključivo Polazniku koji:</p>
            <ul>
              <li>Plati naknadu u cijelosti</li>
              <li>Završi obvezne edukacijske module</li>
              <li>Pošalje tražene radove</li>
              <li>Zadovolji standard kvalitete prema stručnoj procjeni Organizatora</li>
              <li>Ne krši ove Uvjete</li>
            </ul>
            <p>
              Organizator zadržava pravo odbiti izdavanje certifikata ako procijeni da Polaznik
              nije zadovoljio standard kvalitete, sigurnosti ili profesionalnog postupanja.
            </p>
            <p>
              Certifikat ne daje pravo educirati, podučavati, demonstrirati ili mentorirati treće osobe.
            </p>

            <h2>7. Intelektualno vlasništvo</h2>
            <p>
              Sva prava intelektualnog vlasništva na Materijalima, Platformi, snimkama, tekstovima,
              prezentacijama, uputama, grafičkim prikazima, fotografijama, video sadržaju i Brandu
              pripadaju Organizatoru.
            </p>
            <p>
              Kupnjom Edukacije dobivate <strong>ograničenu, osobnu, neisključivu, neprenosivu i opozivu licencu</strong> za
              pristup i korištenje Materijala isključivo radi vlastitog učenja i vlastite stručne
              primjene znanja u radu s krajnjim klijentima.
            </p>

            <h2>8. Zabrane korištenja</h2>
            <p>Strogo je zabranjeno bez prethodnog pisanog odobrenja Organizatora:</p>
            <ul>
              <li>Podučavati, obučavati, trenirati, mentorirati ili demonstrirati Metodu trećim osobama</li>
              <li>Organizirati vlastitu edukaciju temeljenu na Edukaciji ili Materijalima</li>
              <li>Snimati, fotografirati, preuzimati, kopirati, umnožavati, distribuirati ili dijeliti Materijale</li>
              <li>Dijeliti pristupne podatke ili omogućiti pristup Platformi trećim osobama</li>
              <li>Objavljivati tehničke detalje Edukacije na društvenim mrežama ili javnim kanalima</li>
              <li>Lažno se predstavljati kao ovlašteni edukator ili predstavnik Brendia Pro®</li>
            </ul>

            <h2>9. Ugovorne kazne</h2>
            <p>Za povrede ovih Uvjeta predviđene su sljedeće ugovorne kazne:</p>
            <ul>
              <li><strong>30.000 EUR</strong> - za neovlašteno podučavanje, edukaciju ili prijenos Metode trećim osobama</li>
              <li><strong>15.000 EUR</strong> - za neovlašteno snimanje, kopiranje ili distribuciju Materijala</li>
              <li><strong>10.000 EUR</strong> - za dijeljenje pristupnih podataka</li>
              <li><strong>5.000 EUR</strong> - za neovlaštenu upotrebu Branda</li>
              <li><strong>3.000 EUR</strong> - dodatno za svaku treću osobu kojoj je omogućen pristup ili prijenos znanja</li>
            </ul>
            <p>
              Plaćanje ugovorne kazne ne oslobađa obveze prestanka s povredom i uklanjanja objavljenog sadržaja.
            </p>

            <h2>10. Povjerljivost</h2>
            <p>
              Sve informacije koje saznate u vezi s Edukacijom, a koje nisu javno poznate,
              smatraju se povjerljivim informacijama. To uključuje Tehniku, Materijale,
              poslovni know-how, organizaciju Edukacije, tehničke detalje, standarde i upute.
            </p>
            <p>
              Dužni ste čuvati povjerljive informacije i ne smijete ih otkrivati trećim osobama.
            </p>

            <h2>11. Raskid ugovora</h2>
            <p>
              Organizator može raskinuti Ugovor s trenutnim učinkom, suspendirati ili trajno ukinuti
              pristup Platformi ako bitno povrijedite ove Uvjete.
            </p>
            <p>
              U slučaju raskida zbog vaše povrede, nemate pravo na povrat plaćene naknade.
            </p>
            <p>
              Samovoljni prestanak sudjelovanja, neaktivnost ili odustajanje nakon aktivacije pristupa
              ne daje pravo na povrat naknade.
            </p>

            <h2>12. Ograničenje odgovornosti</h2>
            <p>
              Organizator ne jamči neprekidan i potpuno nesmetan rad Platforme.
              Privremeni prekidi radi održavanja, tehničkih nadogradnji ili kvara sustava
              ne smatraju se povredom Ugovora.
            </p>
            <p>
              Završetak Edukacije i izdavanje certifikata ne jamče poslovni uspjeh,
              prihod, broj klijenata, zaposlenje ili povrat ulaganja.
            </p>
            <p>
              Vi ste isključivo odgovorni za zakonitost i sigurnost vlastitog rada s krajnjim klijentima.
            </p>

            <h2>13. Izmjene uvjeta</h2>
            <p>
              Organizator može izmijeniti ove Uvjete. O bitnim izmjenama bit ćete obaviješteni
              putem e-maila ili obavijesti na Platformi.
            </p>

            <h2>14. Mjerodavno pravo i nadležnost</h2>
            <p>
              Na ove Uvjete primjenjuje se pravo Republike Hrvatske.
            </p>
            <p>
              Za sve sporove nadležan je stvarno nadležni sud u Zagrebu.
            </p>

            <h2>15. Kontakt</h2>
            <p>
              <strong>OMEGA-NI d.o.o.</strong><br />
              Ulica Ladislava Šabana 24, 10360 Sesvete<br />
              OIB: 24477900978<br />
              E-mail: <a href="mailto:info@brendiapro.hr">info@brendiapro.hr</a>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
