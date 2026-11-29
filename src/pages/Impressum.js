import { ROUTES } from '../data/site';
import LegalPage from './LegalPage';

const Impressum = () => (
  <LegalPage
    title="Impressum"
    path={ROUTES.imprint}
    description="Impressum der Firma Simnica – Anbieterkennzeichnung, Kontakt, Umsatzsteuer-ID und Berufsangaben."
  >
    <h2>Angaben gemäß § 5 DDG</h2>
    <p>
      Qendrim Simnica
      <br />
      Anlagenmechaniker SHK
      <br />
      August-Lämmle-Str.21
      <br />
      Gebäude 44
      <br />
      72766 Reutlingen
    </p>

    <h2>Kontakt</h2>
    <p>
      Telefon: +491749574387
      <br />
      E-Mail: info@simnica-rt.de
    </p>

    <h2>Umsatzsteuer-ID</h2>
    <p>
      Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
      <br />
      78442/16205
    </p>

    <h2>Berufsbezeichnung und berufsrechtliche Regelungen</h2>
    <p>
      Berufsbezeichnung:
      <br />
      Installateur und Heizungsbaumeister
    </p>
    <p>
      Zuständige Kammer:
      <br />
      Handwerkskammer
      <br />
      Hindenburgstraße 58
      <br />
      72762 Reutlingen
    </p>
    <p>
      Verliehen in:
      <br />
      Deutschland
    </p>

    <h2>Angaben zur Berufshaftpflichtversicherung</h2>
    <p>
      <strong>Name und Sitz des Versicherers:</strong>
      <br />
      Gothaer
      <br />
      Odeonsplatz 18
      <br />
      80539 München
    </p>
    <p>
      <strong>Geltungsraum der Versicherung:</strong>
      <br />
      Deutschland
    </p>
  </LegalPage>
);

export default Impressum;
