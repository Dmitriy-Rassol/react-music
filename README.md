# React Music

[Открыть плеер на GitHub Pages](https://dmitriy-rassol.github.io/react-music/)

Музыкальный плеер на React и TypeScript с адаптивным интерфейсом в стиле Spotify. Плейлист собирается из MP3-файлов в репозитории. Чтобы добавить музыку, достаточно положить файлы в нужные папки.

## Возможности

- Выбор трека из списка, пауза, перемотка и переход между треками.
- Воспроизведение в случайном порядке и повтор текущего трека.
- Отображение длительности каждой записи и общего времени плейлиста.
- Регулировка громкости и отключение звука на широких экранах. На телефоне громкость регулируется кнопками устройства.

## Локальный запуск

Для запуска понадобятся Git, Node.js и npm. В GitHub Actions используется Node.js 24.

```bash
git clone https://github.com/Dmitriy-Rassol/react-music.git
cd react-music
npm ci
npm run dev
```

Откройте адрес, который Vite выведет в терминале. Для работы плеера не нужны API-ключи или файл `.env`.

## Как добавить трек

1. Поместите MP3-файл в [public/audio](public/audio).
2. По желанию добавьте квадратную PNG-обложку в [public/covers](public/covers). Имя до расширения должно совпадать с именем аудиофайла, включая регистр.

```text
public/
├── audio/
│   └── night drive.mp3
└── covers/
    └── night drive.png
```

В списке появится **Night drive**. Если обложки нет, плеер покажет значок звуковой волны. В режиме разработки Vite отслеживает добавление и удаление файлов. На GitHub Pages изменения появятся после публикации новой сборки.

## Как устроен плеер

### Плейлист и длительность

При запуске и сборке проекта [Vite](vite.config.ts) читает папку с музыкой через `fs.readdirSync`, сортирует треки по названию и передаёт список в приложение через `__PLAYLIST__`.

Хук [useTracks](src/hooks/useTracks.ts) считывает длительность каждого MP3 из метаданных после события `loadedmetadata`. Пока длительность неизвестна, в строке трека отображается `--:--`. Когда получены все значения, в шапке появляется общее время.

Чтобы показать состояние загрузки, хук запускает `setTimeout` на случайный интервал от 1 до 3 секунд. В это время виден компонент [Skeleton](src/components/Skeleton.tsx). Таймер работает независимо от загрузки метаданных.

### Управление воспроизведением

[App](src/App.tsx) вызывает хук [usePlayer](src/hooks/usePlayer.ts) и передаёт его состояние и обработчики компонентам через props. Так кнопки над списком и в нижней панели управляют одним элементом `<audio>`. Хук хранит ссылку на него в `useRef` и обновляет позицию воспроизведения по событию `timeupdate`.

| Компонент | Назначение |
| --- | --- |
| [PlaylistHeader](src/components/PlaylistHeader/PlaylistHeader.tsx) | Обложка, количество треков и общая длительность |
| [PlaylistControls](src/components/PlaylistControls/PlaylistControls.tsx) | Запуск, пауза, случайный порядок и повтор |
| [TrackList](src/components/TrackList/TrackList.tsx) и [TrackItem](src/components/TrackItem/TrackItem.tsx) | Список треков, выбор и подсветка текущей записи |
| [Player](src/components/Player/Player.tsx) | Нижняя панель с текущим треком и кнопками переключения |
| [ProgressBar](src/components/ProgressBar/ProgressBar.tsx) и [VolumeControl](src/components/VolumeControl/VolumeControl.tsx) | Перемотка и управление звуком |

## Проверка и публикация

| Команда | Что делает |
| --- | --- |
| `npm run lint` | Проверяет код с помощью ESLint |
| `npm run build` | Проверяет типы и собирает приложение в папку `dist` |
| `npm run preview` | Запускает локальный просмотр готовой сборки |

После каждого push в `main` [GitHub Actions](https://github.com/Dmitriy-Rassol/react-music/actions/workflows/pages.yml) собирает приложение с базовым путём `/react-music/` и публикует его на GitHub Pages. Настройки публикации находятся в [pages.yml](.github/workflows/pages.yml).
