const SB = "https://REPLACE.supabase.co";
const KEY = "REPLACE_ANON_KEY";
const PWD = "REPLACE_VIEW_PWD";

function esc(s){ return String(s||"").replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]}); }

module.exports = async (req, res) => {
  if (req.query.p !== PWD) { res.status(403).send("403"); return; }

  var r = await fetch(SB + "/rest/v1/harvest?select=*&order=id.desc&limit=500", {
    headers: { "apikey": KEY, "Authorization": "Bearer " + KEY }
  });
  var rows = await r.json();

  var g = {};
  rows.forEach(function(x){ (g[x.ip] = g[x.ip] || []).push(x); });

  var h = '<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>log</title><style>body{background:#0d1117;color:#e6edf3;font-family:monospace;padding:14px;line-height:1.6}'
    + 'h2{font-size:16px;margin:18px 0 8px;color:#ff4d4f}'
    + '.r{border:1px solid #21262d;border-radius:8px;padding:10px;margin:8px 0;font-size:12px;word-break:break-all}'
    + '.k{color:#8b949e}.v{color:#3fb950}.tot{font-size:13px;color:#8b949e}</style></head><body>';

  h += '<div class="tot">共 ' + rows.length + ' 条 / ' + Object.keys(g).length + ' 个IP</div>';

  Object.keys(g).forEach(function(ip){
    h += '<h2>📍 ' + esc(ip) + '  (' + g[ip].length + ')</h2>';
    g[ip].forEach(function(x){
      h += '<div class="r"><span class="k">[' + esc(x.created_at || x.time || "") + ']</span> '
        + '<span class="v">' + esc(x.platform) + '</span><br>'
        + '<span class="k">cookie:</span> ' + esc(x.cookie || "(空)") + '<br>'
        + '<span class="k">url:</span> ' + esc(x.url) + '<br>'
        + '<span class="k">ua:</span> ' + esc(x.ua) + '</div>';
    });
  });

  h += '</body></html>';
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.status(200).send(h);
};
