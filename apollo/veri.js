const YER={"L":952.38,"lo":-31.441,"hi":4.233,"west":[802.7,582.3],"kartal":[264.3,476.2],"kaya":[[816.8,417.3,4.4],[567.8,770.9,2.6],[107.1,558.5,3.2],[907.8,608.5,1.9],[887.2,752.6,2.1],[734.1,482.8,2.7],[711.7,496.3,1.8],[857.8,794.9,2.6],[693.8,485.0,5.2],[586.2,706.9,5.2],[725.9,709.4,2.0],[599.4,644.1,2.1],[851.7,706.1,2.4],[907.4,591.8,2.4],[726.1,688.0,1.7],[907.9,565.7,3.2],[913.3,595.6,2.4],[912.1,509.3,5.2],[769.6,693.9,2.2],[951.8,500.7,2.3],[842.5,482.2,5.2],[739.5,473.1,3.7],[778.8,473.8,2.4],[845.8,475.9,2.5],[616.3,562.3,2.1],[794.7,706.6,4.9],[604.6,662.5,2.2],[722.9,650.0,2.4],[828.9,769.1,3.2],[851.4,415.9,2.8],[929.4,556.1,2.7],[35.1,500.0,1.8],[851.0,455.9,5.2],[792.4,707.3,1.8],[661.7,529.2,2.3],[634.3,397.9,2.7],[719.6,839.2,1.8],[681.6,541.5,2.3],[774.3,448.3,2.2],[703.2,668.7,2.5],[122.7,875.4,2.5],[841.1,759.5,5.2],[884.1,688.2,1.9],[671.1,450.6,5.2],[665.8,591.4,3.9],[86.0,592.3,4.8],[912.8,549.0,3.2],[655.0,590.9,3.2],[12.0,740.8,1.7],[674.4,538.9,2.9],[640.0,517.2,2.8],[900.8,638.7,4.3],[913.5,560.9,1.8],[930.2,554.7,3.4],[877.8,448.8,5.2],[72.7,592.9,4.7],[905.7,671.8,5.2],[910.4,689.6,1.8],[796.8,910.7,3.9],[54.6,568.0,5.0],[29.2,572.6,2.4],[679.7,542.1,5.2],[641.3,688.1,4.9],[884.5,516.5,3.9],[819.7,405.0,2.4],[927.3,719.4,4.3],[898.2,651.5,2.5],[848.6,485.8,1.8],[667.3,529.7,3.1],[736.5,704.8,1.8],[893.7,660.5,2.0],[781.8,446.2,3.9],[743.3,725.5,5.2],[668.8,518.1,3.1],[612.6,617.3,2.0],[924.9,494.6,1.8],[891.7,499.5,4.0],[599.8,501.8,1.8],[834.5,343.6,1.9],[645.3,538.8,3.7],[938.4,621.1,2.1],[784.8,473.8,2.1],[862.4,682.8,1.7],[780.7,467.5,3.6],[499.0,659.5,2.0],[705.6,525.6,3.1],[13.9,393.6,4.6],[683.8,503.7,1.8],[869.2,408.8,1.7],[870.0,725.1,2.8],[888.2,500.7,2.3],[934.3,447.3,1.9],[919.4,600.5,1.7],[697.8,533.0,1.9],[151.4,737.5,2.5],[218.1,24.7,2.3],[249.1,91.4,5.2],[547.8,779.0,5.2],[659.4,131.4,4.5],[142.9,444.1,5.2],[151.4,368.8,2.5],[451.4,107.8,2.3],[537.9,196.6,1.8],[707.1,270.1,2.6],[465.0,400.6,5.2],[384.3,538.2,1.8],[591.5,762.2,2.8],[561.0,422.4,2.6],[652.0,278.3,2.6],[866.7,113.7,2.3],[490.7,891.0,3.1],[764.7,599.7,2.6],[94.7,366.4,2.0],[588.7,441.3,4.5],[122.1,813.7,1.7],[890.0,337.7,3.0],[760.1,829.5,4.1],[747.1,55.2,3.5],[59.0,694.9,2.3],[545.7,735.5,3.1],[53.5,634.4,3.5],[418.5,781.9,5.2],[572.7,183.9,2.2],[692.0,784.7,2.6],[724.7,559.5,2.0],[646.6,849.4,5.2],[929.1,659.8,2.2],[20.6,74.0,5.2],[617.8,183.4,4.2],[512.7,893.8,2.6]]};
const ROKET={"kule":[144,34,39,144],"kapsul":[128,164,76,48],"hizmet":[128,198,85,77],"konik":[113,261,124,137],"k3":[113,383,157,297],"k2":[97,656,202,480],"k1":[54,1106,348,738]};
const DSKY={tus:{"VERB":[7.4,239.3,50.6,50.6],"NOUN":[7.4,293.9,50.6,50.6],"+":[62.0,212.0,50.6,50.6],"−":[62.0,266.6,50.6,50.6],"0":[62.0,321.2,50.6,50.6],"7":[116.6,212.0,50.6,50.6],"4":[116.6,266.6,50.6,50.6],"1":[116.6,321.2,50.6,50.6],"8":[171.2,212.0,50.6,50.6],"5":[171.2,266.6,50.6,50.6],"2":[171.2,321.2,50.6,50.6],"9":[225.8,212.0,50.6,50.6],"6":[225.8,266.6,50.6,50.6],"3":[225.8,321.2,50.6,50.6],"CLR":[280.4,212.0,50.6,50.6],"PRO":[280.4,266.6,50.6,50.6],"KEY REL":[280.4,321.2,50.6,50.6],"ENTR":[335.0,239.3,50.6,50.6],"RSET":[335.0,293.9,50.6,50.6]},lamba:{"UPLINK ACTY":[16,20.0,70,32.6],"TEMP":[88,20.0,70,32.6],"NO ATT":[16,54.6,70,32.6],"GIMBAL LOCK":[88,54.6,70,32.6],"STBY":[16,89.2,70,32.6],"PROG":[88,89.2,70,32.6],"KEY REL":[16,123.8,70,32.6],"RESTART":[88,123.8,70,32.6],"OPR ERR":[16,158.4,70,32.6],"TRACKER":[88,158.4,70,32.6]},ekran:[176,18,203,176]};
const PANO=[[18,112,176,64],[18,182,176,64],[18,252,176,64],[18,322,176,64],[18,392,176,64],[199,112,176,64],[199,182,176,64],[199,252,176,64],[199,322,176,64],[199,392,176,64]];
const VERI={
uc:[
 'Komutan, 38 yaşında. Uçuş belgesini 16. yaş gününde aldı; ehliyeti daha yoktu.',
 'Ana geminin pilotu, 38 yaşında. Ay’a inmedi: ötekiler aşağıdayken tek başına döndü, her turda 47 dakika kimseyle konuşamadı.',
 'Kartal’ın pilotu, 39 yaşında. Ay’a ikinci o bastı. Annesinin kızlık soyadı Moon: Ay.'],
parca:[
 {p:['k1'],m:68,s:'000:02:42',b:'1. kademe',t:'42 metre. İki dakika 42 saniyede boşaldı, okyanusa düştü. Bir motorunun parçası 2013’te dipten çıkarıldı.'},
 {p:['kule'],m:58,s:'000:03:18',b:'Kaçış kulesi',t:'10 metre. Kalkışta iş ters giderse kapsülü çekip kurtaracaktı. Gerek kalmadı.'},
 {p:['k2'],m:33,s:'000:09:09',b:'2. kademe',t:'25 metre. Dokuzuncu dakikada bırakıldı, o da okyanusta.'},
 {p:['k3'],m:15,s:'004:17:03',b:'3. kademe',t:'18 metre. Gemiyi Ay yoluna soktu. Hâlâ Güneş’in çevresinde dönüyor.'},
 {p:['konik'],m:11,s:'130:09:31',b:'Kartal',t:'7 metre. Alt yarısı Ay’da duruyor. Üst yarısı yörüngede bırakıldı; bir hesaba göre belki hâlâ dönüyor.'},
 {p:['hizmet'],m:3.5,s:'194:49:13',b:'Hizmet modülü',t:'7,5 metre. Dönüşte kapsülden ayrıldı, atmosferde yandı.'}],
inis:[[3,'122 metre. İleri hız saniyede 18 metre.'],[8.5,'107 metre.'],[11,'100 metre.'],[21,'91 metre. İleri 14.'],[28,'82 metre.'],[33,'“Yakıt nasıl?” “Yüzde sekiz.”'],[38,'“Şurası iyi bir yere benziyor.”'],[41,'“Gölgemizi gördüm.”'],[43.5,'76 metre.'],[48,'İrtifa ve hız ışıkları yandı.'],[51,'67 metre.'],[57,'“Güzel iniyoruz.”'],[62,'61 metre.'],[68,'49 metre.'],[77,'37 metre.'],[82,'30 metre. Yakıt yüzde beş.'],[86,'Yakıt ışığı yandı.'],[92,'23 metre. “İyi gidiyor.”'],[99,'Houston: “60 saniye.”'],[102,'Işıklar yandı.'],[115,'12 metre. “Toz kaldırıyoruz.”'],[119,'9 metre.'],[123,'“Biraz sağa kayıyoruz.” 6 metre.'],[129,'Houston: “30 saniye.”'],[138.6,'“Temas ışığı.”']],
hayalet:[[0,125],[3,122],[10,107],[23,91],[44,76],[53,67],[61,61],[68,49],[77,37],[82,30],[91,23],[114,12],[118,9],[122,6],[128,3.4],[137,0]],
viz:[
 {x:.487,y:.427,r:.062,b:'Armstrong',t:'Buldun. Göğsündeki makineyle tam bu kareyi çekiyor.'},
 {x:.669,y:.40,r:.10,b:'Kartal',t:'İniş aracı. Bir ayağı burnunun dibinde, altın folyoya sarılı.'},
 {x:.367,y:.409,r:.04,b:'Bayrak',t:'Kalkarken motorun üfürdüğü gaz onu devirecek.'},
 {x:.300,y:.443,r:.045,b:'Güneş tuzağı',t:'Güneş’ten gelen parçacıkları yakalayan bir folyo. Dönerken yanlarına aldılar.'},
 {x:.398,y:.53,r:.075,b:'Kendi gölgesi',t:'Aldrin’in gölgesi. Ay’da sabah, güneş alçakta.'},
 {x:.402,y:.298,r:.045,b:'Dünya',t:'Şu soluk nokta. O gün yaşayan herkes orada.'}],
form:[['Uçuş','Apollo 11'],['Tarih','24 Temmuz 1969'],['Kalkış yeri','Ay'],['Varış yeri','Honolulu'],['Yük','Ay taşı ve Ay tozu'],['Hastalık','Henüz belli değil']],
ay:[
 {n:'11',e:.67,b:23.47,a:'Temmuz 1969',t:'Armstrong ile Aldrin. Sükûnet Denizi’nde iki buçuk saat yürüdüler.'},
 {n:'12',e:-3.01,b:-23.42,a:'Kasım 1969',t:'Conrad ile Bean, iki yıl önce inen bir robota yürüdü; kamerasını söküp getirdi.'},
 {n:'13',e:null,a:'Nisan 1970',t:'İnemedi. Yolda oksijen tankı patladı, Ay’ın arkasından dolanıp eve döndüler. Fotoğraf, patlayan bölüm.'},
 {n:'14',e:-3.65,b:-17.47,a:'Şubat 1971',t:'Shepard ile Mitchell. Shepard dönmeden iki golf topuna vurdu.'},
 {n:'15',e:26.13,b:3.63,a:'Temmuz 1971',t:'Scott ile Irwin. Ay’da ilk araba burada sürüldü.'},
 {n:'16',e:-8.97,b:15.5,a:'Nisan 1972',t:'Young ile Duke. Young bayrağı selamlarken havaya zıpladı.'},
 {n:'17',e:20.19,b:30.77,a:'Aralık 1972',t:'Cernan ile Schmitt. O günden beri Ay’a kimse basmadı.'}],
soy:[
 {y:1957,f:'g57',b:'Sputnik 1',t:'İlk uydu. 58 santimlik bir top, üç hafta boyunca bip bip dedi.'},
 {y:1961,f:'dunya',b:'Gagarin',t:'Uzaydaki ilk insan. 108 dakikada Dünya’nın çevresini dolandı; penceresinden buna benzer bir şey gördü.'},
 {y:1965,f:'g65',b:'Boşlukta yürüyüş',t:'Martta Leonov dışarı çıkan ilk insan oldu. Fotoğraftaki Ed White, üç ay sonra.'},
 {y:1968,f:'g68',b:'Apollo 8',t:'Ay’ın çevresinden dönen ilk üç kişi. Bill Anders bu kareyi 24 Aralık’ta çekti.'},
 {y:1969,f:'n11',b:'Apollo 11',t:'Ay’a ilk iniş.'},
 {y:1971,f:'g71',b:'Apollo 15',t:'Arabayla gittiler. Üç günde 28 kilometre yol yaptılar.'},
 {y:1972,f:'n17',b:'Apollo 17',t:'Son yürüyenler. Sonra 53 yıl kimse Ay’ın yakınına gitmedi.'},
 {y:2022,f:'g22',b:'Artemis I',t:'İnsansız gitti, insansız döndü. Dünya’dan 432 bin kilometre uzaklaştı.'},
 {y:2024,f:'g24',b:'Alper Gezeravcı',t:'Uzaya çıkan ilk Türk, en sağda. Üç hafta kaldı.'},
 {y:2026,f:'g26',b:'Artemis II',t:'Dört kişi Ay’ın arkasından dolandı. 406 bin kilometreyle Dünya’dan en uzağa giden insanlar oldular.'},
 {y:2027,f:'g27',b:'AYAP-1',t:'Sıra bizde. Türkiye’nin ilk Ay aracı 2027’nin ilk yarısında kalkacak; inmeyecek, çevresinde dönecek.'}],
merak:[
 ['Bayrak niye dalgalı?','Dalgalanmıyor. Üstünde yatay bir çubuk var; tam açılmadı, kumaş kırışık kaldı.'],
 ['Yıldızlar nerede?','Ay’da sabahtı, yer pırıl pırıldı. Makine o ışığa ayarlıydı; soluk yıldızlar kareye çıkmadı.'],
 ['Neden dönmedik?','Altı kez inildi, sonra para kesildi. Artemis II 2026’da çevresinden döndü; yeni iniş 2028 için planlanıyor.'],
 ['Tuvalet nasıldı?','Elbisenin içinde bir torba vardı. Aldrin, Ay’da ilk çişini yapan benim diye övünür.'],
 ['O ayak izi kimin?','Aldrin’in. Toprağı denemek için bastı. İlk adımın fotoğrafı yok.'],
 ['Ne getirdiler?','21,5 kilo taş ve toz. En yaşlısı Dünya’daki çoğu taştan yaşlı.'],
 ['Ya dönemeselerdi?','Başkan Nixon için bir konuşma hazırdı: “Barış içinde keşfe gidenler, Ay’da huzur içinde yatacak.” Hiç okunmadı.'],
 ['Düğme mi kırıldı?','Kalkış motorunun şalteri kırıldı. Aldrin keçeli kalemle bastırdı, motor çalıştı.'],
 ['Bilgisayarı neydi?','4 kilobayt bellek. Bu karttaki tek bir fotoğraf onun yüz katı.'],
 ['Kalpleri nasıldı?','Armstrong’un kalbi inerken dakikada 150’yi geçti. Sesi hiç değişmedi.']],
kunye:[
 ['Fotoğraflar','NASA. Kapak ve vizör AS11-40-5903, portreler S69-31741 / 31742 / 31743, kalkış S69-39525, S69-39962 ve 6901000, roketin parçaları 6901000, kapsül S69-21294, pencere AS11-37-5437, Kartal AS11-44-6581 ve AS11-40-5927, görev merkezi S69-39815, ayak izi AS11-40-5877, Dünya AS11-36-5299 ve AS11-44-6642, ayna AS11-40-5948, denizdeki kapsül S69-21698, AYAP-1 karesindeki Ay AS11-44-6667, Armstrong AS11-37-5528.'],
 ['Tırmanan roket','NASA, Unsplash üzerinden.'],
 ['Öteki uçuşlar','NASA. AS12-49-7278, AS13-59-8500, AS14-66-9232, AS15-86-11603, AS15-88-11866, AS16-113-18339, AS17-147-22526, S65-30433, AS08-14-2383, art001e000672, iss070e083382, art002e009288.'],
 ['Ay haritaları','NASA/GSFC/Arizona Eyalet Üniversitesi: PIA14011 ve iniş yerinin uydu fotoğrafı PIA12909. Oyundaki büyük kraterler bu fotoğraftan, küçük taş ve çukurlar sonradan eklendi.'],
 ['Bilgisayarda çizilenler','Kapaktaki altın 11, Sputnik 1, geminin bilgisayarı ve lamba panosu. Kayalar ve toprak taramaları: Poly Haven (CC0).'],
 ['Sesler','NASA’nın Apollo 11 kaydı. Televizyon görüntüsüyle ses sonradan eşlendi. Deklanşör ve tuş sesleri bilgisayarda yapıldı.'],
 ['Görev saati','Kalkıştan beri geçen süre. Vizör, Ayna ve Herkes karelerinde yaklaşık.'],
 ['Yazı tipleri','Jost ve Chivo Mono (SIL Open Font License).']]
};
