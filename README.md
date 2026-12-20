# React Music

[Открыть плеер на GitHub Pages](https://dmitriy-rassol.github.io/react-music/)

Музыкальный плеер на React и TypeScript с шестью треками и адаптивным интерфейсом в стиле Spotify. Выберите трек в списке или нажмите зелёную кнопку, чтобы начать прослушивание.

## Возможности

- Пауза, перемотка и переход между треками.
- Случайный порядок воспроизведения и повтор одного трека.
- Регулировка громкости и отключение звука на компьютере.

## Локальный запуск

Понадобятся Git, Node.js 24 и npm.

```bash
git clone https://github.com/Dmitriy-Rassol/react-music.git
cd react-music
npm ci
npm run dev
```

Откройте адрес, который Vite выведет в терминале. API-ключи и файл окружения не нужны.

## Как устроен плеер

В [src/App.tsx](src/App.tsx) хранятся плейлист и логика воспроизведения. При открытии страницы `useEffect` запускает таймер на случайное время от 1 до 3 секунд. Пока таймер работает, на месте треков видны анимированные заглушки. За воспроизведение отвечает один элемент `<audio>`, доступный через `useRef`.

Чтобы добавить трек, положите MP3 в [public/audio](public/audio), а квадратную PNG-обложку в [public/covers](public/covers). Добавьте название и длительность в секундах в массив `playlist`. Например, для записи `{ title: "Rain", seconds: 42 }` понадобятся файлы `rain.mp3` и `rain.png`. Регистр важен.

## Проверка и публикация

- `npm run lint` проверяет код с помощью ESLint.
- `npm run build` проверяет типы и собирает сайт в папку `dist`.
- `npm run preview` запускает локальный просмотр сборки.

После каждого push в `main` [GitHub Actions](https://github.com/Dmitriy-Rassol/react-music/actions/workflows/pages.yml) собирает сайт с базовым путём `/react-music/` и публикует его на GitHub Pages.
