# Local preview server for the SSI Group static site (no Node/Python needed).
# Run:  powershell -ExecutionPolicy Bypass -File .\serve-local.ps1
# Then open http://localhost:8080/
param([int]$Port = 8080)

$root = $PSScriptRoot

Add-Type -TypeDefinition @"
using System;
using System.IO;
using System.Net;
using System.Text;
using System.Threading.Tasks;
using System.Collections.Generic;

public class StaticServer
{
    private readonly HttpListener listener = new HttpListener();
    private readonly string root;
    private static readonly Dictionary<string, string> Mime = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
    {
        {".html","text/html; charset=utf-8"}, {".css","text/css; charset=utf-8"},
        {".js","application/javascript; charset=utf-8"}, {".jpg","image/jpeg"}, {".jpeg","image/jpeg"},
        {".png","image/png"}, {".gif","image/gif"}, {".svg","image/svg+xml"}, {".woff2","font/woff2"},
        {".pdf","application/pdf"}, {".ico","image/x-icon"}, {".json","application/json"}
    };

    public StaticServer(string root, int port)
    {
        this.root = root;
        listener.Prefixes.Add("http://localhost:" + port + "/");
    }

    public void Run()
    {
        listener.Start();
        while (listener.IsListening)
        {
            HttpListenerContext ctx;
            try { ctx = listener.GetContext(); } catch { break; }
            Task.Run(() => Handle(ctx));
        }
    }

    private void Handle(HttpListenerContext ctx)
    {
        try
        {
            string reqPath = Uri.UnescapeDataString(ctx.Request.Url.AbsolutePath);
            // Historical slug spells "Cruz" as "Cluz" — that slug is canonical.
            if (reqPath.TrimEnd('/') == "/live-sales-map-ponta-de-cruz")
            {
                ctx.Response.StatusCode = 301;
                ctx.Response.RedirectLocation = "/live-sales-map-ponta-de-cluz";
                ctx.Response.Close();
                return;
            }
            string rel = reqPath.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
            string local = Path.Combine(root, rel);
            if (Directory.Exists(local) || reqPath.EndsWith("/")) local = Path.Combine(local, "index.html");
            if (!File.Exists(local) && File.Exists(local + Path.DirectorySeparatorChar + "index.html"))
                local = local + Path.DirectorySeparatorChar + "index.html";
            if (!File.Exists(local) && File.Exists(Path.Combine(local, "index.html")))
                local = Path.Combine(local, "index.html");

            if (File.Exists(local))
            {
                byte[] bytes = File.ReadAllBytes(local);
                string ext = Path.GetExtension(local);
                string mime;
                ctx.Response.ContentType = Mime.TryGetValue(ext, out mime) ? mime : "application/octet-stream";
                ctx.Response.ContentLength64 = bytes.Length;
                ctx.Response.OutputStream.Write(bytes, 0, bytes.Length);
            }
            else
            {
                ctx.Response.StatusCode = 404;
                byte[] msg = Encoding.UTF8.GetBytes("404 - not found: " + reqPath);
                ctx.Response.OutputStream.Write(msg, 0, msg.Length);
            }
        }
        catch { /* client went away — ignore */ }
        finally
        {
            try { ctx.Response.Close(); } catch { }
        }
    }
}
"@

Write-Host "Serving $root at http://localhost:$Port/  (Ctrl+C to stop)"
$server = New-Object StaticServer($root, $Port)
$server.Run()
