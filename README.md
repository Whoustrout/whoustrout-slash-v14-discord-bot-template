# 🤖 Whoustrout Discord V14 Bot Template (Slash Komut)

Bu Discord bot şablonu, Discord.js v14 ile tamamen **slash komut** (/) altyapısı üzerine kurulmuştur. Modern, hızlı ve kolayca özelleştirilebilir bir bot iskeleti sunar.

## ✨ Özellikler

- ✅ **Slash Komut Sistemi** - /komut formatında modern kullanım
- ✅ **Modüler Handler Sistemi** - Otomatik komut ve event yükleme
- ✅ **Event Sistemi** - Modüler ve genişletilebilir event yönetimi
- ✅ **Kolay Geliştirme** - Klasör bazlı komut ve event yapısı
- ✅ **Embed Mesajlar** - Şık ve okunabilir yanıtlar
- ✅ **Türkçe Destek** - Tam Türkçe arayüz ve mesajlar

## 🚀 Kurulum

### Gereksinimler
- **Node.js** 16.9.0 veya üzeri
- **Discord Bot Token** (Discord Developer Portal'dan)

### Adım Adım Kurulum

#### 1. Projeyi İndirin
```bash
git clone https://github.com/Whoustrout/whoustrout-slash-v14-discord-bot-template.git
cd discord-bot-template
```

#### 2. Bağımlılıkları Yükleyin
```bash
npm i
```

#### 3. Konfigürasyonu Düzenleyin
`Src/Settings/config.json` dosyasını açın ve aşağıdaki bilgileri girin:
```json
{
  "token": "Bot Tokeni",
  "clientId": "Bot IDsi",
  "guildId": "Sunucu IDsi",
  "embedColor": "#0099ff",
  "activity": "Developed by Whoustrout",
  "status": "dnd"
}
```

- **token**: Discord bot token'ınız
- **clientId**: Discord uygulama (bot) ID'si
- **guildId**: Slash komutların yükleneceği sunucu ID'si (test için önerilir)
- **embedColor**: Embed mesajlarının rengi
- **activity**: Botun durum mesajı
- **status**: Botun çevrimiçi durumu (online, idle, dnd)

#### 4. Discord Developer Portal'dan Bilgileri Alın
1. [Discord Developer Portal](https://discord.com/developers/applications) adresine gidin
2. "New Application" ile yeni bir uygulama oluşturun
3. "Bot" sekmesinden botunuzu ekleyin ve token'ı alın
4. "OAuth2 > URL Generator" ile botu sunucuya ekleyin (Gerekli izinler: `Send Messages`, `Manage Messages`, `Embed Links`, `Read Message History`, `Use Slash Commands`)

#### 5. Botu Çalıştırın
```bash
node Whoustrout.js
```

## 📝 Mevcut Slash Komutlar

### 🎯 Genel Komutlar
|   Komut   |                Açıklama                 |
|-----------|-----------------------------------------|
|  `/ping`  |        Bot gecikmesini gösterir         |
|  `/help`  |         Tüm komutları listeler          |
|  `/info`  |   Sunucu ve bot bilgilerini gösterir    |
| `/avatar` |     Kullanıcının avatarını gösterir     |

### 🛡️ Admin Komutları
|   Komut   |                Açıklama                 |
|-----------|-----------------------------------------|
|  `/clear` | Belirtilen sayıda mesajı siler (1-100)  |

## 📁 Proje Yapısı

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ WhoustroutBot/                                     ┃
┃ ├── Whoustrout.js           # Ana bot dosyası      ┃
┃ ├── package.json            # Proje bağımlılıkları ┃
┃ ├── README.md               # Bu dosya             ┃
┃ ├── LICENSE                 # Lisans dosyası       ┃
┃ └── Src/                                           ┃
┃     ├── Commands/          # Komut klasörleri      ┃
┃     │   ├── General/       # Genel komutlar        ┃
┃     │   │   ├── ping.js                            ┃
┃     │   │   ├── help.js                            ┃
┃     │   │   ├── info.js                            ┃
┃     │   │   └── avatar.js                          ┃
┃     │   └── Admin/         # Admin komutları       ┃
┃     │       └── clear.js                           ┃
┃     ├── Events/            # Event dosyaları       ┃
┃     │   ├── ready.js                               ┃
┃     │   └── interactionCreate.js                   ┃
┃     ├── Handlers/          # Handler dosyaları     ┃
┃     │   ├── commandHandler.js                      ┃
┃     │   └── eventHandler.js                        ┃
┃     ├── Settings/          # Ayarlar               ┃
┃     │   └── config.json    # Bot konfigürasyonu    ┃
┃     └── Databases/         # Veritabanı dosyaları  ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

### Command Handler (`Src/Handlers/commandHandler.js`)
- Tüm komutları otomatik olarak yükler
- Komut dosyalarını kontrol eder
- Hata durumlarını raporlar
- Yüklenen komut sayısını gösterir

### Event Handler (`Src/Handlers/eventHandler.js`)
- Tüm event dosyalarını otomatik olarak yükler
- Once ve normal event'leri ayırt eder
- Yüklenen event sayısını gösterir

## 🆕 Yeni Slash Komut Ekleme

1. `Src/Commands/General/` veya `Src/Commands/Admin/` klasörüne yeni bir `.js` dosyası oluşturun.
> **Not:** İsterseniz `Src/Commands/` klasöründe yeni bir alt klasör (örneğin `Moderation`, `Register` gibi) oluşturarak komutlarınızı kategorilere ayırabilirsiniz. Her kategori için ayrı bir klasör açıp, ilgili 
komut dosyalarını o klasöre ekleyebilirsiniz. Bot, tüm alt klasörlerdeki komutları otomatik olarak yükler.
2. Aşağıdaki şablonu kullanarak komutunuzu yazın:
```js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('komutadi')
        .setDescription('Komut açıklaması'),
    async execute(interaction) {
        // Komut kodu buraya
        await interaction.reply('Komut çalıştı!');
    },
};
```
3. Botu yeniden başlatın. Komutlar otomatik olarak Discord API'ye kaydedilecektir.

## ⚙️ Konfigürasyon

Tüm ayarlar `Src/Settings/config.json` dosyasından yönetilir. Prefix ve alias desteği kaldırılmıştır, sadece slash komutlar desteklenir.

## 🐛 Sorun Giderme

### Bot Çalışmıyor
1. Token'ın doğru olduğundan emin olun
2. Node.js sürümünün 16.9.0+ olduğunu kontrol edin
3. `npm i` komutunu çalıştırdığınızdan emin olun

### Komutlar Çalışmıyor
1. Bot'u sunucuya eklerken `application.commands` izni verdiğinizden emin olun
2. Bot'un mesaj okuma yetkisi olduğundan emin olun
3. Konsol hatalarını kontrol edin

### Handler Hataları
1. Handler dosyalarının doğru konumda olduğunu kontrol edin
2. Dosya isimlerinin doğru olduğundan emin olun
3. Konsol çıktılarını kontrol edin

### Mesaj Silme Hatası
1. Bot'un "Manage Messages" yetkisi olduğundan emin olun
2. Bot'un kendi mesajlarını silebilmesi için yetki verin

## 📝 Lisans

Bu proje **MIT License** altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Bu repository'yi fork edin
2. Yeni bir branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request oluşturun

## 📞 Destek

Destek için profilimdeki başta Discord olmak üzere sosyal medya hesaplarından bana ulaşabilirsiniz!

## 🙏 Teşekkürler

Bu bot şablonunu kullandığınız için teşekkürler! 

**Geliştirici:** Whoustrout  
**Versiyon:** 1.0.0  
**Son Güncelleme:** 2025 
