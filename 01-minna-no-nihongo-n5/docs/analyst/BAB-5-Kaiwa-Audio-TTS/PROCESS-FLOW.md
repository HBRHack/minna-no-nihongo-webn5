# Process Flows — BAB-5 Kaiwa & Audio TTS

## PF-006: Pemutaran Kaiwa Auto-Play & 3-Layer Voice Router

**Trigger:** Pelajar menekan Putar Kaiwa (`startKaiwaAutoPlay`) atau tombol `🔊` (`speakJapanese`).
**Goal:** Memutar narasi & dialog ber-aktor dengan pembeda suara pria/wanita dan bebas macet bila `onend` gagal.

```mermaid
sequenceDiagram
    actor U as Pelajar
    participant K as Kaiwa Player (app.js)
    participant R as 3-Layer Voice Router
    participant TTS as Web Speech API (ja-JP)

    U->>K: [1] Klik Putar Kaiwa
    opt kaiwaWithIntro = true
        K->>R: resolveJapaneseVoice("female", 0, 0.88)
        R-->>K: {voice, pitch, rate, tier}
        K->>TTS: [2] speak(intro.jp) + setTimeout(safety 15-45s)
        TTS-->>K: onend / timeout
    end
    loop Setiap line[idx]
        alt line.gender === kaiwaMuteGender
            K-)K: [3a] Hening 2600ms (latihan peran)
        else Aktif
            K->>R: resolveJapaneseVoice(gender, roleSlot, tempo)
            K->>TTS: [3b] speak(line.tts || line.jp)
            TTS-->>K: onend / safety timeout
            opt kaiwaRepeatMode = true
                K-)K: [3c] Jeda Listen & Repeat 4000ms
            end
        end
    end
    K-->>U: [4] Selesai / stopKaiwaPlayback()
```
