import os
import sys
import re
import mimetypes
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import unquote, urlparse

DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class RangeHTTPRequestHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def translate_path(self, path):
        parsed = urlparse(path)
        path = parsed.path
        path = unquote(path)
        clean_path = path.lstrip('/')
        full_path = os.path.normpath(os.path.join(DIRECTORY, clean_path))
        if not full_path.startswith(DIRECTORY):
            return None
        if os.path.isdir(full_path):
            index_path = os.path.join(full_path, "index.html")
            if os.path.exists(index_path):
                return index_path
        return full_path

    def do_HEAD(self):
        self.handle_request(send_body=False)

    def do_GET(self):
        self.handle_request(send_body=True)

    def handle_request(self, send_body=True):
        filepath = self.translate_path(self.path)
        if not filepath or not os.path.isfile(filepath):
            self.send_error(404, "File Not Found")
            return

        try:
            filesize = os.path.getsize(filepath)
        except OSError:
            self.send_error(404, "File Not Accessible")
            return

        mime_type, _ = mimetypes.guess_type(filepath)
        if not mime_type:
            if filepath.endswith('.mp3'):
                mime_type = 'audio/mpeg'
            elif filepath.endswith('.webp'):
                mime_type = 'image/webp'
            elif filepath.endswith('.js'):
                mime_type = 'application/javascript'
            elif filepath.endswith('.css'):
                mime_type = 'text/css'
            elif filepath.endswith('.html'):
                mime_type = 'text/html'
            else:
                mime_type = 'application/octet-stream'

        range_header = self.headers.get("Range")
        if range_header:
            range_match = re.match(r"^bytes=(\d*)-(\d*)$", range_header.strip())
            if range_match:
                start_str, end_str = range_match.groups()
                if start_str and end_str:
                    start = int(start_str)
                    end = int(end_str)
                elif start_str:
                    start = int(start_str)
                    end = filesize - 1
                elif end_str:
                    length = int(end_str)
                    start = max(0, filesize - length)
                    end = filesize - 1
                else:
                    start = 0
                    end = filesize - 1

                if start > end or start >= filesize:
                    self.send_response(416, "Requested Range Not Satisfiable")
                    self.send_header("Content-Range", f"bytes */{filesize}")
                    self.end_headers()
                    return

                end = min(end, filesize - 1)
                content_length = end - start + 1

                self.send_response(206, "Partial Content")
                self.send_header("Content-Type", mime_type)
                self.send_header("Content-Range", f"bytes {start}-{end}/{filesize}")
                self.send_header("Content-Length", str(content_length))
                self.send_header("Accept-Ranges", "bytes")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Cache-Control", "no-cache")
                self.end_headers()

                if send_body:
                    try:
                        with open(filepath, "rb") as f:
                            f.seek(start)
                            remaining = content_length
                            chunk_size = 64 * 1024
                            while remaining > 0:
                                read_bytes = min(remaining, chunk_size)
                                data = f.read(read_bytes)
                                if not data:
                                    break
                                self.wfile.write(data)
                                remaining -= len(data)
                    except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
                        pass
                return

        # Full content response (200 OK)
        self.send_response(200, "OK")
        self.send_header("Content-Type", mime_type)
        self.send_header("Content-Length", str(filesize))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()

        if send_body:
            try:
                with open(filepath, "rb") as f:
                    chunk_size = 64 * 1024
                    while True:
                        data = f.read(chunk_size)
                        if not data:
                            break
                        self.wfile.write(data)
            except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
                pass

    def log_message(self, format, *args):
        sys.stderr.write(f"[{self.log_date_time_string()}] {format % args}\n")

def run(port=8080):
    server_address = ('', port)
    httpd = ThreadingHTTPServer(server_address, RangeHTTPRequestHandler)
    print(f"Sukoon Dev Server with HTTP Byte-Range support running on port {port}...", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()

if __name__ == '__main__':
    port = 8080
    if len(sys.argv) > 1:
        port = int(sys.argv[1])
    run(port)
