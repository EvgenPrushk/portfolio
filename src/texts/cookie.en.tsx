import { email } from '../content/shared';

export default function CookieText() {
  return (
    <>
      <p>
        Until you press “Allow”, this site saves no cookies and sends nothing to Yandex. If you decline, every page works the same
        way.
      </p>

      <h2>Who is responsible for the data</h2>
      <p>
        Evgen Prushak, Minsk, Belarus. Email: <a href={`mailto:${email}`}>{email}</a>.
      </p>
      <p>
        Yandex Metrica counts visits on my behalf. It is a service of Yandex LLC: 16 Lva Tolstogo Street, Moscow, Russia.
      </p>

      <h2>Why I need statistics</h2>
      <p>To understand which pages and links people open. There are no ads on this site.</p>

      <h2>What happens without your consent</h2>
      <ul>
        <li>
          Your browser remembers your answer and its date, so that the site doesn’t ask again. This is the <code>metrika</code>{' '}
          entry in localStorage.
        </li>
        <li>
          The site is hosted on GitHub Pages. GitHub{' '}
          <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection">
            records visitors’ IP addresses
          </a>{' '}
          for security purposes.
        </li>
      </ul>

      <h2>What Metrica receives after you agree</h2>
      <p>
        The page address and title, where you came from, clicks on links, downloads, time on the site and loading speed. Also your
        IP address and approximate location, browser, system, device, screen size, language and time zone. Yandex itself estimates
        the gender, age and interests of visitors and shows them in summary reports.
      </p>
      <p>
        Session recording and the click map are off. The full lists are in the Metrica help:{' '}
        <a href="https://yandex.com/support/metrica/en/code/data-collected">data</a> and{' '}
        <a href="https://yandex.com/support/metrica/en/general/cookie-usage">cookies</a>.
      </p>

      <h2>What is saved in your browser after you agree</h2>
      <table>
        <thead>
          <tr>
            <th>Entry</th>
            <th>Purpose</th>
            <th>Kept for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>_ym_uid</code>
            </td>
            <td>Tells one visitor from another</td>
            <td>1 year</td>
          </tr>
          <tr>
            <td>
              <code>_ym_d</code>
            </td>
            <td>Date of the first visit</td>
            <td>1 year</td>
          </tr>
          <tr>
            <td>
              <code>_ym_isad</code>
            </td>
            <td>Whether there is an ad blocker</td>
            <td>20 hours</td>
          </tr>
          <tr>
            <td>
              <code>_ym</code> entries in localStorage
            </td>
            <td>Visitor number and requests that could not be sent</td>
            <td>Until you decline or clear the browser</td>
          </tr>
          <tr>
            <td>
              Yandex cookies: <code>yandexuid</code>, <code>yuidss</code>, <code>i</code>, <code>ymex</code>, <code>usst</code>,{' '}
              <code>bh</code>, <code>yabs-sid</code>, <code>is_gdpr</code>
            </td>
            <td>Yandex sets them on its own domains to recognise the browser</td>
            <td>Up to 2 years</td>
          </tr>
        </tbody>
      </table>

      <h2>What is done with the data</h2>
      <p>
        Yandex automatically collects, records, organises, stores, anonymises and deletes the data and builds reports from it. Only
        I see the reports. With the cookies on its own domains, Yandex can also recognise your browser on other sites.
      </p>

      <h2>How long your consent lasts</h2>
      <p>One year. Then the site asks again. If this page changes in substance, it asks sooner.</p>

      <h2>How to change your mind</h2>
      <p>
        Press “Cookie settings” at the bottom of any page and choose “Decline”. Metrica stops at once, and its entries on
        reactnative.by are deleted. Cookies on Yandex domains are deleted in the browser settings.
      </p>

      <h2>Your rights</h2>
      <p>At any time and without giving a reason, you can:</p>
      <ul>
        <li>withdraw your consent;</li>
        <li>learn which data about you is processed, and correct it;</li>
        <li>learn who received it;</li>
        <li>ask me to stop the processing and delete the data.</li>
      </ul>
      <p>
        Write to <a href={`mailto:${email}`}>{email}</a>. I send information about the data within five working days and do the rest
        within 15 days. If the answer doesn’t satisfy you, contact the{' '}
        <a href="https://cpd.by/">National Personal Data Protection Center</a> of the Republic of Belarus.
      </p>
    </>
  );
}
