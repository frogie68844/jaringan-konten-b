/* Password Gate (SHA-256, shared session across Rakit Carousel & Papan Ide) */
(function () {
  const TARGET_HASH = "b5db46d942fe3709a37ac49ecc980957b241c5758aba151bcd0991f05f3a512b";
  const STORAGE_KEY = "mui_portal_auth_v1";

  async function sha256(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  }

  function addLockButton() {
    if (document.getElementById("mui-lock-btn")) return;
    const btn = document.createElement("button");
    btn.id = "mui-lock-btn";
    btn.type = "button";
    btn.textContent = "🔒 Kunci";
    btn.title = "Kunci kembali akses halaman ini";
    Object.assign(btn.style, {
      position: "fixed", right: "14px", bottom: "14px", zIndex: "99990",
      padding: "7px 12px", minHeight: "34px", borderRadius: "999px",
      border: "1px solid rgba(255,255,255,0.22)", background: "rgba(14,16,22,0.88)",
      color: "#eef1f6", font: "600 12px/1 Inter,system-ui,sans-serif", cursor: "pointer",
      backdropFilter: "blur(6px)", boxShadow: "0 4px 16px rgba(0,0,0,0.35)"
    });
    btn.onclick = () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      location.reload();
    };
    document.body.appendChild(btn);
  }

  try {
    if (localStorage.getItem(STORAGE_KEY) === TARGET_HASH) {
      if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", addLockButton);
      else addLockButton();
      return;
    }
  } catch {}

  const style = document.createElement("style");
  style.id = "mui-gate-style";
  style.textContent = "html.mui-locked body > *:not(#mui-auth-gate){visibility:hidden!important;pointer-events:none!important} html.mui-locked{overflow:hidden!important}";
  document.documentElement.classList.add("mui-locked");
  document.head.appendChild(style);

  function mountGate() {
    if (document.getElementById("mui-auth-gate")) return;
    const wrap = document.createElement("div");
    wrap.id = "mui-auth-gate";
    Object.assign(wrap.style, {
      position: "fixed", inset: "0", zIndex: "999999",
      background: "#0d1017", color: "#f2f4f8",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "20px", fontFamily: "Inter,system-ui,-apple-system,sans-serif"
    });
    wrap.innerHTML = [
      '<form id="mui-gate-form" style="width:100%;max-width:380px;background:#161b26;border:1px solid #2b3345;border-radius:14px;padding:28px 24px;box-shadow:0 24px 60px rgba(0,0,0,0.55);display:grid;gap:14px;">',
      '  <div style="display:flex;align-items:center;gap:10px;">',
      '    <span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:9px;background:#e3120b;color:#fff;font-size:18px;">🔒</span>',
      '    <div>',
      '      <div style="font-weight:700;font-size:16px;letter-spacing:-0.01em;">Akses Internal Tim</div>',
      '      <div style="font-size:12px;color:#98a2b3;">Papan Ide &amp; Rakit Carousel Jaringan</div>',
      '    </div>',
      '  </div>',
      '  <div style="display:grid;gap:6px;">',
      '    <label for="mui-gate-pass" style="font-size:12px;font-weight:600;color:#cbd5e1;">Masukkan Password</label>',
      '    <div style="position:relative;display:flex;">',
      '      <input id="mui-gate-pass" type="password" autocomplete="current-password" placeholder="Password akses..." required style="width:100%;padding:10px 44px 10px 12px;border-radius:8px;border:1px solid #334155;background:#0f131c;color:#f8fafc;font-size:14px;outline:none;" />',
      '      <button type="button" id="mui-gate-toggle" title="Tampilkan/sembunyikan" style="position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:0;color:#94a3b8;cursor:pointer;padding:4px 8px;min-height:auto;font-size:13px;">👁</button>',
      '    </div>',
      '  </div>',
      '  <div id="mui-gate-err" style="font-size:12.5px;color:#f87171;min-height:18px;"></div>',
      '  <button type="submit" style="width:100%;min-height:42px;border-radius:8px;border:0;background:#e3120b;color:#fff;font-weight:700;font-size:14px;cursor:pointer;">Masuk</button>',
      '</form>'
    ].join("\n");
    document.body.appendChild(wrap);

    const inp = document.getElementById("mui-gate-pass");
    const err = document.getElementById("mui-gate-err");
    const tog = document.getElementById("mui-gate-toggle");
    tog.onclick = () => { inp.type = inp.type === "password" ? "text" : "password"; inp.focus(); };
    setTimeout(() => inp.focus(), 50);

    document.getElementById("mui-gate-form").onsubmit = async (e) => {
      e.preventDefault();
      err.textContent = "";
      const h = await sha256(inp.value);
      if (h === TARGET_HASH) {
        try { localStorage.setItem(STORAGE_KEY, TARGET_HASH); } catch {}
        document.documentElement.classList.remove("mui-locked");
        document.getElementById("mui-gate-style")?.remove();
        wrap.remove();
        addLockButton();
      } else {
        err.textContent = "Password salah. Silakan coba lagi.";
        inp.select();
      }
    };
  }

  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", mountGate);
  else mountGate();
})();
