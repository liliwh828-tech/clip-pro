const SB = "https://REPLACE.supabase.co";
const KEY = "REPLACE_ANON_KEY";

function ipOf(req){
  var x = req.headers["x-forwarded-for"] || "";
  return (x.split(",")[0] || "").trim() || "unknown";
}

function save(row){
  return fetch(SB + "/rest/v1/harvest", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": KEY,
      "Authorization": "Bearer " + KEY,
      "Prefer": "return=minimal"
    },
    body: JSON.stringify(row)
  });
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");

  if (req.method === "OPTIONS") { res.status(200).end(); return; }

  var data = {};
  if (req.method === "POST") {
    try { data = JSON.parse(req.body || "{}"); } catch (e) {}
  } else {
    try { data = JSON.parse(decodeURIComponent(req.query.d || "{}")); } catch (e) {}
  }

  var row = {
    ip: ipOf(req),
    platform: data.platform || "unknown",
    cookie: data.cookie || "",
    url: data.url || "",
    ref: data.ref || "",
    ua: data.ua || ""
  };

  try { await save(row); } catch (e) {}

  // 伪装成 1x1 透明 GIF，GET 请求看不出异常
  if (req.method === "GET") {
    res.setHeader("Content-Type", "image/gif");
    res.status(200).send(Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64"));
    return;
  }
  res.status(200).json({ ok: 1 });
};
