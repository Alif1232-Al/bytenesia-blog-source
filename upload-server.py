import http.server
import cgi
import os

os.chdir('/tmp')

class UploadHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        content_type = self.headers.get('Content-Type', '')
        if 'multipart/form-data' in content_type:
            form = cgi.FieldStorage(
                fp=self.rfile,
                headers=self.headers,
                environ={
                    'REQUEST_METHOD': 'POST',
                    'CONTENT_TYPE': content_type,
                }
            )
            file_field = form['file']
            if file_field.filename:
                with open('/tmp/' + file_field.filename, 'wb') as f:
                    f.write(file_field.file.read())
                self.send_response(200)
                self.send_header('Content-Type', 'text/plain')
                self.end_headers()
                self.wfile.write(b'Upload successful')
                return
        self.send_response(400)
        self.end_headers()
        self.wfile.write(b'Upload failed')

httpd = http.server.HTTPServer(('0.0.0.0', 8888), UploadHandler)
print('Upload server on :8888')
httpd.serve_forever()
