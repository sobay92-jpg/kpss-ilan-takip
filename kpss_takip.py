import html
import json
import os
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import requests
from bs4 import BeautifulSoup

STATE_FILE = Path(__file__).parent / "seen_ilanlar.json"

KAMUILAN_URL = "https://kamuilan.sbb.gov.tr/"
KARIYER_RSS_URL = "https://kariyerkapisi.gov.tr/RSS/RssLinkiAl"
MEMURLAR_ILAN_URL = "https://ilan.memurlar.net/"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7",
}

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

HIGH_MATCH_KEYWORDS = [
    "herhangi bir lisans",
    "4001",
    "3001",
    "2001",
    "veri hazırlama",
    "vhki",
    "bilgisayar işletmeni",
    "bilgisayar sertifikası",
    "bilgisayar dersi",
    "6225",
    "eğitim fakültesi",
]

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
    "8 PERSONEL ALIMI",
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
    return re.sub(r"\s+", " ", html.unescape(text or "")).strip()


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
            href
            if href.startswith("http")
            else f"https://kamuilan.sbb.gov.tr/{href.lstrip('/')}"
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


def fetch_memurlar_ilan() -> List[dict]:
    """Fallback & mirror for kamuilan.sbb.gov.tr when SBB blocks cloud IPs."""
    items: List[dict] = []
    try:
        resp = requests.get(MEMURLAR_ILAN_URL, headers=HEADERS, timeout=25)
        resp.raise_for_status()
    except Exception as exc:
        print(f"[WARN] ilan.memurlar.net erişim hatası: {exc}", file=sys.stderr)
        return items

    soup = BeautifulSoup(resp.text, "html.parser")
    seen_ids = set()

    for a in soup.find_all("a", href=True):
        href = a["href"]
        if "/ilan/" not in href:
            continue
        text = normalize(a.get_text(" ", strip=True))
        if not text or len(text) < 10:
            continue

        full_url = (
            href if href.startswith("http") else f"https://ilan.memurlar.net{href}"
        )
        item_id = f"mn:{full_url}"
        if item_id in seen_ids:
            continue
        seen_ids.add(item_id)

        items.append(
            {
                "id": item_id,
                "source": "ilan.memurlar.net",
                "title": text,
                "url": full_url,
            }
        )

    return items


def fetch_detail_text(url: str) -> str:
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
        resp = requests.get(KARIYER_RSS_URL, headers=HEADERS, timeout=25)
        resp.raise_for_status()
    except Exception as exc:
        print(f"[WARN] kariyerkapisi.gov.tr RSS erişim hatası: {exc}", file=sys.stderr)
        return items

    raw_items = re.findall(r"<item>(.*?)</item>", resp.text, flags=re.DOTALL | re.IGNORECASE)
    for block in raw_items:
        title_m = re.search(r"<title>(.*?)</title>", block, flags=re.DOTALL | re.IGNORECASE)
        link_m = re.search(r"<link>(.*?)</link>", block, flags=re.DOTALL | re.IGNORECASE)
        cat_m = re.search(r"<category>(.*?)</category>", block, flags=re.DOTALL | re.IGNORECASE)

        title = normalize(re.sub(r"<!\[CDATA\[(.*?)\]\]>", r"\1", title_m.group(1))) if title_m else ""
        link = normalize(re.sub(r"<!\[CDATA\[(.*?)\]\]>", r"\1", link_m.group(1))) if link_m else ""
        cat = normalize(re.sub(r"<!\[CDATA\[(.*?)\]\]>", r"\1", cat_m.group(1))) if cat_m else ""

        if not title or not link:
            continue

        items.append(
            {
                "id": f"kk:{link}",
                "source": "kariyerkapisi.gov.tr",
                "title": f"[{cat}] {title}" if cat else title,
                "url": link,
            }
        )

    return items


def classify_item(item: dict) -> Optional[Tuple[str, str]]:
    title = item["title"]
    if is_excluded_title(title):
        return None

    title_lower = title.lower()
    for kw in HIGH_MATCH_KEYWORDS:
        if kw in title_lower:
            return ("✅ Yüksek Uyum", f"Başlıkta '{kw}' eşleşmesi")

    if item["source"] in ("kamuilan.sbb.gov.tr", "ilan.memurlar.net") and is_general_candidate(title):
        detail_text = fetch_detail_text(item["url"])
        if detail_text:
            matched = [kw for kw in HIGH_MATCH_KEYWORDS if kw in detail_text]
            if matched:
                return (
                    "✅ Yüksek Uyum",
                    f"İlan detayında eşleşme: {', '.join(matched[:3])}",
                )
            has_p3 = "kpssp3" in detail_text or "p3" in detail_text or "herhangi bir lisans" in detail_text
            if not has_p3:
                return None

    if is_general_candidate(title):
        return ("🔍 Yeni KPSS/Kamu İlanı", "Lisans / genel kadro kontrolü önerilir")

    return None


def refresh_upcoming_json(all_items: List[dict]) -> None:
    up_path = Path("upcoming.json")
    if not up_path.exists():
        return
    try:
        upcoming = json.loads(up_path.read_text(encoding="utf-8"))
    except Exception:
        return

    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    changed = False

    # Süresi geçen aktif ilanların durumunu güncelle
    for entry in upcoming:
        hedef = entry.get("hedefTarih", "")
        if entry.get("durum") == "open" and hedef and hedef < today_str and "Sürekli" not in entry.get("durumLabel", ""):
            entry["durum"] = "planned"
            entry["durumLabel"] = "Sonraki Dönem Bekleniyor"
            changed = True

    # Yeni yakalanan önemli bakanlık / ÖSYM duyurularını upcoming listesine ekle
    existing_ids = {e.get("id") for e in upcoming}
    for item in all_items:
        t_up = item["title"].upper()
        if any(k in t_up for k in ["KPSS-202", "ADALET BAKANLIĞI", "SAĞLIK BAKANLIĞI", "GENÇLİK VE SPOR", "YÜKSEK SEÇİM"]):
            uid = "auto-" + str(abs(hash(item["url"])) % 10**8)
            if uid not in existing_ids:
                existing_ids.add(uid)
                upcoming.insert(0, {
                    "id": uid,
                    "duzey": "Tümü",
                    "kurum": item["source"],
                    "baslik": item["title"],
                    "durum": "open",
                    "durumLabel": "Yeni Duyuru",
                    "tarihLabel": f"Tespit: {today_str}",
                    "hedefTarih": today_str,
                    "minPuan": 70,
                    "puanBandi": "İlan Detayına Bakınız",
                    "nitelik": "KPSS P3 / P93 / P94",
                    "aciklama": "Otomatik günlük tarama ile yakalanan güncel alım duyurusu.",
                    "url": item["url"],
                })
                changed = True

    if changed:
        up_path.write_text(json.dumps(upcoming[:30], ensure_ascii=False, indent=2), encoding="utf-8")


def main() -> int:
    state = load_state()
    sbb_items = fetch_kamuilan()
    kk_items = fetch_kariyer_kapisi_rss()
    mn_items = fetch_memurlar_ilan() if not sbb_items else []

    all_items = sbb_items + kk_items + mn_items
    print(f"[INFO] Çekilen ilan sayısı -> SBB: {len(sbb_items)}, Kariyer Kapısı: {len(kk_items)}, Memurlar: {len(mn_items)}")

    new_count = 0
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
        if classify_item(item) is not None:
            new_count += 1

    save_state(state)
    refresh_upcoming_json(all_items)
    print(f"[INFO] Güncelleme tamamlandı. Yeni eklenen uygun ilan: {new_count}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
