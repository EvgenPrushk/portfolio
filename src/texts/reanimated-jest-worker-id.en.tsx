export default function ReanimatedText() {
  return (
    <>
      <p>In June 2026 I was moving a production app to Expo SDK 55, and it started to crash on launch:</p>
      <pre tabIndex={0}>
        <code>{`[Worklets] Tried to synchronously call a non-worklet function
'addListener' on the UI thread`}</code>
      </pre>
      <p>
        In <code>useAnimatedKeyboard</code> the same cause looked different: <code>state.get is not a function</code>.
      </p>

      <h2>Who is affected</h2>
      <p>Three things have to come together:</p>
      <ul>
        <li>Expo SDK 55 or 56 with the recommended version of Reanimated, 4.2.1 or 4.3.1;</li>
        <li>
          the <code>transform-inline-environment-variables</code> plugin in <code>babel.config.js</code>;
        </li>
        <li>no list of variables passed to the plugin.</li>
      </ul>
      <p>
        Without Expo the crash is possible too, if Metro is set to use threads: <code>unstable_workerThreads: true</code>.
      </p>

      <h2>Where it comes from</h2>
      <ol>
        <li>
          Metro transforms files in parallel with the <code>jest-worker</code> package. Before SDK 55 Expo used processes for this,
          since SDK 55 it uses threads.
        </li>
        <li>
          In each thread, <code>jest-worker</code> writes the thread’s number to the <code>JEST_WORKER_ID</code> variable. Processes
          never had it, because Metro gave them its own set of variables.
        </li>
        <li>
          The plugin replaces <code>process.env.NAME</code> with the value it sees at build time. Without a list it replaces every
          variable, including those inside libraries.
        </li>
        <li>Reanimated used the same variable to find out that it was running in tests:</li>
      </ol>
      <pre tabIndex={0}>
        <code>{`export const IS_JEST: boolean = !!process.env.JEST_WORKER_ID;
export const SHOULD_BE_USE_WEB = IS_JEST || IS_WEB || IS_WINDOWS;`}</code>
      </pre>
      <p>
        In the iPhone bundle the check had turned into <code>IS_JEST = true</code>, so Reanimated took its browser implementation.
        There <code>addListener</code> is an ordinary function, not a worklet, so calling it from the UI thread crashes the app.
      </p>

      <h2>How to check</h2>
      <p>Build an unminified bundle and look for that line:</p>
      <pre tabIndex={0}>
        <code>{`npx expo export --platform ios --no-minify --no-bytecode
grep -rohE "IS_JEST = [^;]+;" dist/_expo/static/js`}</code>
      </pre>
      <p>
        If it says <code>true</code>, this is your case. A healthy build keeps <code>!!process.env.JEST_WORKER_ID</code>.
      </p>

      <h2>How to fix it</h2>
      <p>The safest way is to list the variables that the app needs:</p>
      <pre tabIndex={0}>
        <code>{`plugins: [
  ['transform-inline-environment-variables', {
    include: ['API_URL'],
  }],
],`}</code>
      </pre>
      <p>If the list is long, one exception is enough. That is what I did:</p>
      <pre tabIndex={0}>
        <code>{`plugins: [
  ['transform-inline-environment-variables', {
    exclude: ['JEST_WORKER_ID'],
  }],
],`}</code>
      </pre>
      <p>
        Then restart Metro with a clean cache: <code>npx expo start --clear</code>. You don’t need to rebuild the native part.
      </p>
      <p>
        Updating helps too. Reanimated 4.3.2 and 4.5.0 detect tests in another way (4.4 still has the problem), and Metro removes the
        variable itself since 0.88.2. The plugin needs its list anyway, or some other variable of the build machine will get into the
        app the same way.
      </p>

      <h2>What the experiment showed</h2>
      <p>I built the check from Reanimated 4.2.1 for iOS in five ways:</p>
      <table>
        <thead>
          <tr>
            <th>Metro</th>
            <th>File processing</th>
            <th>Plugin</th>
            <th>IS_JEST</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>0.83.7</td>
            <td>Threads</td>
            <td>No list</td>
            <td>
              <strong>true</strong>
            </td>
          </tr>
          <tr>
            <td>0.83.7</td>
            <td>Threads</td>
            <td>include or exclude</td>
            <td>false</td>
          </tr>
          <tr>
            <td>0.83.7</td>
            <td>Processes</td>
            <td>No list</td>
            <td>false</td>
          </tr>
          <tr>
            <td>0.83.7</td>
            <td>maxWorkers: 1</td>
            <td>No list</td>
            <td>false</td>
          </tr>
          <tr>
            <td>0.88.2</td>
            <td>Threads</td>
            <td>No list</td>
            <td>false</td>
          </tr>
        </tbody>
      </table>
      <p>
        The fourth row explains why the crash may not happen in CI: on a machine with one or two cores, Metro works without threads by
        default.
      </p>
      <p>
        If an app on a phone behaves as if it were opened in a browser or in tests, start with the bundle. It shows what the platform
        checks have turned into.
      </p>
    </>
  );
}
