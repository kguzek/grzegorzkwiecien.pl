import { Link } from "@/components/link";
import { PageTitle } from "@/components/page-title";
import { Section } from "@/components/section";
import {
  CONTACT_DETAILS,
  DATA_PROTECTION_PATH,
  PRIVACY_POLICY_PATH,
  TERMS_OF_SERVICE_PATH,
  WEBSITE_URL,
} from "@/constants";

export default function TosPage() {
  return (
    <Section id="tos">
      <PageTitle className="md:mb-4">Regulamin serwisu</PageTitle>
      <div className="prose mt-10 md:mt-20">
        <h2>I. Pojęcia ogólne</h2>
        <ul>
          <li>
            <strong>Regulamin</strong> – niniejszy dokument normujący zasady
            korzystania z Serwisu.
          </li>
          <li>
            <strong>Serwis</strong> – platforma internetowa &bdquo;Grzegorz
            Kwiecień Malarstwo&rdquo;, dostępna pod adresem{" "}
            <Link href={WEBSITE_URL}>{WEBSITE_URL}</Link>.
          </li>
          <li>
            <strong>Usługodawca</strong> – osoba fizyczna &bdquo;Grzegorz
            Kwiecień&rdquo;.
          </li>
          <li>
            <strong>Usługobiorca</strong> – każda osoba fizyczna, która uzyskuje
            dostęp do Serwisu i korzysta z udostępnianych usług.
          </li>
          <li>
            <strong>Komunikacja Drogą Elektroniczną</strong> – wszelka wymiana
            informacji za pośrednictwem poczty elektronicznej (e-mail) i
            formularzy online dostępnych w Serwisie.
          </li>
        </ul>

        <h2>II. Postanowienia ogólne</h2>
        <ul>
          <li>
            Regulamin określa zasady działania i użytkowania Serwisu oraz
            obowiązki i prawa Usługobiorców i Usługodawcy wynikające z
            korzystania z Serwisu.
          </li>
          <li>
            Przedmiotem usług Usługodawcy jest udostępnianie nieodpłatnych
            funkcjonalności Serwisu, pozwalających Usługobiorcom na dostęp do
            treści, materiałów audiowizualnych, aplikacji internetowych czy
            formularzy elektronicznych.
          </li>
          <li>
            Wszelkie informacje publikowane w Serwisie (artykuły, wskazówki,
            materiały poradnikowe) mają charakter ogólny i nie są skierowane do
            konkretnych Usługobiorców. Usługodawca nie ponosi odpowiedzialności
            za sposób ich wykorzystania.
          </li>
          <li>
            Usługobiorca ponosi pełną odpowiedzialność za stosowanie materiałów
            dostępnych w Serwisie i korzystanie z nich zgodnie z właściwymi
            przepisami prawa.
          </li>
          <li>
            Usługodawca nie gwarantuje przydatności zamieszczonych w Serwisie
            materiałów do konkretnych celów.
          </li>
          <li>
            Usługodawca nie odpowiada za ewentualne straty czy szkody związane z
            użytkowaniem Serwisu. Wszelkie działania podejmowane przez
            Usługobiorcę w Serwisie odbywają się na jego wyłączne ryzyko.
          </li>
        </ul>

        <h2>III. Warunki używania Serwisu</h2>
        <ul>
          <li>
            Korzystanie z Serwisu jest dobrowolne i nie wiąże się z opłatami.
          </li>
          <li>
            Usługobiorcy zobligowani są do zapoznania się z Regulaminem i innymi
            dokumentami powiązanymi oraz pełnej ich akceptacji, jeśli chcą
            kontynuować korzystanie z Serwisu.
          </li>
          <li>
            Zakazane jest wykorzystywanie danych osobowych pozyskanych za
            pośrednictwem Serwisu w celach marketingowych bez zgody.
          </li>
          <li>
            <strong>Wymagania techniczne korzystania z Serwisu:</strong>
            <ul>
              <li>
                urządzenie wyposażone w wyświetlacz umożliwiający obsługę stron
                WWW,
              </li>
              <li>dostęp do Internetu,</li>
              <li>
                przeglądarka internetowa zgodna ze standardami Konsorcjum W3C i
                obsługująca HTML5,
              </li>
              <li>włączona obsługa skryptów JavaScript,</li>
              <li>włączona obsługa plików Cookie.</li>
            </ul>
          </li>
          <li>
            Zabrania się podejmowania działań, ręcznie lub przy użyciu
            oprogramowania, które prowadzą do:
            <ul>
              <li>
                dokonania dekompilacji i analizy kodu źródłowego bez pisemnej
                zgody,
              </li>
              <li>
                generowania nadmiernego obciążenia serwera Serwisu bez pisemnej
                zgody,
              </li>
              <li>
                wykrywania luk w zabezpieczeniach i konfiguracji serwera bez
                pisemnej zgody,
              </li>
              <li>
                wgrywania i injekcji jakiegokolwiek szkodliwego kodu, skryptów
                lub programów,
              </li>
              <li>
                prób śledzenia lub kradzieży danych Usługobiorców bądź
                Usługodawcy,
              </li>
              <li>
                ingerowania w działanie Serwisu w sposób uniemożliwiający lub
                utrudniający korzystanie z niego.
              </li>
            </ul>
          </li>
          <li>
            W przypadku wykrycia incydentu Cyberbezpieczeństwa lub naruszenia
            RODO, należy niezwłocznie poinformować Usługodawcę, aby umożliwić
            szybką reakcję i zabezpieczenie interesów wszystkich Usługobiorców.
          </li>
        </ul>

        <h2>IV. Warunki komunikacji i świadczenia usług w Serwisie</h2>
        <p>
          Serwis udostępnia funkcje i narzędzia interakcji z Serwisem, takie
          jak:
        </p>
        <ul>
          <li>Formularz kontaktowy</li>
        </ul>
        <p>Serwis udostępnia również następujące dane kontaktowe:</p>
        <ul>
          <li>Formularz kontaktowy</li>
          <li>Telefon kontaktowy</li>
        </ul>
        <p>
          Wszelkie dane osobowe przekazywane w ramach kontaktu z Usługodawcą są
          przetwarzane zgodnie z{" "}
          <Link href={PRIVACY_POLICY_PATH}>Polityką Prywatności</Link>,
          stanowiącą integralną część Regulaminu.
        </p>
        <p>
          <strong>
            Warunki publikowania treści przez Usługobiorców w Serwisie:
          </strong>
        </p>
        <ul>
          <li>
            Zabrania się zamieszczania treści, które obrażają Usługodawcę,
            innych Usługobiorców czy osoby trzecie.
          </li>
          <li>
            Nie można publikować treści tekstowych, graficznych czy
            audiowizualnych, do których nie posiada się licencji czy zgody
            autora praw majątkowych.
          </li>
          <li>
            Niedozwolone jest dodawanie treści wulgarnych, pornograficznych lub
            niezgodnych z prawem, a także odnośników do stron zawierających
            takie materiały.
          </li>
          <li>
            Zabrania się publikowania skryptów, programów czy innych plików
            nadmiernie obciążających serwer lub stwarzających zagrożenie dla
            bezpieczeństwa, oraz linków do takich zasobów.
          </li>
          <li>
            Zakazane jest publikowanie treści marketingowych i reklamujących
            serwisy, produkty czy usługi komercyjne bez zgody Usługodawcy.
          </li>
        </ul>

        <h2>V. Gromadzenie danych o Usługobiorcach</h2>
        <p>
          Ze względów prawnych i bezpieczeństwa oraz w celu świadczenia usług
          zgodnie z prawem, Serwis gromadzi i przetwarza wybrane informacje o
          Usługobiorcach.
        </p>
        <p>
          Dla optymalnego działania Serwisu korzystamy z plików cookies, w
          których mogą być zapisywane anonimowe dane o aktywności Usługobiorcy.
        </p>
        <p>
          Szczegółowe informacje dotyczące zakresu i sposobu przetwarzania
          danych dostępne są w „
          <Link href={DATA_PROTECTION_PATH}>Obowiązku informacyjnym RODO</Link>”
          oraz „<Link href={PRIVACY_POLICY_PATH}>Polityce Prywatności</Link>”,
          stanowiących część Regulaminu.
        </p>
        <ul>
          <li>
            <em>Dane zbierane automatycznie:</em>
            <br />
            Serwis gromadzi w sposób automatyczny dane techniczne i
            statystyczne, takie jak:
            <ul>
              <li>Adres IP,</li>
              <li>Typ przeglądarki,</li>
              <li>Rozdzielczość ekranu,</li>
              <li>Przybliżona lokalizacja,</li>
              <li>Otwierane podstrony,</li>
              <li>Czas spędzony na konkretnych podstronach,</li>
              <li>Rodzaj systemu operacyjnego,</li>
              <li>Adres poprzedniej podstrony,</li>
              <li>Strona odsyłająca,</li>
              <li>Język przeglądarki,</li>
              <li>Prędkość łącza internetowego,</li>
              <li>Dostawca usług internetowych.</li>
              <li>
                <strong>
                  Anonimowe dane demograficzne na podstawie analityk Umami:
                </strong>
                <ul>
                  <li>Analiza ruchu i statystyki odwiedzin</li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <em>Dane zbierane podczas wypełnienia formularza kontaktowego:</em>
            <br />
            Imię i nazwisko, adres e-mail, numer telefonu, treść zapytania
          </li>
        </ul>

        <h2>VI. Prawa autorskie</h2>
        <ul>
          <li>
            Właścicielem Serwisu oraz praw autorskich do jego zawartości jest
            Usługodawca.
          </li>
          <li>
            Wybrane treści zamieszczone w Serwisie chronione są prawami
            autorskimi innych podmiotów i wykorzystywane na podstawie
            udzielonych licencji lub licencji darmowych.
          </li>
          <li>
            Na podstawie Ustawy z dnia 4 lutego 1994 r. o prawie autorskim
            zabronione jest kopiowanie, powielanie lub przechowywanie treści i
            materiałów (teksty, pliki graficzne, wideo, audio) dostępnych w
            Serwisie bez uzyskania pisemnej zgody właściciela praw.
          </li>
          <li>
            Zgodnie z Ustawą z dnia 4 lutego 1994 r. o prawie autorskim,
            ochronie nie podlegają proste informacje prasowe. Możliwe jest
            wykorzystywanie zawartych w nich informacji, o ile nie stanowi to
            kopiowania znaczącej części tekstów bez pozwolenia.
          </li>
        </ul>

        <h2>VII. Zmiany Regulaminu</h2>
        <ul>
          <li>
            Postanowienia Regulaminu mogą ulec modyfikacji przez Usługodawcę w
            dowolnym momencie.
          </li>
          <li>
            Zmiany wchodzą w życie natychmiast po ich publikacji w Serwisie.
          </li>
          <li>
            Aktualna wersja Regulaminu jest dostępna w Serwisie pod adresem{" "}
            <Link href={TERMS_OF_SERVICE_PATH}>
              {WEBSITE_URL}
              {TERMS_OF_SERVICE_PATH}
            </Link>
            .
          </li>
          <li>
            Korzystanie z Serwisu po wprowadzeniu zmian w Regulaminie jest
            równoznaczne z ich pełną akceptacją.
          </li>
        </ul>

        <h2>VIII. Postanowienia końcowe</h2>
        <ul>
          <li>
            Usługodawca nie odpowiada w zakresie dozwolonym przez prawo za
            treści publikowane lub przesyłane przez Usługobiorców, w tym za ich
            rzetelność i legalność.
          </li>
          <li>
            Usługodawca dokłada starań, by Serwis działał nieprzerwanie, jednak
            nie ponosi odpowiedzialności za przerwy wynikłe z przyczyn
            niezależnych, w tym działania siły wyższej czy zewnętrznego
            oprogramowania.
          </li>
          <li>
            Usługodawca zastrzega sobie prawo do modyfikacji zawartości Serwisu,
            włączając w to funkcje i treści, w dowolnym czasie bez powiadamiania
            Usługobiorców.
          </li>
          <li>
            Usługodawca może czasowo wyłączyć Serwis w celu przeprowadzenia prac
            konserwacyjnych, ulepszeń lub w innym uzasadnionym celu.
          </li>
          <li>
            Usługodawca zastrzega sobie prawo do trwałego wyłączenia Serwisu bez
            wcześniejszej notyfikacji.
          </li>
          <li>
            Usługodawca może przenieść w części lub w całości prawa i obowiązki
            związane z Serwisem na inne podmioty, bez konieczności uzyskania
            zgody Usługobiorców.
          </li>
          <li>
            Aktualne i archiwalne wersje Regulaminu dostępne są w Serwisie na
            tej samej podstronie.
          </li>
          <li>
            W sprawach związanych z działalnością Serwisu zaleca się kontaktować
            z Usługodawcą za pośrednictwem:
            <ul>
              <li>formularza kontaktowego w Serwisie,</li>
              <li>wiadomości e-mail: {CONTACT_DETAILS.email},</li>
              <li>
                połączenia telefonicznego pod numer: {CONTACT_DETAILS.phone}.
              </li>
            </ul>
            Kontakt dedykowany jest wyłącznie kwestiom związanym z
            funkcjonowaniem Serwisu.
          </li>
        </ul>
      </div>
    </Section>
  );
}
