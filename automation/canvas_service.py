"""Run the existing canvas operations behind the Next.js server on Azure."""
from contextlib import closing
import hmac
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from threading import Thread
from question_canvas import DB, connect, dispatch

TOKEN=os.environ["CANVAS_SERVICE_TOKEN"]

def run(operation,data):
    with closing(connect(DB)) as db:
        return dispatch(db,operation,data)

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200 if self.path=="/health" else 404)
        self.end_headers()

    def do_POST(self):
        if not hmac.compare_digest(self.headers.get("Authorization",""),"Bearer "+TOKEN):
            return self.send_error(403)
        operation=self.path.removeprefix("/")
        if operation not in {"list","read","thread","chat","enhance","submit","animate","logo"}:
            return self.send_error(404)
        try:
            length=int(self.headers.get("Content-Length","0"))
            if not 0<length<=32768:return self.send_error(413)
            data=json.loads(self.rfile.read(length))
            result=run(operation,data)
            job=result.pop("job",None)
            if job:
                Thread(target=run,args=("generate",dict(owner=data["owner"],id=result["id"],job=job,session=data.get("session",""))),daemon=True).start()
            body=json.dumps(result).encode()
        except Exception as error:
            print("Canvas operation failed:",operation,type(error).__name__,flush=True)
            return self.send_error(503)
        self.send_response(200)
        self.send_header("Content-Type","application/json")
        self.send_header("Content-Length",str(len(body)))
        self.end_headers()
        self.wfile.write(body)

if __name__=="__main__":
    ThreadingHTTPServer(("0.0.0.0",8000),Handler).serve_forever()
