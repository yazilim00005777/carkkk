/**
 * ==========================================================================
 * KAMERA ÇARKI - GÖRÜNTÜLÜ KONUŞMA & YENİ FLÖRT OYUNU (+18 KADEMELİ)
 * 4 Kategori: Kamera Hareketi, Flörtöz Soru, Mimik & Bakış, Cam Cesaret (3 Kutu)
 * 5 Kademeli Isınma: LVL 1 (Tatlı Bakış) -> LVL 5 (+18 VIP Ateş)
 * ==========================================================================
 */

// ==========================================================================
// 1. KAMERA HAREKETİ GÖREVLERİ (Şu hareketi yap, bu pozu ver!)
// ==========================================================================
const GESTURE_TASKS = [
  { id: 'gs-1', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Kameraya tam karşıdan bakarak hareketi net göster!', text: "Kameraya iyice yaklaş, tek gözünü kırp ve ardından en çekici bulduğun gülüşünü 5 saniye boyunca kadrajda tut." },
  { id: 'gs-2', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Ellerini kadraja getir ve yavaş hareket et.', text: "Saçlarını ellerinle geriye doğru tara (veya dağınıklaştır), başını hafifçe yana eğip kameraya 'nasıl görünüyorum?' bakışı at." },
  { id: 'gs-3', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Kamerayı eline alıp açıyı değiştir.', text: "Telefonu/kamerayı biraz yukarıdan tutarak en iyi açından 3 farklı poz ver; partnerin hangisinin favorisi olduğunu seçsin!" },
  { id: 'gs-4', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Kadraja biraz daha yakınlaş.', text: "İşaret parmağını dudağının kenarına hafifçe dokundur, 4 saniye kameraya bak ve sonra öpücük gönder." },
  { id: 'gs-5', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Göz teması hiç bozulmasın!', text: "Boynunu hafifçe yana çevirip omzunu kadraja getir, parmak uçlarınla boynundan köprücük kemiğine doğru yavaşça dokun." },
  { id: 'gs-6', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'İçeceğin varsa kadehi/bardağı kadraja al.', text: "Elindeki içecekten bir yudum alırken gözlerini kameradan ayırma; yudumladıktan sonra alt dudağını hafifçe ısır." },
  { id: 'gs-7', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Arkanı veya yan profilini kullan.', text: "Kameraya yan dön, omzunun üzerinden geriye doğru bakarak gizemli ve kışkırtıcı bir bakış at." },
  { id: 'gs-8', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Işığı biraz azaltabilirsen çok daha etkili olur.', text: "Odanın ışığını bir kademe kıs (veya ekrana biraz daha yaklaş), kameraya doğru eğilip 'şu an yanında olsam...' der gibi bak." },
  { id: 'gs-9', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Elleri ekrana yaklaştır!', text: "İki elini kameranın lensine doğru uzatıp sanki partnerinin yüzünü avuçluyormuş gibi yap ve 5 saniye öyle kal." },
  { id: 'gs-10', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Doğal ve rahat bir oturuş pozu seç.', text: "Kamerayı biraz geri koyup üst bedenini gösterecek şekilde rahatça geriye yaslan; en özgüvenli 'patron benim' pozunu ver." },
  { id: 'gs-11', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Kıyafet detayı (+18 hafif dokunuş).', text: "Üzerindeki tişörtün veya gömleğin yakasını hafifçe düzeltip aşağı çekerek boynunu ve köprücük kemiğini daha belirgin göster." },
  { id: 'gs-12', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Sesini kısmadan nefesini duyur!', text: "Kameraya ve mikrofona iyice yaklaş, burnunu neredeyse ekrana değdirip 3 saniye derin bir nefes ver." },
  { id: 'gs-13', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Hızlı ritim + ani duruş!', text: "Kameraya bakarak yavaşça dudaklarını yala, ardından aniden ciddi ve sert bir bakışa geçip 5 saniye kıpırdama." },
  { id: 'gs-14', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Kamerayı yatağa/koltuğa yasla.', text: "Yatağa veya koltuğa uzanmış gibi başını yastığa koy, kamerayı yanına al ve 'uyumadan önce son baktığım şey sensin' pozu ver." },
  { id: 'gs-15', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Partnerin ekran görüntüsü alabilir!', text: "Partnerin '3-2-1' diye saysın; her sayıda farklı bir yüz ifadesi yap: 1-Masum, 2-Flörtöz, 3-Yaramaz (+18)." },
  { id: 'gs-16', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Ellerini boynunda gezdir.', text: "Bir elini ensene koyup saçlarının arasından geçirirken, diğer elinle çeneni hafifçe okşa ve kameradan gözünü ayırma." },
  { id: 'gs-17', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Kalp veya davet işareti yap.', text: "Kameraya bakarak işaret parmağınla 'gel buraya' işareti yap ve hemen ardından dudaklarını büzüp havaya öpücük bırak." },
  { id: 'gs-18', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Gömlek / tişört hamlesi (+18).', text: "Üzerindeki üstün bir düğmesini aç (veya tişörtünün yakasını/kolunu omzundan hafifçe düşür) ve 2 tur boyunca öyle devam et!" },
  { id: 'gs-19', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Lens yakınlaşması!', text: "Kamerayı yüzünden uzaklaştırıp yavaşça tekrar yakınlaştır; tam yakınlaştığında dudağını ısırıp gülümse." },
  { id: 'gs-20', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Vücut dili konuştur!', text: "Ayağa kalkıp kameranın karşısında 5 saniye boyunca üzerinde ne varsa onunla küçük bir dönüş (fit check) yap." },
  { id: 'gs-21', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Sadece partnerinin göreceği cesur an!', text: "Kamerayı hafifçe aşağı açıya al; belini veya bacağını kadraja sokup elini yavaşça teninin üzerinde gezdir." },
  { id: 'gs-22', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Göz teması şart!', text: "Dilinin ucunu üst dudağında yavaşça gezdirip kameraya doğru kısık gözlerle bak; bunu yaparken hiç gülme!" },
  { id: 'gs-23', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Parmak detayı!', text: "İşaret ve orta parmağını dudaklarının arasına hafifçe değdirip çekerek kameraya kışkırtıcı bir bakış at." },
  { id: 'gs-24', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Kıyafet sınırı testi!', text: "Üzerindeki kıyafetin altından karın veya bel bölgeni 3 saniyeliğine kameraya gösterip tekrar kapat." },
  { id: 'gs-25', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Tamamen sahne senin!', text: "Kameraya arkanı dönmeden, ellerinle kendi belini kavrayıp hafifçe kalçanı/omzunu oynatarak 5 saniyelik seksi bir hareket yap." },
  { id: 'gs-26', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Kulaklık / mikrofon hamlesi.', text: "Mikrofona çok yaklaşıp kameraya göz kırptıktan sonra tek kelime etmeden sadece 'mmm...' diye derin bir ses çıkar." },
  { id: 'gs-27', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'El yazısı / mesaj hareketi.', text: "Havaya parmağınla partnerinin isminin baş harfini çiz, sonra o harfin üzerine öpücük üfle." },
  { id: 'gs-28', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Ateşli yakın plan!', text: "Kamerayı sadece gözlerin ve dudakların görünecek kadar yakın tut; 10 saniye boyunca dudaklarınla sessizce 'seni istiyorum' de." },
  { id: 'gs-29', cat: 'gesture', title: 'Kamera Hareketi', icon: '📹', tip: 'Aksesuar veya saç hamlesi.', text: "Saçın bağlıysa kameraya bakarken yavaşça aç (kısa saçlıysan elinle dağıt), başını arkaya atıp boynunu göster." },
  { id: 'gs-30', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Partnerin komutuyla poz!', text: "Partnerin sana şu an tek bir kamera pozu tarif etsin (örn: 'dudağını ısır ve elini boynuna koy'); onu eksiksiz 6 saniye uygula." },
  { id: 'gs-31', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Buz veya soğuk içecek hamlesi!', text: "Bir parça buzu (veya soğuk şişeyi/bardağı) dudağında ve boynunda yavaşça gezdirirken kameradan gözünü ayırma." },
  { id: 'gs-32', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Kıyafet altı gizemi!', text: "Elini tişörtünün veya gömleğinin içine sokup köprücük kemiğinden aşağı doğru yavaşça dokunurken yüz ifadeni kamerada tut." },
  { id: 'gs-33', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Yatak / koltuk açısı!', text: "Yüzüstü uzanıp kamerayı önüne koy, çeneni ellerinin arasına al ve bacaklarını arkadan hafifçe oynatarak kameraya poz ver." },
  { id: 'gs-34', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Parmak emme / dokunuş!', text: "İşaret parmağını dudağının üzerine bastırıp yavaşça aşağı çek, ardından 'Bunu senin yapmanı isterdim' bakışı at." },
  { id: 'gs-35', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Kemer / pantolon detayı!', text: "Kamerayı bel hizana indir, ellerini beline veya pantolon/etek kenarına koyup 5 saniye boyunca kışkırtıcı bir poz ver." },
  { id: 'gs-36', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Omzunu açma hamlesi!', text: "Üstündeki kıyafeti tek omzundan tamamen düşür, diğer elinle boynunu okşarken 6 saniye kameraya bak." },
  { id: 'gs-37', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Yakın plan dudak şovu!', text: "Kamerayı sadece dudakların ekranı kaplayacak kadar yaklaştır; 5 saniye boyunca yavaşça nefes alıp ver ve öpücük at." },
  { id: 'gs-38', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Ayna / tam boy kadraj!', text: "Varsa odadaki aynanın karşısına geçip kamerayı aynaya tut ve 5 saniyelik seksi bir tam boy pozu ver." },
  { id: 'gs-39', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Dudak & çene kavrama!', text: "Kendi çeneni başparmağın ve işaret parmağınla kavrayıp başını hafifçe yukarı kaldır, kameraya meydan okuyan bir bakış at." },
  { id: 'gs-40', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Gömlek / askı çıkarma!', text: "Üzerindeki üst kıyafetten bir parçayı (ceket, hırka, gömlek veya bir düğme daha) kameraya bakarak yavaşça aç/çıkar." },
  { id: 'gs-41', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Kalça / bel dönüşü!', text: "Kameraya yan dönüp elini kendi kalçana veya beline koy, başını kameraya çevirip 5 saniye imalı bir gülüş at." },
  { id: 'gs-42', cat: 'gesture', title: 'Kamera Hareketi (+18)', icon: '🔥', tip: 'Partnerin seçtiği açı!', text: "Partnerin kamerayı nereye ve hangi açıya koyacağını söylesin; 10 saniye boyunca o açıdan hiç kıpırdamadan poz ver." }
];

// ==========================================================================
// 2. FLÖRTÖZ SORULAR (Görüntülü Konuşma & +18 Kimya Testi)
// ==========================================================================
const FLIRT_QUESTIONS = [
  { id: 'fl-1', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Kameraya bakarak dürüstçe cevapla!', text: "Bu görüntülü konuşma başladığında ekranda beni ilk gördüğün an aklından geçen ilk düşünce neydi?" },
  { id: 'fl-2', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Göz kaçırmak yok!', text: "Şu an ekranda bende en çok dikkatini çeken ve bakmaktan kendini alamadığın yer neresi?" },
  { id: 'fl-3', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Yeni flört itirafı!', text: "Buluştuğumuzda ilk 5 dakika içinde birbirimize nasıl selam veririz sence: Utangaç bir sarılma mı, yoksa direkt yakın temas mı?" },
  { id: 'fl-4', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Kamerada yüz ifadeni gizleme!', text: "Benimle ilgili henüz bana söylemediğin ama arkadaşlarına anlattığın veya içinden geçirdiğin en tatlı/yaramaz yorum nedir?" },
  { id: 'fl-5', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Ses tonunu biraz daha yumuşat.', text: "Şu an ekran olmasaydı ve tam karşında otursaydım, elin ilk nereye giderdi?" },
  { id: 'fl-6', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Dürüstlük puan kazandırır!', text: "Görüntülü konuşurken giydiğim/göründüğüm bu halim sence 10 üzerinden kaç puan ve neden?" },
  { id: 'fl-7', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Flört enerjisi!', text: "Sence aramızdaki çekim daha çok masum ve romantik mi ilerliyor, yoksa tehlikeli bir tutkuya mı kayıyor?" },
  { id: 'fl-8', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Hayal gücünü kullan.', text: "Bu gece aynı odada film izliyor olsaydık, sence filmin kaçıncı dakikasında filmi tamamen unuturduk?" },
  { id: 'fl-9', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'İlk izlenim itirafı!', text: "Ses tonumu ilk duyduğun an telefonun diğer ucunda nasıl bir insan hayal etmiştin, şu an gördüğünle uyuşuyor mu?" },
  { id: 'fl-10', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Kısa ve net cevap ver!', text: "Beni ilk kez öpmek istesen bunun için en ideal ortam neresi olurdu: Loş bir ev koltuğu mu, gece arabada mı, yoksa sokakta aniden mi?" },
  { id: 'fl-11', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Cevaplarken gülümse!', text: "Sence ilk buluşmada el ele tutuşmak mı daha heyecanlıdır, yoksa akşam eve bırakırken boyundan uzun bir sarılma mı?" },
  { id: 'fl-12', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Görüntülü flört detayı!', text: "Aramayı kapattıktan sonra aklında benim hangi hareketim veya bakışım kalacak sence?" },
  { id: 'fl-13', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Sansürsüz cevap ver!', text: "Şu an kamerayı kapatıp sana sadece sesli mesaj atsam, içinde ne söylememi en çok arzulardın?" },
  { id: 'fl-14', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Utanmak yok!', text: "Birlikte yalnız kaldığımız ilk gece sence kontrolü elinde tutan taraf kim olurdu, teslim olan kim?" },
  { id: 'fl-15', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Derin bir nefes alıp söyle.', text: "Vücudunda dokunulmasından veya öpülmesinden en çok tahrik olduğun o hassas nokta neresi?" },
  { id: 'fl-16', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Gözler kamerada!', text: "Şu an görüntülü konuşmada üstümde tek bir parça kıyafet eksiltme hakkın olsa hangisini seçerdin?" },
  { id: 'fl-17', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Gerçekçi ol!', text: "Daha önce görüntülü konuşurken karşındakinin sadece bakışından veya hareketinden etkilenip tahrik olduğun oldu mu?" },
  { id: 'fl-18', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Fantezi itirafı!', text: "Benimle ilgili aklından geçen ama 'yeni tanıştık, bunu şimdi söylersem çok ileri giderim' dediğin o +18 düşünce ne?" },
  { id: 'fl-19', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Tatlı kıskançlık!', text: "Şu an başka biriyle görüntülü konuşuyor olsam nasıl bir tepki verirdin? Kıskanır mısın, belli eder misin?" },
  { id: 'fl-20', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'İdeal randevu!', text: "Beni etkilemek için hazırlayacağın ilk baş başa akşamda ne giymemi ve nasıl bir ortam olmasını isterdin?" },
  { id: 'fl-21', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Kısık sesle cevapla.', text: "Öpüşürken karşı tarafın dudağını hafifçe ısırmasını mı seversin, yoksa yavaş ve uzun öpüşmeleri mi?" },
  { id: 'fl-22', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Çekinmeden anlat!', text: "Yatakta veya yakınlaşmada kesinlikle 'hayır' demeyeceğin en büyük fantezin nedir?" },
  { id: 'fl-23', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Samimi itiraf!', text: "Mesajlaşırken mi daha cesursun yoksa böyle kamerada göz göze geldiğimizde mi?" },
  { id: 'fl-24', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Sıcaklık artıyor!', text: "Duştan yeni çıkmış halimle görüntülü arasam, telefonu kapatmadan önce benden ne yapmamı isterdin?" },
  { id: 'fl-25', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Hızlı seçim!', text: "Sence ben 'tatlı ve masum' tarafta mıyım, yoksa 'sakin görünüp fırtına koparan' tarafta mı?" },
  { id: 'fl-26', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Cesur ol!', text: "Gece yarısı sana sadece tek kelimelik kışkırtıcı bir mesaj atacak olsam o kelime ne olsun isterdin?" },
  { id: 'fl-27', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Gülümseyerek söyle.', text: "Bana şu an ekrandan tek bir lakap takacak olsan bu ne olurdu?" },
  { id: 'fl-28', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Yakınlaşma testi!', text: "Boynundan öpülmek mi seni daha çabuk teslim alır, yoksa kulağına boğuk bir sesle fısıldanması mı?" },
  { id: 'fl-29', cat: 'flirt', title: 'Flörtöz Soru', icon: '💋', tip: 'Flört sırrı!', text: "Birini gerçekten beğendiğinde kamerada istemsizce yaptığın o flört hareketi nedir?" },
  { id: 'fl-30', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Sonuna kadar dürüst!', text: "Bu oyunu kapattıktan sonra tek başına kaldığında sence bu konuşma aklına hangi sahneyle gelecek?" },
  { id: 'fl-31', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Kameraya bakarak itiraf et!', text: "İlk kez baş başa kaldığımızda sence öpüşmekle yetinir miyiz, yoksa sınırları tamamen kaldırır mıyız?" },
  { id: 'fl-32', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Sansür yok!', text: "Şu an ekrandan bana dokunabilseydin, ellerinle ilk olarak vücudumun neresini keşfetmek isterdin?" },
  { id: 'fl-33', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Gece sorusu!', text: "Yakınlaşırken partnerinin saçını hafifçe çekmesi mi hoşuna gider, yoksa belinden sıkıca kavrayıp kendine bastırması mı?" },
  { id: 'fl-34', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Cesur itiraf!', text: "Hiç görüntülü konuşurken karşındaki kişiyle aynı anda kendini tatmin etmeyi veya +18 bir an yaşamayı düşündün mü?" },
  { id: 'fl-35', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Sıcaklık testi!', text: "Benim üzerimde görmek istediğin en seksi iç çamaşırı veya kıyafet kombini tam olarak ne olurdu?" },
  { id: 'fl-36', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Ses & fısıltı!', text: "Ateşli bir anın ortasında kulağına hangi kelimenin veya cümlenin fısıldanması seni saniyesinde delirtir?" },
  { id: 'fl-37', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Hızlı seçim!', text: "Loş ışıkta yavaş ve uzun süren bir yakınlaşma mı, yoksa duvara yaslanıp nefes nefese kaldığın ani bir tutku patlaması mı?" },
  { id: 'fl-38', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Tabu sorusu!', text: "Yakalanma riski olan bir yerde (asansör, araba, boş oda) benimle kaçamak yapma fikri seni korkutur mu, tahrik mi eder?" },
  { id: 'fl-39', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Gözlerini kaçırma!', text: "Vücudumda şu an kamerada gördüğün veya hayal ettiğin en çekici detay sence hangisi?" },
  { id: 'fl-40', cat: 'flirt', title: 'Flörtöz Soru (+18)', icon: '🔥', tip: 'Final itirafı!', text: "Bu gece aynı yatakta uyanacak olsaydık, sabah ilk işin tekrar yakınlaşmak mı olurdu yoksa sarılıp koklamak mı?" }
];

// ==========================================================================
// 3. MİMİK & BAKIŞ GÖREVLERİ (Canlı Oyunculuk, Bakışma & Sesli Rol)
// ==========================================================================
const MIMIC_TASKS = [
  { id: 'mm-1', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Sadece bakışların konuşsun!', text: "10 saniye boyunca hiç konuşmadan ve gülmeden kameraya sadece 'seni fena halde istiyorum' bakışı at." },
  { id: 'mm-2', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Gülen taraf ceza yer!', text: "15 saniyelik BAKIŞMA DÜELLOSU! İkiniz de kameraya kitlenin; ilk gözünü kaçıran veya gülen 1 ceza alır!" },
  { id: 'mm-3', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Rol yapma zamanı!', text: "Kıskançlık krizi: 'Az önce storyni beğenen o kişi kimdi?' diyerek kameraya hafif sinirli ama çok çekici bir trip at." },
  { id: 'mm-4', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Ses tonunu değiştir!', text: "Sabah yeni uyanmış, uykulu ve boğuk bir ses tonuyla kameraya bakıp 'Günaydın, keşke yanımda olsaydın...' de." },
  { id: 'mm-5', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Sessiz sinema (Flört versiyon)!', text: "Sesini kapat (veya hiç ses çıkarma): Sadece mimik ve el hareketlerinle partnerine 'bu gece uyuma' mesajını anlat." },
  { id: 'mm-6', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: '3 farklı duyguyu arka arkaya yap.', text: "Kameraya sırasıyla 2'şer saniye şu mimikleri yap: 1) Utangaç yakalanma, 2) İmalı süzme, 3) Yaramaz gülümseme." },
  { id: 'mm-7', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Kamerayı öpücük mesafesine getir!', text: "Sanki bir anda öpüşecekmişiz gibi kameraya yavaşça yaklaş, 2 santim kala dur ve göz kırpıp geri çekil." },
  { id: 'mm-8', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Mikrofona fısıltı!', text: "Sesini en kısık ve baştan çıkarıcı tona indirip partnerinin adını 3 kez farklı vurgularla söyle." },
  { id: 'mm-9', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Göz teması + dudak hareketi!', text: "Partnerin konuşurken hiç sözünü kesmeden onu baştan aşağı hayranlıkla süzüyormuş gibi mimik yap (8 saniye)." },
  { id: 'mm-10', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Tatlı meydan okuma!', text: "Kaşını kaldırıp küstah ama çekici bir gülümsemeyle: 'Beni gerçekten etkileyebileceğini mi sanıyorsun?' de." },
  { id: 'mm-11', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Nefes kontrolü!', text: "Gözlerini yarı kapat, dudaklarını hafifçe arala ve 5 saniye boyunca sanki boynun öpülüyormuş gibi tepki ver." },
  { id: 'mm-12', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Kışkırtıcı fısıltı!', text: "Kameraya doğru eğilip sanki kulağa fısıldıyormuş gibi: 'Şu an üstündekileri çıkarmamı ister miydin?' diye sor." },
  { id: 'mm-13', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Kameraya yakından bak!', text: "Tek kaşını veya gözlerini kullanarak partnerine 'yan odada kimse yok, rahat ol' iması ver." },
  { id: 'mm-14', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Ağır çekim!', text: "Slow-motion (ağır çekim) moduna geç: Yavaşça gülümse, saçını düzelt ve kameraya doğru el salla." },
  { id: 'mm-15', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Baskın rol!', text: "Sert ve kendinden emin bir bakışla kameraya emir ver: 'Gözlerini benden ayırma ve söylediklerimi dinle!'" },
  { id: 'mm-16', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Ayna taklidi!', text: "5 saniye boyunca partnerinin kamerada yaptığı her mimiğin ve el hareketinin birebir aynısını yap!" },
  { id: 'mm-17', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Dudak okuma oyunu!', text: "Mikrofonu kapat ve kameraya en ateşli 3 kelimelik bir cümle kur; partnerin dudaklarından tahmin etmeye çalışsın!" },
  { id: 'mm-18', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Şaşırma & beğenme!', text: "Partnerin sana bir poz versin; sen de hayatında gördüğün en çekici şeyi görmüş gibi abartılı ama seksi bir tepki ver." },
  { id: 'mm-19', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'İtaatkar rol!', text: "Masum ama istekli bir bakışla kameraya bakıp: 'Bu gece ne dersen onu yaparım...' cümlesini en inandırıcı tonla söyle." },
  { id: 'mm-20', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Gece 03:00 modu!', text: "Gece geç saatte aramışsın gibi loş bir ifadeyle kameraya bakıp 'Uyuyamadım, aklım sende kaldı' rolünü oyna." },
  { id: 'mm-21', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Sıcak bakış!', text: "Gözlerini kameraya kilitle, alt dudağını yavaşça dişle ve 5 saniye boyunca sadece gözlerinle gülümse." },
  { id: 'mm-22', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'İlk buluşma provası!', text: "İlk kez karşılaşıyormuşuz gibi kameraya bakıp 'Vay be, fotoğraftakinden çok daha iyisin...' de." },
  { id: 'mm-23', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Tehlikeli fısıltı!', text: "Mikrofona çok yaklaşıp boğuk sesle: 'Beni bu kadar tahrik etmeye devam edersen sabaha kadar uyuyamayız' de." },
  { id: 'mm-24', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'İltifat düellosu!', text: "Partnerinin kamerada gördüğün 3 özelliğini hiç nefes almadan, gözlerinin içine bakarak öv!" },
  { id: 'mm-25', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Kapanış sahnesi!', text: "Bir filmin en tutkulu öpüşme öncesi sahnesindeymişiz gibi kameraya yaklaş, derin nefes al ve 'Gel...' diye fısılda." },
  { id: 'mm-26', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Tatlı utangaçlık!', text: "Yüzünü hafifçe ellerinle kapatıp parmaklarının arasından utangaç ama flörtöz bir şekilde partnerine bak." },
  { id: 'mm-27', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Hırıltılı / boğuk ton!', text: "En derin ses tonunla kameraya bakıp: 'Şu an sadece benimsin, biliyorsun değil mi?' cümlesini söyle." },
  { id: 'mm-28', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Göz kırpma zinciri!', text: "3 farklı açıyla (sağdan, soldan, tam karşıdan) kameraya tek göz kırp ve her birinde farklı bir gülüş at." },
  { id: 'mm-29', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Sabırsız bakış!', text: "Saatini/telefonu kontrol eder gibi yapıp kameraya: 'Daha ne kadar bekleyeceğiz?' diye sabırsız ve ateşli bir bakış at." },
  { id: 'mm-30', cat: 'mimic', title: 'Mimik & Bakış', icon: '🎭', tip: 'Final gülüşü!', text: "Partnerini güldürmek veya eritmek için 10 saniye boyunca sadece tatlı bir bakışla ekrana gülümse." },
  { id: 'mm-31', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Dudak & nefes rolü!', text: "Gözlerini kapat, başını hafifçe geriye at ve 6 saniye boyunca sanki partnerin boynunu öpüyormuş gibi iç çek." },
  { id: 'mm-32', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Mikrofona dirty talk!', text: "Mikrofona iyice yaklaşıp kısık sesle: 'Bu gece sabaha kadar uyumana izin vermeyeceğim' cümlesini en baskın tonunla söyle." },
  { id: 'mm-33', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Sessiz +18 anlatım!', text: "Mikrofonu kapat: Sadece mimiklerin ve ellerinle partnerine bu gece onunla neler yapmak istediğini 10 saniyede anlat." },
  { id: 'mm-34', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Yasak bakış!', text: "Kameraya bakarken dudaklarını hafifçe arala ve partnerinin vücudunu süzüyormuş gibi gözlerini yavaşça aşağı-yukarı gezdir." },
  { id: 'mm-35', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Sesli teslimiyet!', text: "Kameraya en savunmasız ve istekli bakışını atıp fısılda: 'Şu an karşımda olsan sana asla hayır diyemezdim...'" },
  { id: 'mm-36', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Isırma mimiği!', text: "Önce kendi alt dudağını, sonra sanki partnerinin dudağını öpüp hafifçe ısırıyormuşsun gibi kameraya doğru yaklaş." },
  { id: 'mm-37', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Gece 04:00 fısıltısı!', text: "Sanki yan odada birileri uyuyormuş da ses çıkarmaman gerekiyormuş gibi en kısık fısıltıyla 2 cümle kur." },
  { id: 'mm-38', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Emir & itaat!', text: "Partnerin sana kamerada tek bir cümle söylesin; sen o cümleyi en baştan çıkarıcı ses tonunla tekrar et!" },
  { id: 'mm-39', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Tutkulu nefes!', text: "5 saniye boyunca hiç konuşmadan sadece kameraya kilitlen ve nefes alışverişinin hızlandığını hissettir." },
  { id: 'mm-40', cat: 'mimic', title: 'Mimik & Bakış (+18)', icon: '😈', tip: 'Son çağrı!', text: "Kameraya çok yaklaşıp tek gözünü kırp ve boğuk bir sesle: 'Beni daha fazla bekletme...' de." }
];

// ==========================================================================
// 4. KADEMELİ CAM CESARET HAVUZLARI (LVL 1 -> LVL 5 • +18 DAHİL)
// ==========================================================================

// LVL 1: TATLI BAKIŞ & BUZ KIRICI (Görüntülü Flört Başlangıcı)
const DARES_LVL_1 = [
  { levelName: "LVL 1 • Tatlı Bakış", badgeClass: "badge-flirt", desc: "Kameraya gülümseyerek en samimi halinle yap:", femaleText: "Kameraya iyice yaklaş, saçını kulağının arkasına at ve: 'Seninle görüntülü konuşmak günümün en güzel anı oldu' de.", maleText: "Kameraya doğru hafifçe eğil, göz kırp ve: 'Ekranda bile bu kadar güzelsen yan yana geldiğimizde halimi düşünemiyorum' de." },
  { levelName: "LVL 1 • Tatlı Bakış", badgeClass: "badge-flirt", desc: "Ellerini kadraja alarak uygula:", femaleText: "Kameraya doğru iki elinle küçük bir kalp yap, sonra elini yanağına koyup 5 saniye tatlı bir poz ver.", maleText: "Kameraya bakarak çeneni eline yasla, 5 saniye hayranlıkla izle ve 'Gülüşün çok tehlikeli' de." },
  { levelName: "LVL 1 • Tatlı Bakış", badgeClass: "badge-flirt", desc: "Sıcak bir ses tonuyla söyle:", femaleText: "Kameraya gözlerini kısarak bak ve: 'Şu an yanımda olsan sana sımsıkı sarılırdım' diye fısılda.", maleText: "Kameraya odaklan ve kısık sesle: 'Sesin ve bakışın insanı anında sakinleştiriyor ama kalbimi hızlandırıyor' de." },
  { levelName: "LVL 1 • Tatlı Bakış", badgeClass: "badge-flirt", desc: "Kamera açını değiştirerek yap:", femaleText: "Telefonu biraz yukarıdan tut, yukarı doğru bakarak en masum ama çekici bakışını at.", maleText: "Kamerayı tam göz hizana getir, ciddileşip 4 saniye baktıktan sonra aniden gülümse." },
  { levelName: "LVL 1 • Tatlı Bakış", badgeClass: "badge-flirt", desc: "Öpücük & gülüş kombosu:", femaleText: "Kameraya yaklaşıp havaya nazik bir öpücük gönder ve ardından dudağının kenarını hafifçe ısır.", maleText: "Kameraya bakarak göz kırp, havaya öpücük yakalar gibi yapıp kalbine koy." },
  { levelName: "LVL 1 • Tatlı Bakış", badgeClass: "badge-flirt", desc: "Kıyafet / stil detayı:", femaleText: "Üzerindeki kıyafeti kamerada biraz daha net göster ve: 'Bugün senin için özellikle özen gösterdim' de.", maleText: "Kamerada omuzlarını dikleştirip üstünü düzelt ve: 'Bir dahaki görüşmede ne giymemi istersin?' diye sor." },
  { levelName: "LVL 1 • Tatlı Bakış", badgeClass: "badge-flirt", desc: "Bakışma oyunu:", femaleText: "10 saniye boyunca hiç göz kırpmadan kameraya bak; partnerin de sana baksın!", maleText: "10 saniye boyunca hiç gülmeden partnerinin gözlerinin içine bak; gülen kaybeder!" },
  { levelName: "LVL 1 • Tatlı Bakış", badgeClass: "badge-flirt", desc: "Tatlı itiraf:", femaleText: "Elinle ağzını hafifçe kapatıp gülerek: 'Aklımdan geçenleri şu an söylesem utanırsın' de.", maleText: "Gözlerini kameraya dikip: 'Sende insanı kendine bağlayan çok garip bir çekim var' de." }
];

// LVL 2: YAKIN PLAN & CİLVE
const DARES_LVL_2 = [
  { levelName: "LVL 2 • Yakın Plan", badgeClass: "badge-gesture", desc: "Kamerayı yüzüne yaklaştır ve uygula:", femaleText: "Kamerayı sadece gözlerin ve dudakların kalacak kadar yaklaştır; 5 saniye yavaşça dudaklarını yalayıp gülümse.", maleText: "Kameraya iyice yaklaş, kısık bir sesle: 'Şu an ekranı aradan kaldırabilseydim ilk dudağından başlardım' de." },
  { levelName: "LVL 2 • Yakın Plan", badgeClass: "badge-gesture", desc: "Boyun & köprücük kemiği detayı:", femaleText: "Başını yana yatırıp saçlarını diğer omzuna topla; parmaklarını boynundan aşağı yavaşça kaydır.", maleText: "Gömleğinin/tişörtünün yakasını hafifçe açıp boynunu göstererek: 'Kokunu buradan bile almak isterdim' de." },
  { levelName: "LVL 2 • Yakın Plan", badgeClass: "badge-gesture", desc: "Ses tonu ve nefes oyunu:", femaleText: "Mikrofona yaklaşıp kısık sesle: 'Bu gece rüyama girersen hiç şaşırmam...' diye fısılda.", maleText: "Mikrofona iyice yaklaşıp boğuk sesle: 'Bana böyle bakmaya devam edersen bu konuşma sabaha kadar bitmez' de." },
  { levelName: "LVL 2 • Yakın Plan", badgeClass: "badge-gesture", desc: "Partnerin istediği poz:", femaleText: "Partnerin sana kamerada hangi pozu vermeni istiyorsa söylesin; itiraz etmeden 6 saniye tut!", maleText: "Partnerinin seçeceği en iddialı kamera açısıyla 6 saniye boyunca göz kırpmadan poz ver!" },
  { levelName: "LVL 2 • Yakın Plan", badgeClass: "badge-gesture", desc: "Loş ışık & yakınlık:", femaleText: "Ekrana iyice sokulup parmak ucunu kameranın camına dokundur ve: 'Dokunabilsem keşke' de.", maleText: "Elini kameraya uzatıp sanki partnerinin çenesini tutuyormuş gibi yap ve 4 saniye gözlerine bak." },
  { levelName: "LVL 2 • Yakın Plan", badgeClass: "badge-gesture", desc: "Yaramaz gülüş:", femaleText: "Alt dudağını dişlerinin arasına alıp 4 saniye boyunca kışkırtıcı bir şekilde kameraya bak.", maleText: "Tek kaşını kaldırıp imalı bir gülüşle: 'Masum görünmeye çalışıyorsun ama hiç öyle değilsin' de." },
  { levelName: "LVL 2 • Yakın Plan", badgeClass: "badge-gesture", desc: "Oturma / uzanma açısı:", femaleText: "Yastığa veya koltuğa yaslanıp kamerayı hafifçe üstten tut ve en rahat, çekici pozunu ver.", maleText: "Geriye yaslanıp ellerini başının arkasına koy; kameraya 'kontrol bende' bakışı at." },
  { levelName: "LVL 2 • Yakın Plan", badgeClass: "badge-gesture", desc: "Kısa itiraf + hareket:", femaleText: "Kameraya bakarak iki parmağını dudaklarına değdir ve 'İlk buluşmada benden kaçamazsın' de.", maleText: "Kameraya doğru eğilip: 'İlk buluşmada gözlerinin içine bakıp seni öpmemek için çok zorlanacağım' de." }
];

// LVL 3: CESUR KAMERA POZU & KIŞKIRTMA
const DARES_LVL_3 = [
  { levelName: "LVL 3 • Cesur Poz", badgeClass: "badge-mimic", desc: "Kamerada sınırları biraz zorla:", femaleText: "Üzerindeki üstün omzunu hafifçe düşürüp omzunu ve boynunu kadraja al; kameraya kışkırtıcı bir bakış at.", maleText: "Kameranın karşısında tişörtünü veya gömleğini biraz düzeltip kol/göğüs hattını vurgulayacak bir poz ver." },
  { levelName: "LVL 3 • Cesur Poz", badgeClass: "badge-mimic", desc: "Ağır çekim dokunuş:", femaleText: "Gözlerini kapatıp elini boynundan göğüs dekoltene doğru yavaşça indir; sonra gözlerini açıp kameraya bak.", maleText: "Kameraya bakarak elini kendi ensenden boynuna doğru kaydır ve boğuk bir sesle partnerinin adını söyle." },
  { levelName: "LVL 3 • Cesur Poz", badgeClass: "badge-mimic", desc: "Seksi sesli rol:", femaleText: "Mikrofona neredeyse yapışıp: 'Şu an ellerin belimde olsaydı ne yapardın?' diye kısık sesle sor.", maleText: "Mikrofona yaklaşıp derin bir nefes ver ve: 'Şu an yanımda olsan nefes almana bile izin vermezdim' de." },
  { levelName: "LVL 3 • Cesur Poz", badgeClass: "badge-mimic", desc: "Kadraj değiştirme:", femaleText: "Ayağa kalk ve kameranın önünden yavaşça geçerken omzunun üzerinden geriye bakarak gülümse.", maleText: "Kamerayı biraz uzağa koy, ayağa kalkıp 5 saniye boyunca tüm karizmanla kameraya doğru yürü." },
  { levelName: "LVL 3 • Cesur Poz", badgeClass: "badge-mimic", desc: "İtaat / komut oyunu:", femaleText: "Kameraya bakıp: 'Bu tur tamamen senin yönlendirmene açığım, bana bir hareket söyle' de ve yap!", maleText: "Partnerine kameradan tek bir cümleyle ne yapmasını istediğini emret ve o yaparken izle!" },
  { levelName: "LVL 3 • Cesur Poz", badgeClass: "badge-mimic", desc: "Buz / içecek hareketi:", femaleText: "Bardağın kenarını veya buz parçasını dudağında yavaşça gezdirip kameradan gözünü ayırma.", maleText: "İçeceğini yudumlarken kameraya kilitlen, ardından dudağındaki ıslaklığı elinin tersiyle sil." },
  { levelName: "LVL 3 • Cesur Poz", badgeClass: "badge-mimic", desc: "Dudak okuma +18:", femaleText: "Sesini kapat ve kameraya en cesur 4 kelimelik arzunu söyle; partnerin tahmin etsin!", maleText: "Kameraya çok yaklaşıp dudaklarınla sessizce partnerine bu gece ne yapmak istediğini anlat." },
  { levelName: "LVL 3 • Cesur Poz", badgeClass: "badge-mimic", desc: "Tam teslimiyet bakışı:", femaleText: "Ellerini ensende birleştirip başını hafifçe geriye at, 6 saniye boyunca kameraya meydan oku.", maleText: "Kameraya doğru iyice eğilip: 'Bu gece benimle oynamaya cesaretin var mı?' diye fısılda." }
];

// LVL 4: +18 ATEŞLİ KAMERA GÖREVLERİ
const DARES_LVL_4 = [
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Görüntülü Görev! Çekinmek yok:", femaleText: "Kamerayı hafifçe aşağı çevir; belini veya bacağını kadraja sokup elini yavaşça teninin üzerinde gezdir (5 sn).", maleText: "Tişörtünü hafifçe yukarı sıyırıp karın/bel hattını 4 saniye kameraya göster ve ardından kameraya göz kırp." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Ses & Nefes Şovu:", femaleText: "Mikrofonu ağzına yaklaştır, gözlerini kapat ve 8 saniye boyunca sadece sıcak, kesik nefesler ver.", maleText: "Mikrofona iyice yaklaşıp boynundaymışsın gibi derin nefesler al ve 'Kokun aklımı alıyor...' diye fısılda." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Kıyafet Eksiltme / Açma:", femaleText: "Üzerindeki kıyafetten bir düğme aç veya omzunu/askısını hafifçe düşürüp 3 tur boyunca o şekilde devam et.", maleText: "Üzerindeki tişörtü veya gömleği çıkar (veya önünü tamamen aç) ve 3 tur boyunca öyle devam et!" },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Parmak & Dudak Hareketi:", femaleText: "Kameraya bakarak işaret parmağını dudaklarının arasında yavaşça gezdir ve 'Sıradaki buluşmayı bekleyemiyorum' de.", maleText: "Kameraya bakarak alt dudağını ısırıp parmağınla partnerini yanına çağırır gibi hareket yap." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Hayali Temas:", femaleText: "Gözlerini kapatıp kendi vücudunda en çok öpülmek istediğin noktaya elini koy ve kamerada göster.", maleText: "Kameraya bakarak partnerinin vücudunda ilk dokunmak istediğin yeri sesli ve detaylı şekilde tarif et." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Fantezi İtirafı:", femaleText: "Işığı biraz daha kıs, kameraya yaklaşıp benimle ilgili en cesur +18 fantezini hiç sansürlemeden anlat.", maleText: "Kameraya kilitlenip bu gece benimle aynı yatakta olsan yapacağın ilk 3 şeyi sırasıyla söyle." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Yatakta Poz:", femaleText: "Yatağa uzanıp kamerayı yanına al; dizlerini hafifçe kırıp kameraya en baştan çıkarıcı pozunu ver.", maleText: "Yatağa veya koltuğa uzanıp kamerayı yukarıdan tut; loş ışıkta en ateşli bakışını at." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Dirty Talk Testi:", femaleText: "Bana şu an telefonda hiç duymadığım en arsız ve kışkırtıcı cümleyi gözlerimin içine bakarak söyle.", maleText: "Sesini tamamen kısıp en baskın tonunla bana bu gece sana nasıl itaat etmem gerektiğini söyle." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Buz / İçecek Dokunuşu:", femaleText: "Soğuk bir bardağı veya buzu göğüs dekoltene / boynuna hafifçe değdirip tepkini kamerada göster!", maleText: "Soğuk bir içeceği veya buzu dudağında gezdirip 'Tenin bundan daha sıcaktır kesin' diyerek kameraya bak." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Bel & Kalça Kadrajı:", femaleText: "Kamerayı biraz geri alıp elini belinden kalçana doğru yavaşça indir ve 4 saniye poz ver.", maleText: "Kameraya bakarak kemerini veya eşofman/pantolon belini hafifçe tutup düzelt, 5 saniye meydan oku." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 10 Saniye Sesli Hayal:", femaleText: "Gözlerini kapatıp mikrofona şu an sana dokunduğumu hayal ederek 10 saniyelik kısa bir senaryo anlat.", maleText: "Gözlerini kameraya dikip bu gece yanımda olsan beni nasıl soyacağını adım adım ve kısık sesle tarif et." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Yakın Plan Dudak & Boyun:", femaleText: "Kamerayı boynuna ve dudaklarına yaklaştır; parmak uçlarınla boynunu okşarken adını söylememi iste.", maleText: "Kamerayı yaklaştırıp dudağını ısır ve: 'Şu an sadece 10 dakikalığına aynı odada olsaydık...' cümlesini tamamla." },
  { levelName: "LVL 4 • +18 Ateş", badgeClass: "badge-hot", desc: "+18 Özel Parça İpucu:", femaleText: "Şu an üzerinde olan iç çamaşırının rengini söyle ve askısını veya kenarını sadece 2 saniyeliğine göster.", maleText: "Şu an altındaki/üzerindeki kıyafetin ne kadar rahat olduğunu gösterip partnerinin seçeceği bir pozu 5 saniye tut." }
];

// LVL 5: +18 VIP SINIRLARI ZORLAYAN CAM GÖREVLERİ
const DARES_LVL_5 = [
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "FİNAL SEVİYESİ! +18 Sınırları Kaldır:", femaleText: "Kameranın karşısında partnerinin seçeceği en cesur 10 saniyelik hareketi veya pozu hiç tereddüt etmeden uygula!", maleText: "Partnerin şu an senden kamerada ne yapmanı istiyorsa (üstünü çıkarmak, özel bir poz veya hareket) 10 saniye uygula!" },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 Özel Kadraj:", femaleText: "Kamerayı yüzünden aşağı doğru yavaşça kaydırıp vücudunun en güvendiğin bölgesini 4 saniye kadraja al.", maleText: "Üstün çıplaksa beline kadar, değilse üstünü çıkarıp kameraya yaklaşarak 5 saniye boyunca yakın plan göster." },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 Sesli Zirve:", femaleText: "Gözlerini kapatıp ellerini teninde gezdirirken mikrofona 10 saniye boyunca içinden geldiği gibi fısılda ve nefes al.", maleText: "Mikrofona yaklaşıp gözlerimin içine bakarak beni şu an ne kadar arzuladığını en açık, sansürsüz kelimelerle anlat." },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 İlk Gece Sözü:", femaleText: "Kameraya kilitlen ve yan yana geldiğimiz ilk gece benden isteyeceğin en çılgın şeyi söz verdirerek söyle.", maleText: "Kameraya bakarak ilk baş başa gecemizde bana yaşatacağın en unutulmaz +18 anı tek tek tarif et." },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 Karanlık & Fısıltı:", femaleText: "Odanın ışığını tamamen kapat, sadece telefon/ekran ışığı yüzüne vursun ve kameraya en ateşli halinle poz ver.", maleText: "Sadece ekran ışığında yüzünü ve vücudunu göstererek 10 saniye boyunca kameraya 'şimdi benimsin' bakışı at." },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 Karşılıklı Meydan Okuma:", femaleText: "15 saniye boyunca hem kendi tenine dokun hem de partnerine kameradan göz kırparak ne kadar dayandığını test et!", maleText: "Partnerin kamerada hareket yaparken 15 saniye boyunca hiç tepki vermeden sadece gözlerine bakmaya çalış!" },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 Partnerin Tam Kontrolü:", femaleText: "30 saniye boyunca kamera ve ses tamamen partnerinin emrinde! Söylediği pozları ve cümleleri eksiksiz uygula.", maleText: "30 saniye boyunca partnerin sana ne giyip çıkaracağını veya kamerada nasıl duracağını söylesin; itiraz yok!" },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 Sansürsüz Ses Kaydı / Canlı:", femaleText: "Kamerayı tavana veya karanlığa çevir, sadece mikrofon açık kalsın ve 12 saniye boyunca en ateşli inilti/fısıltını bırak.", maleText: "Işıkları kapatıp sadece sesinle 12 saniye boyunca beni doruğa çıkaracak o en kirli fantezini anlat." },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 Vücut Turu:", femaleText: "Kamerayı eline alıp yüzünden başlayarak köprücük kemiğine, beline ve bacağına doğru 6 saniyelik yavaş bir kadraj gezdir.", maleText: "Üstsüz (veya tişörtü çıkararak) kameranın karşısında 6 saniye boyunca partnerinin istediği açıdan poz ver." },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 En Gizli Arzu:", femaleText: "Yatakta partnerinden duymaktan veya onunla yapmaktan en çok zevk aldığın ama kimseye söylemediğin şeyi şimdi kamerada itiraf et.", maleText: "İlk buluştuğumuz gece bana yaşatmak istediğin en sınır tanımaz +18 sahneyi gözlerimin içine bakarak anlat." },
  { levelName: "LVL 5 • +18 VIP 🔥", badgeClass: "badge-hot", desc: "+18 Ateşli Kapanış Pozu:", femaleText: "Yatağın üzerine uzanıp kamerayı yukarıdan tut; dudağını ısırarak 'Beni ne zaman almaya geliyorsun?' diye fısılda.", maleText: "Yatağa uzanıp kameraya doğru eğil; en derin ses tonunla 'Bu gece aklımdan çıkmana izin vermeyeceğim' de." }
];

const DARE_LEVELS = [DARES_LVL_1, DARES_LVL_2, DARES_LVL_3, DARES_LVL_4, DARES_LVL_5];
const LEVEL_TITLES = [
  "LVL 1 • Tatlı Bakış",
  "LVL 2 • Yakın Plan",
  "LVL 3 • Cesur Poz",
  "LVL 4 • +18 Ateş 🔥",
  "LVL 5 • +18 VIP 😈"
];

// ==========================================================================
// 5. GÖRÜNTÜLÜ KONUŞMAYA ÖZEL PAS CEZALARI
// ==========================================================================
const PENALTIES_DB = [
  { icon: "👀", title: "15 SN YAKIN PLAN BAKIŞMA", desc: "Kameraya burnun ekrana değecek kadar yaklaş ve 15 saniye boyunca hiç göz kırpmadan partnerinin gözlerinin içine bak!" },
  { icon: "💡", title: "LOŞ IŞIK CEZASI", desc: "Odanın ana ışığını kapatıp sadece loş bir ışıkla veya ekran ışığıyla kal; sonraki 3 tur boyunca böyle devam et!" },
  { icon: "📐", title: "TERS AÇI CEZASI", desc: "Kamerayı/telefonu alışık olmadığın bir açıya (alttan veya çok yandan) koy ve 2 tur boyunca hiç düzeltme!" },
  { icon: "🫦", title: "DUDAK ISIRMA POZU", desc: "Kameraya bakarak 8 saniye boyunca alt dudağını hafifçe ısır ve tek kelime etmeden gülümse!" },
  { icon: "🎙️", title: "MİKROFONA SICAK NEFES", desc: "Mikrofona iyice yaklaş ve 10 saniye boyunca sadece derin, sıcak ve kesik nefes sesleri çıkar!" },
  { icon: "🍷", title: "AĞIR ÇEKİM YUDUM", desc: "İçeceğinden bir yudum alırken gözlerini kameradan ayırma; yudumladıktan sonra kameraya öpücük gönder!" },
  { icon: "📸", title: "EKRAN GÖRÜNTÜSÜ POZU", desc: "Partnerinin seçeceği en iddialı/komik pozu 5 saniye tut; partnerin isterse ekran görüntüsü alabilir!" },
  { icon: "🔥", title: "KIYAFET DÜZENLEME (+18)", desc: "Üzerindeki kıyafetten bir parçayı eksilt (ceket, hırka, çorap veya bir düğme aç) ve oyuna öyle devam et!" },
  { icon: "😈", title: "PARTNER KOMUTU", desc: "Partnerin şu an sana 10 saniyelik tek bir kamera hareketi söylesin; itiraz etmeden hemen yap!" },
  { icon: "🤫", title: "1 TUR SESSİZLİK", desc: "Bir sonraki kendi turun gelene kadar tek kelime konuşmak yasak! Sadece mimiklerinle ve el hareketlerinle anlaş." },
  { icon: "🔞", title: "30 SN PARTNER EMRİ (+18)", desc: "Partnerin şu an sana kamerada 30 saniyelik en cesur +18 komutunu versin; itiraz etmeden uygula!" },
  { icon: "💋", title: "KİRLİ CÜMLE CEZASI (+18)", desc: "Kameraya iyice yaklaş ve partnerinin kulağını yakacak en sansürsüz +18 cümleyi hiç gülmeden söyle!" },
  { icon: "🛏️", title: "YATAKTA POZ CEZASI (+18)", desc: "Hemen yatağa veya koltuğa uzanıp sonraki 2 tur boyunca uzanarak en çekici açından yayına devam et!" },
  { icon: "👅", title: "YAVAŞ ÇEKİM DUDAK (+18)", desc: "Kamerayı sadece dudaklarına yaklaştır ve 6 saniye boyunca yavaşça dudaklarını yalayıp ısır!" },
  { icon: "🕯️", title: "KARANLIKTA FISILTI (+18)", desc: "Işıkları tamamen söndür; sadece ekran ışığında 15 saniye boyunca mikrofona sıcak nefesler ve fısıltılar gönder!" }
];

// ==========================================================================
// 5.5 +18 ATEŞLİ EMİR & CANLI DÜELLO HAVUZLARI
// ==========================================================================
const SPICY_EVENTS = [
  { id: 'sp-1', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'İtiraz yok, kamerada hemen uygula!', text: "Üzerindeki kıyafetten bir düğme daha aç (veya yakayı/askıyı düşür) ve 10 saniye boyunca kameraya meydan oku." },
  { id: 'sp-2', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Sesini kısmadan mikrofona konuş!', text: "Gözlerini kapatıp ellerini kendi boynundan göğsüne doğru yavaşça gezdir; bu sırada partnerinin adını fısılda." },
  { id: 'sp-3', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Yakın plan dudak şovu!', text: "Kamerayı sadece dudakların görünecek kadar yaklaştır; 8 saniye boyunca dudaklarını yavaşça yala ve ısır." },
  { id: 'sp-4', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Loş ışık + ses!', text: "Odanın ışığını kıs ve sadece ekran ışığında kameraya bakarak en arsız +18 fantezini 15 saniyede anlat." },
  { id: 'sp-5', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Partnerin komutu geçerli!', text: "Partnerin şu an senden kamerada 10 saniyelik en cesur pozu vermeni istesin; tereddüt etmeden yap!" },
  { id: 'sp-6', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Kıyafet altı dokunuş!', text: "Elini tişörtünün veya gömleğinin içine sokup belinde/karnında yavaşça gezdirirken kameradan gözünü ayırma." },
  { id: 'sp-7', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Buz veya soğuk teması!', text: "Soğuk bir şişeyi/bardağı (veya buzu) dudağına ve boynuna değdir; verdiğin tepkiyi kamerada gizleme." },
  { id: 'sp-8', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Yatak pozu!', text: "Yatağa veya koltuğa uzanıp kamerayı yukarıdan tut; 8 saniye boyunca 'Şu an yanımda olsan...' bakışı at." },
  { id: 'sp-9', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Nefes & fısıltı!', text: "Mikrofonu ağzına yaklaştır ve 10 saniye boyunca sanki kulağımın dibindeymişsin gibi sıcak, kesik nefesler ver." },
  { id: 'sp-10', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Bel & kalça kadrajı!', text: "Kamerayı bel hizana indirip 5 saniye boyunca kalçanı/belini hafifçe oynatarak seksi bir hareket yap." },
  { id: 'sp-11', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Sansürsüz itiraf!', text: "Şu an benimle aynı odada olsaydın ilk olarak kıyafetlerimin hangisini ve nasıl çıkarırdın? Detaylı anlat!" },
  { id: 'sp-12', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Parmak detayı!', text: "İşaret ve orta parmağını dudaklarının arasından yavaşça geçirip kameraya göz kırp." },
  { id: 'sp-13', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'İç çamaşırı / renk itirafı!', text: "Şu an altında olan iç çamaşırının rengini söyle ve partnerinin isteyeceği 5 saniyelik bir poz ver." },
  { id: 'sp-14', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Baskın rol!', text: "Sesini tamamen kalınlaştırıp/kısıp partnerine: 'Bu gece sadece benim kurallarım geçerli' diyerek bir +18 emir ver." },
  { id: 'sp-15', cat: 'spicy', title: '+18 Ateşli Emir', icon: '🔞', tip: 'Kıyafet eksiltme!', text: "Üzerindeki üst kıyafetten bir parçayı çıkar (veya düğmelerini tamamen aç) ve sonraki 2 tur öyle devam et!" }
];

const DUEL_EVENTS = [
  { id: 'dl-1', cat: 'duel', title: 'Canlı Düello', icon: '⚡', tip: 'İkiniz aynı anda yapıyorsunuz!', text: "20 SANİYE BAKIŞMA DÜELLOSU! İkiniz de kameraya burnunuzu yaklaştırın; ilk gözünü kaçıran veya gülen Pas Cezası çeker!" },
  { id: 'dl-2', cat: 'duel', title: 'Canlı Düello', icon: '⚡', tip: 'Hızlı refleks yarışı!', text: "AYNA POZU YARIŞI! Sıradaki oyuncu anlık bir hareket yapsın; diğeri 2 saniye içinde birebir taklit edemezse ceza yer!" },
  { id: 'dl-3', cat: 'duel', title: 'Canlı Düello (+18)', icon: '⚡', tip: 'Dudak okuma düellosu!', text: "SESSİZ +18 DUDAK OKUMA! İkiniz de sırayla mikrofonu kapatıp en ateşli 3 kelimelik cümleyi söyleyin; bilemeyen ceza yer!" },
  { id: 'dl-4', cat: 'duel', title: 'Canlı Düello', icon: '⚡', tip: 'Kim daha çabuk kızaracak?', text: "İLTİFAT ATIŞMASI! Sırayla birbirinize kamerada gördüğünüz en seksi detayı söyleyin; 4 saniye içinde cevap bulamayan kaybeder!" },
  { id: 'dl-5', cat: 'duel', title: 'Canlı Düello (+18)', icon: '⚡', tip: 'Ses tonu kapışması!', text: "EN SEKSİ SES YARIŞMASI! İkiniz de aynı cümleyi ('Bu gece uyuma...') en boğuk ve baştan çıkarıcı tonla söyleyin!" },
  { id: 'dl-6', cat: 'duel', title: 'Canlı Düello', icon: '⚡', tip: 'Eş zamanlı poz!', text: "3-2-1 SAYIM! Sayım bittiği an ikiniz de aynı anda en iddialı kamera pozunuzu verin; ilk kıpırdayan kaybeder!" },
  { id: 'dl-7', cat: 'duel', title: 'Canlı Düello (+18)', icon: '⚡', tip: 'Karşılıklı itiraf!', text: "AYNI ANDA SÖYLE! 'İlk buluşmada ilk nereye dokunmak istersin?' sorusuna 3'ten geriye sayıp aynı anda cevap verin!" },
  { id: 'dl-8', cat: 'duel', title: 'Canlı Düello', icon: '⚡', tip: 'Göz kırpma düellosu!', text: "KİRPİK SAVAŞI! 15 saniye boyunca ikiniz de tek gözünüzü kırpmadan dudak ısırarak ekrana bakın; ilk bozan ceza yer!" },
  { id: 'dl-9', cat: 'duel', title: 'Canlı Düello (+18)', icon: '⚡', tip: 'Karşılıklı komut!', text: "İKİLİ TAKAS! İkiniz de birbirinize 10 saniyelik tek bir +18 kamera hareketi söyleyin ve aynı anda yapın!" },
  { id: 'dl-10', cat: 'duel', title: 'Canlı Düello', icon: '⚡', tip: 'Kim daha cesur?', text: "KAMERA YAKINLAŞTIRMA! İkiniz de her 3 saniyede bir telefonu biraz daha yüzünüze yaklaştırın; ilk geri çekilen kaybeder!" }
];

// ==========================================================================
// 6. OYUN DURUMU & YEREL DEPOLAMA
// ==========================================================================
const STORAGE_KEY = 'kamera_carki_state_v1';

const PLAYERS = [
  { name: "Kadın Oyuncu", gender: "female", avatar: "👩", score: 0, drinks: 0 },
  { name: "Erkek Oyuncu", gender: "male", avatar: "👨", score: 0, drinks: 0 }
];

let activePlayerIndex = 0;
let completedCount = 0;
let currentHeatLevel = 1;
let spinsSinceLastDare = 0;
let currentActiveDareIndex = null;

let playedGestureIds = new Set();
let playedFlirtIds = new Set();
let playedMimicIds = new Set();
let playedSpicyIds = new Set();
let playedDuelIds = new Set();
let playedDareIndexesByLevel = { 1: new Set(), 2: new Set(), 3: new Set(), 4: new Set(), 5: new Set() };
let gameHistory = [];

const TOTAL_COUNT = GESTURE_TASKS.length + FLIRT_QUESTIONS.length + MIMIC_TASKS.length +
  SPICY_EVENTS.length + DUEL_EVENTS.length +
  DARE_LEVELS.reduce((sum, lvl) => sum + lvl.length, 0);

const WHEEL_SEGMENTS = [
  { label: "KAMERA HAREKETİ", short: "HAREKET", icon: "📹", type: "gesture", color: "#0891b2", accent: "#67e8f9" },
  { label: "FLÖRTÖZ SORU", short: "FLÖRT", icon: "💋", type: "flirt", color: "#be185d", accent: "#f9a8d4" },
  { label: "+18 ATEŞLİ EMİR", short: "+18 EMİR", icon: "🔞", type: "spicy", color: "#e11d48", accent: "#fda4af" },
  { label: "MİMİK & BAKIŞ", short: "MİMİK", icon: "🎭", type: "mimic", color: "#7e22ce", accent: "#d8b4fe" },
  { label: "CANLI DÜELLO", short: "DÜELLO", icon: "⚡", type: "duel", color: "#059669", accent: "#6ee7b7" },
  { label: "CAM CESARET", short: "3 KUTU", icon: "🎁", type: "mystery", color: "#d97706", accent: "#fde047" },
  { label: "KAMERA HAREKETİ", short: "HAREKET", icon: "📹", type: "gesture", color: "#0e7490", accent: "#67e8f9" },
  { label: "FLÖRTÖZ SORU", short: "FLÖRT", icon: "💋", type: "flirt", color: "#9d174d", accent: "#f9a8d4" },
  { label: "+18 ATEŞLİ EMİR", short: "+18 EMİR", icon: "🔞", type: "spicy", color: "#be123c", accent: "#fda4af" },
  { label: "MİMİK & BAKIŞ", short: "MİMİK", icon: "🎭", type: "mimic", color: "#6b21a8", accent: "#d8b4fe" },
  { label: "CANLI DÜELLO", short: "DÜELLO", icon: "⚡", type: "duel", color: "#047857", accent: "#6ee7b7" },
  { label: "CAM CESARET", short: "3 KUTU", icon: "🎁", type: "mystery", color: "#b45309", accent: "#fde047" }
];

const BOX_COLOR_CLASSES = ['box-crimson', 'box-purple', 'box-gold', 'box-emerald', 'box-blue', 'box-flame'];
let currentMysteryBoxes = [null, null, null];

// ==========================================================================
// 7. WEB AUDIO SES MOTORU
// ==========================================================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, type = 'sine', duration = 0.08, vol = 0.12) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (_) {}
  }

  tick() { this.playTone(720, 'triangle', 0.04, 0.09); }
  pop() { this.playTone(540, 'sine', 0.09, 0.1); }
  success() {
    this.playTone(523, 'sine', 0.12, 0.14);
    setTimeout(() => this.playTone(659, 'sine', 0.14, 0.14), 90);
    setTimeout(() => this.playTone(784, 'sine', 0.22, 0.16), 180);
  }
  mystery() {
    this.playTone(440, 'triangle', 0.12, 0.12);
    setTimeout(() => this.playTone(660, 'triangle', 0.18, 0.14), 110);
  }
  penalty() {
    this.playTone(220, 'sawtooth', 0.18, 0.11);
    setTimeout(() => this.playTone(170, 'sawtooth', 0.26, 0.12), 140);
  }
}

const audio = new SoundEngine();

// ==========================================================================
// 8. ÇARK CANVAS ÇİZİMİ & DÖNME FİZİĞİ
// ==========================================================================
const canvas = document.getElementById('wheel-canvas');
const ctx = canvas.getContext('2d');
const pointerEl = document.getElementById('wheel-pointer');

let currentAngle = 0;
let isSpinning = false;
let spinVelocity = 0;
let lastTickSegment = -1;

function setupCanvasDPI() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 600;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawWheel() {
  const size = 600;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 10;
  const segCount = WHEEL_SEGMENTS.length;
  const arc = (Math.PI * 2) / segCount;

  ctx.clearRect(0, 0, size, size);

  WHEEL_SEGMENTS.forEach((seg, i) => {
    const startAngle = currentAngle + i * arc;
    const endAngle = startAngle + arc;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.closePath();

    const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, radius);
    grad.addColorStop(0, '#1e0b2b');
    grad.addColorStop(0.55, seg.color);
    grad.addColorStop(1, '#09030f');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.stroke();

    // Etiket & İkon
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(startAngle + arc / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 14px Outfit, sans-serif';
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 6;
    ctx.fillText(seg.short, radius - 48, 5);

    ctx.font = '21px Outfit, sans-serif';
    ctx.fillText(seg.icon, radius - 16, 7);
    ctx.restore();
  });

  // Dış halka
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.stroke();
}

function checkPointerTick() {
  const segCount = WHEEL_SEGMENTS.length;
  const arc = (Math.PI * 2) / segCount;
  // Üst gösterge -PI/2 açısında
  const normalized = ((-Math.PI / 2 - currentAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  const segIndex = Math.floor(normalized / arc) % segCount;
  if (segIndex !== lastTickSegment) {
    lastTickSegment = segIndex;
    audio.tick();
    pointerEl.classList.add('tick');
    setTimeout(() => pointerEl.classList.remove('tick'), 70);
  }
  return segIndex;
}

function spinWheel() {
  if (isSpinning) return;
  audio.init();
  isSpinning = true;
  document.getElementById('main-spin-btn').disabled = true;

  spinVelocity = 0.28 + Math.random() * 0.16;
  const friction = 0.985;

  function animate() {
    currentAngle += spinVelocity;
    spinVelocity *= friction;
    drawWheel();
    const currentIdx = checkPointerTick();

    if (spinVelocity > 0.0022) {
      requestAnimationFrame(animate);
    } else {
      isSpinning = false;
      document.getElementById('main-spin-btn').disabled = false;
      onSpinComplete(currentIdx);
    }
  }
  requestAnimationFrame(animate);
}

function onSpinComplete(winningIndex) {
  let segment = WHEEL_SEGMENTS[winningIndex];
  spinsSinceLastDare++;

  // Her 4 çevirmede en az 1 kez garantili Cam Cesaret (3 Kutu)
  if (spinsSinceLastDare >= 4 && segment.type !== 'mystery') {
    segment = { type: 'mystery', label: 'CAM CESARET' };
  }

  if (segment.type === 'mystery') {
    spinsSinceLastDare = 0;
    triggerThreeMysteryBoxes();
  } else if (segment.type === 'gesture') {
    triggerQuestionModal(GESTURE_TASKS, playedGestureIds, '📹 KAMERA HAREKETİ', 'badge-gesture');
  } else if (segment.type === 'flirt') {
    triggerQuestionModal(FLIRT_QUESTIONS, playedFlirtIds, '💋 FLÖRTÖZ SORU', 'badge-flirt');
  } else if (segment.type === 'spicy') {
    triggerQuestionModal(SPICY_EVENTS, playedSpicyIds, '🔞 +18 ATEŞLİ EMİR', 'badge-hot');
  } else if (segment.type === 'duel') {
    triggerQuestionModal(DUEL_EVENTS, playedDuelIds, '⚡ CANLI DÜELLO', 'badge-duel');
  } else {
    triggerQuestionModal(MIMIC_TASKS, playedMimicIds, '🎭 MİMİK & BAKIŞ', 'badge-mimic');
  }
}

// ==========================================================================
// 9. 3 GİZEMLİ KUTU (CAM CESARET)
// ==========================================================================
function triggerThreeMysteryBoxes() {
  audio.mystery();
  const pool = DARE_LEVELS[currentHeatLevel - 1];
  const playedSet = playedDareIndexesByLevel[currentHeatLevel];

  let available = pool.map((_, i) => i).filter(i => !playedSet.has(i));
  if (available.length < 3) {
    playedSet.clear();
    available = pool.map((_, i) => i);
  }

  // 3 benzersiz görev seç
  const shuffled = available.sort(() => Math.random() - 0.5);
  currentMysteryBoxes = [shuffled[0], shuffled[1], shuffled[2]];

  const modal = document.getElementById('mystery-box-modal');
  const activePlayer = PLAYERS[activePlayerIndex];
  document.getElementById('mystery-badge').textContent = `🎁 ${LEVEL_TITLES[currentHeatLevel - 1]}`;
  document.getElementById('mystery-turn-note').innerHTML =
    `Sıradaki Oyuncu: <strong>${escapeHtml(activePlayer.name)}</strong> • Bir kutu seç!`;

  const colorPool = [...BOX_COLOR_CLASSES].sort(() => Math.random() - 0.5);
  [0, 1, 2].forEach(idx => {
    const card = document.getElementById(`box-${idx + 1}`);
    card.className = `mystery-box-card ${colorPool[idx]}`;
  });

  modal.classList.remove('hidden');
}

function onMysteryBoxClick(boxIndex) {
  const dareIdx = currentMysteryBoxes[boxIndex];
  const pool = DARE_LEVELS[currentHeatLevel - 1];
  const item = pool[dareIdx];
  playedDareIndexesByLevel[currentHeatLevel].add(dareIdx);
  currentActiveDareIndex = dareIdx;

  document.getElementById('mystery-box-modal').classList.add('hidden');
  displayDareResult(item);
}

// ==========================================================================
// 10. SONUÇ & GÖREV MODALI
// ==========================================================================
let currentActiveItem = null;
let currentItemType = 'gesture';
let currentItemCategory = '';

function displayDareResult(item) {
  const player = PLAYERS[activePlayerIndex];
  const text = player.gender === 'female' ? item.femaleText : item.maleText;

  currentActiveItem = { ...item, text };
  currentItemType = 'dare';
  currentItemCategory = item.levelName;

  const badge = document.getElementById('result-level-badge');
  badge.textContent = `🎁 ${item.levelName}`;
  badge.className = `result-level-badge ${item.badgeClass || ''}`;

  document.getElementById('active-speaker-avatar').textContent = player.avatar;
  document.getElementById('active-speaker-text').textContent = `${player.name} Kamerada Yapıyor:`;
  document.getElementById('result-text').textContent = text;
  document.getElementById('dare-instruction').innerHTML =
    `📹 <strong>KAMERA İPUCU:</strong> ${escapeHtml(item.desc)}`;

  resetTimer();
  document.getElementById('result-modal').classList.remove('hidden');
}

function triggerQuestionModal(db, playedSet, categoryTitle, badgeClass) {
  let available = db.filter(item => !playedSet.has(item.id));
  if (available.length === 0) {
    playedSet.clear();
    available = db;
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  playedSet.add(chosen.id);

  const player = PLAYERS[activePlayerIndex];
  currentActiveItem = chosen;
  currentItemType = chosen.cat;
  currentItemCategory = categoryTitle;

  const badge = document.getElementById('result-level-badge');
  badge.textContent = `${chosen.icon} ${chosen.title.toUpperCase()}`;
  badge.className = `result-level-badge ${badgeClass}`;

  document.getElementById('active-speaker-avatar').textContent = player.avatar;
  document.getElementById('active-speaker-text').textContent = `${player.name} İçin Görev:`;
  document.getElementById('result-text').textContent = chosen.text;
  document.getElementById('dare-instruction').innerHTML =
    `📹 <strong>KADRAJ İPUCU:</strong> ${escapeHtml(chosen.tip || 'Kameraya net görünecek şekilde uygula!')}`;

  resetTimer();
  document.getElementById('result-modal').classList.remove('hidden');
}

// ==========================================================================
// 11. SAYAÇ (15 / 20 / 30 SN)
// ==========================================================================
const TIMER_PRESETS = [20, 30, 15];
let presetIndex = 0;
let timerSeconds = TIMER_PRESETS[0];
let timerInterval = null;
let isTimerRunning = false;

function updateTimerDisplay() {
  document.getElementById('timer-seconds').textContent = timerSeconds;
}

function startTimer() {
  if (isTimerRunning) return;
  isTimerRunning = true;
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      updateTimerDisplay();
      if (timerSeconds <= 3 && timerSeconds > 0) audio.tick();
    } else {
      pauseTimer();
      audio.penalty();
      showToast('⏱️ Süre doldu!');
    }
  }, 1000);
}

function pauseTimer() {
  isTimerRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  timerSeconds = TIMER_PRESETS[presetIndex];
  updateTimerDisplay();
}

function cycleTimerPreset() {
  presetIndex = (presetIndex + 1) % TIMER_PRESETS.length;
  document.getElementById('timer-preset-btn').textContent = `${TIMER_PRESETS[presetIndex]}sn ↻`;
  resetTimer();
}

// ==========================================================================
// 12. PUANLAMA, LEVEL ATLAMA & PAS CEZASI
// ==========================================================================
function handleActionSuccess(points = 10) {
  pauseTimer();
  audio.success();
  launchConfetti(points >= 15 ? 70 : 40);

  const player = PLAYERS[activePlayerIndex];
  player.score += points;
  completedCount++;

  logHistoryItem(player, currentActiveItem?.text || '', currentItemCategory, `+${points} Puan`);
  closeResultModal();
  checkAutoLevelUp();
  switchTurn();
  saveState();
  updateUI();
}

function handleActionPass() {
  pauseTimer();
  audio.penalty();

  const penalty = PENALTIES_DB[Math.floor(Math.random() * PENALTIES_DB.length)];
  document.getElementById('penalty-card-icon').textContent = penalty.icon;
  document.getElementById('penalty-card-name').textContent = penalty.title;
  document.getElementById('penalty-card-desc').textContent = penalty.desc;

  document.getElementById('result-modal').classList.add('hidden');
  document.getElementById('pass-penalty-modal').classList.remove('hidden');
}

function completePassPenalty() {
  const player = PLAYERS[activePlayerIndex];
  player.drinks++;
  completedCount++;

  const penaltyName = document.getElementById('penalty-card-name').textContent;
  logHistoryItem(player, currentActiveItem?.text || '', currentItemCategory, `Pas Cezası (${penaltyName})`);

  document.getElementById('pass-penalty-modal').classList.add('hidden');
  checkAutoLevelUp();
  switchTurn();
  saveState();
  updateUI();
}

function checkAutoLevelUp() {
  const targetLvl = Math.min(5, Math.floor(completedCount / 6) + 1);
  if (targetLvl > currentHeatLevel) {
    currentHeatLevel = targetLvl;
    showToast(`🔥 SEVİYE ATLADI! ${LEVEL_TITLES[currentHeatLevel - 1]}`);
  }
}

function closeResultModal() {
  pauseTimer();
  document.getElementById('result-modal').classList.add('hidden');
}

function switchTurn() {
  activePlayerIndex = activePlayerIndex === 0 ? 1 : 0;
  updateUI();
}

// ==========================================================================
// 13. UI GÜNCELLEME, GEÇMİŞ & DEPOLAMA
// ==========================================================================
function updateUI() {
  document.getElementById('p1-name').textContent = PLAYERS[0].name;
  document.getElementById('p2-name').textContent = PLAYERS[1].name;
  document.getElementById('p1-score').textContent = PLAYERS[0].score;
  document.getElementById('p2-score').textContent = PLAYERS[1].score;
  document.getElementById('p1-drinks').textContent = PLAYERS[0].drinks;
  document.getElementById('p2-drinks').textContent = PLAYERS[1].drinks;

  document.getElementById('p1-card').classList.toggle('active-turn', activePlayerIndex === 0);
  document.getElementById('p2-card').classList.toggle('active-turn', activePlayerIndex === 1);
  document.getElementById('p1-indicator').classList.toggle('hidden', activePlayerIndex !== 0);
  document.getElementById('p2-indicator').classList.toggle('hidden', activePlayerIndex !== 1);

  document.querySelectorAll('.level-pill').forEach(btn => {
    const lvl = Number(btn.dataset.lvl);
    btn.classList.toggle('active', lvl === currentHeatLevel);
  });

  document.getElementById('completed-count').textContent = completedCount;
  document.getElementById('total-count').textContent = TOTAL_COUNT;
  const pct = Math.min(100, Math.round((completedCount / TOTAL_COUNT) * 100));
  document.getElementById('progress-fill').style.width = `${pct}%`;
}

function logHistoryItem(player, text, category, result) {
  gameHistory.unshift({
    player: player.name,
    avatar: player.avatar,
    category,
    text,
    result,
    time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
  });
  if (gameHistory.length > 50) gameHistory.pop();
}

function renderHistory() {
  const list = document.getElementById('history-list');
  if (gameHistory.length === 0) {
    list.innerHTML = '<div class="history-empty">Henüz hareket veya görev tamamlanmadı. Çarkı çevirerek başla!</div>';
    return;
  }
  list.innerHTML = gameHistory.map(h => `
    <div class="history-item">
      <div class="history-item-meta">
        <span>${h.avatar} <strong>${escapeHtml(h.player)}</strong> • ${escapeHtml(h.category)}</span>
        <span>${escapeHtml(h.result)} • ${h.time}</span>
      </div>
      <div>${escapeHtml(h.text)}</div>
    </div>
  `).join('');
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      players: PLAYERS,
      activePlayerIndex,
      completedCount,
      currentHeatLevel,
      gameHistory
    }));
  } catch (_) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (Array.isArray(data.players) && data.players.length === 2) {
      PLAYERS[0] = { ...PLAYERS[0], ...data.players[0] };
      PLAYERS[1] = { ...PLAYERS[1], ...data.players[1] };
    }
    if (typeof data.activePlayerIndex === 'number') activePlayerIndex = data.activePlayerIndex;
    if (typeof data.completedCount === 'number') completedCount = data.completedCount;
    if (typeof data.currentHeatLevel === 'number') currentHeatLevel = data.currentHeatLevel;
    if (Array.isArray(data.gameHistory)) gameHistory = data.gameHistory;
  } catch (_) {}
}

function resetGame() {
  if (!confirm('Tüm puanları, seviyeyi ve oyun geçmişini sıfırlamak istiyor musun?')) return;
  PLAYERS[0].score = 0; PLAYERS[0].drinks = 0;
  PLAYERS[1].score = 0; PLAYERS[1].drinks = 0;
  activePlayerIndex = 0;
  completedCount = 0;
  currentHeatLevel = 1;
  spinsSinceLastDare = 0;
  playedGestureIds.clear();
  playedFlirtIds.clear();
  playedMimicIds.clear();
  playedSpicyIds.clear();
  playedDuelIds.clear();
  [1, 2, 3, 4, 5].forEach(l => playedDareIndexesByLevel[l].clear());
  gameHistory = [];
  localStorage.removeItem(STORAGE_KEY);
  updateUI();
  showToast('🔄 Oyun sıfırlandı!');
}

// ==========================================================================
// 14. AYNA KAMERA (PiP), CANLI TEPKİLER, KONFETİ & ARKA PLAN
// ==========================================================================
let mirrorStream = null;

async function toggleMirrorCamera() {
  const pip = document.getElementById('mirror-pip');
  const btn = document.getElementById('mirror-cam-btn');
  const video = document.getElementById('mirror-video');

  if (mirrorStream) {
    mirrorStream.getTracks().forEach(t => t.stop());
    mirrorStream = null;
    video.srcObject = null;
    pip.classList.add('hidden');
    btn.classList.remove('active');
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('📷 Bu tarayıcıda kamera ön izleme desteklenmiyor.');
    return;
  }

  try {
    mirrorStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    video.srcObject = mirrorStream;
    pip.classList.remove('hidden');
    btn.classList.add('active');
    showToast('📷 Ayna kamerası açıldı!');
  } catch (_) {
    showToast('📷 Kamera izni verilmedi veya cihazda kamera meşgul.');
  }
}

function spawnFloatingReaction(emoji) {
  audio.pop();
  const layer = document.getElementById('reaction-layer');
  for (let i = 0; i < 3; i++) {
    const el = document.createElement('span');
    el.className = 'floating-reaction';
    el.textContent = emoji;
    el.style.left = `${20 + Math.random() * 60}%`;
    el.style.animationDelay = `${i * 0.08}s`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
}

function showToast(msg) {
  const existing = document.querySelector('.level-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'level-toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Konfeti Sistemi
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiParticles = [];

function resizeCanvases() {
  const bg = document.getElementById('bg-canvas');
  bg.width = window.innerWidth;
  bg.height = window.innerHeight;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

function launchConfetti(count = 45) {
  const colors = ['#ec4899', '#e11d48', '#06b6d4', '#f59e0b', '#a855f7', '#ffffff'];
  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: window.innerWidth / 2 + (Math.random() - 0.5) * 180,
      y: window.innerHeight / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 12 - 4,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rot: Math.random() * Math.PI * 2
    });
  }
}

function animateBgAndConfetti() {
  // Konfeti
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiParticles = confettiParticles.filter(p => p.alpha > 0.02);
  confettiParticles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.35;
    p.alpha *= 0.975;
    confettiCtx.save();
    confettiCtx.globalAlpha = p.alpha;
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    confettiCtx.restore();
  });

  requestAnimationFrame(animateBgAndConfetti);
}

function initBgParticles() {
  const bg = document.getElementById('bg-canvas');
  const bctx = bg.getContext('2d');
  const dots = Array.from({ length: 38 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 1 + Math.random() * 2.2,
    vy: -0.2 - Math.random() * 0.45,
    a: 0.15 + Math.random() * 0.35
  }));

  function loop() {
    bctx.clearRect(0, 0, bg.width, bg.height);
    dots.forEach(d => {
      d.y += d.vy;
      if (d.y < -10) {
        d.y = bg.height + 10;
        d.x = Math.random() * bg.width;
      }
      bctx.beginPath();
      bctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      bctx.fillStyle = `rgba(236, 72, 153, ${d.a})`;
      bctx.fill();
    });
    requestAnimationFrame(loop);
  }
  loop();
}

// ==========================================================================
// 15. OLAY DİNLEYİCİLERİ & BAŞLATMA
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  setupCanvasDPI();
  drawWheel();
  resizeCanvases();
  initBgParticles();
  animateBgAndConfetti();
  updateUI();

  window.addEventListener('resize', resizeCanvases);

  // Çevir
  document.getElementById('main-spin-btn').addEventListener('click', spinWheel);
  document.getElementById('center-spin-btn').addEventListener('click', spinWheel);
  canvas.addEventListener('click', spinWheel);

  // Sıra değiştir
  document.getElementById('switch-turn-btn').addEventListener('click', () => {
    switchTurn();
    saveState();
  });

  // İsim düzenleme
  ['p1-name', 'p2-name'].forEach((id, idx) => {
    const el = document.getElementById(id);
    el.addEventListener('blur', () => {
      const val = el.textContent.trim();
      PLAYERS[idx].name = val || (idx === 0 ? 'Kadın Oyuncu' : 'Erkek Oyuncu');
      el.textContent = PLAYERS[idx].name;
      saveState();
    });
  });

  // Seviye seçimi
  document.querySelectorAll('.level-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      currentHeatLevel = Number(btn.dataset.lvl);
      saveState();
      updateUI();
      showToast(`🔥 ${LEVEL_TITLES[currentHeatLevel - 1]} seçildi!`);
    });
  });

  // 3 Gizemli Kutu
  [0, 1, 2].forEach(idx => {
    document.getElementById(`box-${idx + 1}`).addEventListener('click', () => onMysteryBoxClick(idx));
  });

  // Sonuç Modalı Butonları
  document.getElementById('close-modal-btn').addEventListener('click', closeResultModal);
  document.getElementById('action-success-btn').addEventListener('click', () => handleActionSuccess(10));
  document.getElementById('action-bonus-btn').addEventListener('click', () => handleActionSuccess(15));
  document.getElementById('action-pass-btn').addEventListener('click', handleActionPass);
  document.getElementById('close-pass-btn').addEventListener('click', completePassPenalty);

  // Sayaç
  document.getElementById('timer-toggle-btn').addEventListener('click', () => {
    isTimerRunning ? pauseTimer() : startTimer();
  });
  document.getElementById('timer-reset-btn').addEventListener('click', resetTimer);
  document.getElementById('timer-preset-btn').addEventListener('click', cycleTimerPreset);

  // Üst araçlar
  document.getElementById('mirror-cam-btn').addEventListener('click', toggleMirrorCamera);
  document.getElementById('close-mirror-btn').addEventListener('click', toggleMirrorCamera);

  document.getElementById('sound-toggle-btn').addEventListener('click', () => {
    audio.muted = !audio.muted;
    document.getElementById('sound-icon').textContent = audio.muted ? '🔇' : '🔊';
  });

  document.getElementById('fullscreen-btn').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  document.getElementById('history-btn').addEventListener('click', () => {
    renderHistory();
    document.getElementById('history-modal').classList.remove('hidden');
  });
  document.getElementById('close-history-btn').addEventListener('click', () => {
    document.getElementById('history-modal').classList.add('hidden');
  });

  document.getElementById('reset-btn').addEventListener('click', resetGame);

  // Canlı Tepkiler
  document.querySelectorAll('.react-btn').forEach(btn => {
    btn.addEventListener('click', () => spawnFloatingReaction(btn.dataset.emoji));
  });
});
