# Yerçekimi Tersine (Gravity Flip)

Yerçekimi Tersine, tek tuşla oynanan, hız ve refleks odaklı bir sonsuz koşu oyunudur. Oyuncu otomatik olarak sağa ilerler ve tek bir kontrolle yerçekiminin yönünü değiştirerek zemin ile tavan arasında geçiş yapar.

## Oyun Mekaniği

- Karakter yatay eksende otomatik olarak ilerler.
- Oyuncu, zemine veya tavana temas halindeyken yerçekimini tersine çevirebilir.
- Yerçekimi değiştiğinde karakter anında ışınlanmaz; ivmelenerek karşı yüzeye hareket eder.
- Oyun ilerledikçe yatay hız artar.
- Amaç engellere çarpmadan mümkün olduğunca uzun süre ilerlemektir.

## Engeller

- Zeminde veya tavanda bulunan sabit dikenler ve bloklar
- Zemin veya tavan yolundaki boşluklar
- Belirli aralıklarla açılıp kapanan lazer bariyerler
- Yerçekimini otomatik değiştiren veya kısa süreli hız artışı sağlayan pad'ler

## Görsel Tasarım

Oyun; karanlık, minimalist ve neon vurgulu bir Phantom estetiği hedefler.

- Yerçekimi değişiminde hayalet izi (afterimage)
- Skor eşiklerine göre renk paleti geçişleri
- Yüzeye inişlerde parçacık efektleri
- Çarpışma anında piksel parçacık efekti

## Teknik Yapı

- **HTML5 Canvas** ile çizim
- **JavaScript (ES6+)** ile oyun mantığı
- **requestAnimationFrame** ile oyun döngüsü
- **AABB** yöntemiyle çarpışma algılama
- **LocalStorage** ile en yüksek skorun saklanması

## Çalıştırma

1. Depoyu bilgisayarına indir veya klonla.
2. `index.html` dosyasını bir tarayıcıda aç.
3. Oyunu başlatmak ve yerçekimini değiştirmek için `Space`, `ArrowUp`, `ArrowDown` veya fare/touch kontrolünü kullan.

## Kontroller

- `Space` / `ArrowUp` / `ArrowDown`: Yerçekimini değiştir
- Fare tıklaması veya ekrana dokunma: Yerçekimini değiştir
- `R`: Oyun bittikten sonra yeniden başlat

## Proje Dosyaları

- `index.html`: Oyun sayfası
- `style.css`: Arayüz ve görsel tasarım
- `game.js`: Oyun döngüsü, fizik, engeller ve skor
- `.gitignore`: Git tarafından yok sayılacak dosyalar

