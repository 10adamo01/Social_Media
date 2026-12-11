// ============================================================
//  KONFIGURACJA — Biuro Śledcze (gra detektywistyczna)
//  Ta sama baza co zawlox.pl (jedno logowanie). Klucz "anon" jest PUBLICZNY.
//  NIGDY nie wklejaj tu klucza "service_role" / "secret"!
// ============================================================
window.CONFIG = {
  SUPABASE_URL: "https://ctadqyemlotgxafzosdg.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN0YWRxeWVtbG90Z3hhZnpvc2RnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE5MTIzOTQsImV4cCI6MjEwNzQ4ODM5NH0.jCslhvfEB1W5aZ54p-IHYJZGWjrhHMJts4CoU8cNtFc",

  // Nazwa wyświetlana w nagłówku strony
  SITE_NAME: "Biuro Śledcze",

  // Domyślna muzyka w tle (link do YouTube) — gracze włączają ją w ustawieniach dźwięku 🔊
  MUSIC_YT: "https://www.youtube.com/watch?v=HmERMVVJlOQ",

  // Link powrotny do strony głównej
  HOME_URL: "../",
  HOME_LABEL: "zawlox.pl",
};
