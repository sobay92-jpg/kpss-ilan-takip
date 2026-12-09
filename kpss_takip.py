import json
import os
import re
import sys
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import requests
from bs4 import BeautifulSoup

STATE_FILE = Path(__file__).parent / "seen_ilanlar.json"

KAMUILAN_URL = "https://kamuilan.sbb.gov.tr/"
KARİYER_RSS_URL = "https://kariyerkapisi.gov.tr/RSS/RssLinkiAl"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    )
}

# Akademik, işçi veya tamamen alakasız ilanları eleme anahtar kelimeleri
EXCLUDE_TITLE_KEYWORDS = [
    "ÖĞRETİM ÜYESİ",
    "ÖĞRETİM ELEMANI",
    "ARAŞTIRMA GÖREVLİSİ",
    "ÖĞRETİM GÖREVLİSİ",
    "DOKTOR ÖĞRETİM",
    "PROFESÖR",
    "DOÇENT",
    "SÜREKLİ İŞÇİ",
    "GEÇİCİ İŞÇİ",
    "ENGELLİ İŞÇİ",
    "ESKİ HÜKÜMLÜ",
    "İPTAL İLANI",
    "İLAN İPTALİ",
    "DÜZELTME İLANI",
    "PİLOT",
    "RESTORATÖR",
]

# Kriterlere doğrudan uyan güçlü anahtar kelimeler
HIGH_MATCH_KEYWORDS = [
    "ilköğretim matematik",
    "matematik öğretmenliği",
    "herhangi bir lisans",
    "4001",
    "veri hazırlama",
    "vhki",
    "bilgisayar işletmeni",
    "bilgisayar sertifikası",
    "bilgisayar dersi",
    "6225",
    "eğitim fakültesi",
]

# Lisans mezununun başvurabileceği genel kamu alımı başlıkları
GENERAL_MATCH_TITLE_KEYWORDS = [
    "MEMUR",
    "SÖZLEŞMELİ PERSONEL",
    "BÜRO PERSONELİ",
    "ZABITA",
    "İTFAİYE",
    "VERİ HAZIRLAMA",
    "VHKİ",
    "BİLGİSAYAR İŞLETMENİ",
    "UZMAN YARDIMCISI",
    "ALAN UZMANI",
    "KPSS",
]


def load_state() -> Dict[str, dict]:
    if STATE_FILE.exists():
        try:
            return json.loads(STATE_FILE.read_text(encoding="utf-8"))
        except Exception:
            return {}
    return {}


