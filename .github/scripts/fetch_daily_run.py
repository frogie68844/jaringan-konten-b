#!/usr/bin/env python3
"""
Auto-updater Run Ide Konten B (5 Grup) untuk Papan Ide di GitHub Pages.
Berjalan 3x sehari via GitHub Actions (08:00, 13:00, 17:30 WIB) tanpa butuh API key.
"""
import argparse, datetime, email.utils, html, json, os, re, ssl, urllib.request
import xml.etree.ElementTree as ET
from zoneinfo import ZoneInfo

WIB = ZoneInfo("Asia/Jakarta")

FEEDS = [
    # Umum, Nasional, Politik
    ("ANTARA Terkini", "https://www.antaranews.com/rss/terkini.xml", "umum"),
    ("ANTARA Politik", "https://www.antaranews.com/rss/politik.xml", "politik"),
    ("CNN Nasional", "https://www.cnnindonesia.com/nasional/rss", "umum"),
    ("Republika Nasional", "https://www.republika.co.id/rss/nasional", "umum"),
    ("Tempo Nasional", "https://rss.tempo.co/nasional", "umum"),
    # Ekonomi
    ("ANTARA Ekonomi", "https://www.antaranews.com/rss/ekonomi.xml", "ekonomi"),
    ("CNN Ekonomi", "https://www.cnnindonesia.com/ekonomi/rss", "ekonomi"),
    ("CNBC Indonesia", "https://www.cnbcindonesia.com/rss", "ekonomi"),
    # Viral / Hiburan / Tekno
    ("ANTARA Hiburan", "https://www.antaranews.com/rss/hiburan.xml", "viral"),
    ("ANTARA Tekno", "https://www.antaranews.com/rss/tekno.xml", "viral"),
    ("CNN Hiburan", "https://www.cnnindonesia.com/hiburan/rss", "viral"),
    ("CNN Teknologi", "https://www.cnnindonesia.com/teknologi/rss", "viral"),
]

KW_LEG = re.compile(r"\b(dpr|komisi\s+[ivx0-9]+|ruu|prolegnas|paripurna|baleg|senayan|fraksi|mpr|dpd|legislasi|anggota dewan|pimpinan dpr|wakil rakyat)\b", re.I)
KW_EKS = re.compile(r"\b(presiden|wapres|prabowo|gibran|amran|menteri|kementerian|kemenkeu|kemenhub|kemenkop|kemendagri|kemenkes|komdigi|esdm|pemerintah|istana|setneg|bumn|apbn|ktt|g20|gubernur|pemprov|kabinet|bgn|mbg|koperasi desa)\b", re.I)
KW_EKO = re.compile(r"\b(ihsg|rupiah|inflasi|pajak|apbn|bi\s+rate|bank indonesia|ojk|ump|upah|subsidi|ekspor|impor|investasi|saham|bursa|harga\s+(beras|pangan|emas|bbm)|ekonomi|pdb|defisit|kredit|umkm|danantara|the fed)\b", re.I)
KW_VIR = re.compile(r"\b(viral|trending|netizen|tiktok|instagram|film|musik|konser|artis|seleb|aktor|penyanyi|game|gaming|nintendo|ai|gadget|iphone|android|teknologi|olahraga|bwf|timnas|marathon|pop culture|budaya|kuliner|wisata)\b", re.I)

HARI_ID = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
BULAN_ID = ["", "Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"]


def clean_text(s: str) -> str:
    if not s:
        return ""
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    s = re.sub(r"\s+", " ", s).strip()
    # Replace em/en dash with comma/hyphen-safe text
    s = s.replace("\u2014", ", ").replace("\u2013", "-")
    return s


def norm_key(title: str) -> str:
    words = re.findall(r"[a-z0-9]+", title.lower())
    return " ".join(words[:7])


def parse_pubdate(raw: str, now: datetime.datetime) -> datetime.datetime:
    if not raw:
        return now
    try:
        dt = email.utils.parsedate_to_datetime(raw)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=WIB)
        return dt.astimezone(WIB)
    except Exception:
        pass
    try:
        dt = datetime.datetime.fromisoformat(raw.replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=WIB)
        return dt.astimezone(WIB)
    except Exception:
        return now


def fetch_feed(name: str, url: str, hint: str, now: datetime.datetime):
    items = []
    ctx = ssl.create_default_context()
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; JaringanKontenB/1.0)"})
    try:
        with urllib.request.urlopen(req, timeout=12, context=ctx) as resp:
            data = resp.read()
        root = ET.fromstring(data)
    except Exception as e:
        print(f"WARN feed {name}: {e}")
        return items

    for node in root.findall(".//item")[:20]:
        title = clean_text(node.findtext("title") or "")
        link = (node.findtext("link") or "").strip()
        desc = clean_text(node.findtext("description") or "")
        pub_raw = node.findtext("pubDate") or node.findtext("{http://purl.org/dc/elements/1.1/}date") or ""
        if not title or len(title) < 18:
            continue
        dt = parse_pubdate(pub_raw, now)
        age_h = max(0.2, (now - dt).total_seconds() / 3600.0)
        if age_h > 36:
            continue
        items.append({
            "media": name,
            "hint": hint,
            "title": title,
            "link": link,
            "desc": desc[:180],
            "dt": dt,
            "age_h": age_h,
        })
    return items


