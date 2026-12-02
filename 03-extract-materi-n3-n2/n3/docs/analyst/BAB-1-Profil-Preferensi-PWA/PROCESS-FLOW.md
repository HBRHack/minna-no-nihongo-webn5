# Process Flows — BAB-1 Profil, Preferensi & PWA (N3)

```mermaid
flowchart TD
    START(("Start")) --> S1["[1] loadTheme() + loadPrefs() + loadProfileStore() (jlpt_n3_*)"]
    S1 --> S2["[2] init(): applyFuriganaState(), detectJaVoices(), pruneBankWrongBank()"]
    S2 --> S3["[3] initPwa(): register ./sw.js (cache .js only)"]
    S3 --> END1(("End"))
```
