# Giunti — журнал сварки (PWA)

Статическое приложение: index.html + app.js + backend.js, база и фото в Supabase.
- config.js — адрес проекта Supabase и publishable/anon ключ (публичные, данные защищены входом и RLS).
- setup.sql — таблицы jobs и members, правила доступа, папка photos.
- import.json — старый журнал (187 записей), переносится кнопкой во вкладке «Ещё».
- sw.js — офлайн-оболочка, кэш плиток карты и фото.

Версия: v25 (12.12.2026)
