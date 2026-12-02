# Process Flows — BAB-5 Choukai & Audio TTS (N3)

```mermaid
sequenceDiagram
    actor U as Pelajar N3
    participant C as Choukai Player
    participant R as 3-Layer Voice Router
    participant TTS as Web Speech API (ja-JP)

    U->>C: [1] Putar Choukai (Blind Mode = true)
    loop Baris dialog/monolog
        C->>R: resolveJapaneseVoice(gender, slot, tempo)
        R-->>C: {voice, pitch, rate}
        C->>TTS: speak(line.tts || stripFurigana(line.jp))
        TTS-->>C: onend / safety timeout
    end
    U->>C: [2] Jawab soal Choukai -> Buka transkrip & kontraksi lisan
```
