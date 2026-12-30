export const sentences = [
  { id: 1, category: 'powitania', tokens: [
    { hr: 'Bok', pl: 'Cześć' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'kako', pl: 'jak', blank: true },
    { hr: 'si?', pl: 'się masz?' }
  ]},
  { id: 2, category: 'powitania', tokens: [
    { hr: 'Dobar dan', pl: 'Dzień dobry' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'drago mi je', pl: 'miło mi,' },
    { hr: 'što smo se upoznali.', pl: 'że się poznaliśmy.', blank: true }
  ]},
  { id: 3, category: 'powitania', tokens: [
    { hr: 'Dobra večer', pl: 'Dobry wieczór' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'kako je prošao', pl: 'jak minął', blank: true },
    { hr: 'dan?', pl: 'dzień?' }
  ]},
  { id: 4, category: 'powitania', tokens: [
    { hr: 'Doviđenja', pl: 'Do widzenia' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'vidimo se', pl: 'do zobaczenia' },
    { hr: 'sutra!', pl: 'jutro!', blank: true }
  ]},
  { id: 5, category: 'powitania', tokens: [
    { hr: 'Laku noć', pl: 'Dobranoc' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'spavaj', pl: 'śpij', blank: true },
    { hr: 'dobro.', pl: 'dobrze.' }
  ]},
  { id: 6, category: 'podstawy', tokens: [
    { hr: 'Zovem se', pl: 'Mam na imię', blank: true },
    { hr: 'Ana', pl: 'Ana' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'a ti?', pl: 'a ty?' }
  ]},
  { id: 7, category: 'podstawy', tokens: [
    { hr: 'Ne razumijem', pl: 'Nie rozumiem', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'možeš li', pl: 'możesz' },
    { hr: 'ponoviti?', pl: 'powtórzyć?' }
  ]},
  { id: 8, category: 'podstawy', tokens: [
    { hr: 'Hvala ti puno', pl: 'Bardzo dziękuję', blank: true },
    { hr: 'na pomoći.', pl: 'za pomoc.' }
  ]},
  { id: 9, category: 'podstawy', tokens: [
    { hr: 'Oprosti', pl: 'Przepraszam' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'gdje je', pl: 'gdzie jest' },
    { hr: 'kolodvor?', pl: 'dworzec?', blank: true }
  ]},
  { id: 10, category: 'podstawy', tokens: [
    { hr: 'Molim te', pl: 'Proszę' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'sjedni', pl: 'usiądź', blank: true },
    { hr: 'ovdje.', pl: 'tutaj.' }
  ]},
  { id: 11, category: 'restauracja', tokens: [
    { hr: 'Molim vas', pl: 'Poproszę o' },
    { hr: 'račun.', pl: 'rachunek.', blank: true }
  ]},
  { id: 12, category: 'restauracja', tokens: [
    { hr: 'Ova juha', pl: 'Ta zupa' },
    { hr: 'je stvarno', pl: 'jest naprawdę' },
    { hr: 'ukusna.', pl: 'pyszna.', blank: true }
  ]},
  { id: 13, category: 'restauracja', tokens: [
    { hr: 'Mogu li', pl: 'Czy mogę' },
    { hr: 'vidjeti', pl: 'zobaczyć', blank: true },
    { hr: 'jelovnik?', pl: 'menu?' }
  ]},
  { id: 14, category: 'restauracja', tokens: [
    { hr: 'Htio bih', pl: 'Chciałbym' },
    { hr: 'naručiti', pl: 'zamówić', blank: true },
    { hr: 'kavu', pl: 'kawę' },
    { hr: 'i', pl: 'i' },
    { hr: 'kolač.', pl: 'ciastko.' }
  ]},
  { id: 15, category: 'restauracja', tokens: [
    { hr: 'Stol', pl: 'Stolik' },
    { hr: 'za dvije osobe', pl: 'dla dwóch osób', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 16, category: 'zakupy', tokens: [
    { hr: 'Koliko košta', pl: 'Ile kosztuje', blank: true },
    { hr: 'ova košulja?', pl: 'ta koszula?' }
  ]},
  { id: 17, category: 'zakupy', tokens: [
    { hr: 'Imate li', pl: 'Czy macie' },
    { hr: 'ovaj džemper', pl: 'ten sweter' },
    { hr: 'u drugoj', pl: 'w innym' },
    { hr: 'boji?', pl: 'kolorze?', blank: true }
  ]},
  { id: 18, category: 'zakupy', tokens: [
    { hr: 'Tražim', pl: 'Szukam', blank: true },
    { hr: 'poklon', pl: 'prezentu' },
    { hr: 'za svoju mamu.', pl: 'dla mojej mamy.' }
  ]},
  { id: 19, category: 'zakupy', tokens: [
    { hr: 'Mogu li', pl: 'Czy mogę' },
    { hr: 'platiti', pl: 'zapłacić', blank: true },
    { hr: 'karticom?', pl: 'kartą?' }
  ]},
  { id: 20, category: 'zakupy', tokens: [
    { hr: 'Ove cipele', pl: 'Te buty' },
    { hr: 'su', pl: 'są' },
    { hr: 'premale.', pl: 'za małe.', blank: true }
  ]},
  { id: 21, category: 'czas', tokens: [
    { hr: 'Koliko je sad', pl: 'Która jest teraz', blank: true },
    { hr: 'sati?', pl: 'godzina?' }
  ]},
  { id: 22, category: 'czas', tokens: [
    { hr: 'Vlak', pl: 'Pociąg' },
    { hr: 'polazi', pl: 'odjeżdża', blank: true },
    { hr: 'u osam ujutro.', pl: 'o ósmej rano.' }
  ]},
  { id: 23, category: 'czas', tokens: [
    { hr: 'Nađimo se', pl: 'Spotkajmy się', blank: true },
    { hr: 'sutra poslijepodne.', pl: 'jutro po południu.' }
  ]},
  { id: 24, category: 'czas', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'puno posla', pl: 'dużo pracy', blank: true },
    { hr: 'ovaj tjedan.', pl: 'w tym tygodniu.' }
  ]},
  { id: 25, category: 'czas', tokens: [
    { hr: 'Jučer', pl: 'Wczoraj' },
    { hr: 'je padala kiša', pl: 'padał deszcz', blank: true },
    { hr: 'cijeli dan.', pl: 'cały dzień.' }
  ]},
  { id: 26, category: 'rodzina', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'dvije sestre', pl: 'dwie siostry', blank: true },
    { hr: 'i', pl: 'i' },
    { hr: 'jednog brata.', pl: 'jednego brata.' }
  ]},
  { id: 27, category: 'rodzina', tokens: [
    { hr: 'Moji roditelji', pl: 'Moi rodzice' },
    { hr: 'žive', pl: 'mieszkają', blank: true },
    { hr: 'u malom gradu.', pl: 'w małym mieście.' }
  ]},
  { id: 28, category: 'rodzina', tokens: [
    { hr: 'Moj djed', pl: 'Mój dziadek' },
    { hr: 'priča', pl: 'opowiada', blank: true },
    { hr: 'divne priče.', pl: 'wspaniałe historie.' }
  ]},
  { id: 29, category: 'rodzina', tokens: [
    { hr: 'Ona je', pl: 'Ona jest' },
    { hr: 'moja najbolja', pl: 'moją najlepszą' },
    { hr: 'prijateljica.', pl: 'przyjaciółką.', blank: true }
  ]},
  { id: 30, category: 'rodzina', tokens: [
    { hr: 'Naša obitelj', pl: 'Nasza rodzina', blank: true },
    { hr: 'se sastaje', pl: 'spotyka się' },
    { hr: 'svake nedjelje.', pl: 'w każdą niedzielę.' }
  ]},
  { id: 31, category: 'uczucia', tokens: [
    { hr: 'Ja sam', pl: 'Jestem' },
    { hr: 'danas', pl: 'dzisiaj' },
    { hr: 'jako sretan.', pl: 'bardzo szczęśliwy.', blank: true }
  ]},
  { id: 32, category: 'uczucia', tokens: [
    { hr: 'Malo se', pl: 'Trochę się' },
    { hr: 'bojim', pl: 'boję', blank: true },
    { hr: 'mraka.', pl: 'ciemności.' }
  ]},
  { id: 33, category: 'uczucia', tokens: [
    { hr: 'To je bio', pl: 'To było' },
    { hr: 'stvarno tužan', pl: 'naprawdę smutne', blank: true },
    { hr: 'događaj.', pl: 'wydarzenie.' }
  ]},
  { id: 34, category: 'uczucia', tokens: [
    { hr: 'Jako se', pl: 'Bardzo się' },
    { hr: 'veselim', pl: 'cieszę', blank: true },
    { hr: 'odmoru.', pl: 'na urlop.' }
  ]},
  { id: 35, category: 'uczucia', tokens: [
    { hr: 'Osjećam se', pl: 'Czuję się', blank: true },
    { hr: 'danas', pl: 'dzisiaj' },
    { hr: 'jako umorno.', pl: 'bardzo zmęczony.' }
  ]},
  { id: 36, category: 'pogoda', tokens: [
    { hr: 'Danas', pl: 'Dzisiaj' },
    { hr: 'je', pl: 'jest' },
    { hr: 'jako sunčano.', pl: 'bardzo słonecznie.', blank: true }
  ]},
  { id: 37, category: 'pogoda', tokens: [
    { hr: 'Zimi ovdje', pl: 'Zimą tutaj' },
    { hr: 'često pada', pl: 'często pada' },
    { hr: 'snijeg.', pl: 'śnieg.', blank: true }
  ]},
  { id: 38, category: 'pogoda', tokens: [
    { hr: 'Sutra će puhati', pl: 'Jutro będzie wiał' },
    { hr: 'jak', pl: 'silny' },
    { hr: 'vjetar.', pl: 'wiatr.', blank: true }
  ]},
  { id: 39, category: 'pogoda', tokens: [
    { hr: 'Ljeti', pl: 'Latem', blank: true },
    { hr: 'je ovdje', pl: 'jest tu' },
    { hr: 'jako vruće.', pl: 'bardzo gorąco.' }
  ]},
  { id: 40, category: 'pogoda', tokens: [
    { hr: 'Nebo', pl: 'Niebo' },
    { hr: 'je danas', pl: 'jest dzisiaj' },
    { hr: 'potpuno oblačno.', pl: 'całkiem zachmurzone.', blank: true }
  ]},
  { id: 41, category: 'podroze', tokens: [
    { hr: 'Sutra', pl: 'Jutro' },
    { hr: 'letimo avionom', pl: 'lecimy samolotem', blank: true },
    { hr: 'u Zagreb.', pl: 'do Zagrzebia.' }
  ]},
  { id: 42, category: 'podroze', tokens: [
    { hr: 'Ovaj grad', pl: 'To miasto' },
    { hr: 'ima', pl: 'ma' },
    { hr: 'prekrasnu staru gradsku jezgru.', pl: 'piękną starówkę.', blank: true }
  ]},
  { id: 43, category: 'podroze', tokens: [
    { hr: 'Izgubili smo se', pl: 'Zgubiliśmy się', blank: true },
    { hr: 'u uskim uličicama.', pl: 'w wąskich uliczkach.' }
  ]},
  { id: 44, category: 'podroze', tokens: [
    { hr: 'More', pl: 'Morze' },
    { hr: 'je odavde', pl: 'jest stąd' },
    { hr: 'jako blizu.', pl: 'bardzo blisko.', blank: true }
  ]},
  { id: 45, category: 'podroze', tokens: [
    { hr: 'Ovaj otok', pl: 'Ta wyspa' },
    { hr: 'je stvarno', pl: 'jest naprawdę' },
    { hr: 'šarmantan.', pl: 'urokliwy.', blank: true }
  ]},
  { id: 46, category: 'praca', tokens: [
    { hr: 'Radim', pl: 'Pracuję', blank: true },
    { hr: 'svaki dan', pl: 'codziennie' },
    { hr: 'od osam do četiri.', pl: 'od ósmej do czwartej.' }
  ]},
  { id: 47, category: 'praca', tokens: [
    { hr: 'Moj šef', pl: 'Mój szef' },
    { hr: 'je jako', pl: 'jest bardzo' },
    { hr: 'zahtjevan.', pl: 'wymagający.', blank: true }
  ]},
  { id: 48, category: 'praca', tokens: [
    { hr: 'Imam danas', pl: 'Mam dzisiaj' },
    { hr: 'važan sastanak', pl: 'ważne spotkanie', blank: true },
    { hr: 'na poslu.', pl: 'w pracy.' }
  ]},
  { id: 49, category: 'praca', tokens: [
    { hr: 'Tražim', pl: 'Szukam', blank: true },
    { hr: 'novi posao', pl: 'nowej pracy' },
    { hr: 'već mjesec dana.', pl: 'od miesiąca.' }
  ]},
  { id: 50, category: 'praca', tokens: [
    { hr: 'Ovaj projekt', pl: 'Ten projekt' },
    { hr: 'moramo', pl: 'musimy' },
    { hr: 'završiti', pl: 'skończyć', blank: true },
    { hr: 'do petka.', pl: 'do piątku.' }
  ]},
  { id: 51, category: 'pytania', tokens: [
    { hr: 'Gdje je', pl: 'Gdzie jest', blank: true },
    { hr: 'WC?', pl: 'WC?' }
  ]},
  { id: 53, category: 'pytania', tokens: [
    { hr: 'Govorite li', pl: 'Czy mówi pan', blank: true },
    { hr: 'engleski?', pl: 'po angielsku?' }
  ]},
  { id: 54, category: 'pytania', tokens: [
    { hr: 'Zašto', pl: 'Dlaczego', blank: true },
    { hr: 'ne dolaziš?', pl: 'nie przychodzisz?' }
  ]},
  { id: 55, category: 'pytania', tokens: [
    { hr: 'Tko', pl: 'Kto', blank: true },
    { hr: 'je ovo?', pl: 'to jest?' }
  ]},
  { id: 56, category: 'liczby', tokens: [
    { hr: 'Trebam', pl: 'Potrzebuję', blank: true },
    { hr: 'dva kilograma.', pl: 'dwóch kilogramów.' }
  ]},
  { id: 57, category: 'liczby', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'samo', pl: 'tylko', blank: true },
    { hr: 'pet minuta.', pl: 'pięć minut.' }
  ]},
  { id: 58, category: 'liczby', tokens: [
    { hr: 'To je', pl: 'To jest' },
    { hr: 'previše', pl: 'za dużo', blank: true },
    { hr: 'novca.', pl: 'pieniędzy.' }
  ]},
  { id: 59, category: 'liczby', tokens: [
    { hr: 'Trebam', pl: 'Potrzebuję' },
    { hr: 'malo', pl: 'trochę', blank: true },
    { hr: 'vremena.', pl: 'czasu.' }
  ]},
  { id: 60, category: 'liczby', tokens: [
    { hr: 'Nemam', pl: 'Nie mam', blank: true },
    { hr: 'više', pl: 'już' },
    { hr: 'novca.', pl: 'pieniędzy.' }
  ]},
  { id: 61, category: 'kierunki', tokens: [
    { hr: 'Idi', pl: 'Idź' },
    { hr: 'ravno', pl: 'prosto', blank: true },
    { hr: 'naprijed.', pl: 'przed siebie.' }
  ]},
  { id: 62, category: 'kierunki', tokens: [
    { hr: 'Skreni', pl: 'Skręć' },
    { hr: 'lijevo', pl: 'w lewo', blank: true },
    { hr: 'ovdje.', pl: 'tutaj.' }
  ]},
  { id: 63, category: 'kierunki', tokens: [
    { hr: 'Blizu je', pl: 'Jest blisko', blank: true },
    { hr: 'odavde.', pl: 'stąd.' }
  ]},
  { id: 64, category: 'kierunki', tokens: [
    { hr: 'To je', pl: 'To jest' },
    { hr: 'jako', pl: 'bardzo' },
    { hr: 'daleko.', pl: 'daleko.', blank: true }
  ]},
  { id: 65, category: 'kierunki', tokens: [
    { hr: 'Izgubio', pl: 'Zgubiłem', blank: true },
    { hr: 'sam se.', pl: 'się.' }
  ]},
  { id: 66, category: 'zdrowie', tokens: [
    { hr: 'Boli me', pl: 'Boli mnie', blank: true },
    { hr: 'glava.', pl: 'głowa.' }
  ]},
  { id: 67, category: 'zdrowie', tokens: [
    { hr: 'Trebam', pl: 'Potrzebuję' },
    { hr: 'liječnika.', pl: 'lekarza.', blank: true }
  ]},
  { id: 68, category: 'zdrowie', tokens: [
    { hr: 'Osjećam se', pl: 'Czuję się' },
    { hr: 'loše.', pl: 'źle.', blank: true }
  ]},
  { id: 69, category: 'zdrowie', tokens: [
    { hr: 'Gdje je', pl: 'Gdzie jest' },
    { hr: 'ljekarna?', pl: 'apteka?', blank: true }
  ]},
  { id: 70, category: 'zdrowie', tokens: [
    { hr: 'Trebam', pl: 'Potrzebuję', blank: true },
    { hr: 'pomoć.', pl: 'pomocy.' }
  ]},
  { id: 71, category: 'jedzenie', tokens: [
    { hr: 'Ja sam', pl: 'Jestem' },
    { hr: 'gladan.', pl: 'głodny.', blank: true }
  ]},
  { id: 72, category: 'jedzenie', tokens: [
    { hr: 'Ja sam', pl: 'Jestem' },
    { hr: 'žedan.', pl: 'spragniony.', blank: true }
  ]},
  { id: 73, category: 'jedzenie', tokens: [
    { hr: 'Volim', pl: 'Lubię', blank: true },
    { hr: 'ovo jelo.', pl: 'to danie.' }
  ]},
  { id: 74, category: 'jedzenie', tokens: [
    { hr: 'Ne jedem', pl: 'Nie jem' },
    { hr: 'meso.', pl: 'mięsa.', blank: true }
  ]},
  { id: 75, category: 'jedzenie', tokens: [
    { hr: 'Voda bez', pl: 'Woda bez' },
    { hr: 'plina', pl: 'gazu', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 76, category: 'dom', tokens: [
    { hr: 'Gdje', pl: 'Gdzie' },
    { hr: 'živiš?', pl: 'mieszkasz?', blank: true }
  ]},
  { id: 77, category: 'dom', tokens: [
    { hr: 'Moj stan', pl: 'Moje mieszkanie' },
    { hr: 'je', pl: 'jest' },
    { hr: 'malen.', pl: 'małe.', blank: true }
  ]},
  { id: 78, category: 'dom', tokens: [
    { hr: 'Zatvori', pl: 'Zamknij', blank: true },
    { hr: 'vrata', pl: 'drzwi' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 79, category: 'dom', tokens: [
    { hr: 'Otvori', pl: 'Otwórz' },
    { hr: 'prozor.', pl: 'okno.', blank: true }
  ]},
  { id: 80, category: 'dom', tokens: [
    { hr: 'Ovo je', pl: 'To jest' },
    { hr: 'moja soba.', pl: 'mój pokój.', blank: true }
  ]},
  { id: 81, category: 'transport', tokens: [
    { hr: 'Kamo', pl: 'Dokąd', blank: true },
    { hr: 'ideš?', pl: 'idziesz?' }
  ]},
  { id: 82, category: 'transport', tokens: [
    { hr: 'Autobus', pl: 'Autobus' },
    { hr: 'kasni.', pl: 'się spóźnia.', blank: true }
  ]},
  { id: 83, category: 'transport', tokens: [
    { hr: 'Idem', pl: 'Idę', blank: true },
    { hr: 'kući.', pl: 'do domu.' }
  ]},
  { id: 84, category: 'transport', tokens: [
    { hr: 'Trebam', pl: 'Potrzebuję' },
    { hr: 'taksi.', pl: 'taksówki.', blank: true }
  ]},
  { id: 85, category: 'transport', tokens: [
    { hr: 'Koliko', pl: 'Ile', blank: true },
    { hr: 'traje put?', pl: 'trwa podróż?' }
  ]},
  { id: 86, category: 'codzienne', tokens: [
    { hr: 'Nema', pl: 'Nie ma', blank: true },
    { hr: 'problema.', pl: 'problemu.' }
  ]},
  { id: 87, category: 'codzienne', tokens: [
    { hr: 'Naravno', pl: 'Oczywiście', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 's veseljem!', pl: 'z przyjemnością!' }
  ]},
  { id: 88, category: 'codzienne', tokens: [
    { hr: 'Nisam', pl: 'Nie jestem', blank: true },
    { hr: 'siguran.', pl: 'pewien.' }
  ]},
  { id: 89, category: 'codzienne', tokens: [
    { hr: 'To je', pl: 'To jest' },
    { hr: 'dobra ideja.', pl: 'dobry pomysł.', blank: true }
  ]},
  { id: 90, category: 'codzienne', tokens: [
    { hr: 'Ne', pl: 'Nie' },
    { hr: 'brini.', pl: 'martw się.', blank: true }
  ]},
  { id: 92, category: 'codzienne', tokens: [
    { hr: 'Sve je', pl: 'Wszystko jest' },
    { hr: 'u redu.', pl: 'w porządku.', blank: true }
  ]},
  { id: 93, category: 'codzienne', tokens: [
    { hr: 'Nema', pl: 'Nie ma' },
    { hr: 'na čemu.', pl: 'za co.', blank: true }
  ]},
  { id: 94, category: 'towarzyskie', tokens: [
    { hr: 'Sretan', pl: 'Wszystkiego', blank: true },
    { hr: 'rođendan!', pl: 'najlepszego!' }
  ]},
  { id: 95, category: 'towarzyskie', tokens: [
    { hr: 'Živjeli', pl: 'Na zdrowie', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'prijatelji!', pl: 'przyjaciele!' }
  ]},
  { id: 96, category: 'towarzyskie', tokens: [
    { hr: 'Dobar tek', pl: 'Smacznego', blank: true },
    { hr: 'svima!', pl: 'wszystkim!' }
  ]},
  { id: 97, category: 'towarzyskie', tokens: [
    { hr: 'Sretan', pl: 'Szczęśliwej', blank: true },
    { hr: 'put!', pl: 'podróży!' }
  ]},
  { id: 98, category: 'uczucia', tokens: [
    { hr: 'Nedostaješ', pl: 'Tęsknię', blank: true },
    { hr: 'mi.', pl: 'za tobą.' }
  ]},
  { id: 99, category: 'uczucia', tokens: [
    { hr: 'Volim', pl: 'Kocham', blank: true },
    { hr: 'te.', pl: 'cię.' }
  ]},
  { id: 105, category: 'powitania', tokens: [
    { hr: 'Ugodan', pl: 'Miłego', blank: true },
    { hr: 'dan!', pl: 'dnia!' }
  ]},
  { id: 106, category: 'podstawy', tokens: [
    { hr: 'Kako se', pl: 'Jak' },
    { hr: 'zoveš?', pl: 'masz na imię?', blank: true }
  ]},
  { id: 107, category: 'podstawy', tokens: [
    { hr: 'Odakle', pl: 'Skąd', blank: true },
    { hr: 'si?', pl: 'jesteś?' }
  ]},
  { id: 108, category: 'podstawy', tokens: [
    { hr: 'Ne govorim', pl: 'Nie mówię', blank: true },
    { hr: 'dobro hrvatski.', pl: 'dobrze po chorwacku.' }
  ]},
  { id: 109, category: 'podstawy', tokens: [
    { hr: 'Možete li', pl: 'Czy może pan/pani' },
    { hr: 'govoriti', pl: 'mówić', blank: true },
    { hr: 'sporije?', pl: 'wolniej?' }
  ]},
  { id: 110, category: 'podstawy', tokens: [
    { hr: 'Kako se to', pl: 'Jak to się' },
    { hr: 'kaže', pl: 'mówi', blank: true },
    { hr: 'na hrvatskom?', pl: 'po chorwacku?' }
  ]},
  { id: 111, category: 'restauracja', tokens: [
    { hr: 'Što', pl: 'Co', blank: true },
    { hr: 'preporučujete?', pl: 'pan/pani poleca?' }
  ]},
  { id: 112, category: 'restauracja', tokens: [
    { hr: 'Imate li', pl: 'Czy macie' },
    { hr: 'slobodan', pl: 'wolny', blank: true },
    { hr: 'stol?', pl: 'stolik?' }
  ]},
  { id: 113, category: 'restauracja', tokens: [
    { hr: 'Za mene', pl: 'Dla mnie' },
    { hr: 'salatu', pl: 'sałatkę', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 114, category: 'restauracja', tokens: [
    { hr: 'Bez', pl: 'Bez', blank: true },
    { hr: 'luka', pl: 'cebuli' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 115, category: 'restauracja', tokens: [
    { hr: 'Ima li', pl: 'Czy są' },
    { hr: 'vegetarijanskih jela?', pl: 'dania wegetariańskie?', blank: true }
  ]},
  { id: 117, category: 'zakupy', tokens: [
    { hr: 'Imate li ovo', pl: 'Czy macie to' },
    { hr: 'u većoj', pl: 'w większym', blank: true },
    { hr: 'veličini?', pl: 'rozmiarze?' }
  ]},
  { id: 118, category: 'zakupy', tokens: [
    { hr: 'Mogu li ovo', pl: 'Czy mogę to' },
    { hr: 'probati?', pl: 'przymierzyć?', blank: true }
  ]},
  { id: 119, category: 'zakupy', tokens: [
    { hr: 'Samo', pl: 'Tylko', blank: true },
    { hr: 'gledam', pl: 'oglądam' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'hvala.', pl: 'dziękuję.' }
  ]},
  { id: 120, category: 'zakupy', tokens: [
    { hr: 'Gdje je', pl: 'Gdzie jest' },
    { hr: 'blagajna?', pl: 'kasa?', blank: true }
  ]},
  { id: 121, category: 'czas', tokens: [
    { hr: 'Vidimo se', pl: 'Widzimy się' },
    { hr: 'u šest sati.', pl: 'o szóstej.', blank: true }
  ]},
  { id: 122, category: 'czas', tokens: [
    { hr: 'Kasnim', pl: 'Spóźnię się', blank: true },
    { hr: 'deset minuta.', pl: 'o dziesięć minut.' }
  ]},
  { id: 123, category: 'czas', tokens: [
    { hr: 'Nemam', pl: 'Nie mam', blank: true },
    { hr: 'vremena danas.', pl: 'dzisiaj czasu.' }
  ]},
  { id: 124, category: 'czas', tokens: [
    { hr: 'Koliko dugo', pl: 'Jak długo' },
    { hr: 'ćeš ostati?', pl: 'zostaniesz?', blank: true }
  ]},
  { id: 125, category: 'czas', tokens: [
    { hr: 'Vidimo se', pl: 'Widzimy się' },
    { hr: 'sljedeći tjedan.', pl: 'w przyszłym tygodniu.', blank: true }
  ]},
  { id: 126, category: 'rodzina', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'mlađeg', pl: 'młodszego', blank: true },
    { hr: 'brata.', pl: 'brata.' }
  ]},
  { id: 127, category: 'rodzina', tokens: [
    { hr: 'Moja sestra', pl: 'Moja siostra' },
    { hr: 'živi', pl: 'mieszka', blank: true },
    { hr: 'u Splitu.', pl: 'w Splicie.' }
  ]},
  { id: 128, category: 'rodzina', tokens: [
    { hr: 'Moji roditelji', pl: 'Moi rodzice' },
    { hr: 'dolaze', pl: 'przyjeżdżają', blank: true },
    { hr: 'sutra.', pl: 'jutro.' }
  ]},
  { id: 129, category: 'rodzina', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'veliku', pl: 'dużą', blank: true },
    { hr: 'obitelj.', pl: 'rodzinę.' }
  ]},
  { id: 130, category: 'rodzina', tokens: [
    { hr: 'Moja baka', pl: 'Moja babcia' },
    { hr: 'živi', pl: 'mieszka', blank: true },
    { hr: 'blizu nas.', pl: 'blisko nas.' }
  ]},
  { id: 131, category: 'uczucia', tokens: [
    { hr: 'Sretan sam', pl: 'Cieszę się,', blank: true },
    { hr: 'što si ovdje.', pl: 'że tu jesteś.' }
  ]},
  { id: 134, category: 'uczucia', tokens: [
    { hr: 'Drago mi je', pl: 'Cieszę się', blank: true },
    { hr: 'zbog tebe.', pl: 'z twojego powodu.' }
  ]},
  { id: 135, category: 'uczucia', tokens: [
    { hr: 'Nemoj se', pl: 'Nie', blank: true },
    { hr: 'ljutiti.', pl: 'złość się.' }
  ]},
  { id: 136, category: 'pogoda', tokens: [
    { hr: 'Danas je', pl: 'Dzisiaj jest' },
    { hr: 'lijepo', pl: 'ładna', blank: true },
    { hr: 'vrijeme.', pl: 'pogoda.' }
  ]},
  { id: 137, category: 'pogoda', tokens: [
    { hr: 'Pada', pl: 'Pada', blank: true },
    { hr: 'jaka kiša.', pl: 'ulewny deszcz.' }
  ]},
  { id: 138, category: 'pogoda', tokens: [
    { hr: 'Danas je', pl: 'Dzisiaj jest' },
    { hr: 'dosta', pl: 'dość', blank: true },
    { hr: 'hladno.', pl: 'zimno.' }
  ]},
  { id: 139, category: 'pogoda', tokens: [
    { hr: 'Nadam se', pl: 'Mam nadzieję,', blank: true },
    { hr: 'da će sutra biti', pl: 'że jutro będzie' },
    { hr: 'sunčano.', pl: 'słonecznie.' }
  ]},
  { id: 143, category: 'podroze', tokens: [
    { hr: 'Želim', pl: 'Chcę', blank: true },
    { hr: 'posjetiti Dubrovnik.', pl: 'odwiedzić Dubrownik.' }
  ]},
  { id: 144, category: 'podroze', tokens: [
    { hr: 'Gdje je', pl: 'Gdzie jest' },
    { hr: 'najbliža', pl: 'najbliższy', blank: true },
    { hr: 'autobusna stanica?', pl: 'przystanek autobusowy?' }
  ]},
  { id: 145, category: 'podroze', tokens: [
    { hr: 'Koliko je', pl: 'Jak' },
    { hr: 'udaljeno', pl: 'daleko', blank: true },
    { hr: 'odavde?', pl: 'jest stąd?' }
  ]},
  { id: 146, category: 'praca', tokens: [
    { hr: 'Danas radim', pl: 'Dzisiaj pracuję', blank: true },
    { hr: 'od kuće.', pl: 'z domu.' }
  ]},
  { id: 147, category: 'praca', tokens: [
    { hr: 'Moram', pl: 'Muszę' },
    { hr: 'završiti', pl: 'skończyć', blank: true },
    { hr: 'ovaj posao danas.', pl: 'tę pracę dzisiaj.' }
  ]},
  { id: 149, category: 'praca', tokens: [
    { hr: 'Radim ovdje', pl: 'Pracuję tutaj' },
    { hr: 'već tri', pl: 'od trzech', blank: true },
    { hr: 'godine.', pl: 'lat.' }
  ]},
  { id: 150, category: 'praca', tokens: [
    { hr: 'Možemo', pl: 'Możemy' },
    { hr: 'razgovarati', pl: 'porozmawiać', blank: true },
    { hr: 'o tome sutra.', pl: 'o tym jutro.' }
  ]},
  { id: 151, category: 'dom', tokens: [
    { hr: 'Gdje su', pl: 'Gdzie są' },
    { hr: 'ključevi?', pl: 'klucze?', blank: true }
  ]},
  { id: 152, category: 'dom', tokens: [
    { hr: 'Moram', pl: 'Muszę' },
    { hr: 'pospremiti', pl: 'posprzątać', blank: true },
    { hr: 'stan.', pl: 'mieszkanie.' }
  ]},
  { id: 153, category: 'dom', tokens: [
    { hr: 'Kuhinja je', pl: 'Kuchnia jest' },
    { hr: 'odmah desno.', pl: 'od razu po prawej.', blank: true }
  ]},
  { id: 155, category: 'dom', tokens: [
    { hr: 'Moram', pl: 'Muszę' },
    { hr: 'oprati', pl: 'umyć', blank: true },
    { hr: 'suđe.', pl: 'naczynia.' }
  ]},
  { id: 156, category: 'dom', tokens: [
    { hr: 'Možeš li', pl: 'Możesz' },
    { hr: 'zatvoriti', pl: 'zamknąć', blank: true },
    { hr: 'prozor?', pl: 'okno?' }
  ]},
  { id: 157, category: 'dom', tokens: [
    { hr: 'U stanu je', pl: 'W mieszkaniu jest' },
    { hr: 'previše', pl: 'za', blank: true },
    { hr: 'hladno.', pl: 'zimno.' }
  ]},
  { id: 158, category: 'dom', tokens: [
    { hr: 'Gdje mogu', pl: 'Gdzie mogę' },
    { hr: 'ostaviti', pl: 'zostawić', blank: true },
    { hr: 'cipele?', pl: 'buty?' }
  ]},
  { id: 159, category: 'dom', tokens: [
    { hr: 'Moramo', pl: 'Musimy' },
    { hr: 'kupiti', pl: 'kupić', blank: true },
    { hr: 'novi stol.', pl: 'nowy stół.' }
  ]},
  { id: 160, category: 'dom', tokens: [
    { hr: 'Idem', pl: 'Idę' },
    { hr: 'rano', pl: 'wcześnie', blank: true },
    { hr: 'spavati.', pl: 'spać.' }
  ]},
  { id: 161, category: 'jedzenie', tokens: [
    { hr: 'Što ćemo', pl: 'Co' },
    { hr: 'danas', pl: 'dzisiaj', blank: true },
    { hr: 'kuhati?', pl: 'ugotujemy?' }
  ]},
  { id: 163, category: 'jedzenie', tokens: [
    { hr: 'Ovo je jako', pl: 'To jest bardzo' },
    { hr: 'ukusno.', pl: 'smaczne.', blank: true }
  ]},
  { id: 164, category: 'jedzenie', tokens: [
    { hr: 'Hoćeš li još', pl: 'Chcesz jeszcze' },
    { hr: 'malo?', pl: 'trochę?', blank: true }
  ]},
  { id: 165, category: 'jedzenie', tokens: [
    { hr: 'Ne volim', pl: 'Nie lubię', blank: true },
    { hr: 'previše slatku hranu.', pl: 'zbyt słodkiego jedzenia.' }
  ]},
  { id: 166, category: 'jedzenie', tokens: [
    { hr: 'Možeš li mi', pl: 'Możesz mi' },
    { hr: 'dodati', pl: 'podać', blank: true },
    { hr: 'sol?', pl: 'sól?' }
  ]},
  { id: 167, category: 'jedzenie', tokens: [
    { hr: 'Imamo li', pl: 'Czy mamy' },
    { hr: 'dovoljno', pl: 'wystarczająco dużo', blank: true },
    { hr: 'kruha?', pl: 'chleba?' }
  ]},
  { id: 168, category: 'jedzenie', tokens: [
    { hr: 'Ovo meso je još', pl: 'To mięso jest jeszcze' },
    { hr: 'sirovo.', pl: 'surowe.', blank: true }
  ]},
  { id: 169, category: 'jedzenie', tokens: [
    { hr: 'Već sam', pl: 'Już' },
    { hr: 'doručkovao.', pl: 'jadłem śniadanie.', blank: true }
  ]},
  { id: 170, category: 'jedzenie', tokens: [
    { hr: 'Jesi li već', pl: 'Jadłeś już' },
    { hr: 'ručao?', pl: 'obiad?', blank: true }
  ]},
  { id: 171, category: 'pice', tokens: [
    { hr: 'Mogu li dobiti', pl: 'Czy mogę prosić o' },
    { hr: 'čašu', pl: 'szklankę', blank: true },
    { hr: 'vode?', pl: 'wody?' }
  ]},
  { id: 172, category: 'pice', tokens: [
    { hr: 'Želiš li nešto', pl: 'Chcesz się czegoś' },
    { hr: 'popiti?', pl: 'napić?', blank: true }
  ]},
  { id: 173, category: 'pice', tokens: [
    { hr: 'Ja bih', pl: 'Poproszę' },
    { hr: 'jednu', pl: 'jedną', blank: true },
    { hr: 'kavu.', pl: 'kawę.' }
  ]},
  { id: 174, category: 'pice', tokens: [
    { hr: 'Bez', pl: 'Bez' },
    { hr: 'šećera', pl: 'cukru', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 175, category: 'pice', tokens: [
    { hr: 'Može još', pl: 'Może jeszcze' },
    { hr: 'jedna', pl: 'jedna', blank: true },
    { hr: 'čaša?', pl: 'szklanka?' }
  ]},
  { id: 176, category: 'pice', tokens: [
    { hr: 'Radije bih', pl: 'Wolałbym', blank: true },
    { hr: 'čaj.', pl: 'herbatę.' }
  ]},
  { id: 177, category: 'pice', tokens: [
    { hr: 'Je li ovo', pl: 'Czy to jest' },
    { hr: 'mineralna', pl: 'mineralna', blank: true },
    { hr: 'voda?', pl: 'woda?' }
  ]},
  { id: 178, category: 'pice', tokens: [
    { hr: 'Popio sam samo', pl: 'Wypiłem tylko' },
    { hr: 'jednu', pl: 'jedną', blank: true },
    { hr: 'čašu.', pl: 'szklankę.' }
  ]},
  { id: 180, category: 'pice', tokens: [
    { hr: 'Hoćeš', pl: 'Chcesz' },
    { hr: 'kavu', pl: 'kawę', blank: true },
    { hr: 'ili čaj?', pl: 'czy herbatę?' }
  ]},
  { id: 182, category: 'zdrowie', tokens: [
    { hr: 'Boli me', pl: 'Boli mnie' },
    { hr: 'grlo.', pl: 'gardło.', blank: true }
  ]},
  { id: 183, category: 'zdrowie', tokens: [
    { hr: 'Imam', pl: 'Mam', blank: true },
    { hr: 'temperaturu.', pl: 'gorączkę.' }
  ]},
  { id: 185, category: 'zdrowie', tokens: [
    { hr: 'Imate li nešto', pl: 'Czy mają państwo coś' },
    { hr: 'protiv bolova?', pl: 'przeciwbólowego?', blank: true }
  ]},
  { id: 186, category: 'zdrowie', tokens: [
    { hr: 'Koliko puta dnevno', pl: 'Ile razy dziennie' },
    { hr: 'trebam uzeti', pl: 'mam przyjmować', blank: true },
    { hr: 'lijek?', pl: 'lek?' }
  ]},
  { id: 187, category: 'zdrowie', tokens: [
    { hr: 'Alergičan sam', pl: 'Mam alergię', blank: true },
    { hr: 'na penicilin.', pl: 'na penicylinę.' }
  ]},
  { id: 188, category: 'zdrowie', tokens: [
    { hr: 'Odavno me', pl: 'Od dawna' },
    { hr: 'bole', pl: 'bolą mnie', blank: true },
    { hr: 'leđa.', pl: 'plecy.' }
  ]},
  { id: 189, category: 'zdrowie', tokens: [
    { hr: 'Trebam se malo', pl: 'Muszę trochę' },
    { hr: 'odmoriti.', pl: 'odpocząć.', blank: true }
  ]},
  { id: 190, category: 'zdrowie', tokens: [
    { hr: 'Sad se osjećam', pl: 'Teraz czuję się' },
    { hr: 'puno bolje.', pl: 'o wiele lepiej.', blank: true }
  ]},
  { id: 191, category: 'transport', tokens: [
    { hr: 'Kada', pl: 'Kiedy', blank: true },
    { hr: 'polazi sljedeći autobus?', pl: 'odjeżdża następny autobus?' }
  ]},
  { id: 192, category: 'transport', tokens: [
    { hr: 'Gdje mogu', pl: 'Gdzie mogę' },
    { hr: 'kupiti', pl: 'kupić', blank: true },
    { hr: 'kartu za autobus?', pl: 'bilet autobusowy?' }
  ]},
  { id: 193, category: 'transport', tokens: [
    { hr: 'Ide li', pl: 'Czy' },
    { hr: 'ovaj autobus', pl: 'ten autobus' },
    { hr: 'u centar?', pl: 'jedzie do centrum?', blank: true }
  ]},
  { id: 194, category: 'transport', tokens: [
    { hr: 'Gdje trebam', pl: 'Gdzie muszę' },
    { hr: 'izaći?', pl: 'wysiąść?', blank: true }
  ]},
  { id: 195, category: 'transport', tokens: [
    { hr: 'Ovaj vlak', pl: 'Ten pociąg' },
    { hr: 'kasni', pl: 'ma', blank: true },
    { hr: 'dvadeset minuta.', pl: 'dwadzieścia minut opóźnienia.' }
  ]},
  { id: 196, category: 'transport', tokens: [
    { hr: 'Je li ovo mjesto', pl: 'Czy to miejsce jest' },
    { hr: 'slobodno?', pl: 'wolne?', blank: true }
  ]},
  { id: 197, category: 'transport', tokens: [
    { hr: 'Koliko traje', pl: 'Ile trwa', blank: true },
    { hr: 'vožnja do centra?', pl: 'przejazd do centrum?' }
  ]},
  { id: 198, category: 'transport', tokens: [
    { hr: 'Možete li me', pl: 'Czy może mnie pan/pani' },
    { hr: 'ostaviti', pl: 'wysadzić', blank: true },
    { hr: 'ovdje?', pl: 'tutaj?' }
  ]},
  { id: 200, category: 'transport', tokens: [
    { hr: 'Koliko košta', pl: 'Ile kosztuje', blank: true },
    { hr: 'vožnja do hotela?', pl: 'przejazd do hotelu?' }
  ]},
  { id: 201, category: 'hotel', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'rezervaciju', pl: 'rezerwację', blank: true },
    { hr: 'na svoje ime.', pl: 'na swoje nazwisko.' }
  ]},
  { id: 202, category: 'hotel', tokens: [
    { hr: 'U koliko sati je', pl: 'O której jest' },
    { hr: 'doručak?', pl: 'śniadanie?', blank: true }
  ]},
  { id: 203, category: 'hotel', tokens: [
    { hr: 'Kada se moramo', pl: 'Kiedy musimy się' },
    { hr: 'odjaviti', pl: 'wymeldować', blank: true },
    { hr: 'iz sobe?', pl: 'z pokoju?' }
  ]},
  { id: 204, category: 'hotel', tokens: [
    { hr: 'Možemo li', pl: 'Czy możemy' },
    { hr: 'ostaviti', pl: 'zostawić', blank: true },
    { hr: 'prtljagu ovdje?', pl: 'tutaj bagaż?' }
  ]},
  { id: 205, category: 'hotel', tokens: [
    { hr: 'Imate li', pl: 'Czy mają państwo' },
    { hr: 'slobodnu sobu', pl: 'wolny pokój', blank: true },
    { hr: 'za jednu noć?', pl: 'na jedną noc?' }
  ]},
  { id: 206, category: 'hotel', tokens: [
    { hr: 'Ključ od sobe', pl: 'Klucz do pokoju' },
    { hr: 'ne radi.', pl: 'nie działa.', blank: true }
  ]},
  { id: 207, category: 'hotel', tokens: [
    { hr: 'U sobi nema', pl: 'W pokoju nie ma', blank: true },
    { hr: 'tople vode.', pl: 'ciepłej wody.' }
  ]},
  { id: 208, category: 'hotel', tokens: [
    { hr: 'Možemo li dobiti', pl: 'Czy możemy prosić o' },
    { hr: 'još jedan', pl: 'jeszcze jeden', blank: true },
    { hr: 'ručnik?', pl: 'ręcznik?' }
  ]},
  { id: 209, category: 'hotel', tokens: [
    { hr: 'Je li Wi-Fi', pl: 'Czy Wi-Fi jest' },
    { hr: 'besplatan?', pl: 'bezpłatne?', blank: true }
  ]},
  { id: 210, category: 'hotel', tokens: [
    { hr: 'Soba nam je jako', pl: 'Nasz pokój jest bardzo' },
    { hr: 'bučna.', pl: 'głośny.', blank: true }
  ]},
  { id: 211, category: 'telefon', tokens: [
    { hr: 'Nazvat ću te', pl: 'Zadzwonię do ciebie', blank: true },
    { hr: 'kasnije.', pl: 'później.' }
  ]},
  { id: 212, category: 'telefon', tokens: [
    { hr: 'Možeš li mi', pl: 'Możesz mi' },
    { hr: 'poslati', pl: 'wysłać', blank: true },
    { hr: 'poruku?', pl: 'wiadomość?' }
  ]},
  { id: 213, category: 'telefon', tokens: [
    { hr: 'Ne čujem', pl: 'Słabo', blank: true },
    { hr: 'te dobro.', pl: 'cię słyszę.' }
  ]},
  { id: 214, category: 'telefon', tokens: [
    { hr: 'Veza je jako', pl: 'Połączenie jest bardzo' },
    { hr: 'loša.', pl: 'słabe.', blank: true }
  ]},
  { id: 215, category: 'telefon', tokens: [
    { hr: 'Javi mi', pl: 'Daj mi znać', blank: true },
    { hr: 'kad stigneš.', pl: 'kiedy dotrzesz.' }
  ]},
  { id: 216, category: 'telefon', tokens: [
    { hr: 'Mobitel mi je skoro', pl: 'Mój telefon jest prawie' },
    { hr: 'prazan.', pl: 'rozładowany.', blank: true }
  ]},
  { id: 217, category: 'telefon', tokens: [
    { hr: 'Imaš li', pl: 'Masz' },
    { hr: 'punjač?', pl: 'ładowarkę?', blank: true }
  ]},
  { id: 218, category: 'telefon', tokens: [
    { hr: 'Pošalji mi', pl: 'Wyślij mi', blank: true },
    { hr: 'adresu porukom.', pl: 'adres w wiadomości.' }
  ]},
  { id: 219, category: 'telefon', tokens: [
    { hr: 'Možeš li me', pl: 'Możesz do mnie' },
    { hr: 'nazvati', pl: 'zadzwonić', blank: true },
    { hr: 'za deset minuta?', pl: 'za dziesięć minut?' }
  ]},
  { id: 220, category: 'telefon', tokens: [
    { hr: 'Čujemo se', pl: 'Usłyszymy się', blank: true },
    { hr: 'sutra.', pl: 'jutro.' }
  ]},
  { id: 221, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Što radiš', pl: 'Co robisz', blank: true },
    { hr: 'za vikend?', pl: 'w weekend?' }
  ]},
  { id: 222, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Idemo večeras', pl: 'Idziemy dziś wieczorem' },
    { hr: 'u kino.', pl: 'do kina.', blank: true }
  ]},
  { id: 223, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Voliš li', pl: 'Lubisz' },
    { hr: 'gledati', pl: 'oglądać', blank: true },
    { hr: 'filmove?', pl: 'filmy?' }
  ]},
  { id: 224, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Danas bih radije', pl: 'Dzisiaj wolałbym', blank: true },
    { hr: 'ostao kod kuće.', pl: 'zostać w domu.' }
  ]},
  { id: 225, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Hoćemo li', pl: 'Może pójdziemy' },
    { hr: 'prošetati?', pl: 'na spacer?', blank: true }
  ]},
  { id: 226, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Volim', pl: 'Lubię', blank: true },
    { hr: 'provoditi vrijeme', pl: 'spędzać czas' },
    { hr: 'na otvorenom.', pl: 'na świeżym powietrzu.' }
  ]},
  { id: 227, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Jučer sam', pl: 'Wczoraj' },
    { hr: 'gledao', pl: 'oglądałem', blank: true },
    { hr: 'dobar film.', pl: 'dobry film.' }
  ]},
  { id: 228, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Idemo na kavu', pl: 'Idziemy na kawę' },
    { hr: 'poslije posla.', pl: 'po pracy.', blank: true }
  ]},
  { id: 229, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Vikendom često', pl: 'W weekendy często', blank: true },
    { hr: 'idem u šetnju.', pl: 'chodzę na spacery.' }
  ]},
  { id: 230, category: 'slobodno_vrijeme', tokens: [
    { hr: 'Danas nemam', pl: 'Dzisiaj nie mam', blank: true },
    { hr: 'nikakvih planova.', pl: 'żadnych planów.' }
  ]},
  { id: 231, category: 'miasto', tokens: [
    { hr: 'Kako mogu', pl: 'Jak mogę' },
    { hr: 'doći', pl: 'dostać się', blank: true },
    { hr: 'do centra?', pl: 'do centrum?' }
  ]},
  { id: 232, category: 'miasto', tokens: [
    { hr: 'Gdje je', pl: 'Gdzie jest' },
    { hr: 'najbliži', pl: 'najbliższy', blank: true },
    { hr: 'supermarket?', pl: 'supermarket?' }
  ]},
  { id: 233, category: 'miasto', tokens: [
    { hr: 'Je li banka', pl: 'Czy bank jest' },
    { hr: 'blizu?', pl: 'blisko?', blank: true }
  ]},
  { id: 234, category: 'miasto', tokens: [
    { hr: 'Idite', pl: 'Proszę iść', blank: true },
    { hr: 'ravno', pl: 'prosto' },
    { hr: 'pa skrenite', pl: 'a potem skręcić' },
    { hr: 'desno.', pl: 'w prawo.' }
  ]},
  { id: 235, category: 'miasto', tokens: [
    { hr: 'Trg je odmah', pl: 'Plac jest zaraz' },
    { hr: 'iza ugla.', pl: 'za rogiem.', blank: true }
  ]},
  { id: 236, category: 'miasto', tokens: [
    { hr: 'Koliko ima', pl: 'Jak daleko jest', blank: true },
    { hr: 'do glavnog trga?', pl: 'do głównego placu?' }
  ]},
  { id: 237, category: 'miasto', tokens: [
    { hr: 'Možete li mi', pl: 'Czy może mi pan/pani' },
    { hr: 'pokazati', pl: 'pokazać', blank: true },
    { hr: 'na karti?', pl: 'na mapie?' }
  ]},
  { id: 238, category: 'miasto', tokens: [
    { hr: 'Ovdje negdje bi trebala biti', pl: 'Gdzieś tutaj powinna być' },
    { hr: 'pošta.', pl: 'poczta.', blank: true }
  ]},
  { id: 240, category: 'miasto', tokens: [
    { hr: 'Ne mogu', pl: 'Nie mogę' },
    { hr: 'pronaći', pl: 'znaleźć', blank: true },
    { hr: 'ovu ulicu.', pl: 'tej ulicy.' }
  ]},
  { id: 241, category: 'problemy', tokens: [
    { hr: 'Ne radi mi', pl: 'Nie działa mi', blank: true },
    { hr: 'internet.', pl: 'internet.' }
  ]},
  { id: 242, category: 'problemy', tokens: [
    { hr: 'Ne znam', pl: 'Nie wiem,', blank: true },
    { hr: 'što se dogodilo.', pl: 'co się stało.' }
  ]},
  { id: 243, category: 'problemy', tokens: [
    { hr: 'Možeš li mi', pl: 'Możesz mi' },
    { hr: 'pomoći', pl: 'pomóc', blank: true },
    { hr: 's ovim?', pl: 'z tym?' }
  ]},
  { id: 244, category: 'problemy', tokens: [
    { hr: 'Mislim', pl: 'Myślę,', blank: true },
    { hr: 'da je ovo pogrešno.', pl: 'że to jest nieprawidłowe.' }
  ]},
  { id: 245, category: 'problemy', tokens: [
    { hr: 'Ne mogu', pl: 'Nie mogę' },
    { hr: 'pronaći', pl: 'znaleźć', blank: true },
    { hr: 'svoje ključeve.', pl: 'swoich kluczy.' }
  ]},
  { id: 246, category: 'problemy', tokens: [
    { hr: 'Zaboravio sam', pl: 'Zapomniałem', blank: true },
    { hr: 'novčanik kod kuće.', pl: 'portfela w domu.' }
  ]},
  { id: 247, category: 'problemy', tokens: [
    { hr: 'Čekam već', pl: 'Czekam już' },
    { hr: 'pola sata.', pl: 'pół godziny.', blank: true }
  ]},
  { id: 248, category: 'problemy', tokens: [
    { hr: 'Ne mogu se', pl: 'Nie mogę sobie' },
    { hr: 'sjetiti', pl: 'przypomnieć', blank: true },
    { hr: 'njegovog imena.', pl: 'jego imienia.' }
  ]},
  { id: 249, category: 'problemy', tokens: [
    { hr: 'Nema', pl: 'Nie ma', blank: true },
    { hr: 'dovoljno mjesta.', pl: 'wystarczająco dużo miejsca.' }
  ]},
  { id: 250, category: 'problemy', tokens: [
    { hr: 'Sve će biti', pl: 'Wszystko będzie', blank: true },
    { hr: 'u redu.', pl: 'dobrze.' }
  ]},
  { id: 251, category: 'sport', tokens: [
    { hr: 'Igram', pl: 'Gram', blank: true },
    { hr: 'nogomet', pl: 'w piłkę nożną' },
    { hr: 'svaki vikend.', pl: 'w każdy weekend.' }
  ]},
  { id: 252, category: 'sport', tokens: [
    { hr: 'Jučer smo', pl: 'Wczoraj' },
    { hr: 'pobijedili', pl: 'wygraliśmy', blank: true },
    { hr: 'utakmicu.', pl: 'mecz.' }
  ]},
  { id: 253, category: 'sport', tokens: [
    { hr: 'Ideš li', pl: 'Idziesz' },
    { hr: 'večeras', pl: 'dziś wieczorem', blank: true },
    { hr: 'na trening?', pl: 'na trening?' }
  ]},
  { id: 254, category: 'sport', tokens: [
    { hr: 'On trenira', pl: 'On trenuje' },
    { hr: 'košarku', pl: 'koszykówkę', blank: true },
    { hr: 'već tri godine.', pl: 'już trzy lata.' }
  ]},
  { id: 255, category: 'sport', tokens: [
    { hr: 'Naša momčad', pl: 'Nasza drużyna' },
    { hr: 'je izgubila.', pl: 'przegrała.', blank: true }
  ]},
  { id: 256, category: 'sport', tokens: [
    { hr: 'Volim', pl: 'Lubię', blank: true },
    { hr: 'gledati nogomet', pl: 'oglądać piłkę nożną' },
    { hr: 'na TV-u.', pl: 'w telewizji.' }
  ]},
  { id: 257, category: 'sport', tokens: [
    { hr: 'Trčim', pl: 'Biegam', blank: true },
    { hr: 'svako jutro', pl: 'co rano' },
    { hr: 'pola sata.', pl: 'pół godziny.' }
  ]},
  { id: 258, category: 'sport', tokens: [
    { hr: 'Idemo zajedno', pl: 'Idziemy razem' },
    { hr: 'u teretanu?', pl: 'na siłownię?', blank: true }
  ]},
  { id: 259, category: 'sport', tokens: [
    { hr: 'Ozlijedio sam', pl: 'Zraniłem', blank: true },
    { hr: 'koljeno na treningu.', pl: 'kolano na treningu.' }
  ]},
  { id: 260, category: 'sport', tokens: [
    { hr: 'Finale je', pl: 'Finał jest' },
    { hr: 'sutra navečer.', pl: 'jutro wieczorem.', blank: true }
  ]},
  { id: 261, category: 'muzyka', tokens: [
    { hr: 'Koju glazbu', pl: 'Jakiej muzyki' },
    { hr: 'voliš', pl: 'lubisz', blank: true },
    { hr: 'slušati?', pl: 'słuchać?' }
  ]},
  { id: 262, category: 'muzyka', tokens: [
    { hr: 'Ova mi se', pl: 'Ta' },
    { hr: 'pjesma', pl: 'piosenka' },
    { hr: 'jako sviđa.', pl: 'bardzo mi się podoba.', blank: true }
  ]},
  { id: 263, category: 'muzyka', tokens: [
    { hr: 'Idemo', pl: 'Idziemy' },
    { hr: 'na koncert', pl: 'na koncert', blank: true },
    { hr: 'sljedeći tjedan.', pl: 'w przyszłym tygodniu.' }
  ]},
  { id: 264, category: 'muzyka', tokens: [
    { hr: 'Svira', pl: 'Gra', blank: true },
    { hr: 'gitaru', pl: 'na gitarze' },
    { hr: 'već godinama.', pl: 'od lat.' }
  ]},
  { id: 265, category: 'muzyka', tokens: [
    { hr: 'Ova pjesma', pl: 'Ta piosenka' },
    { hr: 'mi se uvukla', pl: 'wpadła mi', blank: true },
    { hr: 'u uho.', pl: 'w ucho.' }
  ]},
  { id: 266, category: 'muzyka', tokens: [
    { hr: 'Skini mi', pl: 'Ściągnij mi', blank: true },
    { hr: 'ovu pjesmu', pl: 'tę piosenkę' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim te.', pl: 'proszę.' }
  ]},
  { id: 267, category: 'muzyka', tokens: [
    { hr: 'Ne volim', pl: 'Nie lubię', blank: true },
    { hr: 'previše glasnu glazbu.', pl: 'zbyt głośnej muzyki.' }
  ]},
  { id: 268, category: 'muzyka', tokens: [
    { hr: 'Pojačaj', pl: 'Podgłośnij', blank: true },
    { hr: 'malo glazbu.', pl: 'trochę muzykę.' }
  ]},
  { id: 269, category: 'muzyka', tokens: [
    { hr: 'Ugasi', pl: 'Wyłącz', blank: true },
    { hr: 'glazbu', pl: 'muzykę' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim te.', pl: 'proszę.' }
  ]},
  { id: 270, category: 'muzyka', tokens: [
    { hr: 'Ovaj pjevač', pl: 'Ten piosenkarz' },
    { hr: 'mi je', pl: 'jest' },
    { hr: 'omiljen.', pl: 'moim ulubionym.', blank: true }
  ]},
  { id: 271, category: 'internet_telefon', tokens: [
    { hr: 'Nemam', pl: 'Nie mam', blank: true },
    { hr: 'signala ovdje.', pl: 'tu zasięgu.' }
  ]},
  { id: 273, category: 'internet_telefon', tokens: [
    { hr: 'Pošalji mi', pl: 'Wyślij mi', blank: true },
    { hr: 'link', pl: 'link' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim te.', pl: 'proszę.' }
  ]},
  { id: 274, category: 'internet_telefon', tokens: [
    { hr: 'Vidio sam', pl: 'Widziałem', blank: true },
    { hr: 'tvoju objavu.', pl: 'twój post.' }
  ]},
  { id: 275, category: 'internet_telefon', tokens: [
    { hr: 'Ne mogu se', pl: 'Nie mogę się' },
    { hr: 'spojiti', pl: 'połączyć', blank: true },
    { hr: 'na wifi.', pl: 'z wifi.' }
  ]},
  { id: 277, category: 'internet_telefon', tokens: [
    { hr: 'Aplikacija mi', pl: 'Aplikacja mi się' },
    { hr: 'stalno pada.', pl: 'ciągle wywala.', blank: true }
  ]},
  { id: 278, category: 'internet_telefon', tokens: [
    { hr: 'Zaboravio sam', pl: 'Zapomniałem', blank: true },
    { hr: 'lozinku.', pl: 'hasła.' }
  ]},
  { id: 279, category: 'internet_telefon', tokens: [
    { hr: 'Skinuo sam', pl: 'Ściągnąłem', blank: true },
    { hr: 'novu aplikaciju.', pl: 'nową aplikację.' }
  ]},
  { id: 280, category: 'internet_telefon', tokens: [
    { hr: 'Mobitel mi je', pl: 'Telefon' },
    { hr: 'pao', pl: 'wpadł mi', blank: true },
    { hr: 'u vodu.', pl: 'do wody.' }
  ]},
  { id: 281, category: 'zwierzeta', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'psa', pl: 'psa', blank: true },
    { hr: 'i mačku.', pl: 'i kota.' }
  ]},
  { id: 282, category: 'zwierzeta', tokens: [
    { hr: 'Moj pas', pl: 'Mój pies' },
    { hr: 'voli', pl: 'lubi', blank: true },
    { hr: 'šetnje.', pl: 'spacery.' }
  ]},
  { id: 283, category: 'zwierzeta', tokens: [
    { hr: 'Mačka', pl: 'Kot' },
    { hr: 'spava', pl: 'śpi', blank: true },
    { hr: 'cijeli dan.', pl: 'cały dzień.' }
  ]},
  { id: 284, category: 'zwierzeta', tokens: [
    { hr: 'Moram', pl: 'Muszę' },
    { hr: 'izvesti', pl: 'wyprowadzić', blank: true },
    { hr: 'psa van.', pl: 'psa.' }
  ]},
  { id: 285, category: 'zwierzeta', tokens: [
    { hr: 'Imaš li', pl: 'Masz' },
    { hr: 'kućnog ljubimca?', pl: 'zwierzaka domowego?', blank: true }
  ]},
  { id: 286, category: 'zwierzeta', tokens: [
    { hr: 'Pas mi je', pl: 'Pies' },
    { hr: 'pobjegao', pl: 'uciekł mi', blank: true },
    { hr: 'iz dvorišta.', pl: 'z podwórka.' }
  ]},
  { id: 287, category: 'zwierzeta', tokens: [
    { hr: 'Moram', pl: 'Muszę' },
    { hr: 'nahraniti', pl: 'nakarmić', blank: true },
    { hr: 'ribice.', pl: 'rybki.' }
  ]},
  { id: 288, category: 'zwierzeta', tokens: [
    { hr: 'Papiga zna', pl: 'Papuga potrafi' },
    { hr: 'izgovoriti', pl: 'wypowiedzieć', blank: true },
    { hr: 'nekoliko riječi.', pl: 'kilka słów.' }
  ]},
  { id: 289, category: 'zwierzeta', tokens: [
    { hr: 'Vodim', pl: 'Zabieram', blank: true },
    { hr: 'psa veterinaru sutra.', pl: 'jutro psa do weterynarza.' }
  ]},
  { id: 290, category: 'zwierzeta', tokens: [
    { hr: 'Mačka je', pl: 'Kot' },
    { hr: 'razbila', pl: 'rozbił', blank: true },
    { hr: 'čašu.', pl: 'szklankę.' }
  ]},
  { id: 291, category: 'szkola', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'ispit', pl: 'egzamin', blank: true },
    { hr: 'sutra ujutro.', pl: 'jutro rano.' }
  ]},
  { id: 292, category: 'szkola', tokens: [
    { hr: 'Moram se', pl: 'Muszę się' },
    { hr: 'učiti', pl: 'uczyć', blank: true },
    { hr: 'za test.', pl: 'do testu.' }
  ]},
  { id: 293, category: 'szkola', tokens: [
    { hr: 'Dobio sam', pl: 'Dostałem', blank: true },
    { hr: 'dobru ocjenu.', pl: 'dobrą ocenę.' }
  ]},
  { id: 295, category: 'szkola', tokens: [
    { hr: 'Predavanje', pl: 'Wykład' },
    { hr: 'počinje', pl: 'zaczyna się', blank: true },
    { hr: 'u devet.', pl: 'o dziewiątej.' }
  ]},
  { id: 296, category: 'szkola', tokens: [
    { hr: 'Imamo', pl: 'Mamy' },
    { hr: 'puno', pl: 'dużo', blank: true },
    { hr: 'domaće zadaće.', pl: 'pracy domowej.' }
  ]},
  { id: 297, category: 'szkola', tokens: [
    { hr: 'Profesor je danas', pl: 'Profesor jest dzisiaj' },
    { hr: 'odsutan.', pl: 'nieobecny.', blank: true }
  ]},
  { id: 298, category: 'szkola', tokens: [
    { hr: 'Pao sam', pl: 'Oblałem', blank: true },
    { hr: 'na ispitu.', pl: 'egzamin.' }
  ]},
  { id: 299, category: 'szkola', tokens: [
    { hr: 'Upisao sam', pl: 'Zapisałem się', blank: true },
    { hr: 'fakultet u Zagrebu.', pl: 'na studia w Zagrzebiu.' }
  ]},
  { id: 300, category: 'szkola', tokens: [
    { hr: 'Idem', pl: 'Idę' },
    { hr: 'na predavanje', pl: 'na wykład', blank: true },
    { hr: 'poslije ručka.', pl: 'po obiedzie.' }
  ]},
  { id: 301, category: 'pieniadze', tokens: [
    { hr: 'Nemam', pl: 'Nie mam', blank: true },
    { hr: 'gotovine kod sebe.', pl: 'przy sobie gotówki.' }
  ]},
  { id: 302, category: 'pieniadze', tokens: [
    { hr: 'Moram', pl: 'Muszę' },
    { hr: 'podignuti', pl: 'wypłacić', blank: true },
    { hr: 'novac s bankomata.', pl: 'pieniądze z bankomatu.' }
  ]},
  { id: 303, category: 'pieniadze', tokens: [
    { hr: 'Ovaj mjesec smo', pl: 'W tym miesiącu' },
    { hr: 'puno', pl: 'dużo', blank: true },
    { hr: 'potrošili.', pl: 'wydaliśmy.' }
  ]},
  { id: 304, category: 'pieniadze', tokens: [
    { hr: 'Štedim', pl: 'Oszczędzam', blank: true },
    { hr: 'za novi auto.', pl: 'na nowy samochód.' }
  ]},
  { id: 305, category: 'pieniadze', tokens: [
    { hr: 'Račun je', pl: 'Rachunek' },
    { hr: 'stigao', pl: 'przyszedł', blank: true },
    { hr: 'ranije.', pl: 'wcześniej.' }
  ]},
  { id: 306, category: 'pieniadze', tokens: [
    { hr: 'Posudi mi', pl: 'Pożycz mi', blank: true },
    { hr: 'malo novca.', pl: 'trochę pieniędzy.' }
  ]},
  { id: 307, category: 'pieniadze', tokens: [
    { hr: 'Vratit ću ti', pl: 'Oddam ci', blank: true },
    { hr: 'sutra.', pl: 'jutro.' }
  ]},
  { id: 308, category: 'pieniadze', tokens: [
    { hr: 'Plaća mi', pl: 'Moja pensja się' },
    { hr: 'kasni', pl: 'spóźnia', blank: true },
    { hr: 'ovaj mjesec.', pl: 'w tym miesiącu.' }
  ]},
  { id: 309, category: 'pieniadze', tokens: [
    { hr: 'Ovo je', pl: 'To jest' },
    { hr: 'preskupo', pl: 'za drogie', blank: true },
    { hr: 'za mene.', pl: 'dla mnie.' }
  ]},
  { id: 310, category: 'pieniadze', tokens: [
    { hr: 'Imamo', pl: 'Mamy' },
    { hr: 'popust', pl: 'zniżkę', blank: true },
    { hr: 'na sve proizvode.', pl: 'na wszystkie produkty.' }
  ]},
  { id: 311, category: 'gotowanie', tokens: [
    { hr: 'Stavi', pl: 'Postaw', blank: true },
    { hr: 'vodu da prokuha.', pl: 'wodę, żeby się zagotowała.' }
  ]},
  { id: 312, category: 'gotowanie', tokens: [
    { hr: 'Nemoj', pl: 'Nie', blank: true },
    { hr: 'presoliti juhu.', pl: 'przesol zupy.' }
  ]},
  { id: 313, category: 'gotowanie', tokens: [
    { hr: 'Ostavi to', pl: 'Zostaw to' },
    { hr: 'na štednjaku', pl: 'na kuchence', blank: true },
    { hr: 'pet minuta.', pl: 'pięć minut.' }
  ]},
  { id: 314, category: 'gotowanie', tokens: [
    { hr: 'Izgorjelo mi je', pl: 'Spaliło mi się', blank: true },
    { hr: 'jelo.', pl: 'jedzenie.' }
  ]},
  { id: 315, category: 'gotowanie', tokens: [
    { hr: 'Nareži', pl: 'Pokrój', blank: true },
    { hr: 'luk na sitno.', pl: 'cebulę drobno.' }
  ]},
  { id: 316, category: 'gotowanie', tokens: [
    { hr: 'Peć je', pl: 'Piekarnik jest' },
    { hr: 'već', pl: 'już' },
    { hr: 'zagrijana.', pl: 'nagrzany.', blank: true }
  ]},
  { id: 317, category: 'gotowanie', tokens: [
    { hr: 'Ovaj recept je', pl: 'Ten przepis jest' },
    { hr: 'vrlo', pl: 'bardzo' },
    { hr: 'jednostavan.', pl: 'prosty.', blank: true }
  ]},
  { id: 318, category: 'gotowanie', tokens: [
    { hr: 'Dodaj', pl: 'Dodaj', blank: true },
    { hr: 'malo papra.', pl: 'trochę pieprzu.' }
  ]},
  { id: 319, category: 'gotowanie', tokens: [
    { hr: 'Nemamo', pl: 'Nie mamy', blank: true },
    { hr: 'dovoljno jaja.', pl: 'wystarczająco jajek.' }
  ]},
  { id: 320, category: 'gotowanie', tokens: [
    { hr: 'Kuham', pl: 'Gotuję', blank: true },
    { hr: 'ručak za obitelj.', pl: 'obiad dla rodziny.' }
  ]},
  { id: 321, category: 'natura', tokens: [
    { hr: 'Šuma je', pl: 'Las jest' },
    { hr: 'puna', pl: 'pełen', blank: true },
    { hr: 'gljiva.', pl: 'grzybów.' }
  ]},
  { id: 322, category: 'natura', tokens: [
    { hr: 'More je danas', pl: 'Morze jest dzisiaj' },
    { hr: 'mirno.', pl: 'spokojne.', blank: true }
  ]},
  { id: 323, category: 'natura', tokens: [
    { hr: 'Sunce je', pl: 'Słońce' },
    { hr: 'već', pl: 'już' },
    { hr: 'zašlo.', pl: 'zaszło.', blank: true }
  ]},
  { id: 324, category: 'natura', tokens: [
    { hr: 'Volim', pl: 'Lubię', blank: true },
    { hr: 'šetati planinom.', pl: 'spacerować po górach.' }
  ]},
  { id: 325, category: 'natura', tokens: [
    { hr: 'Rijeka je', pl: 'Rzeka' },
    { hr: 'nabujala', pl: 'wezbrała', blank: true },
    { hr: 'nakon kiše.', pl: 'po deszczu.' }
  ]},
  { id: 326, category: 'natura', tokens: [
    { hr: 'Zrak je ovdje', pl: 'Powietrze jest tu' },
    { hr: 'jako', pl: 'bardzo' },
    { hr: 'čist.', pl: 'czyste.', blank: true }
  ]},
  { id: 327, category: 'natura', tokens: [
    { hr: 'Cvijeće je', pl: 'Kwiaty' },
    { hr: 'procvjetalo', pl: 'zakwitły', blank: true },
    { hr: 'rano ove godine.', pl: 'wcześnie w tym roku.' }
  ]},
  { id: 328, category: 'natura', tokens: [
    { hr: 'Lišće', pl: 'Liście' },
    { hr: 'počinje', pl: 'zaczynają', blank: true },
    { hr: 'padati.', pl: 'opadać.' }
  ]},
  { id: 329, category: 'natura', tokens: [
    { hr: 'Nebo je večeras', pl: 'Niebo jest dziś wieczorem' },
    { hr: 'puno', pl: 'pełne', blank: true },
    { hr: 'zvijezda.', pl: 'gwiazd.' }
  ]},
  { id: 330, category: 'natura', tokens: [
    { hr: 'Vjetar je', pl: 'Wiatr' },
    { hr: 'jako ohladio', pl: 'mocno ochłodził', blank: true },
    { hr: 'zrak.', pl: 'powietrze.' }
  ]},
  { id: 331, category: 'small_talk', tokens: [
    { hr: 'Ma daj', pl: 'Daj spokój', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'ne vjerujem!', pl: 'nie wierzę!' }
  ]},
  { id: 332, category: 'small_talk', tokens: [
    { hr: 'Nema šanse', pl: 'Nie ma szans,', blank: true },
    { hr: 'da to uspije.', pl: 'żeby to się udało.' }
  ]},
  { id: 333, category: 'small_talk', tokens: [
    { hr: 'Ozbiljno?', pl: 'Serio?' },
    { hr: 'Baš me', pl: 'Naprawdę mnie', blank: true },
    { hr: 'iznenadio.', pl: 'zaskoczył.' }
  ]},
  { id: 334, category: 'small_talk', tokens: [
    { hr: 'To je baš', pl: 'To jest naprawdę' },
    { hr: 'super', pl: 'super', blank: true },
    { hr: 'vijest.', pl: 'wiadomość.' }
  ]},
  { id: 335, category: 'small_talk', tokens: [
    { hr: 'Nemoj se', pl: 'Nie', blank: true },
    { hr: 'šaliti sa mnom.', pl: 'żartuj sobie ze mnie.' }
  ]},
  { id: 336, category: 'small_talk', tokens: [
    { hr: 'Šališ se', pl: 'Żartujesz', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'zar ne?', pl: 'prawda?' }
  ]},
  { id: 337, category: 'small_talk', tokens: [
    { hr: 'Imaš', pl: 'Masz' },
    { hr: 'potpuno', pl: 'całkowitą', blank: true },
    { hr: 'pravo.', pl: 'rację.' }
  ]},
  { id: 338, category: 'small_talk', tokens: [
    { hr: 'Nije me', pl: 'Nie obchodzi mnie,', blank: true },
    { hr: 'briga što misle drugi.', pl: 'co myślą inni.' }
  ]},
  { id: 339, category: 'small_talk', tokens: [
    { hr: 'Šteta', pl: 'Szkoda,', blank: true },
    { hr: 'što nisi došao.', pl: 'że nie przyszedłeś.' }
  ]},
  { id: 340, category: 'small_talk', tokens: [
    { hr: 'Baš me', pl: 'Naprawdę mnie', blank: true },
    { hr: 'zanima kako će to završiti.', pl: 'ciekawi, jak to się skończy.' }
  ]},
  { id: 342, category: 'plany', tokens: [
    { hr: 'Planiramo', pl: 'Planujemy', blank: true },
    { hr: 'selidbu iduće godine.', pl: 'przeprowadzkę w przyszłym roku.' }
  ]},
  { id: 344, category: 'plany', tokens: [
    { hr: 'Idući mjesec', pl: 'W przyszłym miesiącu' },
    { hr: 'idemo', pl: 'jedziemy', blank: true },
    { hr: 'na more.', pl: 'nad morze.' }
  ]},
  { id: 345, category: 'plany', tokens: [
    { hr: 'Sve', pl: 'Wszystko' },
    { hr: 'ovisi', pl: 'zależy', blank: true },
    { hr: 'o vremenu.', pl: 'od pogody.' }
  ]},
  { id: 346, category: 'plany', tokens: [
    { hr: 'Razmišljam', pl: 'Myślę', blank: true },
    { hr: 'o promjeni posla.', pl: 'o zmianie pracy.' }
  ]},
  { id: 348, category: 'plany', tokens: [
    { hr: 'Odgodili smo', pl: 'Przełożyliśmy', blank: true },
    { hr: 'put za sljedeći tjedan.', pl: 'wyjazd na przyszły tydzień.' }
  ]},
  { id: 349, category: 'plany', tokens: [
    { hr: 'Konačno smo', pl: 'W końcu' },
    { hr: 'odlučili.', pl: 'zdecydowaliśmy.', blank: true }
  ]},
  { id: 351, category: 'prawda_klamstwo', tokens: [
    { hr: 'Reci mi', pl: 'Powiedz mi', blank: true },
    { hr: 'istinu.', pl: 'prawdę.' }
  ]},
  { id: 352, category: 'prawda_klamstwo', tokens: [
    { hr: 'Ne lažeš mi', pl: 'Chyba mi nie', blank: true },
    { hr: 'valjda?', pl: 'kłamiesz?' }
  ]},
  { id: 353, category: 'prawda_klamstwo', tokens: [
    { hr: 'To uopće', pl: 'To wcale' },
    { hr: 'nije', pl: 'nie jest', blank: true },
    { hr: 'istina.', pl: 'prawda.' }
  ]},
  { id: 354, category: 'prawda_klamstwo', tokens: [
    { hr: 'Vjeruj mi', pl: 'Uwierz mi', blank: true },
    { hr: 'na riječ.', pl: 'na słowo.' }
  ]},
  { id: 355, category: 'prawda_klamstwo', tokens: [
    { hr: 'Nisam te htio', pl: 'Nie chciałem cię', blank: true },
    { hr: 'slagati.', pl: 'okłamać.' }
  ]},
  { id: 356, category: 'prawda_klamstwo', tokens: [
    { hr: 'To zvuči', pl: 'To brzmi', blank: true },
    { hr: 'kao izgovor.', pl: 'jak wymówka.' }
  ]},
  { id: 357, category: 'prawda_klamstwo', tokens: [
    { hr: 'Priznajem', pl: 'Przyznaję', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'pogriješio sam.', pl: 'pomyliłem się.' }
  ]},
  { id: 358, category: 'prawda_klamstwo', tokens: [
    { hr: 'On uvijek', pl: 'On zawsze' },
    { hr: 'govori', pl: 'mówi', blank: true },
    { hr: 'istinu.', pl: 'prawdę.' }
  ]},
  { id: 359, category: 'prawda_klamstwo', tokens: [
    { hr: 'Sumnjam', pl: 'Wątpię,', blank: true },
    { hr: 'da je to točno.', pl: 'że to prawda.' }
  ]},
  { id: 360, category: 'prawda_klamstwo', tokens: [
    { hr: 'Sad mi je sve', pl: 'Teraz wszystko jest dla mnie' },
    { hr: 'jasno.', pl: 'jasne.', blank: true }
  ]},
  { id: 361, category: 'dzieci', tokens: [
    { hr: 'Djeca se', pl: 'Dzieci' },
    { hr: 'igraju', pl: 'bawią się', blank: true },
    { hr: 'u dvorištu.', pl: 'na podwórku.' }
  ]},
  { id: 362, category: 'dzieci', tokens: [
    { hr: 'Sin mi je danas', pl: 'Mój syn' },
    { hr: 'naučio', pl: 'nauczył się', blank: true },
    { hr: 'novu riječ.', pl: 'dziś nowego słowa.' }
  ]},
  { id: 363, category: 'dzieci', tokens: [
    { hr: 'Kćer mi', pl: 'Moja córka' },
    { hr: 'ide', pl: 'chodzi', blank: true },
    { hr: 'u vrtić.', pl: 'do przedszkola.' }
  ]},
  { id: 364, category: 'dzieci', tokens: [
    { hr: 'Djeca su danas jako', pl: 'Dzieci są dzisiaj bardzo' },
    { hr: 'bučna.', pl: 'głośne.', blank: true }
  ]},
  { id: 365, category: 'dzieci', tokens: [
    { hr: 'Vrijeme je za', pl: 'Czas', blank: true },
    { hr: 'spavanje, djeco.', pl: 'spać, dzieci.' }
  ]},
  { id: 366, category: 'dzieci', tokens: [
    { hr: 'Ne diraj', pl: 'Nie dotykaj', blank: true },
    { hr: 'to, opasno je.', pl: 'tego, to niebezpieczne.' }
  ]},
  { id: 367, category: 'dzieci', tokens: [
    { hr: 'Sin mi je', pl: 'Mój syn' },
    { hr: 'pao', pl: 'spadł', blank: true },
    { hr: 's bicikla.', pl: 'z roweru.' }
  ]},
  { id: 368, category: 'dzieci', tokens: [
    { hr: 'Kćer voli', pl: 'Córka lubi' },
    { hr: 'crtati', pl: 'rysować', blank: true },
    { hr: 'životinje.', pl: 'zwierzęta.' }
  ]},
  { id: 369, category: 'dzieci', tokens: [
    { hr: 'Djeca su', pl: 'Dzieci są' },
    { hr: 'gladna', pl: 'głodne', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'moramo ručati.', pl: 'musimy zjeść obiad.' }
  ]},
  { id: 370, category: 'dzieci', tokens: [
    { hr: 'Pazi', pl: 'Popilnuj', blank: true },
    { hr: 'na malog brata.', pl: 'małego brata.' }
  ]},
  { id: 371, category: 'sasiedzi', tokens: [
    { hr: 'Susjed je', pl: 'Sąsiad' },
    { hr: 'opet', pl: 'znowu' },
    { hr: 'glasan.', pl: 'jest głośny.', blank: true }
  ]},
  { id: 372, category: 'sasiedzi', tokens: [
    { hr: 'Naši susjedi su', pl: 'Nasi sąsiedzi są' },
    { hr: 'jako', pl: 'bardzo' },
    { hr: 'ljubazni.', pl: 'mili.', blank: true }
  ]},
  { id: 373, category: 'sasiedzi', tokens: [
    { hr: 'Posudio sam', pl: 'Pożyczyłem', blank: true },
    { hr: 'alat od susjeda.', pl: 'narzędzie od sąsiada.' }
  ]},
  { id: 374, category: 'sasiedzi', tokens: [
    { hr: 'Susjedov pas', pl: 'Pies sąsiada' },
    { hr: 'non-stop', pl: 'bez przerwy' },
    { hr: 'laje.', pl: 'szczeka.', blank: true }
  ]},
  { id: 375, category: 'sasiedzi', tokens: [
    { hr: 'Preselili su se', pl: 'Wprowadzili się', blank: true },
    { hr: 'novi susjedi.', pl: 'nowi sąsiedzi.' }
  ]},
  { id: 376, category: 'sasiedzi', tokens: [
    { hr: 'Moramo se', pl: 'Musimy się' },
    { hr: 'predstaviti', pl: 'przedstawić', blank: true },
    { hr: 'novim susjedima.', pl: 'nowym sąsiadom.' }
  ]},
  { id: 377, category: 'sasiedzi', tokens: [
    { hr: 'Susjeda je', pl: 'Sąsiadka' },
    { hr: 'pokucala', pl: 'zapukała', blank: true },
    { hr: 'na vrata.', pl: 'do drzwi.' }
  ]},
  { id: 378, category: 'sasiedzi', tokens: [
    { hr: 'Zajedno', pl: 'Razem' },
    { hr: 'čistimo', pl: 'sprzątamy', blank: true },
    { hr: 'dvorište.', pl: 'podwórko.' }
  ]},
  { id: 379, category: 'sasiedzi', tokens: [
    { hr: 'Susjedi', pl: 'Sąsiedzi' },
    { hr: 'organiziraju', pl: 'organizują', blank: true },
    { hr: 'zabavu sutra.', pl: 'imprezę jutro.' }
  ]},
  { id: 380, category: 'sasiedzi', tokens: [
    { hr: 'Živimo ovdje', pl: 'Mieszkamy tu' },
    { hr: 'već', pl: 'już', blank: true },
    { hr: 'deset godina.', pl: 'dziesięć lat.' }
  ]},
  { id: 381, category: 'impreza', tokens: [
    { hr: 'Organiziramo', pl: 'Organizujemy', blank: true },
    { hr: 'zabavu za rođendan.', pl: 'imprezę na urodziny.' }
  ]},
  { id: 382, category: 'impreza', tokens: [
    { hr: 'Tko sve', pl: 'Kto', blank: true },
    { hr: 'dolazi večeras?', pl: 'dzisiaj przychodzi wieczorem?' }
  ]},
  { id: 383, category: 'impreza', tokens: [
    { hr: 'Donesi', pl: 'Przynieś', blank: true },
    { hr: 'nešto za piće.', pl: 'coś do picia.' }
  ]},
  { id: 384, category: 'impreza', tokens: [
    { hr: 'Zabava je bila', pl: 'Impreza była' },
    { hr: 'odlična.', pl: 'świetna.', blank: true }
  ]},
  { id: 385, category: 'impreza', tokens: [
    { hr: 'Glazba je bila', pl: 'Muzyka była' },
    { hr: 'preglasna.', pl: 'za głośna.', blank: true }
  ]},
  { id: 386, category: 'impreza', tokens: [
    { hr: 'Ostajemo', pl: 'Zostajemy', blank: true },
    { hr: 'do kasno.', pl: 'do późna.' }
  ]},
  { id: 387, category: 'impreza', tokens: [
    { hr: 'Svi su se', pl: 'Wszyscy się' },
    { hr: 'dobro', pl: 'dobrze' },
    { hr: 'zabavili.', pl: 'bawili.', blank: true }
  ]},
  { id: 388, category: 'impreza', tokens: [
    { hr: 'Moramo', pl: 'Musimy', blank: true },
    { hr: 'sve pospremiti poslije.', pl: 'potem wszystko posprzątać.' }
  ]},
  { id: 389, category: 'impreza', tokens: [
    { hr: 'Iznenadili smo je', pl: 'Zaskoczyliśmy ją', blank: true },
    { hr: 'tortom.', pl: 'tortem.' }
  ]},
  { id: 390, category: 'impreza', tokens: [
    { hr: 'Zabava', pl: 'Impreza' },
    { hr: 'počinje', pl: 'zaczyna się', blank: true },
    { hr: 'u osam.', pl: 'o ósmej.' }
  ]},
  { id: 391, category: 'wakacje', tokens: [
    { hr: 'Idemo', pl: 'Jedziemy' },
    { hr: 'na godišnji odmor', pl: 'na urlop', blank: true },
    { hr: 'u srpnju.', pl: 'w lipcu.' }
  ]},
  { id: 392, category: 'wakacje', tokens: [
    { hr: 'Rezervirali smo', pl: 'Zarezerwowaliśmy', blank: true },
    { hr: 'hotel na moru.', pl: 'hotel nad morzem.' }
  ]},
  { id: 393, category: 'wakacje', tokens: [
    { hr: 'Kamo', pl: 'Dokąd', blank: true },
    { hr: 'idete ove godine?', pl: 'jedziecie w tym roku?' }
  ]},
  { id: 394, category: 'wakacje', tokens: [
    { hr: 'Trebam se', pl: 'Muszę się' },
    { hr: 'spakirati', pl: 'spakować', blank: true },
    { hr: 'za put.', pl: 'na wyjazd.' }
  ]},
  { id: 395, category: 'wakacje', tokens: [
    { hr: 'Ne mogu', pl: 'Nie mogę się', blank: true },
    { hr: 'čekati odmor.', pl: 'doczekać wakacji.' }
  ]},
  { id: 396, category: 'wakacje', tokens: [
    { hr: 'Plaža je danas', pl: 'Plaża jest dzisiaj' },
    { hr: 'prepuna.', pl: 'przepełniona.', blank: true }
  ]},
  { id: 397, category: 'wakacje', tokens: [
    { hr: 'Vratili smo se', pl: 'Wróciliśmy', blank: true },
    { hr: 's odmora jučer.', pl: 'z wakacji wczoraj.' }
  ]},
  { id: 398, category: 'wakacje', tokens: [
    { hr: 'Kupili smo', pl: 'Kupiliśmy', blank: true },
    { hr: 'suvenire za obitelj.', pl: 'pamiątki dla rodziny.' }
  ]},
  { id: 399, category: 'wakacje', tokens: [
    { hr: 'Ovo ljeto je bilo', pl: 'To lato było' },
    { hr: 'nezaboravno.', pl: 'niezapomniane.', blank: true }
  ]},
  { id: 400, category: 'wakacje', tokens: [
    { hr: 'Sljedeće godine', pl: 'W przyszłym roku' },
    { hr: 'idemo', pl: 'jedziemy', blank: true },
    { hr: 'negdje drugdje.', pl: 'gdzieś indziej.' }
  ]},
  { id: 401, category: 'samochod', tokens: [
    { hr: 'Auto mi se', pl: 'Samochód mi się' },
    { hr: 'pokvario', pl: 'zepsuł', blank: true },
    { hr: 'na cesti.', pl: 'na drodze.' }
  ]},
  { id: 402, category: 'samochod', tokens: [
    { hr: 'Moram', pl: 'Muszę', blank: true },
    { hr: 'napuniti gorivo.', pl: 'zatankować.' }
  ]},
  { id: 403, category: 'samochod', tokens: [
    { hr: 'Guma mi je', pl: 'Pękła mi' },
    { hr: 'pukla.', pl: 'opona.', blank: true }
  ]},
  { id: 404, category: 'samochod', tokens: [
    { hr: 'Parkirao sam', pl: 'Zaparkowałem', blank: true },
    { hr: 'ispred zgrade.', pl: 'przed budynkiem.' }
  ]},
  { id: 405, category: 'samochod', tokens: [
    { hr: 'Nema', pl: 'Nie ma', blank: true },
    { hr: 'mjesta za parkiranje.', pl: 'miejsca do parkowania.' }
  ]},
  { id: 406, category: 'samochod', tokens: [
    { hr: 'Vozi', pl: 'Jedź', blank: true },
    { hr: 'oprezno, cesta je skliska.', pl: 'ostrożnie, droga jest śliska.' }
  ]},
  { id: 407, category: 'samochod', tokens: [
    { hr: 'Auto mi treba', pl: 'Samochód potrzebuje', blank: true },
    { hr: 'servis.', pl: 'przeglądu.' }
  ]},
  { id: 408, category: 'samochod', tokens: [
    { hr: 'Zaboravio sam', pl: 'Zapomniałem', blank: true },
    { hr: 'ključeve u autu.', pl: 'kluczyków w samochodzie.' }
  ]},
  { id: 409, category: 'samochod', tokens: [
    { hr: 'Kupujem', pl: 'Kupuję', blank: true },
    { hr: 'novi auto sljedeći mjesec.', pl: 'nowy samochód w przyszłym miesiącu.' }
  ]},
  { id: 410, category: 'samochod', tokens: [
    { hr: 'U prometnoj smo', pl: 'Utknęliśmy', blank: true },
    { hr: 'gužvi.', pl: 'w korku.' }
  ]},
  { id: 411, category: 'randki', tokens: [
    { hr: 'Idem', pl: 'Idę' },
    { hr: 'na spoj', pl: 'na randkę', blank: true },
    { hr: 'večeras.', pl: 'dziś wieczorem.' }
  ]},
  { id: 412, category: 'randki', tokens: [
    { hr: 'Baš mi se', pl: 'Naprawdę mi się', blank: true },
    { hr: 'sviđaš.', pl: 'podobasz.' }
  ]},
  { id: 413, category: 'randki', tokens: [
    { hr: 'Hoćeš li', pl: 'Chcesz się' },
    { hr: 'izaći', pl: 'spotkać', blank: true },
    { hr: 'sa mnom?', pl: 'ze mną?' }
  ]},
  { id: 414, category: 'randki', tokens: [
    { hr: 'Prvi spoj je bio', pl: 'Pierwsza randka była' },
    { hr: 'pomalo', pl: 'trochę', blank: true },
    { hr: 'neugodan.', pl: 'niezręczna.' }
  ]},
  { id: 415, category: 'randki', tokens: [
    { hr: 'Zajedno smo', pl: 'Jesteśmy razem' },
    { hr: 'već', pl: 'już', blank: true },
    { hr: 'dvije godine.', pl: 'dwa lata.' }
  ]},
  { id: 416, category: 'randki', tokens: [
    { hr: 'Prekinuli smo', pl: 'Rozstaliśmy się', blank: true },
    { hr: 'prošli mjesec.', pl: 'w zeszłym miesiącu.' }
  ]},
  { id: 417, category: 'randki', tokens: [
    { hr: 'On mi je', pl: 'On jest dla mnie' },
    { hr: 'zapravo jako', pl: 'naprawdę' },
    { hr: 'drag.', pl: 'bliski.', blank: true }
  ]},
  { id: 418, category: 'randki', tokens: [
    { hr: 'Upoznali smo se', pl: 'Poznaliśmy się', blank: true },
    { hr: 'preko prijatelja.', pl: 'przez znajomych.' }
  ]},
  { id: 419, category: 'randki', tokens: [
    { hr: 'Dogovorili smo se', pl: 'Umówiliśmy się', blank: true },
    { hr: 'za kavu.', pl: 'na kawę.' }
  ]},
  { id: 420, category: 'randki', tokens: [
    { hr: 'Nemoj mi', pl: 'Nie', blank: true },
    { hr: 'slomiti srce.', pl: 'łam mi serca.' }
  ]},
  { id: 421, category: 'ubrania', tokens: [
    { hr: 'Ova majica mi je', pl: 'Ta koszulka jest na mnie' },
    { hr: 'premala.', pl: 'za mała.', blank: true }
  ]},
  { id: 422, category: 'ubrania', tokens: [
    { hr: 'Trebam', pl: 'Potrzebuję', blank: true },
    { hr: 'nove cipele za zimu.', pl: 'nowych butów na zimę.' }
  ]},
  { id: 423, category: 'ubrania', tokens: [
    { hr: 'Obuci', pl: 'Ubierz', blank: true },
    { hr: 'nešto toplije.', pl: 'coś cieplejszego.' }
  ]},
  { id: 424, category: 'ubrania', tokens: [
    { hr: 'Ova boja ti', pl: 'Ten kolor' },
    { hr: 'baš', pl: 'bardzo' },
    { hr: 'pristaje.', pl: 'ci pasuje.', blank: true }
  ]},
  { id: 425, category: 'ubrania', tokens: [
    { hr: 'Skinuo sam', pl: 'Zdjąłem', blank: true },
    { hr: 'jaknu, prevruće mi je.', pl: 'kurtkę, jest mi za gorąco.' }
  ]},
  { id: 426, category: 'ubrania', tokens: [
    { hr: 'Poderao sam', pl: 'Podarłem', blank: true },
    { hr: 'hlače.', pl: 'spodnie.' }
  ]},
  { id: 427, category: 'ubrania', tokens: [
    { hr: 'Peremo', pl: 'Pierzemy', blank: true },
    { hr: 'veš danas poslijepodne.', pl: 'pranie dziś po południu.' }
  ]},
  { id: 428, category: 'ubrania', tokens: [
    { hr: 'Ova jakna je', pl: 'Ta kurtka jest' },
    { hr: 'iz prošle sezone.', pl: 'z zeszłego sezonu.', blank: true }
  ]},
  { id: 429, category: 'ubrania', tokens: [
    { hr: 'Kupila sam', pl: 'Kupiłam', blank: true },
    { hr: 'novu haljinu za zabavu.', pl: 'nową sukienkę na imprezę.' }
  ]},
  { id: 430, category: 'ubrania', tokens: [
    { hr: 'Nemam se', pl: 'Nie mam się', blank: true },
    { hr: 'što obući.', pl: 'w co ubrać.' }
  ]},
  { id: 431, category: 'ksiazki', tokens: [
    { hr: 'Čitam', pl: 'Czytam', blank: true },
    { hr: 'novu knjigu ovaj tjedan.', pl: 'nową książkę w tym tygodniu.' }
  ]},
  { id: 432, category: 'ksiazki', tokens: [
    { hr: 'Ova knjiga je', pl: 'Ta książka jest' },
    { hr: 'stvarno', pl: 'naprawdę' },
    { hr: 'napeta.', pl: 'wciągająca.', blank: true }
  ]},
  { id: 433, category: 'ksiazki', tokens: [
    { hr: 'Još nisam', pl: 'Jeszcze nie', blank: true },
    { hr: 'pročitao kraj.', pl: 'przeczytałem zakończenia.' }
  ]},
  { id: 434, category: 'ksiazki', tokens: [
    { hr: 'Posudi mi', pl: 'Pożycz mi', blank: true },
    { hr: 'tu knjigu kad završiš.', pl: 'tę książkę, jak skończysz.' }
  ]},
  { id: 435, category: 'ksiazki', tokens: [
    { hr: 'Ne volim', pl: 'Nie lubię', blank: true },
    { hr: 'knjige bez sretnog kraja.', pl: 'książek bez szczęśliwego zakończenia.' }
  ]},
  { id: 436, category: 'ksiazki', tokens: [
    { hr: 'Vratio sam', pl: 'Oddałem', blank: true },
    { hr: 'knjigu u knjižnicu.', pl: 'książkę do biblioteki.' }
  ]},
  { id: 437, category: 'ksiazki', tokens: [
    { hr: 'Ova priča me', pl: 'Ta historia' },
    { hr: 'rasplakala.', pl: 'doprowadziła mnie do łez.', blank: true }
  ]},
  { id: 438, category: 'ksiazki', tokens: [
    { hr: 'Preporučuješ li mi', pl: 'Polecasz mi', blank: true },
    { hr: 'ovu knjigu?', pl: 'tę książkę?' }
  ]},
  { id: 439, category: 'ksiazki', tokens: [
    { hr: 'Volim', pl: 'Lubię', blank: true },
    { hr: 'čitati prije spavanja.', pl: 'czytać przed snem.' }
  ]},
  { id: 440, category: 'ksiazki', tokens: [
    { hr: 'Kupila sam', pl: 'Kupiłam', blank: true },
    { hr: 'tri nove knjige.', pl: 'trzy nowe książki.' }
  ]},
  { id: 441, category: 'gry', tokens: [
    { hr: 'Igram', pl: 'Gram', blank: true },
    { hr: 'tu igru svaki dan.', pl: 'w tę grę codziennie.' }
  ]},
  { id: 442, category: 'gry', tokens: [
    { hr: 'Nemoj', pl: 'Nie', blank: true },
    { hr: 'varati u igri.', pl: 'oszukuj w grze.' }
  ]},
  { id: 443, category: 'gry', tokens: [
    { hr: 'Zapeo sam', pl: 'Utknąłem', blank: true },
    { hr: 'na ovoj razini.', pl: 'na tym poziomie.' }
  ]},
  { id: 444, category: 'gry', tokens: [
    { hr: 'Konzola mi se', pl: 'Konsola mi się' },
    { hr: 'zamrznula.', pl: 'zawiesiła.', blank: true }
  ]},
  { id: 445, category: 'gry', tokens: [
    { hr: 'Igramo', pl: 'Gramy', blank: true },
    { hr: 'online zajedno.', pl: 'razem online.' }
  ]},
  { id: 446, category: 'gry', tokens: [
    { hr: 'Ova igra ima', pl: 'Ta gra ma' },
    { hr: 'odličnu', pl: 'świetną', blank: true },
    { hr: 'grafiku.', pl: 'grafikę.' }
  ]},
  { id: 447, category: 'gry', tokens: [
    { hr: 'Pobijedio sam', pl: 'Wygrałem', blank: true },
    { hr: 'na kraju.', pl: 'na koniec.' }
  ]},
  { id: 448, category: 'gry', tokens: [
    { hr: 'Igra', pl: 'Gra' },
    { hr: 'izlazi', pl: 'wychodzi', blank: true },
    { hr: 'iduće godine.', pl: 'w przyszłym roku.' }
  ]},
  { id: 449, category: 'gry', tokens: [
    { hr: 'Preuzeo sam', pl: 'Ściągnąłem', blank: true },
    { hr: 'novu igru.', pl: 'nową grę.' }
  ]},
  { id: 450, category: 'gry', tokens: [
    { hr: 'Igraš li', pl: 'Grasz' },
    { hr: 'konzolu', pl: 'na konsoli', blank: true },
    { hr: 'ili računalo?', pl: 'czy na komputerze?' }
  ]},
  { id: 452, category: 'kariera', tokens: [
    { hr: 'Poslao sam', pl: 'Wysłałem', blank: true },
    { hr: 'prijavu jučer.', pl: 'zgłoszenie wczoraj.' }
  ]},
  { id: 453, category: 'kariera', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'razgovor za posao', pl: 'rozmowę o pracę', blank: true },
    { hr: 'sutra.', pl: 'jutro.' }
  ]},
  { id: 454, category: 'kariera', tokens: [
    { hr: 'Dobio sam', pl: 'Dostałem', blank: true },
    { hr: 'otkaz prošli tjedan.', pl: 'wypowiedzenie w zeszłym tygodniu.' }
  ]},
  { id: 455, category: 'kariera', tokens: [
    { hr: 'Napredovao sam', pl: 'Awansowałem', blank: true },
    { hr: 'na poslu.', pl: 'w pracy.' }
  ]},
  { id: 456, category: 'kariera', tokens: [
    { hr: 'Radim', pl: 'Pracuję', blank: true },
    { hr: 'prekovremeno ovaj tjedan.', pl: 'w nadgodzinach w tym tygodniu.' }
  ]},
  { id: 457, category: 'kariera', tokens: [
    { hr: 'Šef me', pl: 'Szef mnie' },
    { hr: 'pohvalio', pl: 'pochwalił', blank: true },
    { hr: 'danas.', pl: 'dzisiaj.' }
  ]},
  { id: 458, category: 'kariera', tokens: [
    { hr: 'Dajem', pl: 'Składam', blank: true },
    { hr: 'otkaz sljedeći mjesec.', pl: 'wypowiedzenie w przyszłym miesiącu.' }
  ]},
  { id: 459, category: 'kariera', tokens: [
    { hr: 'Volim', pl: 'Lubię', blank: true },
    { hr: 'svoj posao.', pl: 'swoją pracę.' }
  ]},
  { id: 460, category: 'kariera', tokens: [
    { hr: 'Kolega mi je dao', pl: 'Kolega dał mi', blank: true },
    { hr: 'dobar savjet.', pl: 'dobrą radę.' }
  ]},
  { id: 461, category: 'lotnisko', tokens: [
    { hr: 'Let nam', pl: 'Nasz lot' },
    { hr: 'kasni', pl: 'ma', blank: true },
    { hr: 'sat vremena.', pl: 'godzinę opóźnienia.' }
  ]},
  { id: 462, category: 'lotnisko', tokens: [
    { hr: 'Moramo se', pl: 'Musimy się' },
    { hr: 'prijaviti', pl: 'zameldować', blank: true },
    { hr: 'na let.', pl: 'na lot.' }
  ]},
  { id: 463, category: 'lotnisko', tokens: [
    { hr: 'Gdje je', pl: 'Gdzie jest' },
    { hr: 'izlaz za ukrcaj?', pl: 'wyjście do odprawy?', blank: true }
  ]},
  { id: 464, category: 'lotnisko', tokens: [
    { hr: 'Prtljaga mi je', pl: 'Mój bagaż' },
    { hr: 'izgubljena.', pl: 'zaginął.', blank: true }
  ]},
  { id: 465, category: 'lotnisko', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'samo', pl: 'tylko', blank: true },
    { hr: 'ručnu prtljagu.', pl: 'bagaż podręczny.' }
  ]},
  { id: 466, category: 'lotnisko', tokens: [
    { hr: 'Sigurnosna provjera', pl: 'Kontrola bezpieczeństwa' },
    { hr: 'traje', pl: 'trwa', blank: true },
    { hr: 'dugo.', pl: 'długo.' }
  ]},
  { id: 467, category: 'lotnisko', tokens: [
    { hr: 'Ukrcaj', pl: 'Boarding' },
    { hr: 'počinje', pl: 'zaczyna się', blank: true },
    { hr: 'za deset minuta.', pl: 'za dziesięć minut.' }
  ]},
  { id: 468, category: 'lotnisko', tokens: [
    { hr: 'Zaboravio sam', pl: 'Zapomniałem', blank: true },
    { hr: 'iskaznicu kod kuće.', pl: 'dowodu w domu.' }
  ]},
  { id: 469, category: 'lotnisko', tokens: [
    { hr: 'Slijećemo', pl: 'Lądujemy', blank: true },
    { hr: 'za pola sata.', pl: 'za pół godziny.' }
  ]},
  { id: 470, category: 'lotnisko', tokens: [
    { hr: 'Ovo je moj prvi', pl: 'To mój pierwszy' },
    { hr: 'let', pl: 'lot', blank: true },
    { hr: 'ikad.', pl: 'w życiu.' }
  ]},
  { id: 471, category: 'komplementy', tokens: [
    { hr: 'Baš dobro', pl: 'Naprawdę dobrze', blank: true },
    { hr: 'izgledaš danas.', pl: 'dziś wyglądasz.' }
  ]},
  { id: 472, category: 'komplementy', tokens: [
    { hr: 'Sviđa mi se', pl: 'Podoba mi się', blank: true },
    { hr: 'tvoja frizura.', pl: 'twoja fryzura.' }
  ]},
  { id: 473, category: 'komplementy', tokens: [
    { hr: 'Ti si stvarno', pl: 'Jesteś naprawdę' },
    { hr: 'pametna', pl: 'mądrą', blank: true },
    { hr: 'osoba.', pl: 'osobą.' }
  ]},
  { id: 474, category: 'komplementy', tokens: [
    { hr: 'Odlično si', pl: 'Świetnie', blank: true },
    { hr: 'to obavio.', pl: 'to zrobiłeś.' }
  ]},
  { id: 475, category: 'komplementy', tokens: [
    { hr: 'Baš imaš', pl: 'Masz naprawdę' },
    { hr: 'lijep', pl: 'piękny', blank: true },
    { hr: 'osmijeh.', pl: 'uśmiech.' }
  ]},
  { id: 476, category: 'komplementy', tokens: [
    { hr: 'Jako si mi', pl: 'Bardzo mi' },
    { hr: 'pomogao.', pl: 'pomogłeś.', blank: true }
  ]},
  { id: 477, category: 'komplementy', tokens: [
    { hr: 'Ponosim se', pl: 'Jestem z ciebie', blank: true },
    { hr: 'tobom.', pl: 'dumny.' }
  ]},
  { id: 478, category: 'komplementy', tokens: [
    { hr: 'Ti si', pl: 'Jesteś' },
    { hr: 'najbolji', pl: 'najlepszym', blank: true },
    { hr: 'prijatelj.', pl: 'przyjacielem.' }
  ]},
  { id: 479, category: 'komplementy', tokens: [
    { hr: 'Stvarno imaš', pl: 'Naprawdę masz', blank: true },
    { hr: 'talent za to.', pl: 'do tego talent.' }
  ]},
  { id: 480, category: 'komplementy', tokens: [
    { hr: 'Hvala ti', pl: 'Dziękuję,', blank: true },
    { hr: 'što si takav kakav jesi.', pl: 'że jesteś taki, jaki jesteś.' }
  ]},
  { id: 481, category: 'stres', tokens: [
    { hr: 'Malo sam', pl: 'Jestem trochę', blank: true },
    { hr: 'pod stresom zadnjih dana.', pl: 'zestresowany ostatnimi dniami.' }
  ]},
  { id: 482, category: 'stres', tokens: [
    { hr: 'Trebam', pl: 'Potrzebuję', blank: true },
    { hr: 'predah od svega.', pl: 'odpoczynku od wszystkiego.' }
  ]},
  { id: 483, category: 'stres', tokens: [
    { hr: 'Previše toga', pl: 'Zbyt wiele' },
    { hr: 'imam', pl: 'mam', blank: true },
    { hr: 'na glavi.', pl: 'na głowie.' }
  ]},
  { id: 484, category: 'stres', tokens: [
    { hr: 'Duboko', pl: 'Weź głęboki', blank: true },
    { hr: 'udahni i smiri se.', pl: 'oddech i się uspokój.' }
  ]},
  { id: 485, category: 'stres', tokens: [
    { hr: 'Ne stignem', pl: 'Nie zdążę', blank: true },
    { hr: 'sve obaviti.', pl: 'wszystkiego zrobić.' }
  ]},
  { id: 487, category: 'stres', tokens: [
    { hr: 'Osjećam se', pl: 'Czuję się', blank: true },
    { hr: 'preopterećeno poslom.', pl: 'przytłoczony pracą.' }
  ]},
  { id: 488, category: 'stres', tokens: [
    { hr: 'Moram', pl: 'Muszę', blank: true },
    { hr: 'usporiti malo.', pl: 'trochę zwolnić.' }
  ]},
  { id: 489, category: 'stres', tokens: [
    { hr: 'Sve će biti', pl: 'Jutro wszystko będzie', blank: true },
    { hr: 'lakše sutra.', pl: 'łatwiejsze.' }
  ]},
  { id: 491, category: 'hobby', tokens: [
    { hr: 'Slikam', pl: 'Maluję', blank: true },
    { hr: 'u slobodno vrijeme.', pl: 'w wolnym czasie.' }
  ]},
  { id: 492, category: 'hobby', tokens: [
    { hr: 'Volim', pl: 'Lubię', blank: true },
    { hr: 'vrtlariti vikendom.', pl: 'uprawiać ogród w weekendy.' }
  ]},
  { id: 493, category: 'hobby', tokens: [
    { hr: 'Pletem', pl: 'Robię na drutach', blank: true },
    { hr: 'šalove zimi.', pl: 'szaliki zimą.' }
  ]},
  { id: 494, category: 'hobby', tokens: [
    { hr: 'Fotografiram', pl: 'Fotografuję', blank: true },
    { hr: 'prirodu.', pl: 'przyrodę.' }
  ]},
  { id: 495, category: 'hobby', tokens: [
    { hr: 'Skupljam', pl: 'Zbieram', blank: true },
    { hr: 'stare razglednice.', pl: 'stare pocztówki.' }
  ]},
  { id: 496, category: 'hobby', tokens: [
    { hr: 'Pecam', pl: 'Łowię', blank: true },
    { hr: 'ribu svake subote.', pl: 'ryby w każdą sobotę.' }
  ]},
  { id: 497, category: 'hobby', tokens: [
    { hr: 'Peče', pl: 'Piecze', blank: true },
    { hr: 'kruh svaki tjedan.', pl: 'chleb co tydzień.' }
  ]},
  { id: 498, category: 'hobby', tokens: [
    { hr: 'Sviram', pl: 'Gram', blank: true },
    { hr: 'klavir već pet godina.', pl: 'na pianinie już pięć lat.' }
  ]},
  { id: 499, category: 'hobby', tokens: [
    { hr: 'Volim', pl: 'Lubię', blank: true },
    { hr: 'rješavati križaljke.', pl: 'rozwiązywać krzyżówki.' }
  ]},
  { id: 500, category: 'hobby', tokens: [
    { hr: 'Ovaj hobi me', pl: 'To hobby' },
    { hr: 'stvarno', pl: 'naprawdę' },
    { hr: 'opušta.', pl: 'mnie relaksuje.', blank: true }
  ]},
  { id: 501, category: 'rozmowa', tokens: [
    { hr: 'Odgovara mi', pl: 'Pasuje mi', blank: true },
    { hr: 'bilo koji dan.', pl: 'każdy dzień.' }
  ]},
  { id: 502, category: 'rozmowa', tokens: [
    { hr: 'Tako', pl: 'Tak to', blank: true },
    { hr: 'izgleda.', pl: 'wygląda.' }
  ]},
  { id: 503, category: 'rozmowa', tokens: [
    { hr: 'Lijepo se', pl: 'Baw się', blank: true },
    { hr: 'provedi!', pl: 'dobrze!' }
  ]},
  { id: 504, category: 'rozmowa', tokens: [
    { hr: 'Lakše je', pl: 'Łatwiej', blank: true },
    { hr: 'reći nego učiniti.', pl: 'powiedzieć niż zrobić.' }
  ]},
  { id: 505, category: 'rozmowa', tokens: [
    { hr: 'Žao mi je', pl: 'Przepraszam', blank: true },
    { hr: 'što kasnim.', pl: 'za spóźnienie.' }
  ]},
  { id: 506, category: 'rozmowa', tokens: [
    { hr: 'Krajnje', pl: 'Najwyższy', blank: true },
    { hr: 'je vrijeme!', pl: 'czas!' }
  ]},
  { id: 507, category: 'rozmowa', tokens: [
    { hr: 'Sami smo', pl: 'Jesteśmy tu', blank: true },
    { hr: 'ovdje.', pl: 'sami.' }
  ]},
  { id: 509, category: 'rozmowa', tokens: [
    { hr: 'Ne kužim', pl: 'Nie bardzo', blank: true },
    { hr: 'baš.', pl: 'kapuję.' }
  ]},
  { id: 511, category: 'rozmowa', tokens: [
    { hr: 'Kako', pl: 'Jak', blank: true },
    { hr: 'ide?', pl: 'leci?' }
  ]},
  { id: 512, category: 'rozmowa', tokens: [
    { hr: 'Jesi', pl: 'Żyjesz', blank: true },
    { hr: 'živ?', pl: 'jeszcze?' }
  ]},
  { id: 513, category: 'podroze', tokens: [
    { hr: 'Izgubio sam', pl: 'Zgubiłem', blank: true },
    { hr: 'putovnicu!', pl: 'paszport!' }
  ]},
  { id: 514, category: 'zakupy', tokens: [
    { hr: 'Gdje je', pl: 'Gdzie jest' },
    { hr: 'trgovina?', pl: 'sklep?', blank: true }
  ]},
  { id: 515, category: 'rozmowa', tokens: [
    { hr: 'Daj mi', pl: 'Daj mi', blank: true },
    { hr: 'minutu.', pl: 'chwilę.' }
  ]},
  { id: 517, category: 'rozmowa', tokens: [
    { hr: 'Nemam', pl: 'Nie mam', blank: true },
    { hr: 'pojma.', pl: 'pojęcia.' }
  ]},
  { id: 518, category: 'rozmowa', tokens: [
    { hr: 'To mi nikako', pl: 'To mi w ogóle' },
    { hr: 'ne ide.', pl: 'nie wychodzi.', blank: true }
  ]},
  { id: 520, category: 'rozmowa', tokens: [
    { hr: 'Moglo bi biti', pl: 'Mogłoby być', blank: true },
    { hr: 'i gore.', pl: 'gorzej.' }
  ]},
  { id: 521, category: 'rozmowa', tokens: [
    { hr: 'Nemoj mi', pl: 'Nie rób mi', blank: true },
    { hr: 'to raditi.', pl: 'tego.' }
  ]},
  { id: 522, category: 'rozmowa', tokens: [
    { hr: 'Pusti me', pl: 'Zostaw mnie', blank: true },
    { hr: 'na miru.', pl: 'w spokoju.' }
  ]},
  { id: 524, category: 'rozmowa', tokens: [
    { hr: 'Dosta mi je', pl: 'Mam tego', blank: true },
    { hr: 'ovoga.', pl: 'dość.' }
  ]},
  { id: 525, category: 'rozmowa', tokens: [
    { hr: 'Idemo', pl: 'Idźmy', blank: true },
    { hr: 'dalje.', pl: 'dalej.' }
  ]},
  { id: 526, category: 'rozmowa', tokens: [
    { hr: 'Nema', pl: 'Nie', blank: true },
    { hr: 'veze.', pl: 'szkodzi.' }
  ]},
  { id: 527, category: 'rozmowa', tokens: [
    { hr: 'To mi se', pl: 'To mi się', blank: true },
    { hr: 'ne sviđa.', pl: 'nie podoba.' }
  ]},
  { id: 528, category: 'rozmowa', tokens: [
    { hr: 'Kako to', pl: 'Co masz na', blank: true },
    { hr: 'misliš?', pl: 'myśli?' }
  ]},
  { id: 529, category: 'rozmowa', tokens: [
    { hr: 'Reci mi', pl: 'Powiedz mi', blank: true },
    { hr: 'nešto više.', pl: 'coś więcej.' }
  ]},
  { id: 530, category: 'rozmowa', tokens: [
    { hr: 'Ma', pl: 'Co ty', blank: true },
    { hr: 'nemoj!', pl: 'nie powiesz!' }
  ]},
  { id: 531, category: 'rozmowa', tokens: [
    { hr: 'Šalim se', pl: 'Żartuję', blank: true },
    { hr: '.', pl: '.', punct: true }
  ]},
  { id: 532, category: 'rozmowa', tokens: [
    { hr: 'Ne', pl: 'Nie', blank: true },
    { hr: 'šalim se.', pl: 'żartuję.' }
  ]},
  { id: 533, category: 'rozmowa', tokens: [
    { hr: 'To je', pl: 'To jest' },
    { hr: 'druga priča.', pl: 'inna sprawa.', blank: true }
  ]},
  { id: 534, category: 'rozmowa', tokens: [
    { hr: 'Bolje ikad', pl: 'Lepiej późno', blank: true },
    { hr: 'nego nikad.', pl: 'niż wcale.' }
  ]},
  { id: 535, category: 'rozmowa', tokens: [
    { hr: 'Sve u svoje', pl: 'Wszystko w swoim', blank: true },
    { hr: 'vrijeme.', pl: 'czasie.' }
  ]},
  { id: 536, category: 'rozmowa', tokens: [
    { hr: 'Nije to', pl: 'To nic' },
    { hr: 'ništa strašno.', pl: 'strasznego.', blank: true }
  ]},
  { id: 537, category: 'rozmowa', tokens: [
    { hr: 'Polako', pl: 'Powoli', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'stižemo.', pl: 'już dojeżdżamy.' }
  ]},
  { id: 538, category: 'rozmowa', tokens: [
    { hr: 'Samo naprijed', pl: 'Śmiało', blank: true },
    { hr: '!', pl: '!', punct: true }
  ]},
  { id: 539, category: 'rozmowa', tokens: [
    { hr: 'Drži', pl: 'Trzymaj', blank: true },
    { hr: 'se!', pl: 'się!' }
  ]},
  { id: 541, category: 'rozmowa', tokens: [
    { hr: 'Sve je', pl: 'Wszystko jest' },
    { hr: 'pod kontrolom.', pl: 'pod kontrolą.', blank: true }
  ]},
  { id: 542, category: 'rozmowa', tokens: [
    { hr: 'To mi zvuči', pl: 'To brzmi dla mnie', blank: true },
    { hr: 'dobro.', pl: 'dobrze.' }
  ]},
  { id: 543, category: 'rozmowa', tokens: [
    { hr: 'Nemoj se', pl: 'Nie', blank: true },
    { hr: 'zavaravati.', pl: 'oszukuj się.' }
  ]},
  { id: 544, category: 'rozmowa', tokens: [
    { hr: 'Kako god', pl: 'Jak', blank: true },
    { hr: 'ti kažeš.', pl: 'sobie chcesz.' }
  ]},
  { id: 545, category: 'rozmowa', tokens: [
    { hr: 'Meni je', pl: 'Jest mi', blank: true },
    { hr: 'svejedno.', pl: 'wszystko jedno.' }
  ]},
  { id: 546, category: 'rozmowa', tokens: [
    { hr: 'To', pl: 'To', blank: true },
    { hr: 'ovisi.', pl: 'zależy.' }
  ]},
  { id: 547, category: 'rozmowa', tokens: [
    { hr: 'To ćemo', pl: 'To jeszcze', blank: true },
    { hr: 'tek vidjeti.', pl: 'zobaczymy.' }
  ]},
  { id: 548, category: 'rozmowa', tokens: [
    { hr: 'Dogovoreno', pl: 'Zgoda', blank: true },
    { hr: '!', pl: '!', punct: true }
  ]},
  { id: 550, category: 'rozmowa', tokens: [
    { hr: 'Daj da', pl: 'Daj, niech', blank: true },
    { hr: 'vidim.', pl: 'zobaczę.' }
  ]},
  { id: 551, category: 'rozmowa', tokens: [
    { hr: 'Pusti me da', pl: 'Daj mi', blank: true },
    { hr: 'razmislim.', pl: 'pomyśleć.' }
  ]},
  { id: 552, category: 'rozmowa', tokens: [
    { hr: 'Nisam sad', pl: 'Nie mam teraz', blank: true },
    { hr: 'za to raspoložen.', pl: 'na to nastroju.' }
  ]},
  { id: 553, category: 'rozmowa', tokens: [
    { hr: 'To me', pl: 'Wcale mnie to', blank: true },
    { hr: 'nimalo ne čudi.', pl: 'nie dziwi.' }
  ]},
  { id: 554, category: 'rozmowa', tokens: [
    { hr: 'Baš si me', pl: 'Naprawdę mnie', blank: true },
    { hr: 'nasmijao.', pl: 'rozśmieszyłeś.' }
  ]},
  { id: 555, category: 'rozmowa', tokens: [
    { hr: 'Ajmo', pl: 'No dalej', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'kreni!', pl: 'ruszaj!' }
  ]},
  { id: 556, category: 'zycie', tokens: [
    { hr: 'Eto', pl: 'No', blank: true },
    { hr: 'vidiš, uvijek je tako.', pl: 'widzisz, zawsze tak jest.' }
  ]},
  { id: 557, category: 'zycie', tokens: [
    { hr: 'Znaš', pl: 'Wiesz,', blank: true },
    { hr: 'kako je to.', pl: 'jak to jest.' }
  ]},
  { id: 558, category: 'zycie', tokens: [
    { hr: 'Iskreno', pl: 'Szczerze' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'nisam', pl: 'nie', blank: true },
    { hr: 'očekivao ovo.', pl: 'spodziewałem się tego.' }
  ]},
  { id: 559, category: 'zycie', tokens: [
    { hr: 'Baš sam se', pl: 'Naprawdę się', blank: true },
    { hr: 'iznenadio.', pl: 'zdziwiłem.' }
  ]},
  { id: 560, category: 'zycie', tokens: [
    { hr: 'Nisi ni', pl: 'Nie zdajesz sobie', blank: true },
    { hr: 'svjestan koliko mi ovo znači.', pl: 'sprawy, ile to dla mnie znaczy.' }
  ]},
  { id: 561, category: 'zycie', tokens: [
    { hr: 'To se meni', pl: 'Mnie by się to' },
    { hr: 'nikad', pl: 'nigdy', blank: true },
    { hr: 'ne bi dogodilo.', pl: 'nie przydarzyło.' }
  ]},
  { id: 562, category: 'zycie', tokens: [
    { hr: 'Uvijek je tako', pl: 'Zawsze tak jest,' },
    { hr: 'kad', pl: 'kiedy', blank: true },
    { hr: 'najmanje očekuješ.', pl: 'najmniej się spodziewasz.' }
  ]},
  { id: 563, category: 'zycie', tokens: [
    { hr: 'Nemoj mi', pl: 'Nie miej mi', blank: true },
    { hr: 'zamjeriti.', pl: 'za złe.' }
  ]},
  { id: 564, category: 'zycie', tokens: [
    { hr: 'Ne uzimaj', pl: 'Nie bierz', blank: true },
    { hr: 'to k srcu.', pl: 'tego do serca.' }
  ]},
  { id: 565, category: 'zycie', tokens: [
    { hr: 'Nemoj', pl: 'Nie', blank: true },
    { hr: 'odmah suditi.', pl: 'oceniaj od razu.' }
  ]},
  { id: 567, category: 'zycie', tokens: [
    { hr: 'Znam', pl: 'Wiem,', blank: true },
    { hr: 'da zvuči čudno.', pl: 'że to brzmi dziwnie.' }
  ]},
  { id: 568, category: 'zycie', tokens: [
    { hr: 'Vrijeme će', pl: 'Czas', blank: true },
    { hr: 'sve pokazati.', pl: 'wszystko pokaże.' }
  ]},
  { id: 569, category: 'zycie', tokens: [
    { hr: 'Nema tu', pl: 'Nie ma tu', blank: true },
    { hr: 'puno za razmišljati.', pl: 'wiele do myślenia.' }
  ]},
  { id: 571, category: 'zycie', tokens: [
    { hr: 'Uvijek nešto', pl: 'Zawsze coś', blank: true },
    { hr: 'iskrsne u zadnji čas.', pl: 'wypada w ostatniej chwili.' }
  ]},
  { id: 572, category: 'zycie', tokens: [
    { hr: 'Ionako', pl: 'I tak', blank: true },
    { hr: 'nisam imao izbora.', pl: 'nie miałem wyboru.' }
  ]},
  { id: 573, category: 'zycie', tokens: [
    { hr: 'Bolje', pl: 'Lepiej', blank: true },
    { hr: 'spriječiti nego liječiti.', pl: 'zapobiegać niż leczyć.' }
  ]},
  { id: 574, category: 'zycie', tokens: [
    { hr: 'Tko rano', pl: 'Kto rano', blank: true },
    { hr: 'rani, dvije sreće grabi.', pl: 'wstaje, temu Pan Bóg daje.' }
  ]},
  { id: 575, category: 'zycie', tokens: [
    { hr: 'Svaka čast', pl: 'Szacunek', blank: true },
    { hr: 'na trudu.', pl: 'za wysiłek.' }
  ]},
  { id: 576, category: 'zycie', tokens: [
    { hr: 'To mi je bilo', pl: 'To było dla mnie' },
    { hr: 'previše', pl: 'za dużo', blank: true },
    { hr: 'za jedan dan.', pl: 'na jeden dzień.' }
  ]},
  { id: 577, category: 'zycie', tokens: [
    { hr: 'Nadam se', pl: 'Mam nadzieję,', blank: true },
    { hr: 'da sam u pravu.', pl: 'że mam rację.' }
  ]},
  { id: 578, category: 'zycie', tokens: [
    { hr: 'Zapravo', pl: 'Właściwie', blank: true },
    { hr: 'i nije loša ideja.', pl: 'to niezły pomysł.' }
  ]},
  { id: 579, category: 'zycie', tokens: [
    { hr: 'Nisam na to ni', pl: 'Nawet o tym nie', blank: true },
    { hr: 'pomislio.', pl: 'pomyślałem.' }
  ]},
  { id: 580, category: 'zycie', tokens: [
    { hr: 'Katkad je', pl: 'Czasami', blank: true },
    { hr: 'bolje šutjeti.', pl: 'lepiej milczeć.' }
  ]},
  { id: 581, category: 'zycie', tokens: [
    { hr: 'Uvijek gledaj', pl: 'Zawsze patrz', blank: true },
    { hr: 'na svijetlu stranu.', pl: 'na jasną stronę.' }
  ]},
  { id: 582, category: 'zycie', tokens: [
    { hr: 'Nemoj se', pl: 'Nie', blank: true },
    { hr: 'predati tako brzo.', pl: 'poddawaj się tak szybko.' }
  ]},
  { id: 583, category: 'zycie', tokens: [
    { hr: 'Sve dolazi', pl: 'Wszystko się', blank: true },
    { hr: 'na svoje mjesto.', pl: 'układa.' }
  ]},
  { id: 584, category: 'zycie', tokens: [
    { hr: 'Nikad nije', pl: 'Nigdy nie jest', blank: true },
    { hr: 'kasno za promjenu.', pl: 'za późno na zmianę.' }
  ]},
  { id: 585, category: 'zycie', tokens: [
    { hr: 'To me', pl: 'To mi', blank: true },
    { hr: 'podsjeća na nešto.', pl: 'coś przypomina.' }
  ]},
  { id: 586, category: 'zycie', tokens: [
    { hr: 'Iskreno govoreći', pl: 'Szczerze mówiąc', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'umoran sam.', pl: 'jestem zmęczony.' }
  ]},
  { id: 587, category: 'zycie', tokens: [
    { hr: 'Nemoj se', pl: 'Nie', blank: true },
    { hr: 'obazirati na njih.', pl: 'zwracaj na nich uwagi.' }
  ]},
  { id: 588, category: 'zycie', tokens: [
    { hr: 'To nije', pl: 'To nie', blank: true },
    { hr: 'moj posao.', pl: 'moja sprawa.' }
  ]},
  { id: 590, category: 'zycie', tokens: [
    { hr: 'Ne moraš mi', pl: 'Nie musisz mi', blank: true },
    { hr: 'ništa objašnjavati.', pl: 'niczego tłumaczyć.' }
  ]},
  { id: 591, category: 'zycie', tokens: [
    { hr: 'Uvijek imaš', pl: 'Zawsze masz', blank: true },
    { hr: 'izgovor za sve.', pl: 'wymówkę na wszystko.' }
  ]},
  { id: 592, category: 'zycie', tokens: [
    { hr: 'To se', pl: 'To jest', blank: true },
    { hr: 'samo po sebi razumije.', pl: 'oczywiste samo przez się.' }
  ]},
  { id: 593, category: 'zycie', tokens: [
    { hr: 'Nisam', pl: 'Nie jestem', blank: true },
    { hr: 'navikao na ovakve stvari.', pl: 'przyzwyczajony do takich rzeczy.' }
  ]},
  { id: 595, category: 'zycie', tokens: [
    { hr: 'To baš i nije', pl: 'To wcale nie był', blank: true },
    { hr: 'bila moja namjera.', pl: 'mój zamiar.' }
  ]},
  { id: 596, category: 'zycie', tokens: [
    { hr: 'Ne mogu vjerovati', pl: 'Nie mogę uwierzyć', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'koliko je vrijeme brzo prošlo.', pl: 'jak szybko minął czas.' }
  ]},
  { id: 597, category: 'zycie', tokens: [
    { hr: 'Nadam se da', pl: 'Mam nadzieję, że' },
    { hr: 'nisam', pl: 'nie', blank: true },
    { hr: 'pretjerao.', pl: 'przesadziłem.' }
  ]},
  { id: 598, category: 'zycie', tokens: [
    { hr: 'Uskoro će', pl: 'Wkrótce', blank: true },
    { hr: 'sve biti gotovo.', pl: 'wszystko będzie skończone.' }
  ]},
  { id: 599, category: 'zycie', tokens: [
    { hr: 'Hvala Bogu', pl: 'Dzięki Bogu,', blank: true },
    { hr: 'da je gotovo.', pl: 'że już koniec.' }
  ]},
  { id: 600, category: 'zycie', tokens: [
    { hr: 'To je samo', pl: 'To tylko', blank: true },
    { hr: 'pitanje vremena.', pl: 'kwestia czasu.' }
  ]},
  { id: 601, category: 'podstawy', tokens: [
    { hr: 'Moram', pl: 'Muszę', blank: true },
    { hr: 'već', pl: 'już' },
    { hr: 'ići.', pl: 'iść.' }
  ]},
  { id: 602, category: 'podstawy', tokens: [
    { hr: 'Što', pl: 'Co' },
    { hr: 'znači', pl: 'znaczy', blank: true },
    { hr: 'ova riječ?', pl: 'to słowo?' }
  ]},
  { id: 603, category: 'podstawy', tokens: [
    { hr: 'Možeš li', pl: 'Możesz' },
    { hr: 'to', pl: 'to' },
    { hr: 'napisati?', pl: 'napisać?', blank: true }
  ]},
  { id: 604, category: 'podstawy', tokens: [
    { hr: 'Je li to', pl: 'Czy to' },
    { hr: 'točno?', pl: 'się zgadza?', blank: true }
  ]},
  { id: 605, category: 'podstawy', tokens: [
    { hr: 'Ispravi me', pl: 'Popraw mnie', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim te.', pl: 'proszę.' }
  ]},
  { id: 606, category: 'podstawy', tokens: [
    { hr: 'Učim', pl: 'Uczę się', blank: true },
    { hr: 'hrvatski.', pl: 'chorwackiego.' }
  ]},
  { id: 607, category: 'podstawy', tokens: [
    { hr: 'Govorim', pl: 'Mówię', blank: true },
    { hr: 'poljski.', pl: 'po polsku.' }
  ]},
  { id: 608, category: 'podstawy', tokens: [
    { hr: 'Razumijem', pl: 'Rozumiem', blank: true },
    { hr: 'te.', pl: 'cię.' }
  ]},
  { id: 609, category: 'podstawy', tokens: [
    { hr: 'Oprostite', pl: 'Przepraszam' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'smijem li', pl: 'czy mogę' },
    { hr: 'proći?', pl: 'przejść?', blank: true }
  ]},
  { id: 610, category: 'podstawy', tokens: [
    { hr: 'Ovo je', pl: 'To jest' },
    { hr: 'za tebe.', pl: 'dla ciebie.', blank: true }
  ]},
  { id: 611, category: 'podstawy', tokens: [
    { hr: 'Čestitam', pl: 'Gratuluję', blank: true },
    { hr: 'na uspjehu.', pl: 'sukcesu.' }
  ]},
  { id: 612, category: 'podstawy', tokens: [
    { hr: 'Hvala', pl: 'Dziękuję', blank: true },
    { hr: 'na pozivu.', pl: 'za zaproszenie.' }
  ]},
  { id: 613, category: 'podstawy', tokens: [
    { hr: 'Hvala', pl: 'Dziękuję' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'i tebi.', pl: 'nawzajem.', blank: true }
  ]},
  { id: 614, category: 'podstawy', tokens: [
    { hr: 'Evo', pl: 'Oto' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'izvolite.', pl: 'proszę.', blank: true }
  ]},
  { id: 615, category: 'podstawy', tokens: [
    { hr: 'Da', pl: 'Tak' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'poproszę.', blank: true }
  ]},
  { id: 616, category: 'podstawy', tokens: [
    { hr: 'Ne', pl: 'Nie' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'hvala.', pl: 'dziękuję.', blank: true }
  ]},
  { id: 617, category: 'podstawy', tokens: [
    { hr: 'Slažem se', pl: 'Zgadzam się', blank: true },
    { hr: 's tobom.', pl: 'z tobą.' }
  ]},
  { id: 618, category: 'podstawy', tokens: [
    { hr: 'Možda', pl: 'Może', blank: true },
    { hr: 'kasnije.', pl: 'później.' }
  ]},
  { id: 619, category: 'podstawy', tokens: [
    { hr: 'Ja sam', pl: 'Jestem' },
    { hr: 'iz Poljske.', pl: 'z Polski.', blank: true }
  ]},
  { id: 620, category: 'podstawy', tokens: [
    { hr: 'Koliko', pl: 'Ile', blank: true },
    { hr: 'imaš godina?', pl: 'masz lat?' }
  ]},
  { id: 621, category: 'podstawy', tokens: [
    { hr: 'Čime', pl: 'Czym' },
    { hr: 'se baviš?', pl: 'się zajmujesz?', blank: true }
  ]},
  { id: 622, category: 'podstawy', tokens: [
    { hr: 'Prvi put', pl: 'Pierwszy raz', blank: true },
    { hr: 'sam', pl: 'jestem' },
    { hr: 'u Hrvatskoj.', pl: 'w Chorwacji.' }
  ]},
  { id: 623, category: 'podstawy', tokens: [
    { hr: 'Dobro sam', pl: 'Mam się dobrze', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'hvala', pl: 'dziękuję' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'a ti?', pl: 'a ty?' }
  ]},
  { id: 624, category: 'podstawy', tokens: [
    { hr: 'Imam', pl: 'Mam', blank: true },
    { hr: 'pitanje.', pl: 'pytanie.' }
  ]},
  { id: 625, category: 'podstawy', tokens: [
    { hr: 'Mogu li', pl: 'Czy mogę' },
    { hr: 'ući?', pl: 'wejść?', blank: true }
  ]},
  { id: 626, category: 'podstawy', tokens: [
    { hr: 'Imaš li', pl: 'Masz' },
    { hr: 'vremena?', pl: 'czas?', blank: true }
  ]},
  { id: 627, category: 'podstawy', tokens: [
    { hr: 'Gdje', pl: 'Gdzie', blank: true },
    { hr: 'si?', pl: 'jesteś?' }
  ]},
  { id: 628, category: 'podstawy', tokens: [
    { hr: 'Ovo je', pl: 'To jest' },
    { hr: 'moj prijatelj.', pl: 'mój przyjaciel.', blank: true }
  ]},
  { id: 629, category: 'podstawy', tokens: [
    { hr: 'Daj mi', pl: 'Daj mi' },
    { hr: 'svoj broj telefona.', pl: 'swój numer telefonu.', blank: true }
  ]},
  { id: 630, category: 'podstawy', tokens: [
    { hr: 'Pričekaj me', pl: 'Poczekaj na mnie', blank: true },
    { hr: 'ovdje.', pl: 'tutaj.' }
  ]},
  { id: 631, category: 'powitania', tokens: [
    { hr: 'Dobro jutro', pl: 'Dzień dobry', blank: true },
    { hr: 'svima!', pl: 'wszystkim!' }
  ]},
  { id: 632, category: 'powitania', tokens: [
    { hr: 'Dobro došli', pl: 'Witamy', blank: true },
    { hr: 'u Hrvatsku!', pl: 'w Chorwacji!' }
  ]},
  { id: 633, category: 'podstawy', tokens: [
    { hr: 'Sretno', pl: 'Powodzenia', blank: true },
    { hr: 'na ispitu!', pl: 'na egzaminie!' }
  ]},
  { id: 634, category: 'podstawy', tokens: [
    { hr: 'Pozdravi', pl: 'Pozdrów', blank: true },
    { hr: 'svoju obitelj.', pl: 'swoją rodzinę.' }
  ]},
  { id: 635, category: 'podstawy', tokens: [
    { hr: 'Smetam li', pl: 'Czy przeszkadzam', blank: true },
    { hr: 'ti?', pl: 'ci?' }
  ]},
  { id: 636, category: 'podstawy', tokens: [
    { hr: 'Hrvatski je', pl: 'Chorwacki jest' },
    { hr: 'težak', pl: 'trudny', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'ali lijep.', pl: 'ale piękny.' }
  ]},
  { id: 637, category: 'podstawy', tokens: [
    { hr: 'Često', pl: 'Często' },
    { hr: 'zaboravljam', pl: 'zapominam', blank: true },
    { hr: 'riječi.', pl: 'słowa.' }
  ]},
  { id: 638, category: 'podstawy', tokens: [
    { hr: 'Što', pl: 'Co' },
    { hr: 'ima novo?', pl: 'nowego?', blank: true }
  ]},
  { id: 639, category: 'podstawy', tokens: [
    { hr: 'Što', pl: 'Czego', blank: true },
    { hr: 'želiš?', pl: 'chcesz?' }
  ]},
  { id: 640, category: 'podstawy', tokens: [
    { hr: 'Koji je', pl: 'Jaki jest' },
    { hr: 'danas', pl: 'dzisiaj' },
    { hr: 'dan?', pl: 'dzień?', blank: true }
  ]},
  { id: 641, category: 'pytania', tokens: [
    { hr: 'Kada', pl: 'Kiedy', blank: true },
    { hr: 'počinje film?', pl: 'zaczyna się film?' }
  ]},
  { id: 642, category: 'pytania', tokens: [
    { hr: 'Čiji', pl: 'Czyj', blank: true },
    { hr: 'je ovo', pl: 'to jest' },
    { hr: 'telefon?', pl: 'telefon?' }
  ]},
  { id: 643, category: 'pytania', tokens: [
    { hr: 'Koja je', pl: 'Jaki jest' },
    { hr: 'tvoja adresa?', pl: 'twój adres?', blank: true }
  ]},
  { id: 644, category: 'pytania', tokens: [
    { hr: 'Kako', pl: 'Jak', blank: true },
    { hr: 'to funkcionira?', pl: 'to działa?' }
  ]},
  { id: 645, category: 'pytania', tokens: [
    { hr: 'S kim', pl: 'Z kim' },
    { hr: 'razgovaraš?', pl: 'rozmawiasz?', blank: true }
  ]},
  { id: 646, category: 'pytania', tokens: [
    { hr: 'Čemu', pl: 'Do czego', blank: true },
    { hr: 'to služi?', pl: 'to służy?' }
  ]},
  { id: 647, category: 'plany', tokens: [
    { hr: 'Želim', pl: 'Chcę', blank: true },
    { hr: 'naučiti svirati gitaru.', pl: 'nauczyć się grać na gitarze.' }
  ]},
  { id: 648, category: 'plany', tokens: [
    { hr: 'Sljedeći tjedan', pl: 'W przyszłym tygodniu' },
    { hr: 'počinjem', pl: 'zaczynam', blank: true },
    { hr: 'novi posao.', pl: 'nową pracę.' }
  ]},
  { id: 649, category: 'plany', tokens: [
    { hr: 'Večeras', pl: 'Dziś wieczorem' },
    { hr: 'ću skuhati', pl: 'ugotuję', blank: true },
    { hr: 'večeru.', pl: 'kolację.' }
  ]},
  { id: 650, category: 'plany', tokens: [
    { hr: 'Ako bude', pl: 'Jeśli będzie' },
    { hr: 'lijepo vrijeme', pl: 'ładna pogoda' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'idemo', pl: 'idziemy', blank: true },
    { hr: 'na plažu.', pl: 'na plażę.' }
  ]},
  { id: 651, category: 'towarzyskie', tokens: [
    { hr: 'Sretna', pl: 'Szczęśliwego', blank: true },
    { hr: 'Nova godina!', pl: 'Nowego Roku!' }
  ]},
  { id: 652, category: 'towarzyskie', tokens: [
    { hr: 'Sretan Božić', pl: 'Wesołych Świąt', blank: true },
    { hr: 'tebi i obitelji!', pl: 'tobie i rodzinie!' }
  ]},
  { id: 653, category: 'towarzyskie', tokens: [
    { hr: 'Brzo', pl: 'Szybkiego powrotu', blank: true },
    { hr: 'ozdravi!', pl: 'do zdrowia!' }
  ]},
  { id: 654, category: 'towarzyskie', tokens: [
    { hr: 'Čuvaj', pl: 'Uważaj', blank: true },
    { hr: 'se!', pl: 'na siebie!' }
  ]},
  { id: 655, category: 'towarzyskie', tokens: [
    { hr: 'Osjećaj se', pl: 'Czuj się', blank: true },
    { hr: 'kao kod kuće.', pl: 'jak u siebie w domu.' }
  ]},
  { id: 656, category: 'towarzyskie', tokens: [
    { hr: 'Uživaj', pl: 'Ciesz się', blank: true },
    { hr: 'u odmoru!', pl: 'urlopem!' }
  ]},
  { id: 657, category: 'liczby', tokens: [
    { hr: 'Koliko je', pl: 'Ile to jest' },
    { hr: 'dva plus dva?', pl: 'dwa plus dwa?', blank: true }
  ]},
  { id: 658, category: 'liczby', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'troje djece.', pl: 'troje dzieci.', blank: true }
  ]},
  { id: 659, category: 'liczby', tokens: [
    { hr: 'Treba mi', pl: 'Potrzebuję', blank: true },
    { hr: 'pet eura.', pl: 'pięciu euro.' }
  ]},
  { id: 660, category: 'liczby', tokens: [
    { hr: 'Živim', pl: 'Mieszkam' },
    { hr: 'na trećem katu.', pl: 'na trzecim piętrze.', blank: true }
  ]},
  { id: 661, category: 'liczby', tokens: [
    { hr: 'Bilo je', pl: 'Było' },
    { hr: 'oko sto', pl: 'około stu', blank: true },
    { hr: 'ljudi.', pl: 'osób.' }
  ]},
  { id: 662, category: 'kierunki', tokens: [
    { hr: 'Prijeđi', pl: 'Przejdź', blank: true },
    { hr: 'preko mosta.', pl: 'przez most.' }
  ]},
  { id: 663, category: 'kierunki', tokens: [
    { hr: 'Zgrada je', pl: 'Budynek jest' },
    { hr: 'preko puta.', pl: 'naprzeciwko.', blank: true }
  ]},
  { id: 664, category: 'kierunki', tokens: [
    { hr: 'Banka je', pl: 'Bank jest' },
    { hr: 'pored', pl: 'obok', blank: true },
    { hr: 'pošte.', pl: 'poczty.' }
  ]},
  { id: 665, category: 'kierunki', tokens: [
    { hr: 'Idi', pl: 'Idź' },
    { hr: 'do kraja', pl: 'do końca', blank: true },
    { hr: 'ulice.', pl: 'ulicy.' }
  ]},
  { id: 666, category: 'kierunki', tokens: [
    { hr: 'Zagreb je', pl: 'Zagrzeb jest' },
    { hr: 'na sjeveru', pl: 'na północy', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'a more na jugu.', pl: 'a morze na południu.' }
  ]},
  { id: 667, category: 'przedmioty', tokens: [
    { hr: 'Możeš li mi', pl: 'Możesz mi' },
    { hr: 'donijeti', pl: 'przynieść' },
    { hr: 'još jednu', pl: 'jeszcze jedną' },
    { hr: 'žlicu?', pl: 'łyżkę?', blank: true }
  ]},
  { id: 668, category: 'przedmioty', tokens: [
    { hr: 'Ova vilica', pl: 'Ten widelec' },
    { hr: 'je', pl: 'jest' },
    { hr: 'prljava.', pl: 'brudny.', blank: true }
  ]},
  { id: 669, category: 'przedmioty', tokens: [
    { hr: 'Nož', pl: 'Nóż', blank: true },
    { hr: 'je na stolu.', pl: 'jest na stole.' }
  ]},
  { id: 670, category: 'przedmioty', tokens: [
    { hr: 'Ovaj tanjur', pl: 'Ten talerz' },
    { hr: 'je', pl: 'jest' },
    { hr: 'napuknut.', pl: 'pęknięty.', blank: true }
  ]},
  { id: 671, category: 'przedmioty', tokens: [
    { hr: 'Gdje mogu', pl: 'Gdzie mogę' },
    { hr: 'kupiti', pl: 'kupić' },
    { hr: 'toaletni papir?', pl: 'papier toaletowy?', blank: true }
  ]},
  { id: 672, category: 'przedmioty', tokens: [
    { hr: 'U kupaonici', pl: 'W łazience' },
    { hr: 'nema', pl: 'nie ma' },
    { hr: 'toaletnog papira.', pl: 'papieru toaletowego.', blank: true }
  ]},
  { id: 673, category: 'przedmioty', tokens: [
    { hr: 'Trebam', pl: 'Potrzebuję' },
    { hr: 'novu četkicu', pl: 'nowej szczoteczki', blank: true },
    { hr: 'za zube.', pl: 'do zębów.' }
  ]},
  { id: 674, category: 'przedmioty', tokens: [
    { hr: 'Sapun', pl: 'Mydło', blank: true },
    { hr: 'je na umivaoniku.', pl: 'jest na umywalce.' }
  ]},
  { id: 675, category: 'przedmioty', tokens: [
    { hr: 'Ručnik je', pl: 'Ręcznik jest' },
    { hr: 'još', pl: 'jeszcze' },
    { hr: 'mokar.', pl: 'mokry.', blank: true }
  ]},
  { id: 676, category: 'przedmioty', tokens: [
    { hr: 'Ponesi', pl: 'Weź' },
    { hr: 'kišobran', pl: 'parasol', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'padat će kiša.', pl: 'będzie padać deszcz.' }
  ]},
  { id: 677, category: 'przedmioty', tokens: [
    { hr: 'Trebaju mi', pl: 'Potrzebuję', blank: true },
    { hr: 'škare', pl: 'nożyczek,' },
    { hr: 'da otvorim paket.', pl: 'żeby otworzyć paczkę.' }
  ]},
  { id: 678, category: 'przedmioty', tokens: [
    { hr: 'Imaš li', pl: 'Masz' },
    { hr: 'otvarač', pl: 'otwieracz', blank: true },
    { hr: 'za konzerve?', pl: 'do konserw?' }
  ]},
  { id: 679, category: 'przedmioty', tokens: [
    { hr: 'Ostavi', pl: 'Zostaw' },
    { hr: 'prljavo suđe', pl: 'brudne naczynia' },
    { hr: 'u sudoperu.', pl: 'w zlewie.', blank: true }
  ]},
  { id: 680, category: 'przedmioty', tokens: [
    { hr: 'Moja šalica', pl: 'Moja filiżanka' },
    { hr: 'je', pl: 'jest' },
    { hr: 'prazna.', pl: 'pusta.', blank: true }
  ]},
  { id: 681, category: 'przedmioty', tokens: [
    { hr: 'Stavi', pl: 'Włóż' },
    { hr: 'bocu', pl: 'butelkę', blank: true },
    { hr: 'u hladnjak.', pl: 'do lodówki.' }
  ]},
  { id: 682, category: 'kierunki', tokens: [
    { hr: 'Skreni', pl: 'Skręć' },
    { hr: 'desno', pl: 'w prawo', blank: true },
    { hr: 'kod crkve.', pl: 'przy kościele.' }
  ]},
  { id: 683, category: 'kierunki', tokens: [
    { hr: 'Druga ulica', pl: 'Druga ulica' },
    { hr: 'lijevo.', pl: 'w lewo.', blank: true }
  ]},
  { id: 684, category: 'kierunki', tokens: [
    { hr: 'Vratite se', pl: 'Proszę wrócić', blank: true },
    { hr: 'do semafora.', pl: 'do świateł.' }
  ]},
  { id: 685, category: 'kierunki', tokens: [
    { hr: 'Prijeđi', pl: 'Przejdź', blank: true },
    { hr: 'cestu', pl: 'przez ulicę' },
    { hr: 'na pješačkom prijelazu.', pl: 'na przejściu dla pieszych.' }
  ]},
  { id: 686, category: 'kierunki', tokens: [
    { hr: 'Na kružnom toku', pl: 'Na rondzie' },
    { hr: 'skrenite', pl: 'zjedźcie', blank: true },
    { hr: 'na drugi izlaz.', pl: 'drugim zjazdem.' }
  ]},
  { id: 687, category: 'kierunki', tokens: [
    { hr: 'Hotel je', pl: 'Hotel jest' },
    { hr: 'ispred', pl: 'przed', blank: true },
    { hr: 'kolodvora.', pl: 'dworcem.' }
  ]},
  { id: 688, category: 'kierunki', tokens: [
    { hr: 'Muzej je', pl: 'Muzeum jest' },
    { hr: 'između', pl: 'między', blank: true },
    { hr: 'banke i pošte.', pl: 'bankiem a pocztą.' }
  ]},
  { id: 689, category: 'kierunki', tokens: [
    { hr: 'Samo ravno', pl: 'Cały czas prosto', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'ne možeš promašiti.', pl: 'nie możesz się pomylić.' }
  ]},
  { id: 690, category: 'kierunki', tokens: [
    { hr: 'Idite', pl: 'Idźcie' },
    { hr: 'pješice', pl: 'pieszo', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'nije daleko.', pl: 'to niedaleko.' }
  ]},
  { id: 691, category: 'podroze', tokens: [
    { hr: 'Jedna karta', pl: 'Jeden bilet', blank: true },
    { hr: 'do Zagreba', pl: 'do Zagrzebia' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 692, category: 'podroze', tokens: [
    { hr: 'S kojeg perona', pl: 'Z którego peronu', blank: true },
    { hr: 'polazi vlak?', pl: 'odjeżdża pociąg?' }
  ]},
  { id: 693, category: 'podroze', tokens: [
    { hr: 'Gdje je', pl: 'Gdzie jest' },
    { hr: 'turistički ured?', pl: 'biuro informacji turystycznej?', blank: true }
  ]},
  { id: 694, category: 'podroze', tokens: [
    { hr: 'Imate li', pl: 'Czy macie' },
    { hr: 'kartu grada?', pl: 'mapę miasta?', blank: true }
  ]},
  { id: 695, category: 'podroze', tokens: [
    { hr: 'Što', pl: 'Co' },
    { hr: 'vrijedi', pl: 'warto', blank: true },
    { hr: 'pogledati', pl: 'zobaczyć' },
    { hr: 'u gradu?', pl: 'w mieście?' }
  ]},
  { id: 696, category: 'powitania', tokens: [
    { hr: 'Doviđenja', pl: 'Do widzenia' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'bilo mi je drago.', pl: 'miło było poznać.', blank: true }
  ]},
  { id: 697, category: 'powitania', tokens: [
    { hr: 'Zdravo', pl: 'Cześć' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'dugo se', pl: 'dawno się', blank: true },
    { hr: 'nismo vidjeli!', pl: 'nie widzieliśmy!' }
  ]},
  { id: 698, category: 'codzienne', tokens: [
    { hr: 'Možeš računati', pl: 'Możesz liczyć', blank: true },
    { hr: 'na mene.', pl: 'na mnie.' }
  ]},
  { id: 699, category: 'codzienne', tokens: [
    { hr: 'Točno', pl: 'Dokładnie', blank: true },
    { hr: 'tako.', pl: 'tak.' }
  ]},
  { id: 700, category: 'codzienne', tokens: [
    { hr: 'Nemoj', pl: 'Nie', blank: true },
    { hr: 'to zaboraviti.', pl: 'zapomnij o tym.' }
  ]},
  { id: 701, category: 'internet_telefon', tokens: [
    { hr: 'Utišaj', pl: 'Wycisz', blank: true },
    { hr: 'zvuk telefona.', pl: 'dźwięk telefonu.' }
  ]},
  { id: 702, category: 'internet_telefon', tokens: [
    { hr: 'Napravi', pl: 'Zrób', blank: true },
    { hr: 'snimku zaslona.', pl: 'zrzut ekranu.' }
  ]},
  { id: 703, category: 'stres', tokens: [
    { hr: 'Idem', pl: 'Idę' },
    { hr: 'malo prošetati', pl: 'się przejść,', blank: true },
    { hr: 'da se smirim.', pl: 'żeby się uspokoić.' }
  ]},
  { id: 704, category: 'stres', tokens: [
    { hr: 'Ne mogu', pl: 'Nie mogę' },
    { hr: 'spavati', pl: 'spać', blank: true },
    { hr: 'od brige.', pl: 'z powodu zmartwień.' }
  ]},
  { id: 705, category: 'podstawy', tokens: [
    { hr: 'Da', pl: 'Tak', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'imam', pl: 'mam' },
    { hr: 'sestru.', pl: 'siostrę.' }
  ]},
  { id: 706, category: 'podstawy', tokens: [
    { hr: 'Ne', pl: 'Nie', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'nemam', pl: 'nie mam' },
    { hr: 'brata.', pl: 'brata.' }
  ]},
  { id: 707, category: 'podstawy', tokens: [
    { hr: 'Hvala', pl: 'Dziękuję', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'vrlo ljubazno!', pl: 'to bardzo miłe!' }
  ]},
  { id: 708, category: 'podstawy', tokens: [
    { hr: 'Kavu', pl: 'Kawę' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.', blank: true }
  ]},
  { id: 709, category: 'podstawy', tokens: [
    { hr: 'Dobar dan', pl: 'Dzień dobry', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'imate li', pl: 'czy macie' },
    { hr: 'sobu?', pl: 'pokój?' }
  ]},
  { id: 710, category: 'podstawy', tokens: [
    { hr: 'Dobro jutro', pl: 'Dzień dobry', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'kava je', pl: 'kawa jest' },
    { hr: 'gotova.', pl: 'gotowa.' }
  ]},
  { id: 711, category: 'podstawy', tokens: [
    { hr: 'Dobra večer', pl: 'Dobry wieczór', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'stol', pl: 'stolik' },
    { hr: 'za dvoje?', pl: 'dla dwojga?' }
  ]},
  { id: 712, category: 'podstawy', tokens: [
    { hr: 'Laku noć', pl: 'Dobranoc', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'vidimo se', pl: 'do zobaczenia' },
    { hr: 'ujutro.', pl: 'rano.' }
  ]},
  { id: 713, category: 'podstawy', tokens: [
    { hr: 'Bok', pl: 'Cześć', blank: true },
    { hr: 'svima!', pl: 'wszystkim!' }
  ]},
  { id: 714, category: 'podstawy', tokens: [
    { hr: 'Do viđenja', pl: 'Do widzenia', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'vidimo se', pl: 'widzimy się' },
    { hr: 'u srijedu.', pl: 'w środę.' }
  ]},
  { id: 715, category: 'podstawy', tokens: [
    { hr: 'Oprosti', pl: 'Przepraszam', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'imaš li', pl: 'masz' },
    { hr: 'minutu?', pl: 'chwilę?' }
  ]},
  { id: 716, category: 'podstawy', tokens: [
    { hr: 'Ovdje', pl: 'Tutaj' },
    { hr: 'dobro', pl: 'dobrze', blank: true },
    { hr: 'jedemo.', pl: 'jemy.' }
  ]},
  { id: 717, category: 'podstawy', tokens: [
    { hr: 'Loše', pl: 'Źle', blank: true },
    { hr: 'spavam', pl: 'śpię' },
    { hr: 'zadnjih dana.', pl: 'w ostatnich dniach.' }
  ]},
  { id: 718, category: 'podstawy', tokens: [
    { hr: 'Odlično', pl: 'Świetnie', blank: true },
    { hr: 'govoriš', pl: 'mówisz' },
    { hr: 'hrvatski!', pl: 'po chorwacku!' }
  ]},
  { id: 719, category: 'podstawy', tokens: [
    { hr: 'Tako-tako', pl: 'Tak sobie', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'ništa posebno.', pl: 'nic specjalnego.' }
  ]},
  { id: 720, category: 'podstawy', tokens: [
    { hr: 'Drago mi je', pl: 'Miło mi,', blank: true },
    { hr: 'što te vidim.', pl: 'że cię widzę.' }
  ]},
  { id: 721, category: 'podstawy', tokens: [
    { hr: 'Ja', pl: 'Ja', blank: true },
    { hr: 'plaćam', pl: 'płacę' },
    { hr: 'večeru.', pl: 'za kolację.' }
  ]},
  { id: 722, category: 'podstawy', tokens: [
    { hr: 'Ti', pl: 'Ty', blank: true },
    { hr: 'imaš', pl: 'masz' },
    { hr: 'ključ?', pl: 'klucz?' }
  ]},
  { id: 723, category: 'podstawy', tokens: [
    { hr: 'On', pl: 'On', blank: true },
    { hr: 'radi', pl: 'pracuje' },
    { hr: 'u banci.', pl: 'w banku.' }
  ]},
  { id: 724, category: 'podstawy', tokens: [
    { hr: 'Ona', pl: 'Ona', blank: true },
    { hr: 'dolazi', pl: 'przyjeżdża' },
    { hr: 'sutra.', pl: 'jutro.' }
  ]},
  { id: 725, category: 'podstawy', tokens: [
    { hr: 'Ono što', pl: 'To, co', blank: true },
    { hr: 'kažeš', pl: 'mówisz,' },
    { hr: 'je istina.', pl: 'jest prawdą.' }
  ]},
  { id: 726, category: 'podstawy', tokens: [
    { hr: 'Mi', pl: 'My', blank: true },
    { hr: 'živimo', pl: 'mieszkamy' },
    { hr: 'u Zagrebu.', pl: 'w Zagrzebiu.' }
  ]},
  { id: 727, category: 'podstawy', tokens: [
    { hr: 'Vi', pl: 'Wy', blank: true },
    { hr: 'ste jako', pl: 'jesteście bardzo' },
    { hr: 'ljubazni.', pl: 'mili.' }
  ]},
  { id: 728, category: 'podstawy', tokens: [
    { hr: 'Oni', pl: 'Oni', blank: true },
    { hr: 'dolaze', pl: 'przyjeżdżają' },
    { hr: 'u petak.', pl: 'w piątek.' }
  ]},
  { id: 729, category: 'podstawy', tokens: [
    { hr: 'Tko', pl: 'Kto', blank: true },
    { hr: 'zna', pl: 'zna' },
    { hr: 'odgovor?', pl: 'odpowiedź?' }
  ]},
  { id: 730, category: 'podstawy', tokens: [
    { hr: 'Što', pl: 'Co', blank: true },
    { hr: 'je u torbi?', pl: 'jest w torbie?' }
  ]},
  { id: 731, category: 'podstawy', tokens: [
    { hr: 'Gdje', pl: 'Gdzie', blank: true },
    { hr: 'je moja torba?', pl: 'jest moja torba?' }
  ]},
  { id: 732, category: 'podstawy', tokens: [
    { hr: 'Zašto', pl: 'Dlaczego', blank: true },
    { hr: 'kasniš?', pl: 'się spóźniasz?' }
  ]},
  { id: 733, category: 'podstawy', tokens: [
    { hr: 'Ostani', pl: 'Zostań' },
    { hr: 'ovdje.', pl: 'tutaj.', blank: true }
  ]},
  { id: 734, category: 'podstawy', tokens: [
    { hr: 'Muzej je', pl: 'Muzeum jest' },
    { hr: 'tamo.', pl: 'tam.', blank: true }
  ]},
  { id: 735, category: 'podstawy', tokens: [
    { hr: 'Znam', pl: 'Znam', blank: true },
    { hr: 'tu ulicu.', pl: 'tę ulicę.' }
  ]},
  { id: 736, category: 'podstawy', tokens: [
    { hr: 'Ne znam', pl: 'Nie znam', blank: true },
    { hr: 'taj grad.', pl: 'tego miasta.' }
  ]},
  { id: 737, category: 'podstawy', tokens: [
    { hr: 'Samo', pl: 'Tylko' },
    { hr: 'malo', pl: 'trochę', blank: true },
    { hr: 'soli.', pl: 'soli.' }
  ]},
  { id: 738, category: 'podstawy', tokens: [
    { hr: 'Može li', pl: 'Czy można', blank: true },
    { hr: 'kava', pl: 'kawę' },
    { hr: 's mlijekom?', pl: 'z mlekiem?' }
  ]},
  { id: 739, category: 'podstawy', tokens: [
    { hr: 'Upomoć', pl: 'Ratunku', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'pozovite', pl: 'wezwijcie' },
    { hr: 'policiju!', pl: 'policję!' }
  ]},
  { id: 740, category: 'podstawy', tokens: [
    { hr: 'Pazi', pl: 'Uważaj', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'ulica je', pl: 'ulica jest' },
    { hr: 'skliska.', pl: 'śliska.' }
  ]},
  { id: 741, category: 'podstawy', tokens: [
    { hr: 'Ulaz', pl: 'Wejście', blank: true },
    { hr: 'je s druge strane.', pl: 'jest z drugiej strony.' }
  ]},
  { id: 742, category: 'podstawy', tokens: [
    { hr: 'Tražim', pl: 'Szukam' },
    { hr: 'izlaz', pl: 'wyjścia', blank: true },
    { hr: 'iz zgrade.', pl: 'z budynku.' }
  ]},
  { id: 743, category: 'podstawy', tokens: [
    { hr: 'Je li', pl: 'Czy jest' },
    { hr: 'otvoreno', pl: 'otwarte', blank: true },
    { hr: 'nedjeljom?', pl: 'w niedziele?' }
  ]},
  { id: 744, category: 'podstawy', tokens: [
    { hr: 'Zatvoreno', pl: 'Zamknięte', blank: true },
    { hr: 'je do ponedjeljka.', pl: 'do poniedziałku.' }
  ]},
  { id: 745, category: 'podstawy', tokens: [
    { hr: 'Gurni', pl: 'Pchnij', blank: true },
    { hr: 'vrata', pl: 'drzwi' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'ne vuci.', pl: 'nie ciągnij.' }
  ]},
  { id: 746, category: 'podstawy', tokens: [
    { hr: 'Vuci', pl: 'Ciągnij', blank: true },
    { hr: 'jače', pl: 'mocniej' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'vrata su teška.', pl: 'drzwi są ciężkie.' }
  ]},
  { id: 747, category: 'podstawy', tokens: [
    { hr: 'Danas', pl: 'Dzisiaj', blank: true },
    { hr: 'idem', pl: 'idę' },
    { hr: 'na posao.', pl: 'do pracy.' }
  ]},
  { id: 748, category: 'podstawy', tokens: [
    { hr: 'Jučer', pl: 'Wczoraj', blank: true },
    { hr: 'smo bili', pl: 'byliśmy' },
    { hr: 'u kinu.', pl: 'w kinie.' }
  ]},
  { id: 749, category: 'podstawy', tokens: [
    { hr: 'Sutra', pl: 'Jutro', blank: true },
    { hr: 'ne radim.', pl: 'nie pracuję.' }
  ]},
  { id: 750, category: 'podstawy', tokens: [
    { hr: 'Sada', pl: 'Teraz', blank: true },
    { hr: 'ne mogu.', pl: 'nie mogę.' }
  ]},
  { id: 751, category: 'podstawy', tokens: [
    { hr: 'Pojest ću to', pl: 'Zjem to' },
    { hr: 'kasnije.', pl: 'później.', blank: true }
  ]},
  { id: 752, category: 'podstawy', tokens: [
    { hr: 'Uvijek', pl: 'Zawsze', blank: true },
    { hr: 'pijem', pl: 'piję' },
    { hr: 'kavu ujutro.', pl: 'kawę rano.' }
  ]},
  { id: 753, category: 'podstawy', tokens: [
    { hr: 'Nikada', pl: 'Nigdy', blank: true },
    { hr: 'ne kasnim.', pl: 'się nie spóźniam.' }
  ]},
  { id: 754, category: 'podstawy', tokens: [
    { hr: 'Stvarno?', pl: 'Naprawdę?', blank: true },
    { hr: 'To je odlično!', pl: 'To świetnie!' }
  ]},
  { id: 755, category: 'podstawy', tokens: [
    { hr: 'Kad netko kihne', pl: 'Gdy ktoś kichnie' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'kažemo:', pl: 'mówimy:' },
    { hr: 'u zdravlje.', pl: 'na zdrowie.', blank: true }
  ]},
  { id: 756, category: 'podstawy', tokens: [
    { hr: 'Oprostite', pl: 'Przepraszam' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'ponovite, molim.', pl: 'proszę powtórzyć.', blank: true }
  ]},
  { id: 757, category: 'podstawy', tokens: [
    { hr: 'Što je to', pl: 'Co to jest', blank: true },
    { hr: 'na stolu?', pl: 'na stole?' }
  ]},
  { id: 758, category: 'podstawy', tokens: [
    { hr: 'Dosta', pl: 'Wystarczy', blank: true },
    { hr: 'je za danas.', pl: 'na dzisiaj.' }
  ]},
  { id: 759, category: 'podstawy', tokens: [
    { hr: 'Sigurno', pl: 'Na pewno', blank: true },
    { hr: 'dolazim.', pl: 'przyjdę.' }
  ]},
  { id: 760, category: 'podstawy', tokens: [
    { hr: 'Ovaj film je', pl: 'Ten film jest' },
    { hr: 'super!', pl: 'super!', blank: true }
  ]},
  { id: 761, category: 'podstawy', tokens: [
    { hr: 'Polako', pl: 'Spokojnie', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'ne žuri se.', pl: 'nie spiesz się.' }
  ]},
  { id: 762, category: 'podstawy', tokens: [
    { hr: 'Kako molim?', pl: 'Słucham?', blank: true },
    { hr: 'Ne čujem vas.', pl: 'Nie słyszę pana.' }
  ]},
  { id: 763, category: 'podstawy', tokens: [
    { hr: 'Naravno da ne', pl: 'Oczywiście, że nie', blank: true },
    { hr: 'smeta.', pl: 'przeszkadza.' }
  ]},
  { id: 764, category: 'podstawy', tokens: [
    { hr: 'Ne slažem se', pl: 'Nie zgadzam się', blank: true },
    { hr: 's tim.', pl: 'z tym.' }
  ]},
  { id: 765, category: 'podstawy', tokens: [
    { hr: 'Gospodin', pl: 'Pan', blank: true },
    { hr: 'Horvat', pl: 'Horvat' },
    { hr: 'je ovdje.', pl: 'jest tutaj.' }
  ]},
  { id: 766, category: 'podstawy', tokens: [
    { hr: 'Gospođa', pl: 'Pani', blank: true },
    { hr: 'Kovač', pl: 'Kovač' },
    { hr: 'čeka vani.', pl: 'czeka na zewnątrz.' }
  ]},
  { id: 767, category: 'podstawy', tokens: [
    { hr: 'Ja', pl: 'Ja' },
    { hr: 'također', pl: 'też', blank: true },
    { hr: 'volim more.', pl: 'lubię morze.' }
  ]},
  { id: 768, category: 'podstawy', tokens: [
    { hr: 'Hvala na svemu', pl: 'Dziękuję za wszystko', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'bilo je divno.', pl: 'było cudownie.' }
  ]},
  { id: 769, category: 'podstawy', tokens: [
    { hr: 'Moram ići', pl: 'Muszę iść' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'vidimo se kasnije.', pl: 'do zobaczenia później.', blank: true }
  ]},
  { id: 770, category: 'pytania', tokens: [
    { hr: 'Oprostite', pl: 'Przepraszam' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'kuda', pl: 'którędy', blank: true },
    { hr: 'se ide', pl: 'się idzie' },
    { hr: 'do plaže?', pl: 'na plażę?' }
  ]},
  { id: 771, category: 'pytania', tokens: [
    { hr: 'O čemu', pl: 'O czym', blank: true },
    { hr: 'pričaš?', pl: 'mówisz?' }
  ]},
  { id: 772, category: 'pytania', tokens: [
    { hr: 'Što se dogodilo', pl: 'Co się stało', blank: true },
    { hr: 's autom?', pl: 'z samochodem?' }
  ]},
  { id: 773, category: 'pytania', tokens: [
    { hr: 'Ima li', pl: 'Czy jest', blank: true },
    { hr: 'ovdje', pl: 'tutaj' },
    { hr: 'wifi?', pl: 'wifi?' }
  ]},
  { id: 774, category: 'pytania', tokens: [
    { hr: 'Može li', pl: 'Czy można', blank: true },
    { hr: 'se ovdje', pl: 'tutaj' },
    { hr: 'parkirati?', pl: 'zaparkować?' }
  ]},
  { id: 775, category: 'pytania', tokens: [
    { hr: 'Gdje se nalazi', pl: 'Gdzie znajduje się', blank: true },
    { hr: 'najbliža bolnica?', pl: 'najbliższy szpital?' }
  ]},
  { id: 776, category: 'podroze', tokens: [
    { hr: 'Ova', pl: 'Ta' },
    { hr: 'ulica', pl: 'ulica', blank: true },
    { hr: 'vodi do mora.', pl: 'prowadzi nad morze.' }
  ]},
  { id: 777, category: 'podroze', tokens: [
    { hr: 'Trgovina', pl: 'Sklep', blank: true },
    { hr: 'je otvorena', pl: 'jest otwarty' },
    { hr: 'do osam.', pl: 'do ósmej.' }
  ]},
  { id: 778, category: 'podroze', tokens: [
    { hr: 'Luka', pl: 'Port', blank: true },
    { hr: 'je blizu centra.', pl: 'jest blisko centrum.' }
  ]},
  { id: 779, category: 'podroze', tokens: [
    { hr: 'Putovnica', pl: 'Paszport', blank: true },
    { hr: 'vrijedi', pl: 'jest ważny' },
    { hr: 'još dvije godine.', pl: 'jeszcze dwa lata.' }
  ]},
  { id: 780, category: 'podroze', tokens: [
    { hr: 'Moj', pl: 'Moja' },
    { hr: 'kofer', pl: 'walizka', blank: true },
    { hr: 'je jako težak.', pl: 'jest bardzo ciężka.' }
  ]},
  { id: 781, category: 'podroze', tokens: [
    { hr: 'Putovanje', pl: 'Podróż', blank: true },
    { hr: 'traje tri sata.', pl: 'trwa trzy godziny.' }
  ]},
  { id: 782, category: 'podroze', tokens: [
    { hr: 'Pijesak', pl: 'Piasek', blank: true },
    { hr: 'na plaži', pl: 'na plaży' },
    { hr: 'je jako vruć.', pl: 'jest bardzo gorący.' }
  ]},
  { id: 783, category: 'podroze', tokens: [
    { hr: 'Brod', pl: 'Statek', blank: true },
    { hr: 'polazi', pl: 'odpływa' },
    { hr: 'u deset.', pl: 'o dziesiątej.' }
  ]},
  { id: 784, category: 'podroze', tokens: [
    { hr: 'Idemo', pl: 'Płyniemy' },
    { hr: 'trajektom', pl: 'promem', blank: true },
    { hr: 'na otok.', pl: 'na wyspę.' }
  ]},
  { id: 785, category: 'podroze', tokens: [
    { hr: 'Sastajemo se', pl: 'Spotykamy się' },
    { hr: 'u', pl: 'w' },
    { hr: 'kafiću.', pl: 'kawiarni.', blank: true }
  ]},
  { id: 786, category: 'podroze', tokens: [
    { hr: 'Tražimo', pl: 'Szukamy' },
    { hr: 'jeftin', pl: 'taniego' },
    { hr: 'smještaj.', pl: 'noclegu.', blank: true }
  ]},
  { id: 787, category: 'podroze', tokens: [
    { hr: 'Ovdje ima puno', pl: 'Jest tu dużo' },
    { hr: 'turista.', pl: 'turystów.', blank: true }
  ]},
  { id: 788, category: 'podroze', tokens: [
    { hr: 'Vodič', pl: 'Przewodnik', blank: true },
    { hr: 'govori', pl: 'mówi' },
    { hr: 'engleski i njemački.', pl: 'po angielsku i niemiecku.' }
  ]},
  { id: 789, category: 'podroze', tokens: [
    { hr: 'U', pl: 'W' },
    { hr: 'mjenjačnici', pl: 'kantorze', blank: true },
    { hr: 'je bolji tečaj nego u hotelu.', pl: 'jest lepszy kurs niż w hotelu.' }
  ]},
  { id: 790, category: 'podroze', tokens: [
    { hr: 'Izlet', pl: 'Wycieczka', blank: true },
    { hr: 'traje cijeli dan.', pl: 'trwa cały dzień.' }
  ]},
  { id: 791, category: 'podroze', tokens: [
    { hr: 'Možemo li plivati u', pl: 'Czy możemy pływać w' },
    { hr: 'jezeru?', pl: 'jeziorze?', blank: true }
  ]},
  { id: 792, category: 'podroze', tokens: [
    { hr: 'Ovdje je', pl: 'Tutaj' },
    { hr: 'priroda', pl: 'przyroda', blank: true },
    { hr: 'prekrasna.', pl: 'jest wspaniała.' }
  ]},
  { id: 793, category: 'podroze', tokens: [
    { hr: 'Spavamo u', pl: 'Śpimy na' },
    { hr: 'kampu.', pl: 'kempingu.', blank: true }
  ]},
  { id: 794, category: 'podroze', tokens: [
    { hr: 'Koja je najveća', pl: 'Jaka jest największa' },
    { hr: 'znamenitost', pl: 'atrakcja', blank: true },
    { hr: 'grada?', pl: 'miasta?' }
  ]},
  { id: 795, category: 'podroze', tokens: [
    { hr: 'Brod prolazi kroz', pl: 'Statek przepływa przez' },
    { hr: 'moreuz.', pl: 'cieśninę.', blank: true }
  ]},
  { id: 796, category: 'podroze', tokens: [
    { hr: 'Veliki', pl: 'Duża' },
    { hr: 'val', pl: 'fala', blank: true },
    { hr: 'dolazi prema obali.', pl: 'zbliża się do brzegu.' }
  ]},
  { id: 797, category: 'podroze', tokens: [
    { hr: 'Moje', pl: 'Moje' },
    { hr: 'sunčane naočale', pl: 'okulary przeciwsłoneczne', blank: true },
    { hr: 'su u autu.', pl: 'są w samochodzie.' }
  ]},
  { id: 798, category: 'podroze', tokens: [
    { hr: 'Nanesi', pl: 'Nałóż' },
    { hr: 'kremu za sunčanje.', pl: 'krem do opalania.', blank: true }
  ]},
  { id: 799, category: 'podroze', tokens: [
    { hr: 'Na', pl: 'Na' },
    { hr: 'autocesti', pl: 'autostradzie', blank: true },
    { hr: 'se plaća cestarina.', pl: 'płaci się opłatę drogową.' }
  ]},
  { id: 800, category: 'podroze', tokens: [
    { hr: 'Benzinska postaja', pl: 'Stacja benzynowa', blank: true },
    { hr: 'je nakon tunela.', pl: 'jest za tunelem.' }
  ]},
  { id: 801, category: 'podroze', tokens: [
    { hr: 'Parking', pl: 'Parking', blank: true },
    { hr: 'je pun.', pl: 'jest pełny.' }
  ]},
  { id: 802, category: 'podroze', tokens: [
    { hr: 'Izgubljeni smo', pl: 'Zgubiliśmy się', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'gdje je centar?', pl: 'gdzie jest centrum?' }
  ]},
  { id: 803, category: 'podroze', tokens: [
    { hr: 'Polazak', pl: 'Odjazd', blank: true },
    { hr: 'autobusa je u šest.', pl: 'autobusu jest o szóstej.' }
  ]},
  { id: 804, category: 'podroze', tokens: [
    { hr: 'Bankomat', pl: 'Bankomat', blank: true },
    { hr: 'ne radi.', pl: 'nie działa.' }
  ]},
  { id: 805, category: 'podroze', tokens: [
    { hr: 'Šetamo', pl: 'Spacerujemy po' },
    { hr: 'starim gradom.', pl: 'starym mieście.', blank: true }
  ]},
  { id: 806, category: 'podroze', tokens: [
    { hr: 'Večeras šetamo po', pl: 'Dziś wieczorem spacerujemy po' },
    { hr: 'rivi.', pl: 'rivie.', blank: true }
  ]},
  { id: 807, category: 'podroze', tokens: [
    { hr: 'Dođi u', pl: 'Przyjedź do' },
    { hr: 'trajektnu luku', pl: 'portu promowego', blank: true },
    { hr: 'sat ranije.', pl: 'godzinę wcześniej.' }
  ]},
  { id: 808, category: 'podroze', tokens: [
    { hr: 'Provjeri', pl: 'Sprawdź' },
    { hr: 'red plovidbe', pl: 'rozkład rejsów', blank: true },
    { hr: 'prije puta.', pl: 'przed podróżą.' }
  ]},
  { id: 809, category: 'podroze', tokens: [
    { hr: 'Ispred nas je', pl: 'Przed nami jest' },
    { hr: 'naplatna postaja.', pl: 'punkt poboru opłat.', blank: true }
  ]},
  { id: 810, category: 'podroze', tokens: [
    { hr: 'Iznajmljivanje', pl: 'Wynajem', blank: true },
    { hr: 'auta košta sto eura.', pl: 'samochodu kosztuje sto euro.' }
  ]},
  { id: 811, category: 'podroze', tokens: [
    { hr: 'S', pl: 'Z' },
    { hr: 'vidikovca', pl: 'punktu widokowego', blank: true },
    { hr: 'se vidi cijeli grad.', pl: 'widać całe miasto.' }
  ]},
  { id: 812, category: 'podroze', tokens: [
    { hr: 'Turistička zajednica', pl: 'Informacja turystyczna', blank: true },
    { hr: 'ima besplatne karte.', pl: 'ma darmowe mapy.' }
  ]},
  { id: 813, category: 'podroze', tokens: [
    { hr: 'Slijedi', pl: 'Podążaj za' },
    { hr: 'putokaze', pl: 'drogowskazami', blank: true },
    { hr: 'do centra.', pl: 'do centrum.' }
  ]},
  { id: 814, category: 'podroze', tokens: [
    { hr: 'Recepcija', pl: 'Recepcja', blank: true },
    { hr: 'radi cijelu noć.', pl: 'działa całą noc.' }
  ]},
  { id: 815, category: 'podroze', tokens: [
    { hr: 'Prijava', pl: 'Zameldowanie', blank: true },
    { hr: 'u hotel je od dva sata.', pl: 'w hotelu jest od drugiej.' }
  ]},
  { id: 816, category: 'podroze', tokens: [
    { hr: 'Odjava', pl: 'Wymeldowanie', blank: true },
    { hr: 'je do jedanaest sati.', pl: 'jest do jedenastej.' }
  ]},
  { id: 817, category: 'jedzenie', tokens: [
    { hr: 'Je li', pl: 'Czy' },
    { hr: 'riba', pl: 'ryba', blank: true },
    { hr: 'svježa?', pl: 'jest świeża?' }
  ]},
  { id: 818, category: 'jedzenie', tokens: [
    { hr: 'Kruh i', pl: 'Chleb i' },
    { hr: 'sir', pl: 'ser', blank: true },
    { hr: 'za doručak.', pl: 'na śniadanie.' }
  ]},
  { id: 819, category: 'jedzenie', tokens: [
    { hr: 'Svako jutro jedem', pl: 'Każdego ranka jem' },
    { hr: 'voće.', pl: 'owoce.', blank: true }
  ]},
  { id: 820, category: 'jedzenie', tokens: [
    { hr: 'Na tržnici je svježe', pl: 'Na targu są świeże' },
    { hr: 'povrće.', pl: 'warzywa.', blank: true }
  ]},
  { id: 821, category: 'jedzenie', tokens: [
    { hr: 'Možemo li uzeti', pl: 'Możemy wziąć' },
    { hr: 'sladoled?', pl: 'lody?', blank: true }
  ]},
  { id: 822, category: 'jedzenie', tokens: [
    { hr: 'Večera', pl: 'Kolacja', blank: true },
    { hr: 'je u osam sati.', pl: 'jest o ósmej.' }
  ]},
  { id: 823, category: 'jedzenie', tokens: [
    { hr: 'Dijete pije', pl: 'Dziecko pije' },
    { hr: 'sok', pl: 'sok', blank: true },
    { hr: 'od jabuke.', pl: 'jabłkowy.' }
  ]},
  { id: 824, category: 'jedzenie', tokens: [
    { hr: 'Jedno', pl: 'Jedno' },
    { hr: 'pivo', pl: 'piwo', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 825, category: 'jedzenie', tokens: [
    { hr: 'Crno', pl: 'Czerwone' },
    { hr: 'vino', pl: 'wino', blank: true },
    { hr: 'ili bijelo?', pl: 'czy białe?' }
  ]},
  { id: 826, category: 'jedzenie', tokens: [
    { hr: 'Trebam litru', pl: 'Potrzebuję litra' },
    { hr: 'mlijeka.', pl: 'mleka.', blank: true }
  ]},
  { id: 827, category: 'jedzenie', tokens: [
    { hr: 'Pržim ribu na', pl: 'Smażę rybę na' },
    { hr: 'ulju.', pl: 'oleju.', blank: true }
  ]},
  { id: 828, category: 'jedzenie', tokens: [
    { hr: 'Salata s uljem i', pl: 'Sałatka z oliwą i' },
    { hr: 'octom.', pl: 'octem.', blank: true }
  ]},
  { id: 829, category: 'jedzenie', tokens: [
    { hr: 'Namaži', pl: 'Nałóż' },
    { hr: 'maslac', pl: 'masło', blank: true },
    { hr: 'na kruh.', pl: 'na chleb.' }
  ]},
  { id: 830, category: 'jedzenie', tokens: [
    { hr: 'Uz ribu ide', pl: 'Do ryby pasuje' },
    { hr: 'riža.', pl: 'ryż.', blank: true }
  ]},
  { id: 831, category: 'jedzenie', tokens: [
    { hr: 'Večeras jedemo', pl: 'Dziś wieczorem jemy' },
    { hr: 'tjesteninu.', pl: 'makaron.', blank: true }
  ]},
  { id: 832, category: 'jedzenie', tokens: [
    { hr: 'Pečeni', pl: 'Pieczony' },
    { hr: 'krumpir', pl: 'ziemniak', blank: true },
    { hr: 'je odličan.', pl: 'jest świetny.' }
  ]},
  { id: 833, category: 'jedzenie', tokens: [
    { hr: 'Ova', pl: 'Ten' },
    { hr: 'rajčica', pl: 'pomidor', blank: true },
    { hr: 'je zrela.', pl: 'jest dojrzały.' }
  ]},
  { id: 834, category: 'jedzenie', tokens: [
    { hr: 'Salati dodaj', pl: 'Do sałatki dodaj' },
    { hr: 'krastavac.', pl: 'ogórek.', blank: true }
  ]},
  { id: 835, category: 'jedzenie', tokens: [
    { hr: 'Dodaj dva režnja', pl: 'Dodaj dwa ząbki' },
    { hr: 'češnjaka.', pl: 'czosnku.', blank: true }
  ]},
  { id: 836, category: 'jedzenie', tokens: [
    { hr: 'Mrkva', pl: 'Marchewka', blank: true },
    { hr: 'je dobra za oči.', pl: 'jest dobra dla oczu.' }
  ]},
  { id: 837, category: 'jedzenie', tokens: [
    { hr: 'Jedna', pl: 'Jedno' },
    { hr: 'jabuka', pl: 'jabłko', blank: true },
    { hr: 'dnevno.', pl: 'dziennie.' }
  ]},
  { id: 838, category: 'jedzenie', tokens: [
    { hr: 'Pojedi', pl: 'Zjedz' },
    { hr: 'bananu', pl: 'banana', blank: true },
    { hr: 'prije treninga.', pl: 'przed treningiem.' }
  ]},
  { id: 839, category: 'jedzenie', tokens: [
    { hr: 'Iscijedi sok od', pl: 'Wyciśnij sok z' },
    { hr: 'naranče.', pl: 'pomarańczy.', blank: true }
  ]},
  { id: 840, category: 'jedzenie', tokens: [
    { hr: 'Čaj s', pl: 'Herbatę z' },
    { hr: 'limunom', pl: 'cytryną', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 841, category: 'jedzenie', tokens: [
    { hr: 'Kilo', pl: 'Kilo' },
    { hr: 'jagoda', pl: 'truskawek', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 842, category: 'jedzenie', tokens: [
    { hr: 'Ovo', pl: 'Te' },
    { hr: 'grožđe', pl: 'winogrona', blank: true },
    { hr: 'je jako slatko.', pl: 'są bardzo słodkie.' }
  ]},
  { id: 843, category: 'jedzenie', tokens: [
    { hr: 'Lubenica', pl: 'Arbuz', blank: true },
    { hr: 'je najbolja ljeti.', pl: 'jest najlepszy latem.' }
  ]},
  { id: 844, category: 'jedzenie', tokens: [
    { hr: 'Piletina', pl: 'Kurczak', blank: true },
    { hr: 's roštilja', pl: 'z grilla' },
    { hr: 'za ručak.', pl: 'na obiad.' }
  ]},
  { id: 845, category: 'jedzenie', tokens: [
    { hr: 'Svinjetina', pl: 'Wieprzowina', blank: true },
    { hr: 'je danas na akciji.', pl: 'jest dziś w promocji.' }
  ]},
  { id: 846, category: 'jedzenie', tokens: [
    { hr: 'Govedina', pl: 'Wołowinę', blank: true },
    { hr: 'se peče dva sata.', pl: 'piecze się dwie godziny.' }
  ]},
  { id: 847, category: 'jedzenie', tokens: [
    { hr: 'Janjetina', pl: 'Jagnięcina', blank: true },
    { hr: 'je specijalitet ovog kraja.', pl: 'jest specjalnością tego regionu.' }
  ]},
  { id: 848, category: 'jedzenie', tokens: [
    { hr: 'Pržene', pl: 'Smażone' },
    { hr: 'lignje', pl: 'kalmary', blank: true },
    { hr: 'su moje omiljeno jelo.', pl: 'to moje ulubione danie.' }
  ]},
  { id: 849, category: 'jedzenie', tokens: [
    { hr: 'Škampi', pl: 'Langustynki', blank: true },
    { hr: 'na buzaru', pl: 'na buzarze' },
    { hr: 'su odlični.', pl: 'są świetne.' }
  ]},
  { id: 850, category: 'jedzenie', tokens: [
    { hr: 'Školjke', pl: 'Małże', blank: true },
    { hr: 'se jedu svježe.', pl: 'jada się na świeżo.' }
  ]},
  { id: 851, category: 'jedzenie', tokens: [
    { hr: 'Torta', pl: 'Tort', blank: true },
    { hr: 'za rođendan', pl: 'urodzinowy' },
    { hr: 'je gotova.', pl: 'jest gotowy.' }
  ]},
  { id: 852, category: 'jedzenie', tokens: [
    { hr: 'Volim tamnu', pl: 'Lubię gorzką' },
    { hr: 'čokoladu.', pl: 'czekoladę.', blank: true }
  ]},
  { id: 853, category: 'jedzenie', tokens: [
    { hr: 'Čaj s', pl: 'Herbata z' },
    { hr: 'medom', pl: 'miodem', blank: true },
    { hr: 'pomaže kod prehlade.', pl: 'pomaga na przeziębienie.' }
  ]},
  { id: 854, category: 'jedzenie', tokens: [
    { hr: 'Za doručak su', pl: 'Na śniadanie są' },
    { hr: 'palačinke.', pl: 'naleśniki.', blank: true }
  ]},
  { id: 855, category: 'jedzenie', tokens: [
    { hr: 'Konobar', pl: 'Kelner', blank: true },
    { hr: 'donosi jelovnik.', pl: 'przynosi menu.' }
  ]},
  { id: 856, category: 'jedzenie', tokens: [
    { hr: 'Za', pl: 'Na' },
    { hr: 'predjelo', pl: 'przystawkę', blank: true },
    { hr: 'uzimam juhu.', pl: 'biorę zupę.' }
  ]},
  { id: 857, category: 'jedzenie', tokens: [
    { hr: 'Za', pl: 'Na' },
    { hr: 'glavno jelo', pl: 'danie główne', blank: true },
    { hr: 'želim ribu.', pl: 'chcę rybę.' }
  ]},
  { id: 858, category: 'jedzenie', tokens: [
    { hr: 'Želite li', pl: 'Czy chcą państwo' },
    { hr: 'desert?', pl: 'deser?', blank: true }
  ]},
  { id: 859, category: 'jedzenie', tokens: [
    { hr: 'Imate li još jednu', pl: 'Czy macie jeszcze jedną' },
    { hr: 'salvetu?', pl: 'serwetkę?', blank: true }
  ]},
  { id: 860, category: 'jedzenie', tokens: [
    { hr: 'Bez šećera je', pl: 'Bez cukru jest' },
    { hr: 'gorko.', pl: 'gorzko.', blank: true }
  ]},
  { id: 861, category: 'jedzenie', tokens: [
    { hr: 'Hvala,', pl: 'Dziękuję,' },
    { hr: 'sit sam.', pl: 'jestem najedzony.', blank: true }
  ]},
  { id: 862, category: 'jedzenie', tokens: [
    { hr: 'Pekara', pl: 'Piekarnia', blank: true },
    { hr: 'otvara u šest ujutro.', pl: 'otwiera o szóstej rano.' }
  ]},
  { id: 863, category: 'jedzenie', tokens: [
    { hr: 'Jogurt', pl: 'Jogurt', blank: true },
    { hr: 'je u hladnjaku.', pl: 'jest w lodówce.' }
  ]},
  { id: 864, category: 'jedzenie', tokens: [
    { hr: 'Sendvič sa', pl: 'Kanapka z' },
    { hr: 'šunkom', pl: 'szynką', blank: true },
    { hr: 'i sirom.', pl: 'i serem.' }
  ]},
  { id: 865, category: 'jedzenie', tokens: [
    { hr: 'Kobasica', pl: 'Kiełbasa', blank: true },
    { hr: 'je jako ljuta.', pl: 'jest bardzo ostra.' }
  ]},
  { id: 866, category: 'jedzenie', tokens: [
    { hr: 'Večeras radimo', pl: 'Dziś wieczorem robimy' },
    { hr: 'roštilj.', pl: 'grilla.', blank: true }
  ]},
  { id: 867, category: 'jedzenie', tokens: [
    { hr: 'Porcija', pl: 'Porcję' },
    { hr: 'pomfrita', pl: 'frytek', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim.', pl: 'proszę.' }
  ]},
  { id: 868, category: 'jedzenie', tokens: [
    { hr: 'Dijete želi', pl: 'Dziecko chce' },
    { hr: 'sladoled na štapiću.', pl: 'lody na patyku.', blank: true }
  ]},
  { id: 869, category: 'jedzenie', tokens: [
    { hr: 'Jedem', pl: 'Jem' },
    { hr: 'orašaste plodove', pl: 'orzechy', blank: true },
    { hr: 'za užinu.', pl: 'na przekąskę.' }
  ]},
  { id: 870, category: 'jedzenie', tokens: [
    { hr: 'Imaš li', pl: 'Masz' },
    { hr: 'gumu za žvakanje?', pl: 'gumę do żucia?', blank: true }
  ]},
  { id: 871, category: 'jedzenie', tokens: [
    { hr: 'Djeca vole', pl: 'Dzieci lubią' },
    { hr: 'slatkiše.', pl: 'słodycze.', blank: true }
  ]},
  { id: 872, category: 'jedzenie', tokens: [
    { hr: 'Led', pl: 'Lód', blank: true },
    { hr: 'se brzo topi na suncu.', pl: 'szybko topnieje na słońcu.' }
  ]},
  { id: 873, category: 'jedzenie', tokens: [
    { hr: 'Ostavili smo', pl: 'Zostawiliśmy' },
    { hr: 'napojnicu.', pl: 'napiwek.', blank: true }
  ]},
  { id: 874, category: 'jedzenie', tokens: [
    { hr: 'Volim', pl: 'Lubię' },
    { hr: 'peći', pl: 'piec', blank: true },
    { hr: 'kruh kod kuće.', pl: 'chleb w domu.' }
  ]},
  { id: 875, category: 'jedzenie', tokens: [
    { hr: 'Skarpina', pl: 'Skorpena', blank: true },
    { hr: 'je skupa riba.', pl: 'jest drogą rybą.' }
  ]},
  { id: 876, category: 'jedzenie', tokens: [
    { hr: 'Orada', pl: 'Dorada', blank: true },
    { hr: 'na žaru', pl: 'z grilla' },
    { hr: 'je specijalitet.', pl: 'jest specjalnością.' }
  ]},
  { id: 877, category: 'jedzenie', tokens: [
    { hr: 'Brancin', pl: 'Labraks', blank: true },
    { hr: 'se jede s blitvom.', pl: 'jada się z mangoldem.' }
  ]},
  { id: 878, category: 'jedzenie', tokens: [
    { hr: 'Oslić', pl: 'Morszczuk', blank: true },
    { hr: 'je bijela riba.', pl: 'to biała ryba.' }
  ]},
  { id: 879, category: 'jedzenie', tokens: [
    { hr: 'Tunj', pl: 'Tuńczyk', blank: true },
    { hr: 'je dobra riba za roštilj.', pl: 'to dobra ryba na grilla.' }
  ]},
  { id: 880, category: 'jedzenie', tokens: [
    { hr: 'Pržene', pl: 'Smażone' },
    { hr: 'srdele', pl: 'sardynki', blank: true },
    { hr: 'za večeru.', pl: 'na kolację.' }
  ]},
  { id: 881, category: 'jedzenie', tokens: [
    { hr: 'Tanjur', pl: 'Półmisek' },
    { hr: 'plodova mora', pl: 'owoców morza', blank: true },
    { hr: 'za dvoje.', pl: 'dla dwojga.' }
  ]},
  { id: 882, category: 'jedzenie', tokens: [
    { hr: 'Salata od', pl: 'Sałatka z' },
    { hr: 'hobotnice', pl: 'ośmiornicy', blank: true },
    { hr: 'je lagana.', pl: 'jest lekka.' }
  ]},
  { id: 883, category: 'jedzenie', tokens: [
    { hr: 'Crni rižoto se radi od', pl: 'Czarne risotto robi się z' },
    { hr: 'sipe.', pl: 'mątwy.', blank: true }
  ]},
  { id: 884, category: 'jedzenie', tokens: [
    { hr: 'Dagnje', pl: 'Omułki', blank: true },
    { hr: 'se čiste prije kuhanja.', pl: 'czyści się przed gotowaniem.' }
  ]},
  { id: 885, category: 'jedzenie', tokens: [
    { hr: 'Crni rižoto', pl: 'Czarne risotto', blank: true },
    { hr: 'je crn od sipine tinte.', pl: 'jest czarne od atramentu mątwy.' }
  ]},
  { id: 886, category: 'jedzenie', tokens: [
    { hr: 'Paški sir', pl: 'Ser z wyspy Pag', blank: true },
    { hr: 'je jako slan.', pl: 'jest bardzo słony.' }
  ]},
  { id: 887, category: 'jedzenie', tokens: [
    { hr: 'Pršut', pl: 'Pršut', blank: true },
    { hr: 'i sir kao predjelo.', pl: 'i ser jako przystawka.' }
  ]},
  { id: 888, category: 'jedzenie', tokens: [
    { hr: 'Maslinovo ulje', pl: 'Oliwa z oliwek', blank: true },
    { hr: 'je zdravo.', pl: 'jest zdrowa.' }
  ]},
  { id: 889, category: 'jedzenie', tokens: [
    { hr: 'Zelene i crne', pl: 'Zielone i czarne' },
    { hr: 'masline.', pl: 'oliwki.', blank: true }
  ]},
  { id: 890, category: 'jedzenie', tokens: [
    { hr: 'Blitva', pl: 'Mangold', blank: true },
    { hr: 's krumpirom', pl: 'z ziemniakami' },
    { hr: 'uz ribu.', pl: 'do ryby.' }
  ]},
  { id: 891, category: 'jedzenie', tokens: [
    { hr: 'Janje na ražnju', pl: 'Jagnięcinę z rożna', blank: true },
    { hr: 'jedemo za Uskrs.', pl: 'jemy na Wielkanoc.' }
  ]},
  { id: 892, category: 'jedzenie', tokens: [
    { hr: 'Peka', pl: 'Pekę', blank: true },
    { hr: 'se priprema nekoliko sati.', pl: 'przygotowuje się kilka godzin.' }
  ]},
  { id: 893, category: 'jedzenie', tokens: [
    { hr: 'Porcija', pl: 'Porcja' },
    { hr: 'ćevapčića', pl: 'cevapcici', blank: true },
    { hr: 's lukom.', pl: 'z cebulą.' }
  ]},
  { id: 894, category: 'jedzenie', tokens: [
    { hr: 'Pljeskavica', pl: 'Pljeskavica', blank: true },
    { hr: 'je veća od hamburgera.', pl: 'jest większa od hamburgera.' }
  ]},
  { id: 895, category: 'jedzenie', tokens: [
    { hr: 'Ajvar', pl: 'Ajwar', blank: true },
    { hr: 'se maže na kruh.', pl: 'smaruje się na chleb.' }
  ]},
  { id: 896, category: 'jedzenie', tokens: [
    { hr: 'Tartufi', pl: 'Trufle', blank: true },
    { hr: 'su skupi', pl: 'są drogie' },
    { hr: ',', pl: ',', punct: true },
    { hr: 'ali ukusni.', pl: 'ale pyszne.' }
  ]},
  { id: 897, category: 'jedzenie', tokens: [
    { hr: 'Svježa', pl: 'Świeża' },
    { hr: 'smokva', pl: 'figa', blank: true },
    { hr: 'je jako slatka.', pl: 'jest bardzo słodka.' }
  ]},
  { id: 898, category: 'jedzenie', tokens: [
    { hr: 'Sirni namaz', pl: 'Serek do smarowania', blank: true },
    { hr: 'na kruhu', pl: 'na chlebie' },
    { hr: 'za doručak.', pl: 'na śniadanie.' }
  ]},
  { id: 899, category: 'jedzenie', tokens: [
    { hr: 'Palačinke s', pl: 'Naleśniki z' },
    { hr: 'pekmezom.', pl: 'dżemem.', blank: true }
  ]},
  { id: 900, category: 'jedzenie', tokens: [
    { hr: 'Keks', pl: 'Herbatnik', blank: true },
    { hr: 'uz kavu.', pl: 'do kawy.' }
  ]},
  { id: 901, category: 'jedzenie', tokens: [
    { hr: 'Berem', pl: 'Zbieram' },
    { hr: 'gljive', pl: 'grzyby', blank: true },
    { hr: 'u šumi.', pl: 'w lesie.' }
  ]},
  { id: 902, category: 'jedzenie', tokens: [
    { hr: 'Maslina', pl: 'Oliwka', blank: true },
    { hr: 'je simbol Mediterana.', pl: 'jest symbolem Morza Śródziemnego.' }
  ]},
  { id: 903, category: 'jedzenie', tokens: [
    { hr: 'Punjena', pl: 'Faszerowana' },
    { hr: 'paprika', pl: 'papryka', blank: true },
    { hr: 'za ručak.', pl: 'na obiad.' }
  ]},
  { id: 904, category: 'jedzenie', tokens: [
    { hr: 'Svježe', pl: 'Świeże' },
    { hr: 'pecivo', pl: 'pieczywo', blank: true },
    { hr: 'iz pekare.', pl: 'z piekarni.' }
  ]},
  { id: 905, category: 'jedzenie', tokens: [
    { hr: 'Dodaj', pl: 'Dodaj' },
    { hr: 'vrhnje', pl: 'śmietanę', blank: true },
    { hr: 'u juhu.', pl: 'do zupy.' }
  ]},
  { id: 906, category: 'transport', tokens: [
    { hr: 'Moj', pl: 'Mój' },
    { hr: 'bicikl', pl: 'rower', blank: true },
    { hr: 'ima novu gumu.', pl: 'ma nową oponę.' }
  ]},
  { id: 907, category: 'transport', tokens: [
    { hr: 'Vozim', pl: 'Jeżdżę' },
    { hr: 'motocikl', pl: 'motocyklem', blank: true },
    { hr: 'već pet godina.', pl: 'od pięciu lat.' }
  ]},
  { id: 908, category: 'transport', tokens: [
    { hr: 'Imate li', pl: 'Czy ma pan' },
    { hr: 'vozačku dozvolu?', pl: 'prawo jazdy?', blank: true }
  ]},
  { id: 909, category: 'transport', tokens: [
    { hr: 'Policija traži', pl: 'Policja prosi o' },
    { hr: 'prometnu dozvolu.', pl: 'dowód rejestracyjny.', blank: true }
  ]},
  { id: 910, category: 'transport', tokens: [
    { hr: 'Litra', pl: 'Litr' },
    { hr: 'benzina', pl: 'benzyny', blank: true },
    { hr: 'košta dva eura.', pl: 'kosztuje dwa euro.' }
  ]},
  { id: 911, category: 'transport', tokens: [
    { hr: 'Auto vozi na', pl: 'Samochód jeździ na' },
    { hr: 'dizel.', pl: 'diesla.', blank: true }
  ]},
  { id: 912, category: 'transport', tokens: [
    { hr: 'Auto se puni na', pl: 'Samochód ładuje się na' },
    { hr: 'punionici.', pl: 'stacji ładowania.', blank: true }
  ]},
  { id: 913, category: 'transport', tokens: [
    { hr: 'Imamo', pl: 'Mamy' },
    { hr: 'kvar', pl: 'awarię', blank: true },
    { hr: 'na motoru.', pl: 'silnika.' }
  ]},
  { id: 914, category: 'transport', tokens: [
    { hr: 'Dogodila se', pl: 'Zdarzył się' },
    { hr: 'prometna nesreća.', pl: 'wypadek drogowy.', blank: true }
  ]},
  { id: 915, category: 'transport', tokens: [
    { hr: 'Dobio sam', pl: 'Dostałem' },
    { hr: 'kaznu', pl: 'mandat', blank: true },
    { hr: 'za brzinu.', pl: 'za prędkość.' }
  ]},
  { id: 916, category: 'transport', tokens: [
    { hr: 'Zbog', pl: 'Z powodu' },
    { hr: 'radova na cesti', pl: 'robót drogowych', blank: true },
    { hr: 'kasnimo.', pl: 'spóźniamy się.' }
  ]},
  { id: 917, category: 'transport', tokens: [
    { hr: 'Vozimo u krivom', pl: 'Jedziemy w złym' },
    { hr: 'smjeru.', pl: 'kierunku.', blank: true }
  ]},
  { id: 918, category: 'transport', tokens: [
    { hr: 'Ograničenje', pl: 'Ograniczenie' },
    { hr: 'brzine', pl: 'prędkości', blank: true },
    { hr: 'je pedeset.', pl: 'wynosi pięćdziesiąt.' }
  ]},
  { id: 919, category: 'transport', tokens: [
    { hr: 'Na', pl: 'Na' },
    { hr: 'raskrižju', pl: 'skrzyżowaniu', blank: true },
    { hr: 'vrijedi pravilo desne strane.', pl: 'obowiązuje zasada prawej strony.' }
  ]},
  { id: 920, category: 'transport', tokens: [
    { hr: 'Putne troškove', pl: 'Koszty podróży', blank: true },
    { hr: 'plaća firma.', pl: 'płaci firma.' }
  ]},
  { id: 921, category: 'transport', tokens: [
    { hr: 'Rezervirali smo', pl: 'Zarezerwowaliśmy' },
    { hr: 'najam automobila.', pl: 'wynajem samochodu.', blank: true }
  ]},
  { id: 922, category: 'transport', tokens: [
    { hr: 'Red vožnje', pl: 'Rozkład jazdy', blank: true },
    { hr: 'je na stanici.', pl: 'jest na przystanku.' }
  ]},
  { id: 923, category: 'pieniadze', tokens: [
    { hr: 'Zadržite', pl: 'Proszę zatrzymać' },
    { hr: 'kusur.', pl: 'resztę.', blank: true }
  ]},
  { id: 924, category: 'pieniadze', tokens: [
    { hr: 'Cijena uključuje', pl: 'Cena zawiera' },
    { hr: 'porez.', pl: 'podatek.', blank: true }
  ]},
  { id: 925, category: 'pieniadze', tokens: [
    { hr: 'Uzeli smo', pl: 'Wzięliśmy' },
    { hr: 'kredit', pl: 'kredyt', blank: true },
    { hr: 'za stan.', pl: 'na mieszkanie.' }
  ]},
  { id: 926, category: 'pieniadze', tokens: [
    { hr: 'Štednja', pl: 'Oszczędności', blank: true },
    { hr: 'u banci', pl: 'w banku' },
    { hr: 'donosi kamatu.', pl: 'przynoszą odsetki.' }
  ]},
  { id: 927, category: 'konflikt', tokens: [
    { hr: 'Ovaj', pl: 'Ten' },
    { hr: 'sukob', pl: 'konflikt', blank: true },
    { hr: 'traje već godinama.', pl: 'trwa już od lat.' }
  ]},
  { id: 928, category: 'konflikt', tokens: [
    { hr: 'Opet je izbila', pl: 'Znowu wybuchła' },
    { hr: 'svađa.', pl: 'kłótnia.', blank: true }
  ]},
  { id: 929, category: 'konflikt', tokens: [
    { hr: 'Ne želim', pl: 'Nie chcę' },
    { hr: 'se svađati', pl: 'się kłócić', blank: true },
    { hr: 's tobom.', pl: 'z tobą.' }
  ]},
  { id: 930, category: 'konflikt', tokens: [
    { hr: 'To je bio samo', pl: 'To było tylko' },
    { hr: 'nesporazum.', pl: 'nieporozumienie.', blank: true }
  ]},
  { id: 931, category: 'konflikt', tokens: [
    { hr: 'Rasprava', pl: 'Dyskusja', blank: true },
    { hr: 'o cijenama', pl: 'o cenach' },
    { hr: 'je trajala sat vremena.', pl: 'trwała godzinę.' }
  ]},
  { id: 932, category: 'konflikt', tokens: [
    { hr: 'O tome ne volim', pl: 'Nie lubię o tym' },
    { hr: 'raspravljati.', pl: 'dyskutować.', blank: true }
  ]},
  { id: 933, category: 'konflikt', tokens: [
    { hr: 'Imaš li bolji', pl: 'Masz lepszy' },
    { hr: 'argument?', pl: 'argument?', blank: true }
  ]},
  { id: 934, category: 'konflikt', tokens: [
    { hr: 'Svatko ima pravo na svoje', pl: 'Każdy ma prawo do własnej' },
    { hr: 'mišljenje.', pl: 'opinii.', blank: true }
  ]},
  { id: 935, category: 'konflikt', tokens: [
    { hr: 'Njegov', pl: 'Jego' },
    { hr: 'stav', pl: 'stanowisko', blank: true },
    { hr: 'me iznenadio.', pl: 'mnie zaskoczyło.' }
  ]},
  { id: 936, category: 'konflikt', tokens: [
    { hr: 'Optužili su', pl: 'Oskarżyli', blank: true },
    { hr: 'ga za krađu.', pl: 'go o kradzież.' }
  ]},
  { id: 937, category: 'konflikt', tokens: [
    { hr: 'To je teška', pl: 'To poważne' },
    { hr: 'optužba.', pl: 'oskarżenie.', blank: true }
  ]},
  { id: 938, category: 'konflikt', tokens: [
    { hr: 'Nemoj', pl: 'Nie' },
    { hr: 'kriviti', pl: 'obwiniaj', blank: true },
    { hr: 'druge za svoje greške.', pl: 'innych za swoje błędy.' }
  ]},
  { id: 939, category: 'konflikt', tokens: [
    { hr: 'Preuzimam svu', pl: 'Biorę całą' },
    { hr: 'krivnju', pl: 'winę', blank: true },
    { hr: 'na sebe.', pl: 'na siebie.' }
  ]},
  { id: 940, category: 'konflikt', tokens: [
    { hr: 'To je tvoja', pl: 'To twoja' },
    { hr: 'odgovornost.', pl: 'odpowiedzialność.', blank: true }
  ]},
  { id: 941, category: 'konflikt', tokens: [
    { hr: 'Imam', pl: 'Mam' },
    { hr: 'prigovor', pl: 'zastrzeżenie', blank: true },
    { hr: 'na vaš prijedlog.', pl: 'do waszej propozycji.' }
  ]},
  { id: 942, category: 'konflikt', tokens: [
    { hr: 'Podnio sam', pl: 'Złożyłem' },
    { hr: 'pritužbu', pl: 'skargę', blank: true },
    { hr: 'upravi.', pl: 'do zarządu.' }
  ]},
  { id: 943, category: 'konflikt', tokens: [
    { hr: 'Žalba', pl: 'Zażalenie', blank: true },
    { hr: 'je odbijena.', pl: 'zostało odrzucone.' }
  ]},
  { id: 944, category: 'konflikt', tokens: [
    { hr: 'Stalno', pl: 'Ciągle' },
    { hr: 'se žališ', pl: 'narzekasz', blank: true },
    { hr: 'na sve.', pl: 'na wszystko.' }
  ]},
  { id: 945, category: 'konflikt', tokens: [
    { hr: 'Susjedi vole', pl: 'Sąsiedzi lubią' },
    { hr: 'vikati', pl: 'krzyczeć', blank: true },
    { hr: 's balkona.', pl: 'z balkonu.' }
  ]},
  { id: 946, category: 'konflikt', tokens: [
    { hr: 'Prijete', pl: 'Grożą', blank: true },
    { hr: 'nam otkazom.', pl: 'nam wypowiedzeniem.' }
  ]},
  { id: 947, category: 'konflikt', tokens: [
    { hr: 'To je bila prazna', pl: 'To była pusta' },
    { hr: 'prijetnja.', pl: 'groźba.', blank: true }
  ]},
  { id: 948, category: 'konflikt', tokens: [
    { hr: 'Nemoj me', pl: 'Nie' },
    { hr: 'vrijeđati.', pl: 'obrażaj mnie.', blank: true }
  ]},
  { id: 949, category: 'konflikt', tokens: [
    { hr: 'To je', pl: 'To' },
    { hr: 'uvreda', pl: 'obraza', blank: true },
    { hr: 'za sve nas.', pl: 'dla nas wszystkich.' }
  ]},
  { id: 950, category: 'konflikt', tokens: [
    { hr: 'Bio je jako', pl: 'Był bardzo' },
    { hr: 'uvrijeđen.', pl: 'obrażony.', blank: true }
  ]},
  { id: 951, category: 'konflikt', tokens: [
    { hr: 'Ljutnja', pl: 'Złość', blank: true },
    { hr: 'mi je prošla.', pl: 'mi przeszła.' }
  ]},
  { id: 952, category: 'konflikt', tokens: [
    { hr: 'Drhtao je od', pl: 'Drżał z' },
    { hr: 'bijesa.', pl: 'wściekłości.', blank: true }
  ]},
  { id: 953, category: 'konflikt', tokens: [
    { hr: 'Ja sam', pl: 'Jestem' },
    { hr: 'nervozan', pl: 'zdenerwowany', blank: true },
    { hr: 'prije razgovora.', pl: 'przed rozmową.' }
  ]},
  { id: 954, category: 'konflikt', tokens: [
    { hr: 'Jako sam', pl: 'Jestem bardzo' },
    { hr: 'razočaran', pl: 'rozczarowany', blank: true },
    { hr: 'tvojim odgovorom.', pl: 'twoją odpowiedzią.' }
  ]},
  { id: 955, category: 'konflikt', tokens: [
    { hr: 'Ne budi tako', pl: 'Nie bądź taki' },
    { hr: 'grub', pl: 'niegrzeczny', blank: true },
    { hr: 'prema njoj.', pl: 'wobec niej.' }
  ]},
  { id: 956, category: 'konflikt', tokens: [
    { hr: 'Budi', pl: 'Bądź' },
    { hr: 'pristojan', pl: 'uprzejmy', blank: true },
    { hr: 'prema gostima.', pl: 'wobec gości.' }
  ]},
  { id: 957, category: 'konflikt', tokens: [
    { hr: 'On je jako', pl: 'On to bardzo' },
    { hr: 'nepristojan', pl: 'nieuprzejmy', blank: true },
    { hr: 'čovjek.', pl: 'człowiek.' }
  ]},
  { id: 958, category: 'konflikt', tokens: [
    { hr: 'Ovo je vrlo', pl: 'To bardzo' },
    { hr: 'miran', pl: 'spokojna', blank: true },
    { hr: 'kvart.', pl: 'dzielnica.' }
  ]},
  { id: 959, category: 'konflikt', tokens: [
    { hr: 'Moraš biti', pl: 'Musisz być' },
    { hr: 'strpljiv', pl: 'cierpliwy', blank: true },
    { hr: 's djecom.', pl: 'wobec dzieci.' }
  ]},
  { id: 960, category: 'konflikt', tokens: [
    { hr: 'Za to treba puno', pl: 'Do tego potrzeba dużo' },
    { hr: 'strpljenja.', pl: 'cierpliwości.', blank: true }
  ]},
  { id: 961, category: 'konflikt', tokens: [
    { hr: 'Dugujem ti', pl: 'Jestem ci winien' },
    { hr: 'ispriku.', pl: 'przeprosiny.', blank: true }
  ]},
  { id: 962, category: 'konflikt', tokens: [
    { hr: 'Ne mogu mu to', pl: 'Nie mogę mu tego' },
    { hr: 'oprostiti.', pl: 'wybaczyć.', blank: true }
  ]},
  { id: 963, category: 'konflikt', tokens: [
    { hr: 'Napokon su', pl: 'W końcu' },
    { hr: 'se pomirili.', pl: 'się pogodzili.', blank: true }
  ]},
  { id: 964, category: 'konflikt', tokens: [
    { hr: 'Pomirenje', pl: 'Pojednanie', blank: true },
    { hr: 'nakon svađe', pl: 'po kłótni' },
    { hr: 'je teško.', pl: 'jest trudne.' }
  ]},
  { id: 965, category: 'konflikt', tokens: [
    { hr: 'To je velika', pl: 'To wielkie' },
    { hr: 'laž.', pl: 'kłamstwo.', blank: true }
  ]},
  { id: 966, category: 'konflikt', tokens: [
    { hr: 'Ne volim kad me netko', pl: 'Nie lubię, gdy ktoś mnie' },
    { hr: 'vara.', pl: 'oszukuje.', blank: true }
  ]},
  { id: 967, category: 'konflikt', tokens: [
    { hr: 'To je očita', pl: 'To oczywiste' },
    { hr: 'prijevara.', pl: 'oszustwo.', blank: true }
  ]},
  { id: 968, category: 'konflikt', tokens: [
    { hr: 'Povjerenje', pl: 'Zaufanie', blank: true },
    { hr: 'se teško gradi.', pl: 'trudno zbudować.' }
  ]},
  { id: 969, category: 'konflikt', tokens: [
    { hr: 'Moramo', pl: 'Musimy' },
    { hr: 'poštovati', pl: 'szanować', blank: true },
    { hr: 'jedni druge.', pl: 'siebie nawzajem.' }
  ]},
  { id: 970, category: 'konflikt', tokens: [
    { hr: 'Imam veliko', pl: 'Mam wielki' },
    { hr: 'poštovanje', pl: 'szacunek', blank: true },
    { hr: 'prema njemu.', pl: 'do niego.' }
  ]},
  { id: 971, category: 'konflikt', tokens: [
    { hr: 'Ne možeš ga stalno', pl: 'Nie możesz go ciągle' },
    { hr: 'ignorirati.', pl: 'ignorować.', blank: true }
  ]},
  { id: 972, category: 'konflikt', tokens: [
    { hr: 'Cijelu noć smo slušali', pl: 'Całą noc słuchaliśmy' },
    { hr: 'buku.', pl: 'hałasu.', blank: true }
  ]},
  { id: 973, category: 'konflikt', tokens: [
    { hr: 'Što je ta', pl: 'Co to za' },
    { hr: 'galama', pl: 'harmider', blank: true },
    { hr: 'na stubištu?', pl: 'na klatce?' }
  ]},
  { id: 974, category: 'konflikt', tokens: [
    { hr: 'U zgradi mora biti', pl: 'W budynku musi być' },
    { hr: 'tišina', pl: 'cisza', blank: true },
    { hr: 'poslije deset.', pl: 'po dziesiątej.' }
  ]},
  { id: 975, category: 'konflikt', tokens: [
    { hr: 'Noćni mir', pl: 'Cisza nocna', blank: true },
    { hr: 'počinje u deset.', pl: 'zaczyna się o dziesiątej.' }
  ]},
  { id: 976, category: 'konflikt', tokens: [
    { hr: 'Kućni red', pl: 'Regulamin domowy', blank: true },
    { hr: 'zabranjuje glasnu glazbu.', pl: 'zabrania głośnej muzyki.' }
  ]},
  { id: 977, category: 'konflikt', tokens: [
    { hr: 'Susjed je popravio', pl: 'Sąsiad naprawił' },
    { hr: 'ogradu.', pl: 'płot.', blank: true }
  ]},
  { id: 978, category: 'konflikt', tokens: [
    { hr: 'Ovdje je', pl: 'Tu jest' },
    { hr: 'granica', pl: 'granica', blank: true },
    { hr: 'našeg dvorišta.', pl: 'naszego podwórka.' }
  ]},
  { id: 979, category: 'konflikt', tokens: [
    { hr: 'Hodnik je', pl: 'Korytarz jest' },
    { hr: 'zajednički.', pl: 'wspólny.', blank: true }
  ]},
  { id: 980, category: 'konflikt', tokens: [
    { hr: 'Novi', pl: 'Nowy' },
    { hr: 'stanar', pl: 'lokator', blank: true },
    { hr: 'se uselio jučer.', pl: 'wprowadził się wczoraj.' }
  ]},
  { id: 981, category: 'konflikt', tokens: [
    { hr: 'Vlasnik', pl: 'Właściciel', blank: true },
    { hr: 'stana živi u inozemstvu.', pl: 'mieszkania mieszka za granicą.' }
  ]},
  { id: 982, category: 'konflikt', tokens: [
    { hr: 'Najmodavac', pl: 'Wynajmujący', blank: true },
    { hr: 'traži jamčevinu.', pl: 'żąda kaucji.' }
  ]},
  { id: 983, category: 'konflikt', tokens: [
    { hr: 'Najmoprimac', pl: 'Najemca', blank: true },
    { hr: 'mora čuvati stan.', pl: 'musi dbać o mieszkanie.' }
  ]},
  { id: 984, category: 'konflikt', tokens: [
    { hr: 'Najamnina', pl: 'Czynsz', blank: true },
    { hr: 'se plaća do petog u mjesecu.', pl: 'płaci się do piątego dnia miesiąca.' }
  ]},
  { id: 985, category: 'konflikt', tokens: [
    { hr: 'Nazovi', pl: 'Zadzwoń do' },
    { hr: 'upravitelja zgrade.', pl: 'zarządcy budynku.', blank: true }
  ]},
  { id: 986, category: 'konflikt', tokens: [
    { hr: 'Moram to', pl: 'Muszę to' },
    { hr: 'prijaviti', pl: 'zgłosić', blank: true },
    { hr: 'policiji.', pl: 'na policję.' }
  ]},
  { id: 987, category: 'konflikt', tokens: [
    { hr: 'Tko će platiti', pl: 'Kto zapłaci za' },
    { hr: 'štetu?', pl: 'szkodę?', blank: true }
  ]},
  { id: 988, category: 'konflikt', tokens: [
    { hr: 'Tražim', pl: 'Żądam' },
    { hr: 'odštetu', pl: 'odszkodowania', blank: true },
    { hr: 'za razbijeni prozor.', pl: 'za rozbite okno.' }
  ]},
  { id: 989, category: 'konflikt', tokens: [
    { hr: 'Imamo', pl: 'Mamy' },
    { hr: 'svjedoka', pl: 'świadka', blank: true },
    { hr: 'nesreće.', pl: 'wypadku.' }
  ]},
  { id: 990, category: 'konflikt', tokens: [
    { hr: 'Fotografija je', pl: 'Zdjęcie jest' },
    { hr: 'dokaz.', pl: 'dowodem.', blank: true }
  ]},
  { id: 991, category: 'konflikt', tokens: [
    { hr: 'Slučaj ide na', pl: 'Sprawa idzie do' },
    { hr: 'sud.', pl: 'sądu.', blank: true }
  ]},
  { id: 992, category: 'konflikt', tokens: [
    { hr: 'Prijeti da će nas', pl: 'Grozi, że nas' },
    { hr: 'tužiti.', pl: 'pozwie.', blank: true }
  ]},
  { id: 993, category: 'konflikt', tokens: [
    { hr: 'Pregovori', pl: 'Negocjacje', blank: true },
    { hr: 'traju već tjedan dana.', pl: 'trwają już tydzień.' }
  ]},
  { id: 994, category: 'konflikt', tokens: [
    { hr: 'S njima je teško', pl: 'Trudno jest z nimi' },
    { hr: 'pregovarati.', pl: 'negocjować.', blank: true }
  ]},
  { id: 995, category: 'konflikt', tokens: [
    { hr: 'Što misliš o mom', pl: 'Co myślisz o mojej' },
    { hr: 'prijedlogu?', pl: 'propozycji?', blank: true }
  ]},
  { id: 996, category: 'konflikt', tokens: [
    { hr: 'Mogu li', pl: 'Czy mogę' },
    { hr: 'predložiti', pl: 'zaproponować', blank: true },
    { hr: 'drugi termin?', pl: 'inny termin?' }
  ]},
  { id: 997, category: 'konflikt', tokens: [
    { hr: 'Dali su nam', pl: 'Dali nam' },
    { hr: 'protuponudu.', pl: 'kontrofertę.', blank: true }
  ]},
  { id: 998, category: 'konflikt', tokens: [
    { hr: 'Pod tim', pl: 'Pod tym' },
    { hr: 'uvjetom', pl: 'warunkiem', blank: true },
    { hr: 'pristajem.', pl: 'się zgadzam.' }
  ]},
  { id: 999, category: 'konflikt', tokens: [
    { hr: 'Dogovor', pl: 'Umowa', blank: true },
    { hr: 'je dogovor.', pl: 'to umowa.' }
  ]},
  { id: 1000, category: 'konflikt', tokens: [
    { hr: 'Treba nam pisani', pl: 'Potrzebujemy pisemnej' },
    { hr: 'ugovor.', pl: 'umowy.', blank: true }
  ]},
  { id: 1001, category: 'konflikt', tokens: [
    { hr: 'Postigli smo', pl: 'Osiągnęliśmy' },
    { hr: 'sporazum.', pl: 'porozumienie.', blank: true }
  ]},
  { id: 1002, category: 'konflikt', tokens: [
    { hr: 'Kompromis', pl: 'Kompromis', blank: true },
    { hr: 'je bolji od svađe.', pl: 'jest lepszy od kłótni.' }
  ]},
  { id: 1003, category: 'konflikt', tokens: [
    { hr: 'Napravili smo veliki', pl: 'Zrobiliśmy duże' },
    { hr: 'ustupak.', pl: 'ustępstwo.', blank: true }
  ]},
  { id: 1004, category: 'konflikt', tokens: [
    { hr: 'Nijedna strana ne želi', pl: 'Żadna ze stron nie chce' },
    { hr: 'popustiti.', pl: 'ustąpić.', blank: true }
  ]},
  { id: 1005, category: 'konflikt', tokens: [
    { hr: 'Neću', pl: 'Nie' },
    { hr: 'pristati', pl: 'zgodzę się', blank: true },
    { hr: 'na to.', pl: 'na to.' }
  ]},
  { id: 1006, category: 'konflikt', tokens: [
    { hr: 'Prihvaćam', pl: 'Akceptuję', blank: true },
    { hr: 'vaš prijedlog.', pl: 'waszą propozycję.' }
  ]},
  { id: 1007, category: 'konflikt', tokens: [
    { hr: 'Odbili su', pl: 'Odrzucili', blank: true },
    { hr: 'našu ponudu.', pl: 'naszą ofertę.' }
  ]},
  { id: 1008, category: 'konflikt', tokens: [
    { hr: 'Vaš', pl: 'Wasz' },
    { hr: 'zahtjev', pl: 'wniosek', blank: true },
    { hr: 'je odobren.', pl: 'został zatwierdzony.' }
  ]},
  { id: 1009, category: 'konflikt', tokens: [
    { hr: 'Zahtijevam', pl: 'Żądam', blank: true },
    { hr: 'objašnjenje.', pl: 'wyjaśnień.' }
  ]},
  { id: 1010, category: 'konflikt', tokens: [
    { hr: 'On uvijek', pl: 'On zawsze' },
    { hr: 'inzistira', pl: 'nalega', blank: true },
    { hr: 'na svome.', pl: 'na swoim.' }
  ]},
  { id: 1011, category: 'konflikt', tokens: [
    { hr: 'Ti si tako', pl: 'Jesteś taki' },
    { hr: 'tvrdoglav!', pl: 'uparty!', blank: true }
  ]},
  { id: 1012, category: 'konflikt', tokens: [
    { hr: 'Budi', pl: 'Bądź' },
    { hr: 'pošten', pl: 'uczciwy', blank: true },
    { hr: 'prema meni.', pl: 'wobec mnie.' }
  ]},
  { id: 1013, category: 'konflikt', tokens: [
    { hr: 'On je', pl: 'To' },
    { hr: 'nepošten', pl: 'nieuczciwy', blank: true },
    { hr: 'trgovac.', pl: 'handlarz.' }
  ]},
  { id: 1014, category: 'konflikt', tokens: [
    { hr: 'Obećanje', pl: 'Obietnicy', blank: true },
    { hr: 'se mora držati.', pl: 'trzeba dotrzymać.' }
  ]},
  { id: 1015, category: 'konflikt', tokens: [
    { hr: 'Možeš li mi to', pl: 'Możesz mi to' },
    { hr: 'obećati?', pl: 'obiecać?', blank: true }
  ]},
  { id: 1016, category: 'konflikt', tokens: [
    { hr: 'Prekršili ste', pl: 'Naruszyliście', blank: true },
    { hr: 'ugovor.', pl: 'umowę.' }
  ]},
  { id: 1017, category: 'konflikt', tokens: [
    { hr: 'Treba nam neutralni', pl: 'Potrzebujemy neutralnego' },
    { hr: 'posrednik.', pl: 'mediatora.', blank: true }
  ]},
  { id: 1018, category: 'konflikt', tokens: [
    { hr: 'Tražimo', pl: 'Szukamy' },
    { hr: 'rješenje', pl: 'rozwiązania', blank: true },
    { hr: 'za oboje.', pl: 'dla obojga.' }
  ]},
  { id: 1019, category: 'konflikt', tokens: [
    { hr: 'Nije moja krivnja', pl: 'To nie moja wina,', blank: true },
    { hr: 'što se to dogodilo.', pl: 'że tak się stało.' }
  ]},
  { id: 1020, category: 'konflikt', tokens: [
    { hr: 'Nađimo kompromis', pl: 'Znajdźmy kompromis', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'molim te.', pl: 'proszę.' }
  ]},
  { id: 1021, category: 'konflikt', tokens: [
    { hr: 'Ostanimo mirni', pl: 'Zachowajmy spokój', blank: true },
    { hr: 'i razgovarajmo.', pl: 'i porozmawiajmy.' }
  ]},
  { id: 1022, category: 'konflikt', tokens: [
    { hr: 'Ne vičite', pl: 'Proszę nie krzyczeć', blank: true },
    { hr: ',', pl: ',', punct: true },
    { hr: 'djeca spavaju.', pl: 'dzieci śpią.' }
  ]},
  { id: 1023, category: 'konflikt', tokens: [
    { hr: 'To je moja', pl: 'To moja' },
    { hr: 'zadnja ponuda.', pl: 'ostateczna oferta.', blank: true }
  ]},
  { id: 1024, category: 'codzienne', tokens: [
    { hr: 'Taj', pl: 'Ten' },
    { hr: 'čovjek', pl: 'człowiek', blank: true },
    { hr: 'stoji ispred vrata.', pl: 'stoi przed drzwiami.' }
  ]},
  { id: 1025, category: 'codzienne', tokens: [
    { hr: 'Ta', pl: 'Ta' },
    { hr: 'žena', pl: 'kobieta', blank: true },
    { hr: 'radi u bolnici.', pl: 'pracuje w szpitalu.' }
  ]},
  { id: 1026, category: 'codzienne', tokens: [
    { hr: 'Muškarac', pl: 'Mężczyzna', blank: true },
    { hr: 's koferom', pl: 'z walizką' },
    { hr: 'stoji na peronu.', pl: 'stoi na peronie.' }
  ]},
  { id: 1027, category: 'rodzina', tokens: [
    { hr: 'Moj', pl: 'Mój' },
    { hr: 'otac', pl: 'ojciec', blank: true },
    { hr: 'je liječnik.', pl: 'jest lekarzem.' }
  ]},
  { id: 1028, category: 'rodzina', tokens: [
    { hr: 'Moja', pl: 'Moja' },
    { hr: 'majka', pl: 'matka', blank: true },
    { hr: 'kuha ručak.', pl: 'gotuje obiad.' }
  ]},
  { id: 1029, category: 'rodzina', tokens: [
    { hr: 'Moj', pl: 'Mój' },
    { hr: 'suprug', pl: 'mąż', blank: true },
    { hr: 'radi u inozemstvu.', pl: 'pracuje za granicą.' }
  ]},
  { id: 1030, category: 'rodzina', tokens: [
    { hr: 'Moja', pl: 'Moja' },
    { hr: 'supruga', pl: 'żona', blank: true },
    { hr: 'je učiteljica.', pl: 'jest nauczycielką.' }
  ]},
  { id: 1031, category: 'dom', tokens: [
    { hr: 'Krevet', pl: 'Łóżko', blank: true },
    { hr: 'je preuzak za dvoje.', pl: 'jest za wąskie dla dwojga.' }
  ]},
  { id: 1032, category: 'dom', tokens: [
    { hr: 'Stolica', pl: 'Krzesło', blank: true },
    { hr: 'je slomljena.', pl: 'jest zepsute.' }
  ]},
  { id: 1033, category: 'dom', tokens: [
    { hr: 'Odjeća je u', pl: 'Ubrania są w' },
    { hr: 'ormaru.', pl: 'szafie.', blank: true }
  ]},
  { id: 1034, category: 'dom', tokens: [
    { hr: 'Ogledalo', pl: 'Lustro', blank: true },
    { hr: 'u kupaonici', pl: 'w łazience' },
    { hr: 'je razbijeno.', pl: 'jest rozbite.' }
  ]},
  { id: 1035, category: 'dom', tokens: [
    { hr: 'Svjetlo', pl: 'Światło', blank: true },
    { hr: 'u sobi', pl: 'w pokoju' },
    { hr: 'je preslabo.', pl: 'jest za słabe.' }
  ]},
  { id: 1036, category: 'dom', tokens: [
    { hr: 'Klima uređaj', pl: 'Klimatyzacja', blank: true },
    { hr: 'je preglasan.', pl: 'jest zbyt głośna.' }
  ]},
  { id: 1037, category: 'dom', tokens: [
    { hr: 'Gdje je', pl: 'Gdzie jest' },
    { hr: 'daljinski upravljač?', pl: 'pilot?', blank: true }
  ]},
  { id: 1038, category: 'dom', tokens: [
    { hr: 'Treba promijeniti', pl: 'Trzeba zmienić' },
    { hr: 'posteljinu.', pl: 'pościel.', blank: true }
  ]},
  { id: 1039, category: 'dom', tokens: [
    { hr: 'Treba mi još jedan', pl: 'Potrzebuję jeszcze jednej' },
    { hr: 'jastuk.', pl: 'poduszki.', blank: true }
  ]},
  { id: 1040, category: 'dom', tokens: [
    { hr: 'Večeras će mi trebati', pl: 'Dziś wieczorem przyda mi się' },
    { hr: 'deka.', pl: 'koc.', blank: true }
  ]},
  { id: 1041, category: 'dom', tokens: [
    { hr: 'Iznesi', pl: 'Wynieś' },
    { hr: 'smeće', pl: 'śmieci', blank: true },
    { hr: 'prije spavanja.', pl: 'przed snem.' }
  ]},
  { id: 1042, category: 'dom', tokens: [
    { hr: 'Utičnica', pl: 'Gniazdko', blank: true },
    { hr: 'ne radi.', pl: 'nie działa.' }
  ]},
  { id: 1043, category: 'dom', tokens: [
    { hr: 'Koja je', pl: 'Jakie jest' },
    { hr: 'lozinka za Wi-Fi?', pl: 'hasło do Wi-Fi?', blank: true }
  ]},
  { id: 1044, category: 'dom', tokens: [
    { hr: 'Svaki', pl: 'Każdy' },
    { hr: 'gost', pl: 'gość', blank: true },
    { hr: 'dobiva ključ.', pl: 'dostaje klucz.' }
  ]},
  { id: 1045, category: 'dom', tokens: [
    { hr: 'Domaćin', pl: 'Gospodarz', blank: true },
    { hr: 'nas je dočekao s kavom.', pl: 'powitał nas kawą.' }
  ]},
  { id: 1046, category: 'rodzina', tokens: [
    { hr: 'Beba', pl: 'Niemowlę', blank: true },
    { hr: 'spava u kolicima.', pl: 'śpi w wózku.' }
  ]},
  { id: 1047, category: 'dom', tokens: [
    { hr: 'Njihov', pl: 'Ich' },
    { hr: 'vrt', pl: 'ogród', blank: true },
    { hr: 'je pun cvijeća.', pl: 'jest pełen kwiatów.' }
  ]},
  { id: 1048, category: 'dom', tokens: [
    { hr: 'Doručkujemo na', pl: 'Jemy śniadanie na' },
    { hr: 'balkonu.', pl: 'balkonie.', blank: true }
  ]},
  { id: 1049, category: 'dom', tokens: [
    { hr: 'Večeramo na', pl: 'Jemy kolację na' },
    { hr: 'terasi', pl: 'tarasie', blank: true },
    { hr: 'uz more.', pl: 'nad morzem.' }
  ]},
  { id: 1050, category: 'dom', tokens: [
    { hr: 'Recepcija je u', pl: 'Recepcja jest na' },
    { hr: 'prizemlju.', pl: 'parterze.', blank: true }
  ]},
  { id: 1051, category: 'dom', tokens: [
    { hr: 'Djeca vole plivati u', pl: 'Dzieci lubią pływać w' },
    { hr: 'bazenu.', pl: 'basenie.', blank: true }
  ]},
  { id: 1052, category: 'dom', tokens: [
    { hr: 'Gosti čekaju u', pl: 'Goście czekają w' },
    { hr: 'dnevnom boravku.', pl: 'salonie.', blank: true }
  ]},
  { id: 1053, category: 'dom', tokens: [
    { hr: 'Posuđe', pl: 'Naczynia', blank: true },
    { hr: 'je u perilici.', pl: 'są w zmywarce.' }
  ]},
  { id: 1054, category: 'dom', tokens: [
    { hr: 'Na', pl: 'Na' },
    { hr: 'zid', pl: 'ścianę', blank: true },
    { hr: 'smo objesili sliku.', pl: 'powiesiliśmy obraz.' }
  ]},
  { id: 1055, category: 'dom', tokens: [
    { hr: 'Dijete sjedi na', pl: 'Dziecko siedzi na' },
    { hr: 'podu.', pl: 'podłodze.', blank: true }
  ]},
  { id: 1056, category: 'dom', tokens: [
    { hr: 'Krov', pl: 'Dach', blank: true },
    { hr: 'kuće curi.', pl: 'domu przecieka.' }
  ]}
]