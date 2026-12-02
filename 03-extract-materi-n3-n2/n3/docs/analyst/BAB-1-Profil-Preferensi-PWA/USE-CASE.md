# Use Cases — BAB-1 Profil, Preferensi & PWA (N3)

```mermaid
flowchart LR
    subgraph SYS["BAB-1 N3: Profil, Preferensi & PWA"]
        UC1(["UC-001: Boot PWA & serve.py 8767"])
        UC2(["UC-002: Kelola Profil jlpt_n3_profiles_v1"])
        UC3(["UC-003: Export & Import JSON N3"])
        UC4(["UC-004: Reset Progres 2-Step"])
    end
    Pelajar(["Pelajar N3"])
    Pelajar --- UC1
    Pelajar --- UC2
    Pelajar --- UC3
    Pelajar --- UC4
```

- **UC-001..UC-004:** Menurunkan arsitektur N5 ke namespace `jlpt_n3_profiles_v1`, `jlpt_n3_prefs_v1`, `jlpt_n3_theme_mode_v1`, dengan toggle `showFurigana` (menggantikan `showRomaji`).