def save_state(state: Dict[str, dict]) -> None:
    STATE_FILE.write_text(
        json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def normalize(text: str) -> str:
    return re.sub(r"\s+", " ", text or "").strip()


def is_excluded_title(title: str) -> bool:
    upper = title.upper()
    return any(kw in upper for kw in EXCLUDE_TITLE_KEYWORDS)


def is_general_candidate(title: str) -> bool:
    upper = title.upper()
    return any(kw in upper for kw in GENERAL_MATCH_TITLE_KEYWORDS)


def fetch_kamuilan() -> List[dict]:
    items: List[dict] = []
    try:
        resp = requests.get(KAMUILAN_URL, headers=HEADERS, timeout=25)
        resp.raise_for_status()
    except Exception as exc:
        print(f"[WARN] kamuilan.sbb.gov.tr erişim hatası: {exc}", file=sys.stderr)
        return items

    soup = BeautifulSoup(resp.text, "html.parser")
    seen_ids = set()

    for a in soup.find_all("a", href=True):
        href = a["href"]
        if "IlanDetay" not in href and "ilanDetay" not in href:
            continue

        text = normalize(a.get_text(" ", strip=True))
        if not text or len(text) < 8:
            continue

        full_url = (
            href if href.startswith("http") else f"https://kamuilan.sbb.gov.tr/{href.lstrip('/')}"
        )
        item_id = f"sbb:{full_url}"
        if item_id in seen_ids:
            continue
        seen_ids.add(item_id)

        items.append(
            {
                "id": item_id,
                "source": "kamuilan.sbb.gov.tr",
                "title": text,
                "url": full_url,
            }
        )

    return items


def fetch_kamuilan_detail_text(url: str) -> str:
    try:
        resp = requests.get(url, headers=HEADERS, timeout=20)
        resp.raise_for_status()
        soup = BeautifulSoup(resp.text, "html.parser")
        return normalize(soup.get_text(" ", strip=True)).lower()
    except Exception:
        return ""


def fetch_kariyer_kapisi_rss() -> List[dict]:
    items: List[dict] = []
    try:
        resp = requests.get(KARİYER_RSS_URL, headers=HEADERS, timeout=25)
        resp.raise_for_status()
    except Exception as exc:
        print(f"[WARN] kariyerkapisi.gov.tr RSS erişim hatası: {exc}", file=sys.stderr)
        return items

    try:
        root = ET.fromstring(resp.content)
    except ET.ParseError as exc:
        print(f"[WARN] RSS XML parse hatası: {exc}", file=sys.stderr)
        return items

    for item in root.findall(".//item"):
        title = normalize(item.findtext("title") or "")
        link = normalize(item.findtext("link") or "")
        category = normalize(item.findtext("category") or "")
        pub_date = normalize(item.findtext("pubDate") or "")
        if not title or not link:
            continue

        items.append(
            {
                "id": f"kk:{link}",
                "source": "kariyerkapisi.gov.tr",
                "title": f"[{category}] {title}" if category else title,
                "url": link,
                "pub_date": pub_date,
            }
        )

    return items


def classify_item(item: dict) -> Optional[Tuple[str, str]]:
    """
    Returns (badge, reason) if the announcement should be notified, or None to skip.
    """
    title = item["title"]
    if is_excluded_title(title):
        return None

    title_lower = title.lower()
    for kw in HIGH_MATCH_KEYWORDS:
        if kw in title_lower:
            return ("✅ Yüksek Uyum", f"Başlıkta '{kw}' eşleşmesi")

    if item["source"] == "kamuilan.sbb.gov.tr" and is_general_candidate(title):
        detail_text = fetch_kamuilan_detail_text(item["url"])
        if detail_text:
            matched = [kw for kw in HIGH_MATCH_KEYWORDS if kw in detail_text]
            if matched:
                return (
                    "✅ Yüksek Uyum",
                    f"İlan detayında eşleşme: {', '.join(matched[:3])}",
                )
            # Eğer sadece KPSS P94 (lise) veya P93 (önlisans) ise ve P3 yoksa ele
            has_p3 = "kpssp3" in detail_text or "p3" in detail_text or "lisans" in detail_text
            if not has_p3:
                return None

    if is_general_candidate(title):
        return ("🔍 Yeni KPSS/Kamu İlanı", "Lisans / genel kadro kontrolü önerilir")

    return None


def send_telegram(message: str) -> None:
    token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    chat_id = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if not token or not chat_id:
        print("[INFO] TELEGRAM_BOT_TOKEN veya TELEGRAM_CHAT_ID tanımlı değil; mesaj konsola yazılıyor.")
        print(message)
        return

    url = f"https://api.telegram.org/bot{token}/sendMessage"
    chunks = [message[i : i + 3900] for i in range(0, len(message), 3900)]
    for chunk in chunks:
        resp = requests.post(
            url,
            json={
                "chat_id": chat_id,
                "text": chunk,
                "parse_mode": "HTML",
                "disable_web_page_preview": True,
            },
            timeout=20,
        )
        resp.raise_for_status()


def main() -> int:
    state = load_state()
    all_items = fetch_kamuilan() + fetch_kariyer_kapisi_rss()

    new_notifications: List[Tuple[dict, str, str]] = []
    now_iso = datetime.now(timezone.utc).isoformat()

    for item in all_items:
        item_id = item["id"]
        if item_id in state:
            continue

        state[item_id] = {
            "title": item["title"],
            "source": item["source"],
            "first_seen": now_iso,
        }

        result = classify_item(item)
        if result is not None:
            badge, reason = result
            new_notifications.append((item, badge, reason))

    save_state(state)

    if not new_notifications:
        print("[INFO] Yeni uygun ilan bulunmadı.")
        return 0

    lines = [
        "📢 <b>Yeni KPSS / Kamu Personel İlanları</b>",
        "<i>Kriter: İlköğretim Matematik Öğretmenliği (P3) + Bilgisayar Dersi</i>\n",
    ]
    for item, badge, reason in new_notifications:
        safe_title = (
            item["title"]
            .replace("&", "&amp;")
            .replace("<", "&lt;")
            .replace(">", "&gt;")
        )
        lines.append(
            f"{badge}\n"
            f"<b>{safe_title}</b>\n"
            f"Kaynak: {item['source']} ({reason})\n"
            f"🔗 <a href=\"{item['url']}\">İlanı Aç</a>\n"
        )

    send_telegram("\n".join(lines))
    print(f"[INFO] {len(new_notifications)} yeni ilan Telegram'a gönderildi.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