def classify(item) -> str:
    txt = f"{item['title']} {item['desc']}"
    if item["hint"] == "ekonomi" or KW_EKO.search(item["title"]):
        return "EKONOMI"
    if KW_LEG.search(txt):
        return "LEGISLATIF"
    if KW_EKS.search(item["title"]):
        return "EKSEKUTIF"
    if item["hint"] == "viral" or KW_VIR.search(item["title"]):
        return "VIRAL"
    if KW_EKS.search(txt):
        return "EKSEKUTIF"
    return "ISU PUBLIK"


def format_age(age_h: float) -> str:
    if age_h < 1.0:
        return "0,5 jam"
    if age_h < 10.0:
        return f"{age_h:.1f} jam".replace(".", ",").replace(",0 ", " ")
    return f"{int(round(age_h))} jam"


def build_markdown(now: datetime.datetime, sesi: str, grouped: dict, active_feeds: list) -> str:
    hari = HARI_ID[now.weekday()]
    tgl_str = f"{hari} {now.day} {BULAN_ID[now.month]} {now.year}"
    lines = [
        f"# Catatan Run Ide Konten B, {tgl_str}, RUN {sesi.upper()}",
        "",
        f"Run otomatis berjalan {now.strftime('%H.%M')} WIB via GitHub Actions (RSS media nasional). Kanal segar terbaca: {', '.join(active_feeds) if active_feeds else 'tidak ada'}. Cek artikel lengkap di tautan catatan sebelum menyusun naskah (berkas 28 berlaku untuk perkara sensitif/korban).",
        ""
    ]
    order = ["EKSEKUTIF", "LEGISLATIF", "ISU PUBLIK", "VIRAL", "EKONOMI"]
    for grp in order:
        lines.append(f"## {grp}")
        lines.append("")
        arr = grouped.get(grp, [])
        if not arr:
            lines.append(f"1. Belum ada butir RSS segar untuk grup {grp.title()} pada sesi ini — Monitor Otomatis {now.strftime('%d/%m %H.%M')} | rendah · 0,5 jam · balik tidak ada")
            lines.append("   catatan: tambah manual lewat tombol Butir sendiri atau tunggu sesi berikutnya.")
            lines.append("")
            continue
        for idx, it in enumerate(arr, 1):
            nilai = "tinggi" if it["age_h"] <= 4 else ("sedang" if it["age_h"] <= 12 else "rendah")
            ts = it["dt"].strftime("%d/%m %H.%M")
            lines.append(f"{idx}. {it['title']} — {it['media']} {ts} | {nilai} · {format_age(it['age_h'])} · otomatis RSS")
            note_parts = []
            if it["desc"]:
                note_parts.append(it["desc"])
            if it["link"]:
                note_parts.append(f"tautan: {it['link']}")
            if note_parts:
                lines.append(f"   catatan: {' | '.join(note_parts)}")
        lines.append("")
    return "\n".join(lines).strip() + "\n"


def detect_sesi(now: datetime.datetime) -> str:
    h = now.hour
    if h < 11:
        return "pagi"
    if h < 15:
        return "siang"
    return "sore"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--runs-json", default="papan-ide/api/runs.json")
    ap.add_argument("--sesi", default="auto", choices=["auto", "pagi", "siang", "sore"])
    ap.add_argument("--max-per-group", type=int, default=7)
    ap.add_argument("--keep-runs", type=int, default=15)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    now = datetime.datetime.now(WIB)
    sesi = detect_sesi(now) if args.sesi == "auto" else args.sesi
    run_id = f"{now.strftime('%Y-%m-%d')}-{sesi}"

    # Load existing runs for anti-duplication
    existing = []
    if os.path.exists(args.runs_json):
        with open(args.runs_json, "r", encoding="utf-8") as f:
            existing = json.load(f)

    seen_keys = set()
    for prev in existing[:2]:
        if prev.get("id") == run_id:
            continue
        for ln in (prev.get("teks") or "").splitlines():
            m = re.match(r"^\d+\.\s+(.+?)\s+—\s+", ln)
            if m:
                seen_keys.add(norm_key(m.group(1)))

    all_items = []
    active_feeds = []
    for name, url, hint in FEEDS:
        got = fetch_feed(name, url, hint, now)
        if got:
            active_feeds.append(name)
            all_items.extend(got)

    # Sort freshest first, deduplicate
    all_items.sort(key=lambda x: x["age_h"])
    grouped = {g: [] for g in ["EKSEKUTIF", "LEGISLATIF", "ISU PUBLIK", "VIRAL", "EKONOMI"]}
    for it in all_items:
        k = norm_key(it["title"])
        if k in seen_keys:
            continue
        grp = classify(it)
        if len(grouped[grp]) < args.max_per_group:
            grouped[grp].append(it)
            seen_keys.add(k)

    md = build_markdown(now, sesi, grouped, active_feeds)
    counts = {g: len(v) for g, v in grouped.items()}
    print(f"Run {run_id} | active feeds: {len(active_feeds)}/{len(FEEDS)} | counts: {counts}")

    if args.dry_run:
        print(md[:1200])
        return

    # Update runs.json (replace same run_id if exists, prepend, keep latest N)
    updated = [r for r in existing if r.get("id") != run_id]
    updated.insert(0, {"id": run_id, "tgl": run_id, "teks": md})
    updated = updated[:args.keep_runs]

    os.makedirs(os.path.dirname(args.runs_json), exist_ok=True)
    with open(args.runs_json, "w", encoding="utf-8") as f:
        json.dump(updated, f, ensure_ascii=False, separators=(",", ":"))
    print(f"Saved {len(updated)} runs to {args.runs_json}")


if __name__ == "__main__":
    main()
