interface ThemeSwitcherProps {
  dark: boolean;
  setDark: (value: boolean) => void;
}

export default function ThemeSwitcher({ dark, setDark }: ThemeSwitcherProps) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-4 py-2 rounded bg-gray-800 text-white dark:bg-yellow-400 dark:text-black transition-colors duration-300"
    >
      {dark ? "Светлая тема" : "🌙 Тёмная тема"}
    </button>
  );
}
