/**
 * Real microphone audio recording + live volume meter for high-accuracy
 * Spanish transcription via /api/practice/transcribe (gemini-3.5-transcribe).
 */

export interface RecordedAudioResult {
  blob: Blob;
  base64: string;
  mimeType: string;
  durationMs: number;
}

export function isMediaRecorderSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof navigator !== "undefined" &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof (window as any).MediaRecorder !== "undefined"
  );
}

export function pickSupportedAudioMimeType(): string {
  if (typeof window === "undefined" || typeof (window as any).MediaRecorder === "undefined") {
    return "audio/webm";
  }
  const Recorder = (window as any).MediaRecorder;
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4;codecs=mp4a.40.2",
    "audio/mp4",
    "audio/ogg;codecs=opus",
    "audio/ogg",
  ];
  for (const type of candidates) {
    try {
      if (typeof Recorder.isTypeSupported === "function" && Recorder.isTypeSupported(type)) {
        return type;
      }
    } catch {
      // Ignore probe error and try next MIME type
    }
  }
  return "";
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Nu s-a putut citi înregistrarea audio."));
    reader.readAsDataURL(blob);
  });
}

export class VoiceRecorderSession {
  private stream: MediaStream | null = null;
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private mimeType = "audio/webm";
  private startedAt = 0;
  private audioCtx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private rafId: number | null = null;
  private isReleased = false;

  async start(onLevel?: (level: number) => void): Promise<void> {
    if (!isMediaRecorderSupported()) {
      throw new Error("Înregistrarea audio nu este suportată în acest browser.");
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
        channelCount: 1,
      },
    });

    this.stream = stream;
    this.chunks = [];
    this.isReleased = false;

    // Live audio level meter (drives responsive voice bars in the call UI)
    if (onLevel) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          if (ctx.state === "suspended") {
            ctx.resume().catch(() => {});
          }
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.72;
          source.connect(analyser);

          this.audioCtx = ctx;
          this.sourceNode = source;
          this.analyser = analyser;

          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          const tick = () => {
            if (!this.analyser || this.isReleased) return;
            this.analyser.getByteFrequencyData(dataArray);
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) {
              sum += dataArray[i];
            }
            const avg = sum / dataArray.length;
            const normalized = Math.min(1, Math.max(0, (avg - 6) / 68));
            onLevel(normalized);
            this.rafId = requestAnimationFrame(tick);
          };
          this.rafId = requestAnimationFrame(tick);
        }
      } catch {
        // Non-fatal: continue recording without level meter
      }
    }

    const preferredMime = pickSupportedAudioMimeType();
    const options: MediaRecorderOptions = preferredMime
      ? { mimeType: preferredMime, audioBitsPerSecond: 64000 }
      : { audioBitsPerSecond: 64000 };
    const recorder = new MediaRecorder(stream, options);
    this.mimeType = recorder.mimeType || preferredMime || "audio/webm";
    this.recorder = recorder;
    this.startedAt = Date.now();

    recorder.ondataavailable = (event: BlobEvent) => {
      if (event.data && event.data.size > 0) {
        this.chunks.push(event.data);
      }
    };

    // 100ms timeslice keeps leading/trailing syllables of short phrases ("he dicho") intact
    recorder.start(100);
  }

  async stop(): Promise<RecordedAudioResult | null> {
    if (!this.recorder) {
      this.release();
      return null;
    }

    const recorder = this.recorder;
    const durationMs = Math.max(0, Date.now() - this.startedAt);
    const mimeType = (this.mimeType || recorder.mimeType || "audio/webm").split(";")[0].trim();

    if (recorder.state === "inactive") {
      const blob = new Blob(this.chunks, { type: mimeType });
      this.release();
      if (blob.size < 200) return null;
      const base64 = await blobToBase64(blob);
      return { blob, base64, mimeType, durationMs };
    }

    const blob = await new Promise<Blob>((resolve) => {
      const finish = () => {
        resolve(new Blob(this.chunks, { type: mimeType }));
      };
      recorder.onstop = finish;
      try {
        // Flush any buffered audio right before stopping
        if (typeof recorder.requestData === "function") {
          try {
            recorder.requestData();
          } catch {}
        }
        recorder.stop();
      } catch {
        finish();
      }
    });

    this.release();
    if (blob.size < 200) return null;
    const base64 = await blobToBase64(blob);
    return { blob, base64, mimeType, durationMs };
  }

  cancel(): void {
    if (this.recorder && this.recorder.state !== "inactive") {
      try {
        this.recorder.onstop = null;
        this.recorder.ondataavailable = null;
        this.recorder.stop();
      } catch {}
    }
    this.chunks = [];
    this.release();
  }

  private release(): void {
    this.isReleased = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    try {
      this.sourceNode?.disconnect();
    } catch {}
    this.sourceNode = null;
    this.analyser = null;
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {}
      });
      this.stream = null;
    }
    this.recorder = null;
  }
}
