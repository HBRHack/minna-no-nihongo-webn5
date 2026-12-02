#!/usr/bin/env python3
"""Server lokal zero-cache untuk Studio Minna no Nihongo II (Bab 26-50, Edisi 2).

Melayani folder `web/` pada satu port (default 8766 agar paralel dengan N5 8765).

Cara pakai:
    python3 serve.py            # http://localhost:8766
    python3 serve.py 9000       # port kustom
"""

from __future__ import annotations

import functools
import http.server
import socket
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent / "web"
DEFAULT_PORT = 8766


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    """SimpleHTTPRequestHandler + header anti-cache + MIME ESM/PWA yang aman."""

    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript; charset=utf-8",
        ".mjs": "text/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".webmanifest": "application/manifest+json; charset=utf-8",
        ".svg": "image/svg+xml",
    }

    def do_GET(self) -> None:
        if self.path == "/MOBILE" or self.path.startswith("/MOBILE/"):
            suffix = self.path[len("/MOBILE"):] or "/"
            self.send_response(301)
            self.send_header("Location", f"/mobile{suffix}")
            self.end_headers()
            return
        super().do_GET()

    def list_directory(self, path):  # noqa: ANN001 - signature mengikuti stdlib
        """Jangan pernah membuka listing folder (mis. /data/ atau /core/)."""
        self.send_error(404, "Halaman tidak ditemukan")
        return None

    def send_error(self, code, message=None, explain=None) -> None:  # noqa: ANN001
        """Ganti halaman error bawaan (khusus 404) dengan 404.html milik situs."""
        if code == 404:
            page = ROOT / "404.html"
            if page.is_file():
                try:
                    body = page.read_bytes()
                except OSError:
                    body = None
                if body is not None:
                    self.send_response(404)
                    self.send_header("Content-Type", "text/html; charset=utf-8")
                    self.send_header("Content-Length", str(len(body)))
                    self.end_headers()
                    if self.command != "HEAD":
                        self.wfile.write(body)
                    return
        super().send_error(code, message, explain)

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt: str, *args) -> None:
        sys.stderr.write("[n4-web] %s - %s\n" % (self.address_string(), fmt % args))


def _detect_lan_ip() -> str:
    """Deteksi IP LAN perangkat agar bisa dibuka dari HP satu Wi-Fi."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("8.8.8.8", 80))
            return s.getsockname()[0]
    except OSError:
        return socket.gethostname()


def main() -> int:
    port = DEFAULT_PORT
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print(f"Port tidak valid: {sys.argv[1]}", file=sys.stderr)
            return 2

    if not (ROOT / "index.html").is_file():
        print(f"Folder web tidak ditemukan atau tidak punya index.html: {ROOT}", file=sys.stderr)
        return 1

    handler = functools.partial(NoCacheHandler, directory=str(ROOT))

    try:
        server = http.server.ThreadingHTTPServer(("0.0.0.0", port), handler)
    except OSError as exc:
        print(
            f"Gagal membuka port {port}: {exc}\n"
            f"Kemungkinan port sudah dipakai. Matikan server lama lalu coba lagi.",
            file=sys.stderr,
        )
        return 1

    lan_ip = _detect_lan_ip()
    print(f"Server N4 aktif. Folder yang disajikan: {ROOT}")
    print(f"Buka di laptop : http://localhost:{port}/")
    print(f"Buka di HP/LAN : http://{lan_ip}:{port}/")
    print("Tekan Ctrl+C untuk berhenti.")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer N4 dihentikan.")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
