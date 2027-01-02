export default function ReanimatedText() {
  return (
    <>
      <p>В&nbsp;июне 2026 года я&nbsp;переводил рабочее приложение на&nbsp;Expo SDK&nbsp;55, и&nbsp;оно стало падать при&nbsp;запуске:</p>
      <pre tabIndex={0}>
        <code>{`[Worklets] Tried to synchronously call a non-worklet function
'addListener' on the UI thread`}</code>
      </pre>
      <p>
        В <code>useAnimatedKeyboard</code> та же причина выглядела иначе: <code>state.get is not a function</code>.
      </p>

      <h2>Кого это касается</h2>
      <p>Должны совпасть три условия:</p>
      <ul>
        <li>Expo SDK&nbsp;55 или 56 с&nbsp;рекомендованной версией Reanimated, 4.2.1 или 4.3.1;</li>
        <li>
          в <code>babel.config.js</code> подключён плагин <code>transform-inline-environment-variables</code>;
        </li>
        <li>плагину не&nbsp;передан список переменных.</li>
      </ul>
      <p>
        Без&nbsp;Expo ошибка тоже возможна, если в&nbsp;настройках Metro включены потоки: <code>unstable_workerThreads: true</code>.
      </p>

      <h2>Откуда она берётся</h2>
      <ol>
        <li>
          Metro обрабатывает файлы параллельно с&nbsp;помощью пакета <code>jest-worker</code>. До&nbsp;SDK&nbsp;55 Expo запускал для&nbsp;этого процессы,
          с&nbsp;SDK&nbsp;55 запускает потоки.
        </li>
        <li>
          В&nbsp;каждом потоке <code>jest-worker</code> записывает его номер в&nbsp;переменную <code>JEST_WORKER_ID</code>. В&nbsp;процессах
          её&nbsp;не&nbsp;было: Metro передавал им свой набор переменных.
        </li>
        <li>
          Плагин заменяет <code>process.env.ИМЯ</code> значением, которое видит при&nbsp;сборке. Без&nbsp;списка он&nbsp;заменяет все переменные,
          в&nbsp;том числе в&nbsp;коде библиотек.
        </li>
        <li>Reanimated по&nbsp;этой же переменной узнавал, что его запустили в&nbsp;тестах:</li>
      </ol>
      <pre tabIndex={0}>
        <code>{`export const IS_JEST: boolean = !!process.env.JEST_WORKER_ID;
export const SHOULD_BE_USE_WEB = IS_JEST || IS_WEB || IS_WINDOWS;`}</code>
      </pre>
      <p>
        В&nbsp;бандле для&nbsp;iPhone вместо проверки оказалось <code>IS_JEST = true</code>, и&nbsp;Reanimated взял реализацию для&nbsp;браузера. Там{' '}
        <code>addListener</code> — обычная функция, а&nbsp;не&nbsp;worklet, поэтому вызов из&nbsp;UI-потока роняет приложение.
      </p>

      <h2>Как проверить</h2>
      <p>Соберите бандл без&nbsp;сжатия и&nbsp;найдите эту строку:</p>
      <pre tabIndex={0}>
        <code>{`npx expo export --platform ios --no-minify --no-bytecode
grep -rohE "IS_JEST = [^;]+;" dist/_expo/static/js`}</code>
      </pre>
      <p>
        Если в&nbsp;ней <code>true</code>, это ваш случай. В&nbsp;исправной сборке остаётся <code>!!process.env.JEST_WORKER_ID</code>.
      </p>

      <h2>Как исправить</h2>
      <p>Надёжнее всего перечислить переменные, которые приложению нужны:</p>
      <pre tabIndex={0}>
        <code>{`plugins: [
  ['transform-inline-environment-variables', {
    include: ['API_URL'],
  }],
],`}</code>
      </pre>
      <p>Если список длинный, хватит исключения. Так я&nbsp;и&nbsp;сделал:</p>
      <pre tabIndex={0}>
        <code>{`plugins: [
  ['transform-inline-environment-variables', {
    exclude: ['JEST_WORKER_ID'],
  }],
],`}</code>
      </pre>
      <p>
        Потом перезапустите Metro с&nbsp;очисткой кеша: <code>npx expo start --clear</code>. Нативную часть пересобирать не&nbsp;нужно.
      </p>
      <p>
        Обновление тоже помогает. Reanimated&nbsp;4.3.2 и&nbsp;4.5.0 узнаёт тесты иначе (в&nbsp;4.4 ошибка осталась), а&nbsp;Metro с&nbsp;версии 0.88.2 сам
        удаляет переменную. Но&nbsp;список плагину нужен в&nbsp;любом случае, иначе в&nbsp;приложение так же попадёт другая переменная с&nbsp;машины, где
        его собирают.
      </p>

      <h2>Что показал опыт</h2>
      <p>Я&nbsp;собрал проверку из&nbsp;Reanimated&nbsp;4.2.1 для&nbsp;iOS пятью способами:</p>
      <table>
        <thead>
          <tr>
            <th>Metro</th>
            <th>Обработка файлов</th>
            <th>Плагин</th>
            <th>IS_JEST</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>0.83.7</td>
            <td>Потоки</td>
            <td>Без&nbsp;списка</td>
            <td>
              <strong>true</strong>
            </td>
          </tr>
          <tr>
            <td>0.83.7</td>
            <td>Потоки</td>
            <td>include или exclude</td>
            <td>false</td>
          </tr>
          <tr>
            <td>0.83.7</td>
            <td>Процессы</td>
            <td>Без&nbsp;списка</td>
            <td>false</td>
          </tr>
          <tr>
            <td>0.83.7</td>
            <td>maxWorkers: 1</td>
            <td>Без&nbsp;списка</td>
            <td>false</td>
          </tr>
          <tr>
            <td>0.88.2</td>
            <td>Потоки</td>
            <td>Без&nbsp;списка</td>
            <td>false</td>
          </tr>
        </tbody>
      </table>
      <p>
        Четвёртая строка объясняет, почему ошибка может не&nbsp;повториться в&nbsp;CI: на&nbsp;машине с&nbsp;одним или двумя ядрами Metro по&nbsp;умолчанию
        работает без&nbsp;потоков.
      </p>
      <p>
        Если приложение на&nbsp;телефоне ведёт себя так, будто его открыли в&nbsp;браузере или в&nbsp;тестах, начните с&nbsp;бандла. Там видно, во&nbsp;что
        превратились проверки платформы.
      </p>
    </>
  );
}
