#!/usr/bin/env python3
"""Serve the sushi card page locally and open it in the browser.

Usage:
    python3 serve.py            # http://localhost:8000
    python3 serve.py 9000       # custom port
    python3 serve.py --no-open  # don't launch a browser
"""
import functools
import http.server
import socketserver
import sys
import threading
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def main():
    args = sys.argv[1:]
    open_browser = "--no-open" not in args
    ports = [a for a in args if a.isdigit()]
    port = int(ports[0]) if ports else 8000

    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("127.0.0.1", port), handler) as httpd:
        url = f"http://localhost:{port}/"
        print(f"Serving {ROOT} at {url}  (Ctrl+C to stop)")
        if open_browser:
            threading.Timer(0.5, webbrowser.open, args=(url,)).start()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")


if __name__ == "__main__":
    main()
