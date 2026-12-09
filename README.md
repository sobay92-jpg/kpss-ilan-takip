# KPSS İlan Takip Botu (Telegram + GitHub Actions)

`kamuilan.sbb.gov.tr` ve `kariyerkapisi.gov.tr` sitelerini her gün otomatik tarayarak **İlköğretim Matematik Öğretmenliği (KPSS P3)** ve **üniversitede bilgisayar dersi almış olma** kriterlerine uyan yeni ilanlar açıldığında Telegram'a bildirim gönderir.

## Kurulum Adımları (5 Dakika)

### 1. Telegram Botu Oluşturma
1. Telegram'da **@BotFather** kullanıcısına `/newbot` yazın ve botunuza bir isim/kullanıcı adı verin.
2. Size verilen **Bot Token** değerini kopyalayın.
3. Oluşturduğunuz bota Telegram'dan girip **Başlat (Start)** butonuna basın (veya bir mesaj yazın).
4. **Chat ID** öğrenmek için Telegram'da **@userinfobot**'a mesaj atın; `Id:` karşısındaki sayıyı kopyalayın.

### 2. GitHub Deposu ve Gizli Anahtarlar (Secrets)
1. Bu klasördeki dosyaları GitHub'da yeni (gizli/private olabilir) bir repoya yükleyin.
2. Reponuzda **Settings → Secrets and variables → Actions → New repository secret** yolunu izleyin ve şu 2 sırrı ekleyin:
   - `TELEGRAM_BOT_TOKEN`: BotFather'dan aldığınız token
   - `TELEGRAM_CHAT_ID`: userinfobot'tan aldığınız sayısal ID

### 3. İlk Test
1. GitHub reponuzda **Actions** sekmesine girin.
2. Sol taraftan **Günlük KPSS İlan Takibi** workflow'unu seçip **Run workflow** butonuna tıklayın.
3. Birkaç saniye içinde Telegram'ınıza güncel uygun ilanlar gelecektir. Bundan sonra sistem her gün **10:00 ve 17:00 (TSİ)** saatlerinde otomatik çalışacak ve yalnızca **yeni** ilan açıldığında bildirim gönderecektir.
