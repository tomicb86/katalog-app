// Product data — imported from "Price catalog for new app.xlsx".
// Order matches xlsx row order. Prices are RSD.
// Schema: { id, name, price, unit, image? }
//   - image is omitted when not provided; UI shows a "No image" placeholder.
//   - category and description are not present in source data.

const PRODUCTS = [
    {
        "id": 1,
        "name": "5 ELEMENATA mix gljive kapsule 60/1",
        "price": 2070,
        "unit": "KOM"
    },
    {
        "id": 2,
        "name": "AGAR - AGAR 100g 25/1",
        "price": 265,
        "unit": "KOM"
    },
    {
        "id": 3,
        "name": "AGHC kapsule 60/1",
        "price": 2650,
        "unit": "KOM"
    },
    {
        "id": 4,
        "name": "AIR BRUSH 70 ml srebrni",
        "price": 373,
        "unit": "KOM"
    },
    {
        "id": 5,
        "name": "AIR brush zlatni 70 ml",
        "price": 373,
        "unit": "KOM"
    },
    {
        "id": 6,
        "name": "AJVAR blagi 720g Tanasić 6/1",
        "price": 440,
        "unit": "KOM"
    },
    {
        "id": 7,
        "name": "AJVAR limenka 4,25kg",
        "price": 918,
        "unit": "KOM"
    },
    {
        "id": 8,
        "name": "AJVAR od pecene paprike 580g 6/1",
        "price": 442,
        "unit": "KOM"
    },
    {
        "id": 9,
        "name": "AKTIVNI UGALJ u prahu 50g",
        "price": 313,
        "unit": "KOM"
    },
    {
        "id": 10,
        "name": "ANANAS 5/1",
        "price": 750,
        "unit": "KG"
    },
    {
        "id": 11,
        "name": "ANANAS kandiran 1/1",
        "price": 770,
        "unit": "KG"
    },
    {
        "id": 12,
        "name": "ANANAS Kocka 580 ml Capitano",
        "price": 180,
        "unit": "KOM"
    },
    {
        "id": 13,
        "name": "ANANAS kocka 850 ml 24/1",
        "price": 290,
        "unit": "KOM"
    },
    {
        "id": 14,
        "name": "ANIS zrno 1/1",
        "price": 526,
        "unit": "KG"
    },
    {
        "id": 15,
        "name": "ANIS zvezdasti 7g 10/1",
        "price": 58,
        "unit": "KOM"
    },
    {
        "id": 16,
        "name": "ANTICELULIT krema 250ml",
        "price": 368,
        "unit": "KOM"
    },
    {
        "id": 17,
        "name": "AROMA ananas 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 18,
        "name": "AROMA Anis 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 19,
        "name": "AROMA badema 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 20,
        "name": "AROMA banana 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 21,
        "name": "AROMA borovnice 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 22,
        "name": "AROMA breskva 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 23,
        "name": "AROMA čokolada 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 24,
        "name": "AROMA dunja10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 25,
        "name": "AROMA jagoda 10ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 26,
        "name": "AROMA Jagode 1l",
        "price": 1553,
        "unit": "KOM"
    },
    {
        "id": 27,
        "name": "AROMA kajsija 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 28,
        "name": "AROMA kivi 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 29,
        "name": "AROMA kokos 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 30,
        "name": "AROMA kruška 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 31,
        "name": "AROMA lešnika 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 32,
        "name": "AROMA limun 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 33,
        "name": "AROMA Limun 1l",
        "price": 1553,
        "unit": "KOM"
    },
    {
        "id": 34,
        "name": "AROMA malina 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 35,
        "name": "AROMA Malina 1l",
        "price": 1553,
        "unit": "KOM"
    },
    {
        "id": 36,
        "name": "AROMA mente 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 37,
        "name": "AROMA narandze 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 38,
        "name": "AROMA Narandže 1l",
        "price": 1470,
        "unit": "KOM"
    },
    {
        "id": 39,
        "name": "AROMA oraha 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 40,
        "name": "AROMA rum 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 41,
        "name": "AROMA šljiva 10ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 42,
        "name": "AROMA vanila 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 43,
        "name": "AROMA vanile 1 l",
        "price": 1553,
        "unit": "L"
    },
    {
        "id": 44,
        "name": "AROMA viljamovka 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 45,
        "name": "AROMA višnja 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 46,
        "name": "ARONIJA kandirana 1/1",
        "price": 988,
        "unit": "KG"
    },
    {
        "id": 47,
        "name": "ARONIJA kandirana 4/1",
        "price": 978,
        "unit": "KG"
    },
    {
        "id": 48,
        "name": "ARONIJA osmotski susena rf",
        "price": 1035,
        "unit": "KG"
    },
    {
        "id": 49,
        "name": "ARTIČOKA kaspule 50/1",
        "price": 573,
        "unit": "KOM"
    },
    {
        "id": 50,
        "name": "ARTIČOKE cele 2400g",
        "price": 1634,
        "unit": "KOM"
    },
    {
        "id": 51,
        "name": "ASHWAGANDHA filter čaj 65g",
        "price": 322,
        "unit": "KOM"
    },
    {
        "id": 52,
        "name": "ASHWAGANDHA kapsule 60/1",
        "price": 1288,
        "unit": "KOM"
    },
    {
        "id": 53,
        "name": "ASHWAGANDHA u prahu 150 gr",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 54,
        "name": "BADEM listići 1/1",
        "price": 1275,
        "unit": "KG"
    },
    {
        "id": 55,
        "name": "BADEM pečeni 1/1",
        "price": 1013,
        "unit": "KG"
    },
    {
        "id": 56,
        "name": "BADEM pečeni 3/1",
        "price": 1008,
        "unit": "KG"
    },
    {
        "id": 57,
        "name": "BADEM sirov 1/1",
        "price": 1010,
        "unit": "KG"
    },
    {
        "id": 58,
        "name": "BADEM sirov 3/1",
        "price": 1010,
        "unit": "KG"
    },
    {
        "id": 59,
        "name": "BADEM sirov blanširan 1/1",
        "price": 1450,
        "unit": "KG"
    },
    {
        "id": 60,
        "name": "BAG začin 500g 20/1",
        "price": 145,
        "unit": "KOM"
    },
    {
        "id": 61,
        "name": "BALZAM Hladni 250g",
        "price": 295,
        "unit": "KOM"
    },
    {
        "id": 62,
        "name": "BANANA čips 1/1",
        "price": 539,
        "unit": "KG"
    },
    {
        "id": 63,
        "name": "BIBER  zrno 5 g",
        "price": 10,
        "unit": "KOM"
    },
    {
        "id": 64,
        "name": "BIBER beli mleveni 1/1",
        "price": 1563,
        "unit": "KG"
    },
    {
        "id": 65,
        "name": "BIBER beli mleveni 500g",
        "price": 770,
        "unit": "KOM"
    },
    {
        "id": 66,
        "name": "BIBER beli u zrnu 1/1",
        "price": 1510,
        "unit": "KG"
    },
    {
        "id": 67,
        "name": "BIBER beli zrno 500g",
        "price": 610,
        "unit": "KOM"
    },
    {
        "id": 68,
        "name": "BIBER crni mleveni 1/1",
        "price": 1150,
        "unit": "KG"
    },
    {
        "id": 69,
        "name": "BIBER crni mleveni 5g",
        "price": 9,
        "unit": "KOM"
    },
    {
        "id": 70,
        "name": "BIBER crni zrno 1/1",
        "price": 1150,
        "unit": "KG"
    },
    {
        "id": 71,
        "name": "BIBER šareni zrno 1/1",
        "price": 3213,
        "unit": "KG"
    },
    {
        "id": 72,
        "name": "BIBER zeleni zrno 500g",
        "price": 2800,
        "unit": "KOM"
    },
    {
        "id": 73,
        "name": "BIG GRIC čili 1 kg",
        "price": 396,
        "unit": "KG"
    },
    {
        "id": 74,
        "name": "BIG GRIC kikiriki 1 kg",
        "price": 396,
        "unit": "KG"
    },
    {
        "id": 75,
        "name": "BIG GRIC ovas,lan 1 kg",
        "price": 396,
        "unit": "KG"
    },
    {
        "id": 76,
        "name": "BIG GRIC susam 1 kg",
        "price": 395,
        "unit": "KG"
    },
    {
        "id": 77,
        "name": "BLACK FUNGI prah 50g",
        "price": 1380,
        "unit": "KOM"
    },
    {
        "id": 78,
        "name": "BOJA tečna crvena 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 79,
        "name": "BOJA tečna ljubičasta 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 80,
        "name": "BOJA tečna narandžasta 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 81,
        "name": "BOJA tečna plava 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 82,
        "name": "BOJA tečna roza 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 83,
        "name": "BOJA tečna zelena 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 84,
        "name": "BOJA tečna žuta 10 ml",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 85,
        "name": "BOJA u prahu bela 1/1",
        "price": 2100,
        "unit": "KG"
    },
    {
        "id": 86,
        "name": "BOJA u prahu braon 3 g",
        "price": 16,
        "unit": "KOM"
    },
    {
        "id": 87,
        "name": "BOJA u prahu crna 3 g",
        "price": 16,
        "unit": "KOM"
    },
    {
        "id": 88,
        "name": "BOJA u prahu crvena 1 kg",
        "price": 2800,
        "unit": "KG"
    },
    {
        "id": 89,
        "name": "BOJA u prahu crvena 3 g",
        "price": 16,
        "unit": "KOM"
    },
    {
        "id": 90,
        "name": "BOJA u prahu ljubičasta 3 g",
        "price": 16,
        "unit": "KOM"
    },
    {
        "id": 91,
        "name": "BOJA u prahu narandžasta 3g",
        "price": 16,
        "unit": "KOM"
    },
    {
        "id": 92,
        "name": "BOJA u prahu plava 3 g",
        "price": 16,
        "unit": "KOM"
    },
    {
        "id": 93,
        "name": "BOJA u prahu roza 3 g",
        "price": 16,
        "unit": "KOM"
    },
    {
        "id": 94,
        "name": "BOJA u prahu zelena 3 g",
        "price": 16,
        "unit": "KOM"
    },
    {
        "id": 95,
        "name": "BOJA u prahu žuta 3 g",
        "price": 16,
        "unit": "KOM"
    },
    {
        "id": 96,
        "name": "BOMBONE biljni mix 1/1",
        "price": 440,
        "unit": "KOM"
    },
    {
        "id": 97,
        "name": "BOMBONE karamela lešnik 800g",
        "price": 600,
        "unit": "KOM"
    },
    {
        "id": 98,
        "name": "BOMBONE karamela voć.punjenje 1/1 Levinda",
        "price": 356,
        "unit": "KG"
    },
    {
        "id": 99,
        "name": "BOMBONE mentol rf",
        "price": 298,
        "unit": "KG"
    },
    {
        "id": 100,
        "name": "BOMBONE negro 800g",
        "price": 545,
        "unit": "KOM"
    },
    {
        "id": 101,
        "name": "BOMBONE TIC - TAC jagoda 18g 24/1",
        "price": 48,
        "unit": "KOM"
    },
    {
        "id": 102,
        "name": "BOMBONE TIC-TAC narandza 18g 24/1",
        "price": 48,
        "unit": "KOM"
    },
    {
        "id": 103,
        "name": "BOMBONE TOFFIX MIX 1kg",
        "price": 512,
        "unit": "KG"
    },
    {
        "id": 104,
        "name": "BORANIJA smrznuta zuta 10/1",
        "price": 168,
        "unit": "KG"
    },
    {
        "id": 105,
        "name": "BOROVNICA kandirana 1/1",
        "price": 1735,
        "unit": "KG"
    },
    {
        "id": 106,
        "name": "BOROVNICA smrznuta",
        "price": 595,
        "unit": "KG"
    },
    {
        "id": 107,
        "name": "BOSILJAK začin 1/1",
        "price": 572,
        "unit": "KG"
    },
    {
        "id": 108,
        "name": "BOUNTI 57g 24/1",
        "price": 73,
        "unit": "KOM"
    },
    {
        "id": 109,
        "name": "BRAŠNO bundevino 200g",
        "price": 92,
        "unit": "KOM"
    },
    {
        "id": 110,
        "name": "BRAŠNO heljdino 1/1 Užič. 10/1",
        "price": 275,
        "unit": "KOM"
    },
    {
        "id": 111,
        "name": "BRAŠNO heljdino 5/1",
        "price": 205,
        "unit": "KG"
    },
    {
        "id": 112,
        "name": "BRAŠNO heljdino integr. 500 g 12/1",
        "price": 115,
        "unit": "KOM"
    },
    {
        "id": 113,
        "name": "BRAŠNO ječmeno 500 g 12/1",
        "price": 44,
        "unit": "KOM"
    },
    {
        "id": 114,
        "name": "BRAŠNO kukuruzno belo 1/1 Vega",
        "price": 92,
        "unit": "KOM"
    },
    {
        "id": 115,
        "name": "BRAŠNO kukuruzno belo 5/1",
        "price": 137,
        "unit": "KG"
    },
    {
        "id": 116,
        "name": "BRAŠNO kukuruzno žuto 1/1 Interpak",
        "price": 61,
        "unit": "KG"
    },
    {
        "id": 117,
        "name": "BRAŠNO kukuruzno žuto 5/1 DEM",
        "price": 60,
        "unit": "KG"
    },
    {
        "id": 118,
        "name": "BRAŠNO laneno 200 g Int 16/1",
        "price": 40,
        "unit": "KOM"
    },
    {
        "id": 119,
        "name": "BRAŠNO od tapioke 500g",
        "price": 210,
        "unit": "KOM"
    },
    {
        "id": 120,
        "name": "BRAŠNO ovseno 500 g 12/1",
        "price": 77,
        "unit": "KOM"
    },
    {
        "id": 121,
        "name": "BRAŠNO pirinčano belo 500g 12/1",
        "price": 99,
        "unit": "KOM"
    },
    {
        "id": 122,
        "name": "BRAŠNO proseno 500 g Interpak 10/1",
        "price": 105,
        "unit": "KOM"
    },
    {
        "id": 123,
        "name": "BRAŠNO pšenično  integralno 25/1 rf",
        "price": 61,
        "unit": "KG"
    },
    {
        "id": 124,
        "name": "BRAŠNO pšenično integ. 1 kg 12/1",
        "price": 70,
        "unit": "KOM"
    },
    {
        "id": 125,
        "name": "BRAŠNO pšenično integralno 5/1",
        "price": 61,
        "unit": "KG"
    },
    {
        "id": 126,
        "name": "BRAŠNO raženo integr. 1 kg 10/1",
        "price": 86,
        "unit": "KOM"
    },
    {
        "id": 127,
        "name": "BRAŠNO raženo integralno 25/1",
        "price": 77,
        "unit": "KG"
    },
    {
        "id": 128,
        "name": "BRAŠNO raženo integralno 5/1",
        "price": 86,
        "unit": "KG"
    },
    {
        "id": 129,
        "name": "BRAŠNO speltino 5/1 rf",
        "price": 175,
        "unit": "KG"
    },
    {
        "id": 130,
        "name": "BRAŠNO speltino 500g 12/1",
        "price": 106,
        "unit": "KOM"
    },
    {
        "id": 131,
        "name": "BRAŠNO susamovo 200g 16/1",
        "price": 63,
        "unit": "KOM"
    },
    {
        "id": 132,
        "name": "BRAŠNO T-400 1/1 Danubius",
        "price": 62,
        "unit": "KOM"
    },
    {
        "id": 133,
        "name": "BRAŠNO T-400 1/1 DEM",
        "price": 50,
        "unit": "KG"
    },
    {
        "id": 134,
        "name": "BRAŠNO T-400 25/1 Danubius",
        "price": 45,
        "unit": "KG"
    },
    {
        "id": 135,
        "name": "BRAŠNO T-500  25/1 DEM",
        "price": 40,
        "unit": "KG"
    },
    {
        "id": 136,
        "name": "BRAŠNO t-500 1/1",
        "price": 44,
        "unit": "KG"
    },
    {
        "id": 137,
        "name": "BRAŠNO T-500 25/1",
        "price": 40,
        "unit": "KG"
    },
    {
        "id": 138,
        "name": "BRAŠNO tempura rf",
        "price": 660,
        "unit": "KG"
    },
    {
        "id": 139,
        "name": "BRAŠNO za hrono hleb 500g",
        "price": 103,
        "unit": "KOM"
    },
    {
        "id": 140,
        "name": "BRAŠNO za proteinski hleb 500g",
        "price": 175,
        "unit": "KOM"
    },
    {
        "id": 141,
        "name": "BRAZILSKI orah 1/1",
        "price": 2540,
        "unit": "KG"
    },
    {
        "id": 142,
        "name": "BROKOLI smrznut 10/1",
        "price": 242,
        "unit": "KG"
    },
    {
        "id": 143,
        "name": "BROWN MIX bezglutenska smeša 500g 14/1",
        "price": 375,
        "unit": "KOM"
    },
    {
        "id": 144,
        "name": "BRUSNICA kandirana 1/1",
        "price": 615,
        "unit": "KG"
    },
    {
        "id": 145,
        "name": "BRUSNICA kandirana 3/1",
        "price": 600,
        "unit": "KG"
    },
    {
        "id": 146,
        "name": "CAPONE mozzarela rf",
        "price": 720,
        "unit": "KG"
    },
    {
        "id": 147,
        "name": "CAPPUCCINO FRANCK classic 14g 8/1",
        "price": 35,
        "unit": "KOM"
    },
    {
        "id": 148,
        "name": "CAPPUCCINO FRANCK cocco&white choco 18,5g 8/1",
        "price": 43,
        "unit": "KOM"
    },
    {
        "id": 149,
        "name": "CAPPUCCINO FRANCK irish 20g 8/1",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 150,
        "name": "CELER list sušeni 1/1",
        "price": 1081,
        "unit": "KG"
    },
    {
        "id": 151,
        "name": "CERSKI kačkavalj rf",
        "price": 650,
        "unit": "KG"
    },
    {
        "id": 152,
        "name": "CHAGA pečurke tablete 60/1",
        "price": 1822,
        "unit": "KOM"
    },
    {
        "id": 153,
        "name": "CICA MACA 30g 24/1",
        "price": 28,
        "unit": "KOM"
    },
    {
        "id": 154,
        "name": "CIKORIJA 200 g",
        "price": 177,
        "unit": "KOM"
    },
    {
        "id": 155,
        "name": "CIKORIJA 200g kesa MF 15/1",
        "price": 165,
        "unit": "KOM"
    },
    {
        "id": 156,
        "name": "CIKORIJA franck 250 g 12/1",
        "price": 212,
        "unit": "KOM"
    },
    {
        "id": 157,
        "name": "CIMET 5g",
        "price": 5,
        "unit": "KOM"
    },
    {
        "id": 158,
        "name": "CIMET cejlonski organic 100g 25/1",
        "price": 265,
        "unit": "KOM"
    },
    {
        "id": 159,
        "name": "CIMET CEYLONSKI organic 40g 12/1",
        "price": 206,
        "unit": "KOM"
    },
    {
        "id": 160,
        "name": "CIMET mleveni 1/1",
        "price": 505,
        "unit": "KG"
    },
    {
        "id": 161,
        "name": "CIMET štapići 100g",
        "price": 294,
        "unit": "KOM"
    },
    {
        "id": 162,
        "name": "CIMET u kori + rende 10 g",
        "price": 63,
        "unit": "KOM"
    },
    {
        "id": 163,
        "name": "CITRO LIMUN 35g 40/1",
        "price": 29,
        "unit": "KOM"
    },
    {
        "id": 164,
        "name": "CITRO NARANDŽA 35g 40/1",
        "price": 29,
        "unit": "KOM"
    },
    {
        "id": 165,
        "name": "COLLAGEN ELIXIR 20 kesica",
        "price": 1825,
        "unit": "KOM"
    },
    {
        "id": 166,
        "name": "COPRINUS prah 50g Lekovito",
        "price": 1380,
        "unit": "KOM"
    },
    {
        "id": 167,
        "name": "CORDYCEPS prah 50g Lekovito",
        "price": 1344,
        "unit": "KOM"
    },
    {
        "id": 168,
        "name": "CORN FLAKES bez šećera 5/1",
        "price": 146,
        "unit": "KG"
    },
    {
        "id": 169,
        "name": "CORN FLAKES bez šećera 500g",
        "price": 80,
        "unit": "KOM"
    },
    {
        "id": 170,
        "name": "CORN FLAKES čoko max 2/1",
        "price": 485,
        "unit": "KG"
    },
    {
        "id": 171,
        "name": "CORN FLAKES nemački 2/1",
        "price": 332,
        "unit": "KG"
    },
    {
        "id": 172,
        "name": "CRNI KIM - Nigella sativa 1kg",
        "price": 1018,
        "unit": "KG"
    },
    {
        "id": 173,
        "name": "CVEKLA 700 gr 6/1",
        "price": 118,
        "unit": "KOM"
    },
    {
        "id": 174,
        "name": "CVEKLA limenka 4,2kg",
        "price": 508,
        "unit": "KOM"
    },
    {
        "id": 175,
        "name": "CVETIĆI beli jestivi 30g 7/1",
        "price": 99,
        "unit": "KOM"
    },
    {
        "id": 176,
        "name": "CVETIĆI crveni jestivi 30g 7/1",
        "price": 99,
        "unit": "KOM"
    },
    {
        "id": 177,
        "name": "CVETIĆI rozi jestivi 30g 7/1",
        "price": 99,
        "unit": "KOM"
    },
    {
        "id": 178,
        "name": "CVETIĆI zlatni jestivi 30g 7/1",
        "price": 99,
        "unit": "KOM"
    },
    {
        "id": 179,
        "name": "ČAJ 10 BILJAKA filter 20/1",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 180,
        "name": "ČAJ ARONIJA mešavina rf",
        "price": 1085,
        "unit": "KG"
    },
    {
        "id": 181,
        "name": "ČAJ ARONIJA-BOROVNICA filter",
        "price": 97,
        "unit": "KOM"
    },
    {
        "id": 182,
        "name": "ČAJ ARTIČOKA list",
        "price": 680,
        "unit": "KG"
    },
    {
        "id": 183,
        "name": "ČAJ BABIN ZUB rf",
        "price": 1076,
        "unit": "KG"
    },
    {
        "id": 184,
        "name": "ČAJ BELI SLEZ koren rf",
        "price": 2875,
        "unit": "KG"
    },
    {
        "id": 185,
        "name": "ČAJ BOKVICA rf",
        "price": 644,
        "unit": "KG"
    },
    {
        "id": 186,
        "name": "ČAJ borovnica 30 g Mladost",
        "price": 60,
        "unit": "KOM"
    },
    {
        "id": 187,
        "name": "ČAJ BOROVNICA list rf",
        "price": 674,
        "unit": "KG"
    },
    {
        "id": 188,
        "name": "ČAJ BOSILJAK rf",
        "price": 690,
        "unit": "KG"
    },
    {
        "id": 189,
        "name": "ČAJ BREZA rf",
        "price": 850,
        "unit": "KG"
    },
    {
        "id": 190,
        "name": "ČAJ BRUSNICA exclusive filter 20/1",
        "price": 155,
        "unit": "KOM"
    },
    {
        "id": 191,
        "name": "ČAJ BRUSNICA filter 20/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 192,
        "name": "ČAJ BRUSNICA list",
        "price": 1140,
        "unit": "KG"
    },
    {
        "id": 193,
        "name": "ČAJ BRUSNICA mešavina rf",
        "price": 1271,
        "unit": "KG"
    },
    {
        "id": 194,
        "name": "ČAJ CRNI cejlonski kutija 1kg",
        "price": 1150,
        "unit": "KG"
    },
    {
        "id": 195,
        "name": "ČAJ CRNI English breakfast 20/1",
        "price": 115,
        "unit": "KOM"
    },
    {
        "id": 196,
        "name": "ČAJ CRNI rf",
        "price": 580,
        "unit": "KG"
    },
    {
        "id": 197,
        "name": "ČAJ CRNI SLEZ cvet",
        "price": 477,
        "unit": "KG"
    },
    {
        "id": 198,
        "name": "ČAJ CRVENA DETELINA",
        "price": 1027,
        "unit": "KG"
    },
    {
        "id": 199,
        "name": "ČAJ CRVENI zdravac rf",
        "price": 855,
        "unit": "KG"
    },
    {
        "id": 200,
        "name": "ČAJ ČIČAK koren rf",
        "price": 1613,
        "unit": "KG"
    },
    {
        "id": 201,
        "name": "ČAJ DIVIZMA",
        "price": 586,
        "unit": "KG"
    },
    {
        "id": 202,
        "name": "ČAJ divlja tresnja 30 g Mladost",
        "price": 57,
        "unit": "KOM"
    },
    {
        "id": 203,
        "name": "ČAJ divlja trešnja 20/1",
        "price": 100,
        "unit": "KOM"
    },
    {
        "id": 204,
        "name": "ČAJ divljeg origana 50 g Probotanic",
        "price": 399,
        "unit": "KOM"
    },
    {
        "id": 205,
        "name": "ČAJ DOBRIČICA",
        "price": 595,
        "unit": "KG"
    },
    {
        "id": 206,
        "name": "ČAJ DUD CRNI list",
        "price": 1044,
        "unit": "KG"
    },
    {
        "id": 207,
        "name": "ČAJ DUNJA LIST rf",
        "price": 1044,
        "unit": "KG"
    },
    {
        "id": 208,
        "name": "ČAJ đumbir sa limunom filter",
        "price": 163,
        "unit": "KOM"
    },
    {
        "id": 209,
        "name": "ČAJ EHINACEA rf",
        "price": 782,
        "unit": "KG"
    },
    {
        "id": 210,
        "name": "ČAJ FITNES 40 g 20/1",
        "price": 100,
        "unit": "KOM"
    },
    {
        "id": 211,
        "name": "ČAJ FITNES PLUS filter 25/1",
        "price": 129,
        "unit": "KOM"
    },
    {
        "id": 212,
        "name": "ČAJ GAVEZ koren rf",
        "price": 713,
        "unit": "KG"
    },
    {
        "id": 213,
        "name": "ČAJ GLOG cvet i list rf",
        "price": 763,
        "unit": "KG"
    },
    {
        "id": 214,
        "name": "ČAJ GRMOTRN koren",
        "price": 1064,
        "unit": "KG"
    },
    {
        "id": 215,
        "name": "ČAJ GUJINO SEME rf",
        "price": 909,
        "unit": "KG"
    },
    {
        "id": 216,
        "name": "ČAJ HAJDUČKA trava rf",
        "price": 580,
        "unit": "KG"
    },
    {
        "id": 217,
        "name": "ČAJ HIBISKUS 1/1",
        "price": 1454,
        "unit": "KG"
    },
    {
        "id": 218,
        "name": "ČAJ hibiskus 20 g Mladost",
        "price": 32,
        "unit": "KOM"
    },
    {
        "id": 219,
        "name": "ČAJ HIBISKUS filter 20/1",
        "price": 55,
        "unit": "KOM"
    },
    {
        "id": 220,
        "name": "ČAJ hmelj rf",
        "price": 782,
        "unit": "KG"
    },
    {
        "id": 221,
        "name": "ČAJ HOCU NECU-rusomača  rf",
        "price": 420,
        "unit": "KG"
    },
    {
        "id": 222,
        "name": "ČAJ HRAST KORA",
        "price": 424,
        "unit": "KG"
    },
    {
        "id": 223,
        "name": "ČAJ IĐIROT rf",
        "price": 1200,
        "unit": "KG"
    },
    {
        "id": 224,
        "name": "ČAJ IMELA bela rf",
        "price": 624,
        "unit": "KG"
    },
    {
        "id": 225,
        "name": "ČAJ IVA rf.",
        "price": 890,
        "unit": "KG"
    },
    {
        "id": 226,
        "name": "ČAJ IVANJSKO CVEĆE rf",
        "price": 488,
        "unit": "KG"
    },
    {
        "id": 227,
        "name": "ČAJ IZOP-MILODUH rf",
        "price": 567,
        "unit": "KG"
    },
    {
        "id": 228,
        "name": "ČAJ JABUKA rf",
        "price": 538,
        "unit": "KG"
    },
    {
        "id": 229,
        "name": "ČAJ jabuka-cimet exclusive  20/1",
        "price": 138,
        "unit": "KOM"
    },
    {
        "id": 230,
        "name": "ČAJ jagoda 30 g Mladost 24/1",
        "price": 48,
        "unit": "KOM"
    },
    {
        "id": 231,
        "name": "ČAJ JAGODA sa vanilom filter",
        "price": 135,
        "unit": "KOM"
    },
    {
        "id": 232,
        "name": "ČAJ JAGORČEVINA cvet",
        "price": 3118,
        "unit": "KG"
    },
    {
        "id": 233,
        "name": "ČAJ kamilica 20 g",
        "price": 32,
        "unit": "KOM"
    },
    {
        "id": 234,
        "name": "ČAJ KAMILICA cvet rf",
        "price": 1300,
        "unit": "KG"
    },
    {
        "id": 235,
        "name": "ČAJ KAMILICA filter 20/1",
        "price": 51,
        "unit": "KOM"
    },
    {
        "id": 236,
        "name": "ČAJ KAMILICA pulvis",
        "price": 337,
        "unit": "KG"
    },
    {
        "id": 237,
        "name": "ČAJ KANTARION filter 20/1",
        "price": 46,
        "unit": "KOM"
    },
    {
        "id": 238,
        "name": "ČAJ KANTARION rf",
        "price": 540,
        "unit": "KG"
    },
    {
        "id": 239,
        "name": "ČAJ KESTEN PLOD",
        "price": 285,
        "unit": "KG"
    },
    {
        "id": 240,
        "name": "ČAJ KIČICA rf",
        "price": 1748,
        "unit": "KG"
    },
    {
        "id": 241,
        "name": "ČAJ KIDS filter 25/1",
        "price": 118,
        "unit": "KOM"
    },
    {
        "id": 242,
        "name": "ČAJ KLEKA plod",
        "price": 1360,
        "unit": "KG"
    },
    {
        "id": 243,
        "name": "ČAJ KOPRIVA filter 20/1",
        "price": 39,
        "unit": "KOM"
    },
    {
        "id": 244,
        "name": "ČAJ KOPRIVA koren rf",
        "price": 1035,
        "unit": "KG"
    },
    {
        "id": 245,
        "name": "ČAJ KOPRIVA list rf",
        "price": 548,
        "unit": "KG"
    },
    {
        "id": 246,
        "name": "ČAJ KOPRIVA seme rf",
        "price": 1580,
        "unit": "KG"
    },
    {
        "id": 247,
        "name": "ČAJ KRUŠINA rf",
        "price": 690,
        "unit": "KG"
    },
    {
        "id": 248,
        "name": "ČAJ kukuruzna svila rf",
        "price": 690,
        "unit": "KG"
    },
    {
        "id": 249,
        "name": "ČAJ KUPINA list rf",
        "price": 470,
        "unit": "KG"
    },
    {
        "id": 250,
        "name": "ČAJ LAKU NOĆ filter 25/1",
        "price": 138,
        "unit": "KOM"
    },
    {
        "id": 251,
        "name": "ČAJ LAVANDA cvet rf",
        "price": 1076,
        "unit": "KG"
    },
    {
        "id": 252,
        "name": "ČAJ LINCURA rf",
        "price": 3048,
        "unit": "KG"
    },
    {
        "id": 253,
        "name": "ČAJ LIPA filter",
        "price": 120,
        "unit": "KOM"
    },
    {
        "id": 254,
        "name": "ČAJ LIPA rf",
        "price": 2015,
        "unit": "KG"
    },
    {
        "id": 255,
        "name": "ČAJ LIŠEVICA,rusa trava",
        "price": 440,
        "unit": "KG"
    },
    {
        "id": 256,
        "name": "ČAJ MAJČINA DUŠICA filter 20/1",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 257,
        "name": "ČAJ MAJČINA DUŠICA rf",
        "price": 713,
        "unit": "KG"
    },
    {
        "id": 258,
        "name": "ČAJ MALINA list",
        "price": 734,
        "unit": "KG"
    },
    {
        "id": 259,
        "name": "ČAJ MASLAČAK koren rf",
        "price": 2000,
        "unit": "KG"
    },
    {
        "id": 260,
        "name": "ČAJ MASLAČAK list rf",
        "price": 516,
        "unit": "KG"
    },
    {
        "id": 261,
        "name": "ČAJ MATIČNJAK - melisa rf",
        "price": 520,
        "unit": "KG"
    },
    {
        "id": 262,
        "name": "ČAJ MLEČIKA -SVILOVINA rf",
        "price": 548,
        "unit": "KG"
    },
    {
        "id": 263,
        "name": "ČAJ MOJITO exclusive 20/1",
        "price": 155,
        "unit": "KOM"
    },
    {
        "id": 264,
        "name": "ČAJ MORAČ - KOMORAČ plod rf",
        "price": 748,
        "unit": "KG"
    },
    {
        "id": 265,
        "name": "ČAJ NANA 1/1",
        "price": 578,
        "unit": "KG"
    },
    {
        "id": 266,
        "name": "ČAJ nana 20 g Mladost 24/1",
        "price": 32,
        "unit": "KOM"
    },
    {
        "id": 267,
        "name": "ČAJ NANA filter 20/1",
        "price": 48,
        "unit": "KOM"
    },
    {
        "id": 268,
        "name": "ČAJ NANA Plan.1/1",
        "price": 430,
        "unit": "KG"
    },
    {
        "id": 269,
        "name": "ČAJ narandža-đumbir exclusive 20/1",
        "price": 138,
        "unit": "KOM"
    },
    {
        "id": 270,
        "name": "ČAJ NEVEN rf",
        "price": 1260,
        "unit": "KG"
    },
    {
        "id": 271,
        "name": "ČAJ OČAJNICA rf",
        "price": 625,
        "unit": "KG"
    },
    {
        "id": 272,
        "name": "ČAJ OMAN koren rf",
        "price": 748,
        "unit": "KG"
    },
    {
        "id": 273,
        "name": "ČAJ OPSTIPAN protiv zatvora 70 g",
        "price": 216,
        "unit": "KOM"
    },
    {
        "id": 274,
        "name": "ČAJ ORAH list",
        "price": 411,
        "unit": "KG"
    },
    {
        "id": 275,
        "name": "ČAJ ORIGANO rf",
        "price": 458,
        "unit": "KG"
    },
    {
        "id": 276,
        "name": "ČAJ PASULJEVINA rf",
        "price": 380,
        "unit": "KG"
    },
    {
        "id": 277,
        "name": "ČAJ PELIN BELI rf",
        "price": 708,
        "unit": "KG"
    },
    {
        "id": 278,
        "name": "ČAJ PETROVAC",
        "price": 518,
        "unit": "KG"
    },
    {
        "id": 279,
        "name": "ČAJ PIREVINA rf",
        "price": 489,
        "unit": "KG"
    },
    {
        "id": 280,
        "name": "ČAJ PISKAVICA -Grčko seme  rf",
        "price": 746,
        "unit": "KG"
    },
    {
        "id": 281,
        "name": "ČAJ planinski filter 20/1",
        "price": 41,
        "unit": "KOM"
    },
    {
        "id": 282,
        "name": "ČAJ PLUĆNJAK list",
        "price": 1665,
        "unit": "KG"
    },
    {
        "id": 283,
        "name": "ČAJ PODBEL rf",
        "price": 1030,
        "unit": "KG"
    },
    {
        "id": 284,
        "name": "ČAJ PODUBICA",
        "price": 810,
        "unit": "KG"
    },
    {
        "id": 285,
        "name": "ČAJ praznična fantazija filter 20/1",
        "price": 166,
        "unit": "KOM"
    },
    {
        "id": 286,
        "name": "ČAJ PREČICA rf",
        "price": 2875,
        "unit": "KG"
    },
    {
        "id": 287,
        "name": "ČAJ PROSTATIN protiv upale prostate 70g",
        "price": 225,
        "unit": "KOM"
    },
    {
        "id": 288,
        "name": "ČAJ RANJENIK rf",
        "price": 417,
        "unit": "KG"
    },
    {
        "id": 289,
        "name": "ČAJ RASTAVIĆ rf",
        "price": 575,
        "unit": "KG"
    },
    {
        "id": 290,
        "name": "ČAJ ROOIBOS filter 20/1",
        "price": 138,
        "unit": "KOM"
    },
    {
        "id": 291,
        "name": "ČAJ RTANJSKI rf",
        "price": 759,
        "unit": "KG"
    },
    {
        "id": 292,
        "name": "ČAJ RUZMARIN rf",
        "price": 748,
        "unit": "KG"
    },
    {
        "id": 293,
        "name": "ČAJ SENA rf",
        "price": 268,
        "unit": "KG"
    },
    {
        "id": 294,
        "name": "ČAJ SIKAVICA GUJINO SEME",
        "price": 1271,
        "unit": "KG"
    },
    {
        "id": 295,
        "name": "ČAJ SLATIKI PELIN rf",
        "price": 1095,
        "unit": "KG"
    },
    {
        "id": 296,
        "name": "ČAJ slatki koren rf",
        "price": 888,
        "unit": "KG"
    },
    {
        "id": 297,
        "name": "ČAJ SMILJE žuto rf",
        "price": 1357,
        "unit": "KG"
    },
    {
        "id": 298,
        "name": "ČAJ SRDAČICA rf",
        "price": 746,
        "unit": "KG"
    },
    {
        "id": 299,
        "name": "ČAJ SURUČICA cvet",
        "price": 675,
        "unit": "KG"
    },
    {
        "id": 300,
        "name": "ČAJ šipak 40 g konac",
        "price": 69,
        "unit": "KOM"
    },
    {
        "id": 301,
        "name": "ČAJ ŠIPAK filter 20/1",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 302,
        "name": "ČAJ šipak Mladost 40 g",
        "price": 42,
        "unit": "KOM"
    },
    {
        "id": 303,
        "name": "ČAJ ŠIPAK rf",
        "price": 468,
        "unit": "KG"
    },
    {
        "id": 304,
        "name": "ČAJ šljiva s rumom i cimetom 20/1",
        "price": 166,
        "unit": "KOM"
    },
    {
        "id": 305,
        "name": "ČAJ šumsko voce Mladost 30 g",
        "price": 63,
        "unit": "KOM"
    },
    {
        "id": 306,
        "name": "ČAJ ŠUMSKO VOĆE filter 16/1",
        "price": 93,
        "unit": "KOM"
    },
    {
        "id": 307,
        "name": "ČAJ TIMIJAN RF",
        "price": 562,
        "unit": "KG"
    },
    {
        "id": 308,
        "name": "ČAJ TROSKOT rf",
        "price": 470,
        "unit": "KG"
    },
    {
        "id": 309,
        "name": "ČAJ UVA filter 20/1",
        "price": 65,
        "unit": "KOM"
    },
    {
        "id": 310,
        "name": "ČAJ UVA filter 30g Mladost 24/1",
        "price": 51,
        "unit": "KOM"
    },
    {
        "id": 311,
        "name": "ČAJ UVA rf",
        "price": 840,
        "unit": "KG"
    },
    {
        "id": 312,
        "name": "ČAJ VALERIANA KOREN rf",
        "price": 2530,
        "unit": "KG"
    },
    {
        "id": 313,
        "name": "ČAJ VERONIKA-ČESTOSLAVICA RF",
        "price": 1242,
        "unit": "KG"
    },
    {
        "id": 314,
        "name": "ČAJ VIDAC",
        "price": 860,
        "unit": "KG"
    },
    {
        "id": 315,
        "name": "ČAJ VIRAK rf",
        "price": 1035,
        "unit": "KG"
    },
    {
        "id": 316,
        "name": "ČAJ VODOPIJA KOREN rf",
        "price": 968,
        "unit": "KG"
    },
    {
        "id": 317,
        "name": "ČAJ VODOPIJA list rf",
        "price": 411,
        "unit": "KG"
    },
    {
        "id": 318,
        "name": "ČAJ VRANILOVA TRAVA rf",
        "price": 516,
        "unit": "KG"
    },
    {
        "id": 319,
        "name": "ČAJ VRBA KORA",
        "price": 455,
        "unit": "KG"
    },
    {
        "id": 320,
        "name": "ČAJ za mršavljenje 40 g klasik Kirkolina",
        "price": 165,
        "unit": "KOM"
    },
    {
        "id": 321,
        "name": "ČAJ ZELENI 1/1",
        "price": 562,
        "unit": "KG"
    },
    {
        "id": 322,
        "name": "ČAJ ZELENI filter 20/1",
        "price": 56,
        "unit": "KOM"
    },
    {
        "id": 323,
        "name": "ČAJ zeleni s nanom i limunom filter",
        "price": 110,
        "unit": "KOM"
    },
    {
        "id": 324,
        "name": "ČAJ ZELENI sa limunom filter 20/1",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 325,
        "name": "ČAJ ZELENI sa narandžom filter 20/1",
        "price": 65,
        "unit": "KOM"
    },
    {
        "id": 326,
        "name": "ČAJ ZLATNICA rf",
        "price": 751,
        "unit": "KG"
    },
    {
        "id": 327,
        "name": "ČAJ ZOVA",
        "price": 1738,
        "unit": "KG"
    },
    {
        "id": 328,
        "name": "ČAJ ŽALFIJA rf",
        "price": 520,
        "unit": "KG"
    },
    {
        "id": 329,
        "name": "ČAR NA DAR 250g",
        "price": 145,
        "unit": "KOM"
    },
    {
        "id": 330,
        "name": "ČIA seme 1/1",
        "price": 453,
        "unit": "KG"
    },
    {
        "id": 331,
        "name": "ČIA seme 100g 25/1",
        "price": 60,
        "unit": "KOM"
    },
    {
        "id": 332,
        "name": "ČIA seme 5/1",
        "price": 445,
        "unit": "KG"
    },
    {
        "id": 333,
        "name": "ČILI prah 1/1",
        "price": 758,
        "unit": "KG"
    },
    {
        "id": 334,
        "name": "ČOKOLADA crna sa steviom 25 g",
        "price": 68,
        "unit": "KOM"
    },
    {
        "id": 335,
        "name": "ČOKOLADA crna sa steviom 90 g",
        "price": 217,
        "unit": "KOM"
    },
    {
        "id": 336,
        "name": "ČOKOLADA disk bela 10/1",
        "price": 650,
        "unit": "KG"
    },
    {
        "id": 337,
        "name": "ČOKOLADA disk bela ARIBA rf",
        "price": 1380,
        "unit": "KG"
    },
    {
        "id": 338,
        "name": "ČOKOLADA disk mlečna 1/1 ARIBA",
        "price": 1500,
        "unit": "KG"
    },
    {
        "id": 339,
        "name": "ČOKOLADA disk tamna ARIBA rf",
        "price": 1500,
        "unit": "KG"
    },
    {
        "id": 340,
        "name": "ČOKOLADA disk tamna Centramerica",
        "price": 600,
        "unit": "KG"
    },
    {
        "id": 341,
        "name": "ČOKOLADA Menaz 200 g 20/1",
        "price": 376,
        "unit": "KOM"
    },
    {
        "id": 342,
        "name": "ČOKOLADA mlečna s steviom 25 g",
        "price": 68,
        "unit": "KOM"
    },
    {
        "id": 343,
        "name": "ČOKOLADA mlečna s steviom 90 g",
        "price": 217,
        "unit": "KOM"
    },
    {
        "id": 344,
        "name": "ČOKOLADA U PRAHU rf",
        "price": 334,
        "unit": "KG"
    },
    {
        "id": 345,
        "name": "ĆURANOV REP tablete  60/1",
        "price": 1822,
        "unit": "KOM"
    },
    {
        "id": 346,
        "name": "DEKSTROZA 1/1",
        "price": 135,
        "unit": "KG"
    },
    {
        "id": 347,
        "name": "DETOX naturalis",
        "price": 2300,
        "unit": "KOM"
    },
    {
        "id": 348,
        "name": "DINJA kandirana 1/1",
        "price": 720,
        "unit": "KG"
    },
    {
        "id": 349,
        "name": "DIVKA  franc 250 g 12/1",
        "price": 212,
        "unit": "KOM"
    },
    {
        "id": 350,
        "name": "DODATAK JELIMA 5/1 MF",
        "price": 95,
        "unit": "KG"
    },
    {
        "id": 351,
        "name": "DŽEM BOROVNICA sa fruktozom 300 gr",
        "price": 304,
        "unit": "KOM"
    },
    {
        "id": 352,
        "name": "DŽEM jagoda 370 gr",
        "price": 172,
        "unit": "KOM"
    },
    {
        "id": 353,
        "name": "DŽEM KAJSIJA s fruktozom 300 g",
        "price": 276,
        "unit": "KOM"
    },
    {
        "id": 354,
        "name": "DŽEM kupina sa fruktozom 300g 12/1",
        "price": 258,
        "unit": "KOM"
    },
    {
        "id": 355,
        "name": "DŽEM malina 370 gr",
        "price": 210,
        "unit": "KOM"
    },
    {
        "id": 356,
        "name": "DŽEM MALINA s fruktozom 300 g",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 357,
        "name": "DŽEM mešano voće 2,7kg Jermenovci",
        "price": 635,
        "unit": "KOM"
    },
    {
        "id": 358,
        "name": "DŽEM smokva sa frutkozom 300g 12/1",
        "price": 304,
        "unit": "KOM"
    },
    {
        "id": 359,
        "name": "DŽEM STEVIA jagoda 220 g",
        "price": 295,
        "unit": "KOM"
    },
    {
        "id": 360,
        "name": "DŽEM STEVIA kajsija 220 gr",
        "price": 267,
        "unit": "KOM"
    },
    {
        "id": 361,
        "name": "DŽEM ŠIPURAK sa fruktozom 300 g",
        "price": 300,
        "unit": "KOM"
    },
    {
        "id": 362,
        "name": "ĐUMBIR čaj 200g Beyond",
        "price": 285,
        "unit": "KOM"
    },
    {
        "id": 363,
        "name": "ĐUMBIR kandiran listići 1/1",
        "price": 815,
        "unit": "KG"
    },
    {
        "id": 364,
        "name": "ĐUMBIR kandiran listići 500g",
        "price": 410,
        "unit": "KOM"
    },
    {
        "id": 365,
        "name": "ĐUMBIR mleveni 1/1",
        "price": 650,
        "unit": "KG"
    },
    {
        "id": 366,
        "name": "ĐUVEČ smrzniti 10/1",
        "price": 175,
        "unit": "KG"
    },
    {
        "id": 367,
        "name": "EDAMAME- soja očišćena 1 kg",
        "price": 600,
        "unit": "KOM"
    },
    {
        "id": 368,
        "name": "EDAMAME-zelena soja smrznuta 450g 20/1",
        "price": 223,
        "unit": "KOM"
    },
    {
        "id": 369,
        "name": "EKO B tablete",
        "price": 162,
        "unit": "KOM"
    },
    {
        "id": 370,
        "name": "EKO Cink tablete 40/1",
        "price": 189,
        "unit": "KOM"
    },
    {
        "id": 371,
        "name": "EKO D3-2000 UI tabl.",
        "price": 620,
        "unit": "KOM"
    },
    {
        "id": 372,
        "name": "EKO FE+ tablete 40/1",
        "price": 248,
        "unit": "KOM"
    },
    {
        "id": 373,
        "name": "EKO K+ tablete",
        "price": 69,
        "unit": "KOM"
    },
    {
        "id": 374,
        "name": "EKO SELEN Tablete 100/1",
        "price": 283,
        "unit": "KOM"
    },
    {
        "id": 375,
        "name": "EKO SEPT bez šećera obriblete 36/1",
        "price": 183,
        "unit": "KOM"
    },
    {
        "id": 376,
        "name": "EKO SEPT oriblete 36/1",
        "price": 146,
        "unit": "KOM"
    },
    {
        "id": 377,
        "name": "EKSPANDIRANA pšenica",
        "price": 137,
        "unit": "KG"
    },
    {
        "id": 378,
        "name": "EKSPANDIRANA pšenica sa vanilom 1/1",
        "price": 266,
        "unit": "KG"
    },
    {
        "id": 379,
        "name": "EKSPANDIRANI  ječam sa cimetom 1/1",
        "price": 255,
        "unit": "KG"
    },
    {
        "id": 380,
        "name": "EKSPANDIRANI pirinač beli 2/1",
        "price": 203,
        "unit": "KG"
    },
    {
        "id": 381,
        "name": "EKSPANDIRANI pirinač mix 1/1",
        "price": 294,
        "unit": "KG"
    },
    {
        "id": 382,
        "name": "EPSON soli  600g",
        "price": 459,
        "unit": "KOM"
    },
    {
        "id": 383,
        "name": "EPSON soli gel 500ml",
        "price": 380,
        "unit": "KOM"
    },
    {
        "id": 384,
        "name": "ERITRITOL 200g 25/1",
        "price": 200,
        "unit": "KOM"
    },
    {
        "id": 385,
        "name": "EUROKREM kofa 2,5kg",
        "price": 1252,
        "unit": "KOM"
    },
    {
        "id": 386,
        "name": "EUROKREM tečni 50g 36/1",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 387,
        "name": "EXOTIK MIX  1/1",
        "price": 715,
        "unit": "KG"
    },
    {
        "id": 388,
        "name": "FEFERONA  4,25 limenka",
        "price": 607,
        "unit": "KOM"
    },
    {
        "id": 389,
        "name": "FEFERONI 610 gr Garić",
        "price": 166,
        "unit": "KOM"
    },
    {
        "id": 390,
        "name": "FETA bela punomasna 45 mm %5/1",
        "price": 450,
        "unit": "KG"
    },
    {
        "id": 391,
        "name": "FETA KOVILJSKA light  5/1",
        "price": 276,
        "unit": "KG"
    },
    {
        "id": 392,
        "name": "FILE vegeterijanski s paprikom 250 g",
        "price": 262,
        "unit": "KOM"
    },
    {
        "id": 393,
        "name": "FLENOGEL za vene 250ml Dev.",
        "price": 414,
        "unit": "KOM"
    },
    {
        "id": 394,
        "name": "FRUKTOZA 1/1",
        "price": 275,
        "unit": "KG"
    },
    {
        "id": 395,
        "name": "GALETE  lan i suncokret 100 g (žute)",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 396,
        "name": "GALETE  susam i so 100g  (narandžaste)",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 397,
        "name": "GALETE chia quinoa 100 gr (ljubičaste)",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 398,
        "name": "GALETE natural 100 g (zelene)",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 399,
        "name": "GALETE ovsene sa čilijem 150g 48/1",
        "price": 253,
        "unit": "KOM"
    },
    {
        "id": 400,
        "name": "GALETE ovsene sa golicom 150g 48/1",
        "price": 253,
        "unit": "KOM"
    },
    {
        "id": 401,
        "name": "GALETE ovsene sa kurkumom 150g 48/1",
        "price": 253,
        "unit": "KOM"
    },
    {
        "id": 402,
        "name": "GALETE ovsene sa paradajizom i origanom 150g 48/1",
        "price": 253,
        "unit": "KOM"
    },
    {
        "id": 403,
        "name": "GALETE ovseni sa belim lukom 150g 48/1",
        "price": 253,
        "unit": "KOM"
    },
    {
        "id": 404,
        "name": "GARCINIA kapsule 90/1",
        "price": 1380,
        "unit": "KOM"
    },
    {
        "id": 405,
        "name": "GAVEZ gel 250ml Dev.",
        "price": 368,
        "unit": "KOM"
    },
    {
        "id": 406,
        "name": "GEL BOJA bela 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 407,
        "name": "GEL BOJA crna 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 408,
        "name": "GEL BOJA crvena 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 409,
        "name": "GEL BOJA čokoladna 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 410,
        "name": "GEL BOJA ljubičasta 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 411,
        "name": "GEL BOJA majsko zelena 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 412,
        "name": "GEL BOJA modro plava 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 413,
        "name": "GEL BOJA narandzasta 25g 6/1",
        "price": 153,
        "unit": "KOM"
    },
    {
        "id": 414,
        "name": "GEL BOJA pink roza 25 g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 415,
        "name": "GEL BOJA plava 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 416,
        "name": "GEL BOJA roze 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 417,
        "name": "GEL BOJA žuta 25g 6/1",
        "price": 151,
        "unit": "KOM"
    },
    {
        "id": 418,
        "name": "GERŠLA oljušteni ječam rf.",
        "price": 87,
        "unit": "KG"
    },
    {
        "id": 419,
        "name": "GINKO BILOBA čaj 200g Beyond",
        "price": 362,
        "unit": "KOM"
    },
    {
        "id": 420,
        "name": "GLAZURA KARAMELA 500g 6/1",
        "price": 200,
        "unit": "KOM"
    },
    {
        "id": 421,
        "name": "GLAZURA pistaći 300 g",
        "price": 185,
        "unit": "KOM"
    },
    {
        "id": 422,
        "name": "GLINA u prahu DETOX 150g",
        "price": 610,
        "unit": "KOM"
    },
    {
        "id": 423,
        "name": "GOJI bobice 1/1",
        "price": 1275,
        "unit": "KG"
    },
    {
        "id": 424,
        "name": "GOLDI rf",
        "price": 485,
        "unit": "KG"
    },
    {
        "id": 425,
        "name": "GOLICA pečena 5/1",
        "price": 755,
        "unit": "KG"
    },
    {
        "id": 426,
        "name": "GOLICA seme bundeve sirovo 1/1",
        "price": 643,
        "unit": "KG"
    },
    {
        "id": 427,
        "name": "GO-ON GRANOLA brownie & cherry 300g 8/1",
        "price": 316,
        "unit": "KOM"
    },
    {
        "id": 428,
        "name": "GO-ON GRANOLA PROTEIN čokolada, orašasto 300g 8/1",
        "price": 316,
        "unit": "KOM"
    },
    {
        "id": 429,
        "name": "GO-ON PROTEIN BAR brusnica 50g 24/1",
        "price": 99,
        "unit": "KOM"
    },
    {
        "id": 430,
        "name": "GO-ON PROTEIN BAR cookie&caramel 50g 24/1",
        "price": 110,
        "unit": "KOM"
    },
    {
        "id": 431,
        "name": "GO-ON PROTEIN BAR crisp pistaći 45g 24/1",
        "price": 105,
        "unit": "KOM"
    },
    {
        "id": 432,
        "name": "GO-ON PROTEIN BAR kakao 50g 24/1",
        "price": 99,
        "unit": "KOM"
    },
    {
        "id": 433,
        "name": "GO-ON PROTEIN BAR vanila 50gr 24/1",
        "price": 99,
        "unit": "KOM"
    },
    {
        "id": 434,
        "name": "GOTU KOLA filter čaj 40g",
        "price": 322,
        "unit": "KOM"
    },
    {
        "id": 435,
        "name": "GRANOLA crveno voće 60 g Fun&fit 12/1",
        "price": 55,
        "unit": "KOM"
    },
    {
        "id": 436,
        "name": "GRANOLA čoko višnja 60 g Fun&fit 12/1",
        "price": 55,
        "unit": "KOM"
    },
    {
        "id": 437,
        "name": "GRAŠAK smrznuti 10/1",
        "price": 185,
        "unit": "KG"
    },
    {
        "id": 438,
        "name": "GREEK MIX -hrskavi grčki mix 250g 25/1",
        "price": 167,
        "unit": "KOM"
    },
    {
        "id": 439,
        "name": "GRIZ heljdin 250g Interpak",
        "price": 196,
        "unit": "KOM"
    },
    {
        "id": 440,
        "name": "GRIZ kukuruzni 1/1",
        "price": 70,
        "unit": "KG"
    },
    {
        "id": 441,
        "name": "GRIZ kukuruzni 4/1",
        "price": 65,
        "unit": "KG"
    },
    {
        "id": 442,
        "name": "GRIZ kukuruzni 500g 10/1",
        "price": 42,
        "unit": "KOM"
    },
    {
        "id": 443,
        "name": "GRIZ pirinčani Interpak 250 g 10/1",
        "price": 104,
        "unit": "KOM"
    },
    {
        "id": 444,
        "name": "GRIZ proseni 250 gr Interpak",
        "price": 96,
        "unit": "KOM"
    },
    {
        "id": 445,
        "name": "GRIZ pšenični 1/1",
        "price": 68,
        "unit": "KG"
    },
    {
        "id": 446,
        "name": "GRIZ pšenični 250g 20/1",
        "price": 33,
        "unit": "KOM"
    },
    {
        "id": 447,
        "name": "GRIZ pšenični 4/1",
        "price": 62,
        "unit": "KG"
    },
    {
        "id": 448,
        "name": "GRIZ pšenični 500g 10/1",
        "price": 52,
        "unit": "KOM"
    },
    {
        "id": 449,
        "name": "GRIZ speltin 250g Interpak",
        "price": 68,
        "unit": "KOM"
    },
    {
        "id": 450,
        "name": "GROŽĐE suvo 1/1",
        "price": 280,
        "unit": "KG"
    },
    {
        "id": 451,
        "name": "GROŽĐE suvo 100g 20/1",
        "price": 35,
        "unit": "KOM"
    },
    {
        "id": 452,
        "name": "GROŽĐE suvo 3/1",
        "price": 276,
        "unit": "KG"
    },
    {
        "id": 453,
        "name": "GROŽĐE svetlo 5/1",
        "price": 470,
        "unit": "KG"
    },
    {
        "id": 454,
        "name": "HELJDA proparena 5/1",
        "price": 245,
        "unit": "KG"
    },
    {
        "id": 455,
        "name": "HELJDA zrno proprženo 1/1",
        "price": 377,
        "unit": "KG"
    },
    {
        "id": 456,
        "name": "HELJDA zrno sirovo 1/1",
        "price": 290,
        "unit": "KG"
    },
    {
        "id": 457,
        "name": "HELJDA zrno sirovo 5/1",
        "price": 285,
        "unit": "KG"
    },
    {
        "id": 458,
        "name": "HERICIUM prah 30 g Lekovito",
        "price": 920,
        "unit": "KOM"
    },
    {
        "id": 459,
        "name": "HIMALAJSKI SHILAJIT kapsule 60/1",
        "price": 1491,
        "unit": "KOM"
    },
    {
        "id": 460,
        "name": "HLEB bez glutena Pan Blanco 250g 8/1",
        "price": 270,
        "unit": "KOM"
    },
    {
        "id": 461,
        "name": "HLEB bez glutena Pan Multigrano 250g 8/1",
        "price": 302,
        "unit": "KOM"
    },
    {
        "id": 462,
        "name": "HLEB bez glutena Pan Rustico 250g 8/1",
        "price": 302,
        "unit": "KOM"
    },
    {
        "id": 463,
        "name": "HUMUS namaz klasik 115 gr 12/1",
        "price": 105,
        "unit": "KOM"
    },
    {
        "id": 464,
        "name": "HUMUS namaz paprika 115 g 12/1",
        "price": 105,
        "unit": "KOM"
    },
    {
        "id": 465,
        "name": "HUMUS namaz paradajz 115 gr 12/1",
        "price": 105,
        "unit": "KOM"
    },
    {
        "id": 466,
        "name": "HUXOL tečni 300 ml",
        "price": 194,
        "unit": "KOM"
    },
    {
        "id": 467,
        "name": "HUXSOL stevia tablete 120 kom",
        "price": 230,
        "unit": "KOM"
    },
    {
        "id": 468,
        "name": "INDIJSKI orah pečeni 1/1",
        "price": 1110,
        "unit": "KG"
    },
    {
        "id": 469,
        "name": "INDIJSKI orah pečeni 3/1",
        "price": 1102,
        "unit": "KG"
    },
    {
        "id": 470,
        "name": "INDIJSKI orah sirov 1/1",
        "price": 1030,
        "unit": "KG"
    },
    {
        "id": 471,
        "name": "INDIJSKI orah sirovi 3/1",
        "price": 994,
        "unit": "KG"
    },
    {
        "id": 472,
        "name": "INKA folija 180 g",
        "price": 326,
        "unit": "KOM"
    },
    {
        "id": 473,
        "name": "JAGODA smrznuta rf",
        "price": 240,
        "unit": "KG"
    },
    {
        "id": 474,
        "name": "JAJA konzumna M 30/1,360/1",
        "price": 16.5,
        "unit": "KOM"
    },
    {
        "id": 475,
        "name": "JAJA konzumna XL 20/1,200/1",
        "price": 17.5,
        "unit": "KOM"
    },
    {
        "id": 476,
        "name": "JEZGRO koštice kajsije 1/1",
        "price": 873,
        "unit": "KG"
    },
    {
        "id": 477,
        "name": "JOYA NAPITAK badem 1l 10/1",
        "price": 255,
        "unit": "KOM"
    },
    {
        "id": 478,
        "name": "JOYA napitak kokos  1 l",
        "price": 250,
        "unit": "KOM"
    },
    {
        "id": 479,
        "name": "JOYA NAPITAK protein badem  1l",
        "price": 265,
        "unit": "KOM"
    },
    {
        "id": 480,
        "name": "JOYA SOJA bez šećera 1l",
        "price": 207,
        "unit": "KOM"
    },
    {
        "id": 481,
        "name": "JOYA SOJA vanila 1l",
        "price": 221,
        "unit": "KOM"
    },
    {
        "id": 482,
        "name": "KADAIF pečeni dry Tuska 1/1",
        "price": 748,
        "unit": "KG"
    },
    {
        "id": 483,
        "name": "KAFA black& easy sa šećerom 11g 30/1",
        "price": 27,
        "unit": "KOM"
    },
    {
        "id": 484,
        "name": "KAFA black&easy 8g Grand 30/1",
        "price": 27,
        "unit": "KOM"
    },
    {
        "id": 485,
        "name": "KAFA BONITO 500 g",
        "price": 889,
        "unit": "KOM"
    },
    {
        "id": 486,
        "name": "KAJSIJA suva 200 g 30/1",
        "price": 276,
        "unit": "KOM"
    },
    {
        "id": 487,
        "name": "KAJSIJA suva I klasa 5/1",
        "price": 863,
        "unit": "KG"
    },
    {
        "id": 488,
        "name": "KAKAO alkalizovani 20-22% 1/1",
        "price": 1650,
        "unit": "KG"
    },
    {
        "id": 489,
        "name": "KAKAO KREM TABLA 4,6kg Swisllion B9KT",
        "price": 757,
        "unit": "KG"
    },
    {
        "id": 490,
        "name": "KAKAO kuglice 3kg 150/1",
        "price": 447,
        "unit": "KG"
    },
    {
        "id": 491,
        "name": "KAKAO organic 100g",
        "price": 248,
        "unit": "KOM"
    },
    {
        "id": 492,
        "name": "KAKAO prah 1/1",
        "price": 750,
        "unit": "KG"
    },
    {
        "id": 493,
        "name": "KAKAO prah 100g Multifood 20/1",
        "price": 90,
        "unit": "KOM"
    },
    {
        "id": 494,
        "name": "KAKAO PUTER 200g 20/1",
        "price": 850,
        "unit": "KOM"
    },
    {
        "id": 495,
        "name": "KAKAO TABLA crna 2/1",
        "price": 368,
        "unit": "KG"
    },
    {
        "id": 496,
        "name": "KAKAO TABLA crna posna 2/1",
        "price": 368,
        "unit": "KG"
    },
    {
        "id": 497,
        "name": "KAKAO tamni 10-12% 1/1",
        "price": 1350,
        "unit": "KG"
    },
    {
        "id": 498,
        "name": "KAPI aronije 30 ml Dev",
        "price": 165,
        "unit": "KOM"
    },
    {
        "id": 499,
        "name": "KAPI ARONIJE 30ml",
        "price": 194,
        "unit": "KOM"
    },
    {
        "id": 500,
        "name": "KAPI articoke 30 ml Dev.",
        "price": 212,
        "unit": "KOM"
    },
    {
        "id": 501,
        "name": "KAPI ARTIČOKE 30ml",
        "price": 199,
        "unit": "KOM"
    },
    {
        "id": 502,
        "name": "KAPI BELA IMELA 30 ml",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 503,
        "name": "KAPI BELOG LUKA 30ml",
        "price": 180,
        "unit": "KOM"
    },
    {
        "id": 504,
        "name": "KAPI BioColon za nervozna creva 100ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 505,
        "name": "KAPI BioGast za gastririts i gorušicu 100ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 506,
        "name": "KAPI BioHemor za hemoroide 100ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 507,
        "name": "KAPI BioImunitet 100 ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 508,
        "name": "KAPI BioKapilar 100 ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 509,
        "name": "KAPI BioLaksativ za čišćenje creva 100ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 510,
        "name": "KAPI BioLiver  za holesterol i masnu jetru 100ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 511,
        "name": "KAPI BioMind za depresiju 100ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 512,
        "name": "KAPI BioProstata 100 ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 513,
        "name": "KAPI BioRelax za smirenje 100ml",
        "price": 994,
        "unit": "KOM"
    },
    {
        "id": 514,
        "name": "KAPI BOKVICE 30 ml",
        "price": 165,
        "unit": "KOM"
    },
    {
        "id": 515,
        "name": "KAPI BRONHIKAP DEVERRA 30 ml",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 516,
        "name": "KAPI brusnice 30ml",
        "price": 180,
        "unit": "KOM"
    },
    {
        "id": 517,
        "name": "KAPI CIRKULOKAP 30 ml",
        "price": 276,
        "unit": "KOM"
    },
    {
        "id": 518,
        "name": "KAPI CISTOKAP za ciste 30ml Dev.",
        "price": 295,
        "unit": "KOM"
    },
    {
        "id": 519,
        "name": "KAPI crvene deteline 30ml",
        "price": 278,
        "unit": "KOM"
    },
    {
        "id": 520,
        "name": "KAPI Depresine 30ml Dev",
        "price": 249,
        "unit": "KOM"
    },
    {
        "id": 521,
        "name": "KAPI DIJAVITIS za dijabetes 50ml",
        "price": 506,
        "unit": "KOM"
    },
    {
        "id": 522,
        "name": "KAPI ehinacea 30 ml Dev.",
        "price": 194,
        "unit": "KOM"
    },
    {
        "id": 523,
        "name": "KAPI EHINACEE sa C vitaminom 30ml",
        "price": 199,
        "unit": "KOM"
    },
    {
        "id": 524,
        "name": "KAPI FITO-CIRKULIN za cirkulaciju 30ml",
        "price": 216,
        "unit": "KOM"
    },
    {
        "id": 525,
        "name": "KAPI FITO-UROSEPT protiv urinaranih infekcija 30ml",
        "price": 216,
        "unit": "KOM"
    },
    {
        "id": 526,
        "name": "KAPI FUNGUS CONTROL 30ml",
        "price": 700,
        "unit": "KOM"
    },
    {
        "id": 527,
        "name": "KAPI GINKO 30ml",
        "price": 242,
        "unit": "KOM"
    },
    {
        "id": 528,
        "name": "KAPI gloga 30 ml Dev.",
        "price": 212,
        "unit": "KOM"
    },
    {
        "id": 529,
        "name": "KAPI GLOGA 30ml",
        "price": 182,
        "unit": "KOM"
    },
    {
        "id": 530,
        "name": "KAPI Gyneka za menstrual. 30ml  Dev.",
        "price": 249,
        "unit": "KOM"
    },
    {
        "id": 531,
        "name": "KAPI koprive 30 ml",
        "price": 199,
        "unit": "KOM"
    },
    {
        "id": 532,
        "name": "KAPI koprive 30 ml Dev.",
        "price": 212,
        "unit": "KOM"
    },
    {
        "id": 533,
        "name": "KAPI maslacka 30ml Dev.",
        "price": 258,
        "unit": "KOM"
    },
    {
        "id": 534,
        "name": "KAPI PROBAVINE 30 ml Dev.",
        "price": 277,
        "unit": "KOM"
    },
    {
        "id": 535,
        "name": "KAPI PROSTALKAP 30 ml Dev.",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 536,
        "name": "KAPI protiv gasova i nadimanja u stomaku 30 ml",
        "price": 199,
        "unit": "KOM"
    },
    {
        "id": 537,
        "name": "KAPI Relaxkap 30ml Dev.",
        "price": 294.4,
        "unit": "KOM"
    },
    {
        "id": 538,
        "name": "KAPI SED-SAN za umirenje 30ml",
        "price": 216,
        "unit": "KOM"
    },
    {
        "id": 539,
        "name": "KAPI Sremus 30 ml Dev.",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 540,
        "name": "KAPI SREMUš 100 ml",
        "price": 505,
        "unit": "KOM"
    },
    {
        "id": 541,
        "name": "KAPI UVA Deverra 30 ml",
        "price": 194,
        "unit": "KOM"
    },
    {
        "id": 542,
        "name": "KAPI valerijane 30 ml Dev.",
        "price": 240,
        "unit": "KOM"
    },
    {
        "id": 543,
        "name": "KAPI VALERIJANE 30ml",
        "price": 216,
        "unit": "KOM"
    },
    {
        "id": 544,
        "name": "KAPI Virka 30 ml Dev.",
        "price": 258,
        "unit": "KOM"
    },
    {
        "id": 545,
        "name": "KAPI za jačanje imuniteta 30ml",
        "price": 199,
        "unit": "KOM"
    },
    {
        "id": 546,
        "name": "KAPI za umirenje 30ml Dev.",
        "price": 221,
        "unit": "KOM"
    },
    {
        "id": 547,
        "name": "KAPSULE FLORIGANO 30/1 Probotanic",
        "price": 440,
        "unit": "KOM"
    },
    {
        "id": 548,
        "name": "KAPSULE TRI KURKUMIN 100/1 Terra",
        "price": 1281,
        "unit": "KOM"
    },
    {
        "id": 549,
        "name": "KAPSULE ulje crnog kumina 60/1 Probotanik",
        "price": 966,
        "unit": "KOM"
    },
    {
        "id": 550,
        "name": "KARANFILIĆ celi 500g",
        "price": 1330,
        "unit": "KOM"
    },
    {
        "id": 551,
        "name": "KARANFILIĆ mleveni 500g",
        "price": 1400,
        "unit": "KOM"
    },
    {
        "id": 552,
        "name": "KARFIOL smrznuti rf 12/1",
        "price": 220,
        "unit": "KG"
    },
    {
        "id": 553,
        "name": "KARI prah 1/1",
        "price": 645,
        "unit": "KG"
    },
    {
        "id": 554,
        "name": "KARI prah 500g",
        "price": 215,
        "unit": "KOM"
    },
    {
        "id": 555,
        "name": "KAŠA ovsena brusnica 60 g",
        "price": 54,
        "unit": "KOM"
    },
    {
        "id": 556,
        "name": "KAŠA ovsena čia i jagoda 60 g",
        "price": 54,
        "unit": "KOM"
    },
    {
        "id": 557,
        "name": "KAŠA ovsena čokolada belgijska 60 g",
        "price": 54,
        "unit": "KOM"
    },
    {
        "id": 558,
        "name": "KAŠA ovsena jagoda 60g Dr Brado 20/1",
        "price": 46,
        "unit": "KOM"
    },
    {
        "id": 559,
        "name": "KAŠA ovsena kokos i suvo grožđe 60 g",
        "price": 54,
        "unit": "KOM"
    },
    {
        "id": 560,
        "name": "KAŠA ovsena malina 60g",
        "price": 54,
        "unit": "KOM"
    },
    {
        "id": 561,
        "name": "KAŠA ovsena šljiva 60 gr",
        "price": 54,
        "unit": "KOM"
    },
    {
        "id": 562,
        "name": "KAŠA ovsena šumsko voće 60 g",
        "price": 54,
        "unit": "KOM"
    },
    {
        "id": 563,
        "name": "KAŠA ovsena šumsko voće 60g Dr Brado 20/1",
        "price": 46,
        "unit": "KOM"
    },
    {
        "id": 564,
        "name": "KAŠA ovsena visnja,čokolada 65g",
        "price": 60,
        "unit": "KOM"
    },
    {
        "id": 565,
        "name": "KEČAP blagi 1000g  8/1 Dijamant",
        "price": 190,
        "unit": "KOM"
    },
    {
        "id": 566,
        "name": "KEČAP blagi 5/1 Arleta",
        "price": 460,
        "unit": "KOM"
    },
    {
        "id": 567,
        "name": "KEKS A PETIT 3.5 kg 294/1",
        "price": 230,
        "unit": "KG"
    },
    {
        "id": 568,
        "name": "KEKS A PETIT 380g",
        "price": 78,
        "unit": "KOM"
    },
    {
        "id": 569,
        "name": "KEKS A PETIT 570g 8/1",
        "price": 147,
        "unit": "KOM"
    },
    {
        "id": 570,
        "name": "KEKS BEVITA 6/1 432/1",
        "price": 195,
        "unit": "KG"
    },
    {
        "id": 571,
        "name": "KEKS bevita 680 g 8/1",
        "price": 228,
        "unit": "KOM"
    },
    {
        "id": 572,
        "name": "KEKS BEVITA mlevena 2kg 6/1",
        "price": 230,
        "unit": "KG"
    },
    {
        "id": 573,
        "name": "KEKS ČOKO BISKVIT 3,5/1",
        "price": 935,
        "unit": "KG"
    },
    {
        "id": 574,
        "name": "KEKS eurodesert 3/1",
        "price": 820,
        "unit": "KG"
    },
    {
        "id": 575,
        "name": "KEKS FARAON crni kumin 2/1",
        "price": 625,
        "unit": "KG"
    },
    {
        "id": 576,
        "name": "KEKS FARAON orijent 2/1",
        "price": 625,
        "unit": "KG"
    },
    {
        "id": 577,
        "name": "KEKS GURMET golica 190g 12/1",
        "price": 130,
        "unit": "KOM"
    },
    {
        "id": 578,
        "name": "KEKS GURMET mix 180 g x 12 kom",
        "price": 101,
        "unit": "KOM"
    },
    {
        "id": 579,
        "name": "KEKS heljda štapić 2,5kg",
        "price": 470,
        "unit": "KG"
    },
    {
        "id": 580,
        "name": "KEKS hrono kerker 3/1",
        "price": 535,
        "unit": "KG"
    },
    {
        "id": 581,
        "name": "KEKS KREKER susam,lan, suncokret 3/1",
        "price": 518,
        "unit": "KG"
    },
    {
        "id": 582,
        "name": "KEKS MALINA 2/1",
        "price": 768,
        "unit": "KG"
    },
    {
        "id": 583,
        "name": "KEKS MEDENJAK narandža 3 kg",
        "price": 400,
        "unit": "KG"
    },
    {
        "id": 584,
        "name": "KEKS mleveni posni rf- Dunav",
        "price": 186,
        "unit": "KG"
    },
    {
        "id": 585,
        "name": "KEKS Munchmallow 210 g Family",
        "price": 176,
        "unit": "KOM"
    },
    {
        "id": 586,
        "name": "KEKS napolitanka 90g Swisllion",
        "price": 24,
        "unit": "KG"
    },
    {
        "id": 587,
        "name": "KEKS NUTRIBELA cimet 1 kg",
        "price": 616,
        "unit": "KG"
    },
    {
        "id": 588,
        "name": "KEKS NUTRIBELA narandža-đumbir 1 kg",
        "price": 616,
        "unit": "KG"
    },
    {
        "id": 589,
        "name": "KEKS NUTRIBELLA kokos 1 kg",
        "price": 616,
        "unit": "KG"
    },
    {
        "id": 590,
        "name": "KEKS NUTRIBELLA limun 1 kg",
        "price": 616,
        "unit": "KG"
    },
    {
        "id": 591,
        "name": "KEKS NUTRIBELLA sa belgijskom čokoladom 1kg",
        "price": 688,
        "unit": "KG"
    },
    {
        "id": 592,
        "name": "KEKS ORANGE biskvit 3/1",
        "price": 370,
        "unit": "KG"
    },
    {
        "id": 593,
        "name": "KEKS OVSENI kreker 2,5/1",
        "price": 395,
        "unit": "KG"
    },
    {
        "id": 594,
        "name": "KEKS OVSENI krispi badem  2/1",
        "price": 625,
        "unit": "KG"
    },
    {
        "id": 595,
        "name": "KEKS ovseni krispi lesnik stevia 2/1",
        "price": 620,
        "unit": "KG"
    },
    {
        "id": 596,
        "name": "KEKS PETIT BEURE 3,5/1",
        "price": 185,
        "unit": "KG"
    },
    {
        "id": 597,
        "name": "KEKS PIŠKOTE 210g Štark 18/1",
        "price": 145,
        "unit": "KOM"
    },
    {
        "id": 598,
        "name": "KEKS piškote 3/1",
        "price": 480,
        "unit": "KG"
    },
    {
        "id": 599,
        "name": "KEKS PLAZMA 150 gr 48/1",
        "price": 80,
        "unit": "KOM"
    },
    {
        "id": 600,
        "name": "KEKS PLAZMA 75 gr 48/1",
        "price": 45,
        "unit": "KOM"
    },
    {
        "id": 601,
        "name": "KEKS plazma mlevena 2/1",
        "price": 1340,
        "unit": "KOM"
    },
    {
        "id": 602,
        "name": "KEKS PRINCEZA lešnik 1,5 kg",
        "price": 470,
        "unit": "KG"
    },
    {
        "id": 603,
        "name": "KEKS sa kakao ljuspicama 4,5 kg",
        "price": 380,
        "unit": "KG"
    },
    {
        "id": 604,
        "name": "KEKS sa ukusom francuskog sladoleda 4/1",
        "price": 300,
        "unit": "KG"
    },
    {
        "id": 605,
        "name": "KEKS SENDVIC kakao punjenje  rf",
        "price": 335,
        "unit": "KG"
    },
    {
        "id": 606,
        "name": "KEKS STEVIA limun 2/1",
        "price": 690,
        "unit": "KG"
    },
    {
        "id": 607,
        "name": "KEKS STEVIA orange 2/1",
        "price": 768,
        "unit": "KG"
    },
    {
        "id": 608,
        "name": "KEKS STEVIA šumski mix 2/1",
        "price": 768,
        "unit": "KG"
    },
    {
        "id": 609,
        "name": "KEKS STEVIAN dark 1.5 kg",
        "price": 793,
        "unit": "KG"
    },
    {
        "id": 610,
        "name": "KEKS VAFEL malina 1/1",
        "price": 771,
        "unit": "KG"
    },
    {
        "id": 611,
        "name": "KEKS VANILICE 1,5",
        "price": 368,
        "unit": "KG"
    },
    {
        "id": 612,
        "name": "KEKS VIŠNJA 2/1",
        "price": 690,
        "unit": "KG"
    },
    {
        "id": 613,
        "name": "KESE natron  10*22",
        "price": 294,
        "unit": "KG"
    },
    {
        "id": 614,
        "name": "KESE natron 16x34",
        "price": 220,
        "unit": "KG"
    },
    {
        "id": 615,
        "name": "KESE natron 22x20",
        "price": 282,
        "unit": "KG"
    },
    {
        "id": 616,
        "name": "KESE NATRON za burgere 180x200",
        "price": 280,
        "unit": "KG"
    },
    {
        "id": 617,
        "name": "KIDY jagoda 30g 24/1",
        "price": 35,
        "unit": "KOM"
    },
    {
        "id": 618,
        "name": "KIDY mlečna 30g 24/1",
        "price": 35,
        "unit": "KOM"
    },
    {
        "id": 619,
        "name": "KIFLA XXL rezana 135g",
        "price": 55,
        "unit": "KOM"
    },
    {
        "id": 620,
        "name": "KIKIRIKI pečeni, blanširani, neslan 1/1",
        "price": 270,
        "unit": "KG"
    },
    {
        "id": 621,
        "name": "KIKIRIKI prženi, slani vakum 1/1",
        "price": 270,
        "unit": "KG"
    },
    {
        "id": 622,
        "name": "KIKIRIKI sirov blanširan 3/1",
        "price": 285,
        "unit": "KG"
    },
    {
        "id": 623,
        "name": "KIKIRIKI sirov opna 3/1",
        "price": 257,
        "unit": "KG"
    },
    {
        "id": 624,
        "name": "KIKIRIKI slani przeni 400g 30/1",
        "price": 160,
        "unit": "KOM"
    },
    {
        "id": 625,
        "name": "KIKIRIKI u karameli i susamu 1/1",
        "price": 495,
        "unit": "KG"
    },
    {
        "id": 626,
        "name": "KIKIRIKI u paprici pečeni 1/1",
        "price": 498,
        "unit": "KG"
    },
    {
        "id": 627,
        "name": "KIM mleveni 1/1",
        "price": 470,
        "unit": "KG"
    },
    {
        "id": 628,
        "name": "KIM zrno 1/1",
        "price": 573,
        "unit": "KG"
    },
    {
        "id": 629,
        "name": "KINOA bela 1/1",
        "price": 378,
        "unit": "KG"
    },
    {
        "id": 630,
        "name": "KINOA bela 5/1",
        "price": 373,
        "unit": "KG"
    },
    {
        "id": 631,
        "name": "KINOA CRNA seme 1/1",
        "price": 1750,
        "unit": "KG"
    },
    {
        "id": 632,
        "name": "KIT - KAT chunky 41,5g 36/1",
        "price": 63,
        "unit": "KOM"
    },
    {
        "id": 633,
        "name": "KLICE pšenične 200 g 10/1",
        "price": 41,
        "unit": "KOM"
    },
    {
        "id": 634,
        "name": "KLICE pšenične 5/1",
        "price": 132,
        "unit": "KG"
    },
    {
        "id": 635,
        "name": "KOCKE za probavu 5g 50/1",
        "price": 22,
        "unit": "KOM"
    },
    {
        "id": 636,
        "name": "KOKOS brašno 1/1",
        "price": 320,
        "unit": "KG"
    },
    {
        "id": 637,
        "name": "KOKOS brašno 100g 20/1",
        "price": 36,
        "unit": "KOM"
    },
    {
        "id": 638,
        "name": "KOKOS brašno 3/1",
        "price": 310,
        "unit": "KG"
    },
    {
        "id": 639,
        "name": "KOKOS brašno punomasno 1/1",
        "price": 660,
        "unit": "KG"
    },
    {
        "id": 640,
        "name": "KOKOS DESERT 30g 24/1",
        "price": 36,
        "unit": "KOM"
    },
    {
        "id": 641,
        "name": "KOKOS listići 1/1",
        "price": 1040,
        "unit": "KG"
    },
    {
        "id": 642,
        "name": "KOKOS u boji crveni 50g",
        "price": 62,
        "unit": "KOM"
    },
    {
        "id": 643,
        "name": "KOKOS u boji narandžasti 50g",
        "price": 52,
        "unit": "KOM"
    },
    {
        "id": 644,
        "name": "KOKOS u boji plavi 50g",
        "price": 52,
        "unit": "KOM"
    },
    {
        "id": 645,
        "name": "KOKOS u boji zeleni  50g",
        "price": 63,
        "unit": "KOM"
    },
    {
        "id": 646,
        "name": "KOKOS u boji žuti 50g",
        "price": 52,
        "unit": "KOM"
    },
    {
        "id": 647,
        "name": "KOLAČ KETO kokos 50g 24/1",
        "price": 112,
        "unit": "KOM"
    },
    {
        "id": 648,
        "name": "KOLAČ KETO sa kikiriki puterom 50g 24/1",
        "price": 112,
        "unit": "KOM"
    },
    {
        "id": 649,
        "name": "KOLAČ PROTEINSKI malina 25g 10/1",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 650,
        "name": "KOLAČ PROTEINSKI orange-pistaći 25g 10/1",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 651,
        "name": "KOMPOT višnja 700 g",
        "price": 280,
        "unit": "KOM"
    },
    {
        "id": 652,
        "name": "KONCENTRAT goveđe supe 1/1",
        "price": 360,
        "unit": "KG"
    },
    {
        "id": 653,
        "name": "KONCENTRAT kokošije supe 1/1",
        "price": 330,
        "unit": "KG"
    },
    {
        "id": 654,
        "name": "KONCENTRAT za posnu supu 1 kg",
        "price": 330,
        "unit": "KOM"
    },
    {
        "id": 655,
        "name": "KORE rozen 500g 24/1 Bradic",
        "price": 165,
        "unit": "KOM"
    },
    {
        "id": 656,
        "name": "KORE za pitu 500 g",
        "price": 115,
        "unit": "KOM"
    },
    {
        "id": 657,
        "name": "KORIJANDER mleveni 1/1",
        "price": 310,
        "unit": "KG"
    },
    {
        "id": 658,
        "name": "KORIJANDER zrno 1/1",
        "price": 275,
        "unit": "KG"
    },
    {
        "id": 659,
        "name": "KOVILJSKA kisela 2/1",
        "price": 173,
        "unit": "KG"
    },
    {
        "id": 660,
        "name": "KRASTAVAC 680g",
        "price": 153,
        "unit": "KOM"
    },
    {
        "id": 661,
        "name": "KRASTAVAC kornišon limenka 4,2 kg MF",
        "price": 535,
        "unit": "KOM"
    },
    {
        "id": 662,
        "name": "KREM 800 gr 6/1 Gold",
        "price": 260,
        "unit": "KOM"
    },
    {
        "id": 663,
        "name": "KREM BANANA 25g Štark 40/1",
        "price": 23,
        "unit": "KOM"
    },
    {
        "id": 664,
        "name": "KREM bananice 2/1",
        "price": 450,
        "unit": "KG"
    },
    {
        "id": 665,
        "name": "KREM biljni sa šećerom Decor up 1 L",
        "price": 265,
        "unit": "KOM"
    },
    {
        "id": 666,
        "name": "KREM NUGGI crni 6/1",
        "price": 1820,
        "unit": "KOM"
    },
    {
        "id": 667,
        "name": "KREM NUGI duo rf 6/1",
        "price": 1888,
        "unit": "KOM"
    },
    {
        "id": 668,
        "name": "KREM od pistaća 3 kg",
        "price": 2950,
        "unit": "KOM"
    },
    {
        "id": 669,
        "name": "KREM PISTACCHIO crunc 5/1",
        "price": 8915,
        "unit": "KOM"
    },
    {
        "id": 670,
        "name": "KREM posni biljni sa šećerom Monna Lisa 1l",
        "price": 290,
        "unit": "KOM"
    },
    {
        "id": 671,
        "name": "KREM tabla bela posna 2/1",
        "price": 368,
        "unit": "KG"
    },
    {
        "id": 672,
        "name": "KREM VANILA termostabilni 6/1",
        "price": 1450,
        "unit": "KOM"
    },
    {
        "id": 673,
        "name": "KREMA BIOBALZAM 50ml",
        "price": 1160,
        "unit": "KOM"
    },
    {
        "id": 674,
        "name": "KREMA BIOCALENDULA 50 ml",
        "price": 708,
        "unit": "KOM"
    },
    {
        "id": 675,
        "name": "KREMA BIODERMA 50ml",
        "price": 708,
        "unit": "KOM"
    },
    {
        "id": 676,
        "name": "KREMA BIOHEMOR  30 ml",
        "price": 580,
        "unit": "KOM"
    },
    {
        "id": 677,
        "name": "KREMA sweden biter 30 ml",
        "price": 456,
        "unit": "KOM"
    },
    {
        "id": 678,
        "name": "KRISTALI plavi 1kg",
        "price": 1025,
        "unit": "KG"
    },
    {
        "id": 679,
        "name": "KRISTALI rozi 1kg",
        "price": 1025,
        "unit": "KG"
    },
    {
        "id": 680,
        "name": "KRISTALI srebrni 1kg",
        "price": 1140,
        "unit": "KG"
    },
    {
        "id": 681,
        "name": "KRISTALI ukrasni plavi 15 gr",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 682,
        "name": "KRISTALI ukrasni rozi 15 gr",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 683,
        "name": "KRISTALI ukrasni srebrni 15 gr 15/1",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 684,
        "name": "KRISTALI ukrasni zeleni 15 gr",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 685,
        "name": "KRISTALI ukrasni zlatni 15g 15/1",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 686,
        "name": "KRISTALI ukrasni žuti 15 g",
        "price": 37,
        "unit": "KOM"
    },
    {
        "id": 687,
        "name": "KRISTALI zlatni 1kg",
        "price": 1140,
        "unit": "KG"
    },
    {
        "id": 688,
        "name": "KROMPIR kriška začinjena 12,5 kg",
        "price": 200,
        "unit": "KG"
    },
    {
        "id": 689,
        "name": "KROMPIR PIRE 2,5 kg",
        "price": 365,
        "unit": "KG"
    },
    {
        "id": 690,
        "name": "KROMPIR smrznuti kocka 10/1",
        "price": 135,
        "unit": "KG"
    },
    {
        "id": 691,
        "name": "KUGLICE ČOKO sa pirinčem jogurt 1 kg",
        "price": 1652,
        "unit": "KG"
    },
    {
        "id": 692,
        "name": "KUGLICE ČOKO sa pirinčem mlečne 1 kg",
        "price": 1652,
        "unit": "KG"
    },
    {
        "id": 693,
        "name": "KUGLICE DUBAI čokoladne 27g 10/1",
        "price": 52,
        "unit": "KOM"
    },
    {
        "id": 694,
        "name": "KUGLICE MIX I - lešnik 21/1",
        "price": 36,
        "unit": "KOM"
    },
    {
        "id": 695,
        "name": "KUGLICE MIX II- badem 21/1",
        "price": 40,
        "unit": "KOM"
    },
    {
        "id": 696,
        "name": "KUGLICE PROTEINSKE jagoda 30g 10/1",
        "price": 42,
        "unit": "KOM"
    },
    {
        "id": 697,
        "name": "KUGLICE PROTEINSKE malina 30g 10/1",
        "price": 48,
        "unit": "KOM"
    },
    {
        "id": 698,
        "name": "KUKURUZ kokičar 5/1",
        "price": 166,
        "unit": "KG"
    },
    {
        "id": 699,
        "name": "KUKURUZ kokičar 500g 10/1",
        "price": 85,
        "unit": "KOM"
    },
    {
        "id": 700,
        "name": "KUKURUZ smrznuti 10/1",
        "price": 184,
        "unit": "KG"
    },
    {
        "id": 701,
        "name": "KUKURUZ šećerac 340g konzerva Barba",
        "price": 95,
        "unit": "KOM"
    },
    {
        "id": 702,
        "name": "KUMIN mleveni 1/1",
        "price": 1320,
        "unit": "KG"
    },
    {
        "id": 703,
        "name": "KURKUMA prah 1/1",
        "price": 440,
        "unit": "KG"
    },
    {
        "id": 704,
        "name": "KUS KUS 500 gr 12/1 Divela",
        "price": 236,
        "unit": "KOM"
    },
    {
        "id": 705,
        "name": "KVASAC nutritivni 200 g",
        "price": 480,
        "unit": "KOM"
    },
    {
        "id": 706,
        "name": "KVASAC pivski 200 g Macr",
        "price": 424,
        "unit": "KOM"
    },
    {
        "id": 707,
        "name": "KVASAC suvi 500g",
        "price": 525,
        "unit": "KOM"
    },
    {
        "id": 708,
        "name": "KVIKERSI classic 200g 18/1",
        "price": 65,
        "unit": "KOM"
    },
    {
        "id": 709,
        "name": "LAN mleveni 100g  Multifood 20/1",
        "price": 30,
        "unit": "KOM"
    },
    {
        "id": 710,
        "name": "LAN seme 1/1",
        "price": 137,
        "unit": "KG"
    },
    {
        "id": 711,
        "name": "LAVLJA GRIVA kapsule 60/1",
        "price": 2100,
        "unit": "KOM"
    },
    {
        "id": 712,
        "name": "LEBLEBIJA 300g limenka Globus 12/1",
        "price": 110,
        "unit": "KOM"
    },
    {
        "id": 713,
        "name": "LEBLEBIJA sušena 1/1",
        "price": 355,
        "unit": "KG"
    },
    {
        "id": 714,
        "name": "LEBLEBIJA sušena 5/1",
        "price": 350,
        "unit": "KG"
    },
    {
        "id": 715,
        "name": "LEŠNIK jezgro pečeno 1/1",
        "price": 1900,
        "unit": "KG"
    },
    {
        "id": 716,
        "name": "LEŠNIK jezgro pečeno 3/1",
        "price": 1955,
        "unit": "KG"
    },
    {
        "id": 717,
        "name": "LEŠNIK jezgro pečeno 5/1",
        "price": 1900,
        "unit": "KG"
    },
    {
        "id": 718,
        "name": "LEŠNIK jezgro pečeno, krupan I klasa 1/1",
        "price": 2000,
        "unit": "KG"
    },
    {
        "id": 719,
        "name": "LEŠNIK jezgro sirovo 1/1",
        "price": 1800,
        "unit": "KG"
    },
    {
        "id": 720,
        "name": "LEŠNIK jezgro sirovo 5/1",
        "price": 1800,
        "unit": "KG"
    },
    {
        "id": 721,
        "name": "LEŠNIK pečeni 100g 25/1",
        "price": 200,
        "unit": "KOM"
    },
    {
        "id": 722,
        "name": "LEŠNIK sirov 100g 25/1",
        "price": 190,
        "unit": "KOM"
    },
    {
        "id": 723,
        "name": "LIMUN kora kandirana 1/1",
        "price": 528,
        "unit": "KG"
    },
    {
        "id": 724,
        "name": "LIMUNTUS 1/1",
        "price": 128,
        "unit": "KG"
    },
    {
        "id": 725,
        "name": "LIMUNTUS 10g 100/1",
        "price": 7,
        "unit": "KOM"
    },
    {
        "id": 726,
        "name": "LJUSPICE bronzane 1kg",
        "price": 1140,
        "unit": "KG"
    },
    {
        "id": 727,
        "name": "LJUSPICE čokoladne 1kg",
        "price": 611,
        "unit": "KG"
    },
    {
        "id": 728,
        "name": "LJUSPICE srebrne 1kg",
        "price": 1140,
        "unit": "KG"
    },
    {
        "id": 729,
        "name": "LJUSPICE zlatne 1kg",
        "price": 1140,
        "unit": "KG"
    },
    {
        "id": 730,
        "name": "LOVOR list 10g 50/1",
        "price": 12,
        "unit": "KOM"
    },
    {
        "id": 731,
        "name": "LOVOR list 500g",
        "price": 760,
        "unit": "KG"
    },
    {
        "id": 732,
        "name": "LUK BELI u granulama 1/1",
        "price": 670,
        "unit": "KG"
    },
    {
        "id": 733,
        "name": "LUK beli u prahu 1/1",
        "price": 480,
        "unit": "KG"
    },
    {
        "id": 734,
        "name": "LUK crni mleveni 1,5 kg",
        "price": 608,
        "unit": "KG"
    },
    {
        "id": 735,
        "name": "LUK crni smrznuti kockice rf",
        "price": 140,
        "unit": "KG"
    },
    {
        "id": 736,
        "name": "LUK sušeni bele boje 1/1",
        "price": 400,
        "unit": "KG"
    },
    {
        "id": 737,
        "name": "MACA kapsule 50/1",
        "price": 860,
        "unit": "KOM"
    },
    {
        "id": 738,
        "name": "MAČA organic 1/1",
        "price": 11500,
        "unit": "KG"
    },
    {
        "id": 739,
        "name": "MAČA organic 50g 25/1",
        "price": 405,
        "unit": "KOM"
    },
    {
        "id": 740,
        "name": "MAGNEZIJUM BISGlicinat 60 kom",
        "price": 1196,
        "unit": "KOM"
    },
    {
        "id": 741,
        "name": "MAGNEZIJUM C 20/1 kesice dr Viton",
        "price": 616,
        "unit": "KOM"
    },
    {
        "id": 742,
        "name": "MAGNEZIJUM hlorid gel 250 ml",
        "price": 411,
        "unit": "KOM"
    },
    {
        "id": 743,
        "name": "MAGNEZIJUM ulje sprej 200 ml",
        "price": 366,
        "unit": "KOM"
    },
    {
        "id": 744,
        "name": "MAJONEZ classic 3/1 Dijamant",
        "price": 1040,
        "unit": "KOM"
    },
    {
        "id": 745,
        "name": "MAJONEZ lajt 2,820 kg  Dijamant",
        "price": 630,
        "unit": "KOM"
    },
    {
        "id": 746,
        "name": "MAJORAN 1/1",
        "price": 378,
        "unit": "KG"
    },
    {
        "id": 747,
        "name": "MAK mleveni 200 g 30/1",
        "price": 98,
        "unit": "KOM"
    },
    {
        "id": 748,
        "name": "MAK mleveni -nadev 3/1",
        "price": 410,
        "unit": "KG"
    },
    {
        "id": 749,
        "name": "MAKARON bez glutena 400 g 12/1",
        "price": 240,
        "unit": "KOM"
    },
    {
        "id": 750,
        "name": "MALINA smrznuta",
        "price": 851,
        "unit": "KG"
    },
    {
        "id": 751,
        "name": "MAMA S biljni 2,5 kg",
        "price": 1200,
        "unit": "KOM"
    },
    {
        "id": 752,
        "name": "MANGO kandiran 1/1",
        "price": 914,
        "unit": "KG"
    },
    {
        "id": 753,
        "name": "MARGARIN Dobro jutro light 500 g 16/1 DIjamant",
        "price": 104,
        "unit": "KOM"
    },
    {
        "id": 754,
        "name": "MARGARIN Dobro jutro mlečni 500g Dijamant 16/1",
        "price": 161,
        "unit": "KOM"
    },
    {
        "id": 755,
        "name": "MARGARIN stoni 250 g Vital 40/1",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 756,
        "name": "MARMELADA jagoda 2,7 kg Inter",
        "price": 595,
        "unit": "KOM"
    },
    {
        "id": 757,
        "name": "MARMELADA kajsija 2.7 kg Interk.",
        "price": 690,
        "unit": "KOM"
    },
    {
        "id": 758,
        "name": "MARMELADA mešana  2.7 kg",
        "price": 505,
        "unit": "KOM"
    },
    {
        "id": 759,
        "name": "MARMELADA od šljiva 2.7 kg Inter",
        "price": 546,
        "unit": "KOM"
    },
    {
        "id": 760,
        "name": "MARMELADA šipak 2.7 kg Inter.",
        "price": 630,
        "unit": "KOM"
    },
    {
        "id": 761,
        "name": "MASLINE BK 2.5/1",
        "price": 1385,
        "unit": "KOM"
    },
    {
        "id": 762,
        "name": "MASLINE zelene BK 3Kg",
        "price": 1385,
        "unit": "KOM"
    },
    {
        "id": 763,
        "name": "MATIČNI MLEČ u medu 250g",
        "price": 458,
        "unit": "KOM"
    },
    {
        "id": 764,
        "name": "MED livadski 950 gr MR",
        "price": 720,
        "unit": "KOM"
    },
    {
        "id": 765,
        "name": "MEDIĆ 15 gr 200/1",
        "price": 10.5,
        "unit": "KOM"
    },
    {
        "id": 766,
        "name": "MEKINJE ovsene 250g 10/1",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 767,
        "name": "MEKINJE ovsene 400g 10/1",
        "price": 129,
        "unit": "KOM"
    },
    {
        "id": 768,
        "name": "MEKINJE ovsene 5/1",
        "price": 150,
        "unit": "KG"
    },
    {
        "id": 769,
        "name": "MEKINJE pšenične 250g 20/1",
        "price": 32,
        "unit": "KOM"
    },
    {
        "id": 770,
        "name": "MEKINJE pšenične 5/1",
        "price": 68,
        "unit": "KG"
    },
    {
        "id": 771,
        "name": "MEŠANA SALATA limenka 4,2kg",
        "price": 454,
        "unit": "KOM"
    },
    {
        "id": 772,
        "name": "MEŠANO POVRĆE 5/1",
        "price": 567,
        "unit": "KG"
    },
    {
        "id": 773,
        "name": "MILKA alpine milk 250g 14/1",
        "price": 352,
        "unit": "KOM"
    },
    {
        "id": 774,
        "name": "MILKA čokolada white 90 gr",
        "price": 123,
        "unit": "KOM"
    },
    {
        "id": 775,
        "name": "MILKA NOISETTE 100G",
        "price": 98,
        "unit": "KOM"
    },
    {
        "id": 776,
        "name": "MINI SNACK mix",
        "price": 460,
        "unit": "KG"
    },
    {
        "id": 777,
        "name": "MIROĐIJA suva 1/1",
        "price": 1030,
        "unit": "KG"
    },
    {
        "id": 778,
        "name": "MIX voćni smrznuto",
        "price": 460,
        "unit": "KG"
    },
    {
        "id": 779,
        "name": "MLEKO 2,8 % mm 1L čep 12/1",
        "price": 90,
        "unit": "KOM"
    },
    {
        "id": 780,
        "name": "MLEKO 2,8 mm 1l bez čepa 12/1",
        "price": 87,
        "unit": "KOM"
    },
    {
        "id": 781,
        "name": "MLEKO punomasno u prahu 1/1",
        "price": 690,
        "unit": "KG"
    },
    {
        "id": 782,
        "name": "MLEKO u prahu obrano 1/1",
        "price": 560,
        "unit": "KG"
    },
    {
        "id": 783,
        "name": "MORINGA kesice 18 g 15/1",
        "price": 450,
        "unit": "KOM"
    },
    {
        "id": 784,
        "name": "MORINGA prah 150g",
        "price": 700,
        "unit": "KOM"
    },
    {
        "id": 785,
        "name": "MRVICE čokoladne 1kg",
        "price": 665,
        "unit": "KG"
    },
    {
        "id": 786,
        "name": "MRVICE dekorativne 1kg",
        "price": 665,
        "unit": "KG"
    },
    {
        "id": 787,
        "name": "MUSKANT orah 10 g + rende",
        "price": 116,
        "unit": "KOM"
    },
    {
        "id": 788,
        "name": "MUSKATNI orah mleveni 500g",
        "price": 825,
        "unit": "KOM"
    },
    {
        "id": 789,
        "name": "MUSLI CLASSIC 500g 10/1",
        "price": 100,
        "unit": "KOM"
    },
    {
        "id": 790,
        "name": "MUSLI kranč Klasik",
        "price": 382,
        "unit": "KG"
    },
    {
        "id": 791,
        "name": "MUSLI sport rf",
        "price": 230,
        "unit": "KG"
    },
    {
        "id": 792,
        "name": "MUSLI TROPIC 500g 10/1",
        "price": 190,
        "unit": "KOM"
    },
    {
        "id": 793,
        "name": "MUSLI tropik family rf",
        "price": 301,
        "unit": "KG"
    },
    {
        "id": 794,
        "name": "MUSLI tropik rf",
        "price": 390,
        "unit": "KG"
    },
    {
        "id": 795,
        "name": "NAJLEPŠE ŽELJE čokolada mlečna 90g20/1",
        "price": 154,
        "unit": "KOM"
    },
    {
        "id": 796,
        "name": "NAPITAK bademov Avena 200 g",
        "price": 266,
        "unit": "KOM"
    },
    {
        "id": 797,
        "name": "NAPITAK kokosov Avena 200 g",
        "price": 246,
        "unit": "KOM"
    },
    {
        "id": 798,
        "name": "NAPITAK sojin 200g Avena",
        "price": 237,
        "unit": "KOM"
    },
    {
        "id": 799,
        "name": "NAUT sirovi 1/1",
        "price": 212,
        "unit": "KG"
    },
    {
        "id": 800,
        "name": "NAUT sirovi 5/1",
        "price": 202,
        "unit": "KG"
    },
    {
        "id": 801,
        "name": "NEERA sirup 0.5 l Beyond",
        "price": 2067,
        "unit": "KOM"
    },
    {
        "id": 802,
        "name": "NESCAFA 3u1 15,56 g 28/1",
        "price": 18,
        "unit": "KOM"
    },
    {
        "id": 803,
        "name": "NESCAFE 20 g 48/1",
        "price": 71,
        "unit": "KOM"
    },
    {
        "id": 804,
        "name": "NESCAFE 2g 100/1",
        "price": 12,
        "unit": "KOM"
    },
    {
        "id": 805,
        "name": "NESCAFE 2u1 8 g 28/1",
        "price": 20,
        "unit": "KOM"
    },
    {
        "id": 806,
        "name": "NESCAFE 3u1 strong 14 g 28/1",
        "price": 21,
        "unit": "KOM"
    },
    {
        "id": 807,
        "name": "NESCAFE creamy  3u1 15 g 28/1",
        "price": 31,
        "unit": "KOM"
    },
    {
        "id": 808,
        "name": "NESCAFE fappe 16 g 28/1",
        "price": 31,
        "unit": "KOM"
    },
    {
        "id": 809,
        "name": "NESQUIK 800 g",
        "price": 700,
        "unit": "KOM"
    },
    {
        "id": 810,
        "name": "NIGARI magnezijum hlorid 100 g",
        "price": 125,
        "unit": "KOM"
    },
    {
        "id": 811,
        "name": "NOBLICE 222g 12/1",
        "price": 85,
        "unit": "KOM"
    },
    {
        "id": 812,
        "name": "NONI filter čaj 75g",
        "price": 276,
        "unit": "KOM"
    },
    {
        "id": 813,
        "name": "NOVILAT 29 p mleko u prahu",
        "price": 480,
        "unit": "KG"
    },
    {
        "id": 814,
        "name": "NOVILAT mleko u prahu 1/1",
        "price": 490,
        "unit": "KG"
    },
    {
        "id": 815,
        "name": "NUDLE pšenične 300 gr",
        "price": 235,
        "unit": "KOM"
    },
    {
        "id": 816,
        "name": "NUTELA 750 g 6/1",
        "price": 600,
        "unit": "KOM"
    },
    {
        "id": 817,
        "name": "OBLANDA velika 1/20",
        "price": 62,
        "unit": "KOM"
    },
    {
        "id": 818,
        "name": "OMCAFA 2in1 Soya 12gr 24/1",
        "price": 26,
        "unit": "KOM"
    },
    {
        "id": 819,
        "name": "OMCAFA 3in1 soya 18 g 24/1",
        "price": 28,
        "unit": "KOM"
    },
    {
        "id": 820,
        "name": "OMEGA 3+VIT E 60/1  Dr Viton",
        "price": 955,
        "unit": "KOM"
    },
    {
        "id": 821,
        "name": "ORAH jezgro 1/1",
        "price": 848,
        "unit": "KG"
    },
    {
        "id": 822,
        "name": "ORAH jezgro 5/1",
        "price": 820,
        "unit": "KG"
    },
    {
        "id": 823,
        "name": "ORAH mleveni- nadev  2/1 rf",
        "price": 428,
        "unit": "KG"
    },
    {
        "id": 824,
        "name": "ORAH PEKAN  1/1",
        "price": 2415,
        "unit": "KG"
    },
    {
        "id": 825,
        "name": "ORAH PEKAN 100g",
        "price": 240,
        "unit": "KOM"
    },
    {
        "id": 826,
        "name": "ORBIT ŽVAKE eukaliptus 14g 30/1",
        "price": 48,
        "unit": "KOM"
    },
    {
        "id": 827,
        "name": "ORBIT žvake SPERMINT 14G 30/1",
        "price": 48,
        "unit": "KOM"
    },
    {
        "id": 828,
        "name": "ORBIT žvake winterfrost 14g 30/1",
        "price": 48,
        "unit": "KOM"
    },
    {
        "id": 829,
        "name": "ORIGANO 1/1",
        "price": 780,
        "unit": "KG"
    },
    {
        "id": 830,
        "name": "ORIGANO sept oralni sprej 30ml Probotanic",
        "price": 412,
        "unit": "KOM"
    },
    {
        "id": 831,
        "name": "OVAS neoljušten 5/1",
        "price": 84,
        "unit": "KG"
    },
    {
        "id": 832,
        "name": "OVAS oljušten 5/1",
        "price": 121,
        "unit": "KG"
    },
    {
        "id": 833,
        "name": "PAHULJICE ječmene 5/1",
        "price": 98,
        "unit": "KG"
    },
    {
        "id": 834,
        "name": "PAHULJICE od heljde 300 g",
        "price": 262,
        "unit": "KOM"
    },
    {
        "id": 835,
        "name": "PAHULJICE od prosa 300g 20/1",
        "price": 188,
        "unit": "KOM"
    },
    {
        "id": 836,
        "name": "PAHULJICE ovsene 250g 20/1",
        "price": 30,
        "unit": "KOM"
    },
    {
        "id": 837,
        "name": "PAHULJICE ovsene 5/1",
        "price": 88,
        "unit": "KG"
    },
    {
        "id": 838,
        "name": "PAHULJICE ovsene bez glutena 500g 10/1",
        "price": 250,
        "unit": "KOM"
    },
    {
        "id": 839,
        "name": "PAHULJICE pšenične 5/1",
        "price": 98,
        "unit": "KG"
    },
    {
        "id": 840,
        "name": "PAHULJICE ražene 5/1",
        "price": 107,
        "unit": "KG"
    },
    {
        "id": 841,
        "name": "PALENTA instant 60 g",
        "price": 52,
        "unit": "KOM"
    },
    {
        "id": 842,
        "name": "PALENTA kukuruzna 1/1",
        "price": 79,
        "unit": "KG"
    },
    {
        "id": 843,
        "name": "PALENTA kukuruzna 4/1",
        "price": 60,
        "unit": "KG"
    },
    {
        "id": 844,
        "name": "PALENTA kukuruzna 500g 10/1",
        "price": 50,
        "unit": "KOM"
    },
    {
        "id": 845,
        "name": "PALMLAT zamena za mleko u prahu 1/1",
        "price": 321,
        "unit": "KG"
    },
    {
        "id": 846,
        "name": "PAPAJA kandirana 1/1",
        "price": 792,
        "unit": "KG"
    },
    {
        "id": 847,
        "name": "PAPAJA kandirana mix 1/1",
        "price": 700,
        "unit": "KG"
    },
    {
        "id": 848,
        "name": "PAPAJA prah 300 g",
        "price": 817,
        "unit": "KOM"
    },
    {
        "id": 849,
        "name": "PAPRIKA fileti 690gr 6/1",
        "price": 180,
        "unit": "KOM"
    },
    {
        "id": 850,
        "name": "PAPRIKA FILETI konzerva 4,2kg",
        "price": 915,
        "unit": "KOM"
    },
    {
        "id": 851,
        "name": "PAPRIKA ljuta mlevena 1/1 SD 6/1",
        "price": 1236,
        "unit": "KG"
    },
    {
        "id": 852,
        "name": "PAPRIKA ljuta mlevena 1kg 6/1",
        "price": 978,
        "unit": "KG"
    },
    {
        "id": 853,
        "name": "PAPRIKA ljuta tucana 1 kg 6/1",
        "price": 978,
        "unit": "KG"
    },
    {
        "id": 854,
        "name": "PAPRIKA ljuta tucana 1/1",
        "price": 750,
        "unit": "KG"
    },
    {
        "id": 855,
        "name": "PAPRIKA ljuta tucana 1/1 SD 6/1",
        "price": 1236,
        "unit": "KG"
    },
    {
        "id": 856,
        "name": "PAPRIKA ljuta tucana 25/1",
        "price": 725,
        "unit": "KG"
    },
    {
        "id": 857,
        "name": "PAPRIKA pečena smrznuta rf 9/1",
        "price": 390,
        "unit": "KG"
    },
    {
        "id": 858,
        "name": "PAPRIKA slatka mlevena 1 kg 6/1",
        "price": 978,
        "unit": "KG"
    },
    {
        "id": 859,
        "name": "PAPRIKA slatka mlevena 1/1",
        "price": 750,
        "unit": "KG"
    },
    {
        "id": 860,
        "name": "PAPRIKA slatka mlevena 1/1 SD 6/1",
        "price": 1236,
        "unit": "KG"
    },
    {
        "id": 861,
        "name": "PAPRIKA smrznuta crvena rezanac 10/1",
        "price": 207,
        "unit": "KG"
    },
    {
        "id": 862,
        "name": "PARADAJZ PELAT 2550g 6/1 MF",
        "price": 375,
        "unit": "KOM"
    },
    {
        "id": 863,
        "name": "PARADAJZ PIRE 5/1",
        "price": 863,
        "unit": "KOM"
    },
    {
        "id": 864,
        "name": "PARADAJZ sušeni - štapići u ulju 1,5/1",
        "price": 1480,
        "unit": "KG"
    },
    {
        "id": 865,
        "name": "PARIZER vegeterijanski 150 g",
        "price": 132,
        "unit": "KOM"
    },
    {
        "id": 866,
        "name": "PASTRMKA dimnjena 5/1",
        "price": 2177,
        "unit": "KG"
    },
    {
        "id": 867,
        "name": "PASULJ beli pasterizovan 580 ml",
        "price": 150,
        "unit": "KOM"
    },
    {
        "id": 868,
        "name": "PASULJ CRVENI 285g Bevetti 6/1",
        "price": 100,
        "unit": "KOM"
    },
    {
        "id": 869,
        "name": "PASULJ gradištanac 1/1",
        "price": 240,
        "unit": "KG"
    },
    {
        "id": 870,
        "name": "PASULJ gradištanac 5/1",
        "price": 230,
        "unit": "KG"
    },
    {
        "id": 871,
        "name": "PASULJ pinto šareni 5/1",
        "price": 285,
        "unit": "KG"
    },
    {
        "id": 872,
        "name": "PASULJ posni 300g Compass 6/1",
        "price": 90,
        "unit": "KOM"
    },
    {
        "id": 873,
        "name": "PASULJ tetovac 1/1",
        "price": 355,
        "unit": "KG"
    },
    {
        "id": 874,
        "name": "PASULJ tetovac 5/1",
        "price": 335,
        "unit": "KG"
    },
    {
        "id": 875,
        "name": "PASULJ trešnjevac 1/1",
        "price": 285,
        "unit": "KG"
    },
    {
        "id": 876,
        "name": "PAŠTETA jetrena 75 g Carnex 14/1",
        "price": 61,
        "unit": "KOM"
    },
    {
        "id": 877,
        "name": "PAŠTETA pikant 150 g",
        "price": 132,
        "unit": "KOM"
    },
    {
        "id": 878,
        "name": "PAŠTETA specijal sa povrćem 150 g",
        "price": 126,
        "unit": "KOM"
    },
    {
        "id": 879,
        "name": "PAŠTETA Suncokret 150 g",
        "price": 141,
        "unit": "KOM"
    },
    {
        "id": 880,
        "name": "PAŠTETA vegeterijanska 150 g",
        "price": 126,
        "unit": "KOM"
    },
    {
        "id": 881,
        "name": "PAVLAKA Creme Patisserie 1l Meggle 12/1",
        "price": 425,
        "unit": "KOM"
    },
    {
        "id": 882,
        "name": "PAVLAKA slatka 1l 10/1",
        "price": 320,
        "unit": "KOM"
    },
    {
        "id": 883,
        "name": "PAVLAKA za kuvanje 1l 12/1",
        "price": 198,
        "unit": "KOM"
    },
    {
        "id": 884,
        "name": "PAVLAKA za kuvanje biljna 500 ml 20/1",
        "price": 230,
        "unit": "KOM"
    },
    {
        "id": 885,
        "name": "PERLE bele  13mm 1 kg",
        "price": 1785,
        "unit": "KG"
    },
    {
        "id": 886,
        "name": "PERLE bele 5mm 15g 18/1",
        "price": 68,
        "unit": "KOM"
    },
    {
        "id": 887,
        "name": "PERLE bele ukrasne 1 kg",
        "price": 1780.2,
        "unit": "KG"
    },
    {
        "id": 888,
        "name": "PERLE biserne 1 kg",
        "price": 1785,
        "unit": "KOM"
    },
    {
        "id": 889,
        "name": "PERLE biserne 5mm 15 gr",
        "price": 67,
        "unit": "KOM"
    },
    {
        "id": 890,
        "name": "PERLE plave 5mm 15g 18/1",
        "price": 67,
        "unit": "KOM"
    },
    {
        "id": 891,
        "name": "PERLE plave 5mm 1kg",
        "price": 1785,
        "unit": "KG"
    },
    {
        "id": 892,
        "name": "PERLE roze 5mm 1 kg",
        "price": 1785,
        "unit": "KG"
    },
    {
        "id": 893,
        "name": "PERLE roze 5mm 15g 18/1",
        "price": 67,
        "unit": "KOM"
    },
    {
        "id": 894,
        "name": "PERLE srebrne 13 mm 40 g",
        "price": 116,
        "unit": "KOM"
    },
    {
        "id": 895,
        "name": "PERLE srebrne 4 mm 1kg",
        "price": 2174,
        "unit": "KG"
    },
    {
        "id": 896,
        "name": "PERLE srebrne 4mm 15g 24/1",
        "price": 73,
        "unit": "KOM"
    },
    {
        "id": 897,
        "name": "PERLE srebrne 6mm 1kg",
        "price": 2175,
        "unit": "KOM"
    },
    {
        "id": 898,
        "name": "PERLE srebrne 6mm 20 gr",
        "price": 73,
        "unit": "KOM"
    },
    {
        "id": 899,
        "name": "PERLE zlatne 2mm 15 gr",
        "price": 68,
        "unit": "KOM"
    },
    {
        "id": 900,
        "name": "PERLE zlatne 4mm 1 kg",
        "price": 2000,
        "unit": "KG"
    },
    {
        "id": 901,
        "name": "PERLE zlatne 4mm 13g 24/1",
        "price": 73,
        "unit": "KOM"
    },
    {
        "id": 902,
        "name": "PERLICE bele 1kg - sitne",
        "price": 650,
        "unit": "KG"
    },
    {
        "id": 903,
        "name": "PERLICE crvene 1 kg",
        "price": 652,
        "unit": "KG"
    },
    {
        "id": 904,
        "name": "PERLICE ljubičaste 1 kg",
        "price": 652,
        "unit": "KG"
    },
    {
        "id": 905,
        "name": "PERLICE miks 1kg",
        "price": 665,
        "unit": "KG"
    },
    {
        "id": 906,
        "name": "PERLICE narandzaste 1 kg",
        "price": 600,
        "unit": "KG"
    },
    {
        "id": 907,
        "name": "PERLICE plave 1 kg - sitne",
        "price": 652,
        "unit": "KG"
    },
    {
        "id": 908,
        "name": "PERLICE roze 1 kg - sitne",
        "price": 652,
        "unit": "KG"
    },
    {
        "id": 909,
        "name": "PERLICE zelene - sitne 1 kg",
        "price": 652,
        "unit": "KG"
    },
    {
        "id": 910,
        "name": "PERLICE žute -sitne 1 kg",
        "price": 652,
        "unit": "KG"
    },
    {
        "id": 911,
        "name": "PERŠUN list sušeni 1/1",
        "price": 503,
        "unit": "KG"
    },
    {
        "id": 912,
        "name": "PIMENT - najkvirc rf",
        "price": 2324,
        "unit": "KG"
    },
    {
        "id": 913,
        "name": "PIRINAČ Arborio",
        "price": 538,
        "unit": "KG"
    },
    {
        "id": 914,
        "name": "PIRINAČ basmati 1/1",
        "price": 182,
        "unit": "KG"
    },
    {
        "id": 915,
        "name": "PIRINAČ CRNI organic 1/1",
        "price": 1220,
        "unit": "KG"
    },
    {
        "id": 916,
        "name": "PIRINAČ crveni 1/1",
        "price": 885,
        "unit": "KG"
    },
    {
        "id": 917,
        "name": "PIRINAČ dugo zrno 1/1 Multifood 10/1",
        "price": 120,
        "unit": "KOM"
    },
    {
        "id": 918,
        "name": "PIRINAČ dugo zrno 5/1",
        "price": 110,
        "unit": "KG"
    },
    {
        "id": 919,
        "name": "PIRINAČ dugo zrno 500g 10/1",
        "price": 60,
        "unit": "KOM"
    },
    {
        "id": 920,
        "name": "PIRINAČ integralni 1/1",
        "price": 166,
        "unit": "KG"
    },
    {
        "id": 921,
        "name": "PIRINAČ integralni 5/1",
        "price": 161,
        "unit": "KG"
    },
    {
        "id": 922,
        "name": "PIRINAČ integralni 500g",
        "price": 78,
        "unit": "KOM"
    },
    {
        "id": 923,
        "name": "PIRINAČ okruglo zrno 5/1",
        "price": 150,
        "unit": "KG"
    },
    {
        "id": 924,
        "name": "PIRINAČ vitaminiziran 5/1",
        "price": 178,
        "unit": "KG"
    },
    {
        "id": 925,
        "name": "PISALJKA bela tuba 15 gr",
        "price": 78,
        "unit": "KOM"
    },
    {
        "id": 926,
        "name": "PISALJKA crna tuba15 g",
        "price": 77,
        "unit": "KOM"
    },
    {
        "id": 927,
        "name": "PISALJKA crvena tuba 15g",
        "price": 77,
        "unit": "KOM"
    },
    {
        "id": 928,
        "name": "PISALJKA plava tuba 15g",
        "price": 77,
        "unit": "KOM"
    },
    {
        "id": 929,
        "name": "PISALJKA roza tuba 15g",
        "price": 78,
        "unit": "KOM"
    },
    {
        "id": 930,
        "name": "PISALJKA zelena tuba 15g",
        "price": 78,
        "unit": "KOM"
    },
    {
        "id": 931,
        "name": "PISTAĆI pečeni,slani 1/1",
        "price": 1495,
        "unit": "KG"
    },
    {
        "id": 932,
        "name": "PISTAĆI sirovi, očišćeni 1/1",
        "price": 3460,
        "unit": "KG"
    },
    {
        "id": 933,
        "name": "PLOČICE ovsene 2/1 Integral posno",
        "price": 475,
        "unit": "KG"
    },
    {
        "id": 934,
        "name": "POMELO kandiran 1/1",
        "price": 758,
        "unit": "KG"
    },
    {
        "id": 935,
        "name": "POMFRIT smrznut 9x9 12,5/1",
        "price": 172,
        "unit": "KG"
    },
    {
        "id": 936,
        "name": "POMORANDŽA kora,kandirana 1/1",
        "price": 528,
        "unit": "KG"
    },
    {
        "id": 937,
        "name": "POVRĆE ZA ČORBU smrznuto 10/1",
        "price": 161,
        "unit": "KG"
    },
    {
        "id": 938,
        "name": "PRAŠAK za pecivo 1/1",
        "price": 156,
        "unit": "KG"
    },
    {
        "id": 939,
        "name": "PREZLA 250g 20/1",
        "price": 35,
        "unit": "KOM"
    },
    {
        "id": 940,
        "name": "PREZLA 3/1",
        "price": 120,
        "unit": "KG"
    },
    {
        "id": 941,
        "name": "PREZLA 500g 10/1",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 942,
        "name": "PREZLA bez glutena 300g 20/1 Aleks.",
        "price": 175,
        "unit": "KOM"
    },
    {
        "id": 943,
        "name": "PROPOLIS 10% Dev 30ml",
        "price": 249,
        "unit": "KOM"
    },
    {
        "id": 944,
        "name": "PROPOLIS crecolino za decu 30ml",
        "price": 258,
        "unit": "KOM"
    },
    {
        "id": 945,
        "name": "PROPOLIS KAPI 20 ml",
        "price": 220,
        "unit": "KOM"
    },
    {
        "id": 946,
        "name": "PROPOLIS kapi 25% 20ml",
        "price": 190,
        "unit": "KOM"
    },
    {
        "id": 947,
        "name": "PROPOLIS kapi 25%-20 ml",
        "price": 302,
        "unit": "KOM"
    },
    {
        "id": 948,
        "name": "PROPOLIS kapi sa C vitaminom 20ml",
        "price": 216,
        "unit": "KOM"
    },
    {
        "id": 949,
        "name": "PROPOLIS kapi za decu 20 ml",
        "price": 240,
        "unit": "KOM"
    },
    {
        "id": 950,
        "name": "PROPOLIS M kapi sa mlečom 20ml",
        "price": 190,
        "unit": "KOM"
    },
    {
        "id": 951,
        "name": "PROPOLIS sa bokvicom 20 ml",
        "price": 220,
        "unit": "KOM"
    },
    {
        "id": 952,
        "name": "PROPOLIS sa ehinaceom 20 ml",
        "price": 220,
        "unit": "KOM"
    },
    {
        "id": 953,
        "name": "PROPOLIS sa eukaliptusom i žalfijom 20ml",
        "price": 220,
        "unit": "KOM"
    },
    {
        "id": 954,
        "name": "PROPOLIS sprej za odrase 20 ml",
        "price": 180,
        "unit": "KOM"
    },
    {
        "id": 955,
        "name": "PROPOLIS u medu 250g",
        "price": 414,
        "unit": "KOM"
    },
    {
        "id": 956,
        "name": "PROSO oljušteno 1/1",
        "price": 95,
        "unit": "KG"
    },
    {
        "id": 957,
        "name": "PROSO oljušteno 5/1",
        "price": 89,
        "unit": "KG"
    },
    {
        "id": 958,
        "name": "PROYA MIX bezglutenska smeša 500g 14/1",
        "price": 156,
        "unit": "KOM"
    },
    {
        "id": 959,
        "name": "PSILIJUM ljuspice organic 50g 25/1",
        "price": 190,
        "unit": "KOM"
    },
    {
        "id": 960,
        "name": "PSILIJUM organic 300g 10/1",
        "price": 1200,
        "unit": "KOM"
    },
    {
        "id": 961,
        "name": "PŠENICA belija 1/1",
        "price": 80,
        "unit": "KG"
    },
    {
        "id": 962,
        "name": "PŠENICA belija 5/1",
        "price": 80,
        "unit": "KG"
    },
    {
        "id": 963,
        "name": "PŠENICA belija 500g 10/1",
        "price": 38,
        "unit": "KOM"
    },
    {
        "id": 964,
        "name": "PUDING čokolada 1 kg Joker",
        "price": 150,
        "unit": "KG"
    },
    {
        "id": 965,
        "name": "PUDING od tapioke čokolada 60g 10/1",
        "price": 94,
        "unit": "KOM"
    },
    {
        "id": 966,
        "name": "PUDING od tapioke vanila 60g 10/1",
        "price": 94,
        "unit": "KOM"
    },
    {
        "id": 967,
        "name": "PUDING vanila 1 kg Joker",
        "price": 131,
        "unit": "KG"
    },
    {
        "id": 968,
        "name": "PUTER BUNDEVA 170g Granum 6/1",
        "price": 353,
        "unit": "KOM"
    },
    {
        "id": 969,
        "name": "PUTER kikiriki 1/1",
        "price": 562,
        "unit": "KOM"
    },
    {
        "id": 970,
        "name": "PUTER kikiriki 170g Multifood 6/1",
        "price": 146,
        "unit": "KOM"
    },
    {
        "id": 971,
        "name": "PUTER kikiriki TG 500 g 4/1",
        "price": 431,
        "unit": "KOM"
    },
    {
        "id": 972,
        "name": "PUTER LEŠNIKA 170 G",
        "price": 540,
        "unit": "KOM"
    },
    {
        "id": 973,
        "name": "PUTER od pistaća 1 kg",
        "price": 3620,
        "unit": "KOM"
    },
    {
        "id": 974,
        "name": "PUTER OD PISTAĆA 170g 6/1",
        "price": 670,
        "unit": "KOM"
    },
    {
        "id": 975,
        "name": "PUTER susamov taan 370 gr 16/1",
        "price": 333,
        "unit": "KOM"
    },
    {
        "id": 976,
        "name": "PUTER susamov Taan 500 g  16/1",
        "price": 430,
        "unit": "KOM"
    },
    {
        "id": 977,
        "name": "RATLUK JAGODA 3/1",
        "price": 250,
        "unit": "KG"
    },
    {
        "id": 978,
        "name": "RATLUK NARANDŽA 3/1",
        "price": 254,
        "unit": "KG"
    },
    {
        "id": 979,
        "name": "RATLUK ORAH 3/1",
        "price": 260,
        "unit": "KG"
    },
    {
        "id": 980,
        "name": "RATLUK RUŽA 3/1",
        "price": 254,
        "unit": "KG"
    },
    {
        "id": 981,
        "name": "RATLUK VANILA 3/1",
        "price": 210,
        "unit": "KG"
    },
    {
        "id": 982,
        "name": "RAŽ zrno polirano",
        "price": 72,
        "unit": "KG"
    },
    {
        "id": 983,
        "name": "REISHI broken spore prah 30 g Lekovito",
        "price": 1656,
        "unit": "KOM"
    },
    {
        "id": 984,
        "name": "REISHI gljiva tablete 60/1",
        "price": 2070,
        "unit": "KOM"
    },
    {
        "id": 985,
        "name": "REISHI kapsule 50/1",
        "price": 780,
        "unit": "KOM"
    },
    {
        "id": 986,
        "name": "REISHI susene 50 g kutija",
        "price": 460,
        "unit": "KOM"
    },
    {
        "id": 987,
        "name": "REN 350 g 20/1",
        "price": 170,
        "unit": "KOM"
    },
    {
        "id": 988,
        "name": "REUMO SALVE krema 250ml",
        "price": 736,
        "unit": "KOM"
    },
    {
        "id": 989,
        "name": "REZANAC heljda 200 g",
        "price": 80,
        "unit": "KOM"
    },
    {
        "id": 990,
        "name": "REZANAC integralni 200 g",
        "price": 73,
        "unit": "KOM"
    },
    {
        "id": 991,
        "name": "REZANAC spelta 200 g",
        "price": 56,
        "unit": "KOM"
    },
    {
        "id": 992,
        "name": "RIBLJE ULJE JEKOSIN 100ML",
        "price": 410,
        "unit": "KOM"
    },
    {
        "id": 993,
        "name": "ROGAČ mleveni 1/1",
        "price": 200,
        "unit": "KG"
    },
    {
        "id": 994,
        "name": "RUSKA SALATA smrznuta 10/1",
        "price": 145,
        "unit": "KG"
    },
    {
        "id": 995,
        "name": "RUŽA 3/1",
        "price": 133,
        "unit": "KOM"
    },
    {
        "id": 996,
        "name": "RUŽA 5/1",
        "price": 133,
        "unit": "KOM"
    },
    {
        "id": 997,
        "name": "RUŽA pupoljak 7/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 998,
        "name": "SAPUN MORINGA S NIMOM 100 g",
        "price": 253,
        "unit": "KOM"
    },
    {
        "id": 999,
        "name": "SAPUN od kozijeg mleka 50g",
        "price": 92,
        "unit": "KOM"
    },
    {
        "id": 1000,
        "name": "SAPUN od kozijeg mleka-kamilica 50g",
        "price": 92,
        "unit": "KOM"
    },
    {
        "id": 1001,
        "name": "SAPUN od kozijeg mleka-kukuruzni griz 50g",
        "price": 90,
        "unit": "KOM"
    },
    {
        "id": 1002,
        "name": "SAPUN od kozijeg mleka-lavanda 50g",
        "price": 92,
        "unit": "KOM"
    },
    {
        "id": 1003,
        "name": "SAPUN od kozijeg mleka-med 50g",
        "price": 92,
        "unit": "KOM"
    },
    {
        "id": 1004,
        "name": "SAPUN od kozijeg mleka-neven 50g",
        "price": 92,
        "unit": "KOM"
    },
    {
        "id": 1005,
        "name": "SAPUN od kozijeg mleka-zeolit 50g",
        "price": 92,
        "unit": "KOM"
    },
    {
        "id": 1006,
        "name": "SARDINA u biljnom ulju 125g 100/1",
        "price": 70,
        "unit": "KOM"
    },
    {
        "id": 1007,
        "name": "SEDEF BRONZANA boja u prahu 10g",
        "price": 311,
        "unit": "KOM"
    },
    {
        "id": 1008,
        "name": "SEDEF CRVENA boja u prahu 10g",
        "price": 311,
        "unit": "KOM"
    },
    {
        "id": 1009,
        "name": "SEDEF SREBRNA boja u prahu 10g",
        "price": 311,
        "unit": "KOM"
    },
    {
        "id": 1010,
        "name": "SEDEF ZLATNA boja u prahu 10g",
        "price": 311,
        "unit": "KOM"
    },
    {
        "id": 1011,
        "name": "SENA HELP 5g 50/1",
        "price": 21,
        "unit": "KOM"
    },
    {
        "id": 1012,
        "name": "SENF 1/1 Greenfood",
        "price": 230,
        "unit": "KOM"
    },
    {
        "id": 1013,
        "name": "SENF 2/1 Greenfood",
        "price": 460,
        "unit": "KOM"
    },
    {
        "id": 1014,
        "name": "SENF 2/1 Gurman",
        "price": 460,
        "unit": "KOM"
    },
    {
        "id": 1015,
        "name": "SENZA fida 150g 6/1",
        "price": 110,
        "unit": "KOM"
    },
    {
        "id": 1016,
        "name": "SENZA matasina 200g 6/1",
        "price": 116,
        "unit": "KOM"
    },
    {
        "id": 1017,
        "name": "SENZA mix brasno 1/1",
        "price": 399,
        "unit": "KOM"
    },
    {
        "id": 1018,
        "name": "SENZA spirala 350 gr 6/1",
        "price": 192,
        "unit": "KOM"
    },
    {
        "id": 1019,
        "name": "SHIITAKE sušene 50g",
        "price": 258,
        "unit": "KOM"
    },
    {
        "id": 1020,
        "name": "SIR Chedar burger listići 1033 g",
        "price": 1200,
        "unit": "KOM"
    },
    {
        "id": 1021,
        "name": "SIR CHEDAR topljeni 1/1",
        "price": 908,
        "unit": "KOM"
    },
    {
        "id": 1022,
        "name": "SIR Gaudek 48 %mm",
        "price": 575,
        "unit": "KG"
    },
    {
        "id": 1023,
        "name": "SIR KARAVAN dimnjeni rf",
        "price": 1050,
        "unit": "KG"
    },
    {
        "id": 1024,
        "name": "SIR PARMEZAN ribani 1 kg",
        "price": 1725,
        "unit": "KOM"
    },
    {
        "id": 1025,
        "name": "SIR posni beli 200 gr",
        "price": 280,
        "unit": "KOM"
    },
    {
        "id": 1026,
        "name": "SIR posni tvrdi 200 gr",
        "price": 280,
        "unit": "KOM"
    },
    {
        "id": 1027,
        "name": "SIR posni žuti 200 g",
        "price": 280,
        "unit": "KOM"
    },
    {
        "id": 1028,
        "name": "SIR sitan 10/1",
        "price": 2300,
        "unit": "KOM"
    },
    {
        "id": 1029,
        "name": "SIR SITAN 5/1",
        "price": 446,
        "unit": "KG"
    },
    {
        "id": 1030,
        "name": "SIRĆE alkoholno 1l 15/1",
        "price": 75,
        "unit": "KOM"
    },
    {
        "id": 1031,
        "name": "SIRĆE BALSAMICO RISTORIS 5l",
        "price": 2222,
        "unit": "KOM"
    },
    {
        "id": 1032,
        "name": "SIRĆE divlje jabuke \"C\" 0,5l 20/1",
        "price": 76,
        "unit": "KOM"
    },
    {
        "id": 1033,
        "name": "SIRĆE divlje jabuke \"M\" 0,5l 20/1",
        "price": 76,
        "unit": "KOM"
    },
    {
        "id": 1034,
        "name": "SIRĆE divlje jabuke \"S\" 0,5l 20/1",
        "price": 95,
        "unit": "KOM"
    },
    {
        "id": 1035,
        "name": "SIRĆE divlje jabuke eliksir 0,5l",
        "price": 78,
        "unit": "KOM"
    },
    {
        "id": 1036,
        "name": "SIRĆE jabukovo 1l delta 12/1",
        "price": 85,
        "unit": "KOM"
    },
    {
        "id": 1037,
        "name": "SIRĆE jabukovo holesterol 0,5l Andra 6/1",
        "price": 115,
        "unit": "KOM"
    },
    {
        "id": 1038,
        "name": "SIRĆE jabukovo organsko 0,5l staklo 12/1",
        "price": 215,
        "unit": "KOM"
    },
    {
        "id": 1039,
        "name": "SIRĆE jabukovo salatno  0,5 l Andra 6/1",
        "price": 115,
        "unit": "KOM"
    },
    {
        "id": 1040,
        "name": "SIRĆE jabukovo vitaline 0,5 Andra 6/1",
        "price": 115,
        "unit": "KOM"
    },
    {
        "id": 1041,
        "name": "SIRĆE PIRINČANO 200ml",
        "price": 300,
        "unit": "KOM"
    },
    {
        "id": 1042,
        "name": "SIRĆE salatko 3 l",
        "price": 159,
        "unit": "KOM"
    },
    {
        "id": 1043,
        "name": "SIRĆE vinsko 1l 12/1",
        "price": 83,
        "unit": "KOM"
    },
    {
        "id": 1044,
        "name": "SIRĆETNA kiselina 1l 8/1",
        "price": 64,
        "unit": "KOM"
    },
    {
        "id": 1045,
        "name": "SIRUP AGAVE 370g",
        "price": 365,
        "unit": "KOM"
    },
    {
        "id": 1046,
        "name": "SIRUP AGAVE organic 1kg",
        "price": 950,
        "unit": "KG"
    },
    {
        "id": 1047,
        "name": "SIRUP ARONIJA sa plodovima 0.75 l",
        "price": 406,
        "unit": "KOM"
    },
    {
        "id": 1048,
        "name": "SIRUP BELOG SLEZA sa C vitaminom 140g",
        "price": 199,
        "unit": "KOM"
    },
    {
        "id": 1049,
        "name": "SIRUP BOKVICE sa C vitaminom 140g",
        "price": 199,
        "unit": "KOM"
    },
    {
        "id": 1050,
        "name": "SIRUP Borovih iglica 500 g 12/1",
        "price": 384,
        "unit": "KOM"
    },
    {
        "id": 1051,
        "name": "SIRUP COLOLAX 140g",
        "price": 268,
        "unit": "KOM"
    },
    {
        "id": 1052,
        "name": "SIRUP Crecolino za decu 100ml",
        "price": 460,
        "unit": "KOM"
    },
    {
        "id": 1053,
        "name": "SIRUP CRECOLINO za imunitet 200 ml",
        "price": 736,
        "unit": "KOM"
    },
    {
        "id": 1054,
        "name": "SIRUP divlja borovnica sa plodovima 0,75",
        "price": 509,
        "unit": "KOM"
    },
    {
        "id": 1055,
        "name": "SIRUP glukozni 25/1",
        "price": 115,
        "unit": "KG"
    },
    {
        "id": 1056,
        "name": "SIRUP glukozni 500 g",
        "price": 175,
        "unit": "KOM"
    },
    {
        "id": 1057,
        "name": "SIRUP HEPAFLOREX za jetru 200ml DEV",
        "price": 736,
        "unit": "KOM"
    },
    {
        "id": 1058,
        "name": "SIRUP JAGORČEVINE sa C vitaminom 140g",
        "price": 199,
        "unit": "KOM"
    },
    {
        "id": 1059,
        "name": "SIRUP JAVOROV 250 g 12/1 Sanaterra",
        "price": 777,
        "unit": "KOM"
    },
    {
        "id": 1060,
        "name": "SIRUP Mitera sirup za kašalj 200ml",
        "price": 424,
        "unit": "KOM"
    },
    {
        "id": 1061,
        "name": "SIRUP od urme 450 g",
        "price": 255,
        "unit": "KOM"
    },
    {
        "id": 1062,
        "name": "SIRUP od urme 900g 6/1",
        "price": 530,
        "unit": "KOM"
    },
    {
        "id": 1063,
        "name": "SIRUP protiv urinarnih infekcija 140 g",
        "price": 216,
        "unit": "KOM"
    },
    {
        "id": 1064,
        "name": "SKROB kukuruzni 1/1",
        "price": 136,
        "unit": "KG"
    },
    {
        "id": 1065,
        "name": "SKROB kukuruzni 25/1",
        "price": 120,
        "unit": "KG"
    },
    {
        "id": 1066,
        "name": "SKUŠA filet u biljnom ulju 125 gr",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1067,
        "name": "SLAČICA bela 1/1",
        "price": 524,
        "unit": "KG"
    },
    {
        "id": 1068,
        "name": "SLIKE za tortu",
        "price": 110,
        "unit": "KOM"
    },
    {
        "id": 1069,
        "name": "SMESA za trileće 900 gr 6/1",
        "price": 220,
        "unit": "KOM"
    },
    {
        "id": 1070,
        "name": "SMOKI 150g 20/1",
        "price": 105,
        "unit": "KOM"
    },
    {
        "id": 1071,
        "name": "SMOKI 250g Štark 16/1",
        "price": 155,
        "unit": "KOM"
    },
    {
        "id": 1072,
        "name": "SMOKI 50g 40/1",
        "price": 38,
        "unit": "KOM"
    },
    {
        "id": 1073,
        "name": "SMOKVA suva 2/1",
        "price": 736,
        "unit": "KG"
    },
    {
        "id": 1074,
        "name": "SMOKVA suva 200 g 60/1",
        "price": 138,
        "unit": "KOM"
    },
    {
        "id": 1075,
        "name": "SMOOTHIE jagoda,banana 250ml",
        "price": 134,
        "unit": "KOM"
    },
    {
        "id": 1076,
        "name": "SMOOTHIE mango,ananas 250ml",
        "price": 148,
        "unit": "KOM"
    },
    {
        "id": 1077,
        "name": "SMOOTHIE šumsko voće 250ml",
        "price": 148,
        "unit": "KOM"
    },
    {
        "id": 1078,
        "name": "SO HIMALAJSKA 500 g Hema Kheya",
        "price": 202,
        "unit": "KOM"
    },
    {
        "id": 1079,
        "name": "So kombinovana kalijumova 350 g",
        "price": 76,
        "unit": "KOM"
    },
    {
        "id": 1080,
        "name": "SO kuhinjska 1/1",
        "price": 35,
        "unit": "KG"
    },
    {
        "id": 1081,
        "name": "SO kuhinjska 5/1",
        "price": 30,
        "unit": "KG"
    },
    {
        "id": 1082,
        "name": "SO morska rafinisana 5/1",
        "price": 33,
        "unit": "KG"
    },
    {
        "id": 1083,
        "name": "SO morska rafinisana sitna 1/1",
        "price": 45,
        "unit": "KOM"
    },
    {
        "id": 1084,
        "name": "SOČIVO crveno 1/1",
        "price": 240,
        "unit": "KG"
    },
    {
        "id": 1085,
        "name": "SOČIVO crveno 5/1",
        "price": 230,
        "unit": "KG"
    },
    {
        "id": 1086,
        "name": "SOČIVO zeleno 1/1",
        "price": 210,
        "unit": "KG"
    },
    {
        "id": 1087,
        "name": "SOČIVO zeleno 5/1",
        "price": 200,
        "unit": "KG"
    },
    {
        "id": 1088,
        "name": "SODA bikarbona 1/1",
        "price": 93,
        "unit": "KG"
    },
    {
        "id": 1089,
        "name": "SODA bikarbona bez aluminijuma 100 g",
        "price": 84,
        "unit": "KOM"
    },
    {
        "id": 1090,
        "name": "SODA bikarbona bez aluminijuma 500 g",
        "price": 306,
        "unit": "KOM"
    },
    {
        "id": 1091,
        "name": "SOJA sos 250 ml pvc Vocar 15/1",
        "price": 140,
        "unit": "KOM"
    },
    {
        "id": 1092,
        "name": "SOJA SOS 3l Pemy/Polimark",
        "price": 1668,
        "unit": "KOM"
    },
    {
        "id": 1093,
        "name": "SOJIN LECITIN 350g",
        "price": 930,
        "unit": "KOM"
    },
    {
        "id": 1094,
        "name": "SOJINE ljuspice 15/1",
        "price": 243,
        "unit": "KG"
    },
    {
        "id": 1095,
        "name": "SOJINE ljuspice crvene 5/1",
        "price": 250,
        "unit": "KG"
    },
    {
        "id": 1096,
        "name": "SOJINE ljuspice žute 5/1",
        "price": 250,
        "unit": "KG"
    },
    {
        "id": 1097,
        "name": "SOJINI komadići 12/1",
        "price": 405,
        "unit": "KG"
    },
    {
        "id": 1098,
        "name": "SOJINI komadići 3/1",
        "price": 396,
        "unit": "KG"
    },
    {
        "id": 1099,
        "name": "SOJINI odresci 10/1",
        "price": 434,
        "unit": "KG"
    },
    {
        "id": 1100,
        "name": "SOJINI odresci 3/1",
        "price": 445,
        "unit": "KG"
    },
    {
        "id": 1101,
        "name": "SOJINO brašno 1/1",
        "price": 200,
        "unit": "KG"
    },
    {
        "id": 1102,
        "name": "SOJINO BRAŠNO TB-200",
        "price": 200,
        "unit": "KG"
    },
    {
        "id": 1103,
        "name": "SOJINO kiselo mleko 500ml",
        "price": 125,
        "unit": "KOM"
    },
    {
        "id": 1104,
        "name": "SOK ALOE VERA ananas 240ml 30/1",
        "price": 95,
        "unit": "KOM"
    },
    {
        "id": 1105,
        "name": "SOK ALOE VERA bez šećera 240ml 30/1",
        "price": 95,
        "unit": "KOM"
    },
    {
        "id": 1106,
        "name": "SOK ALOE VERA grožđe 240ml 30/1",
        "price": 95,
        "unit": "KOM"
    },
    {
        "id": 1107,
        "name": "SOK ALOE VERA guava 240ml 30/1",
        "price": 95,
        "unit": "KOM"
    },
    {
        "id": 1108,
        "name": "SOK ALOE VERA jagoda 240ml 30/1",
        "price": 95,
        "unit": "KOM"
    },
    {
        "id": 1109,
        "name": "SOK ALOE VERA nar 240ml 30/1",
        "price": 95,
        "unit": "KOM"
    },
    {
        "id": 1110,
        "name": "SOK ARONIJA i NAR 0.5l kutija",
        "price": 564,
        "unit": "KOM"
    },
    {
        "id": 1111,
        "name": "SOK ARONIJA matični 500 ml",
        "price": 580,
        "unit": "KOM"
    },
    {
        "id": 1112,
        "name": "SOK ARONIJA matični 750 ml",
        "price": 693,
        "unit": "KOM"
    },
    {
        "id": 1113,
        "name": "SOK borovnica 0,75l",
        "price": 765,
        "unit": "KOM"
    },
    {
        "id": 1114,
        "name": "SOK BOROVNICA matični 500 ml",
        "price": 768,
        "unit": "KOM"
    },
    {
        "id": 1115,
        "name": "SOK BRUSNICA matični 0,5l",
        "price": 797,
        "unit": "KOM"
    },
    {
        "id": 1116,
        "name": "SOK cvekla, jabuka  0,75l",
        "price": 272,
        "unit": "KOM"
    },
    {
        "id": 1117,
        "name": "SOK jabuka 0,75 l",
        "price": 179,
        "unit": "KOM"
    },
    {
        "id": 1118,
        "name": "SOK kupina 0,75 l",
        "price": 336,
        "unit": "KOM"
    },
    {
        "id": 1119,
        "name": "SOK limeta, đumbir 250ml",
        "price": 138,
        "unit": "KOM"
    },
    {
        "id": 1120,
        "name": "SOK NAR matični 0.5 l",
        "price": 733,
        "unit": "KOM"
    },
    {
        "id": 1121,
        "name": "SOK PARADAJZ 100% 1l 12/1",
        "price": 109,
        "unit": "KOM"
    },
    {
        "id": 1122,
        "name": "SOK šargarepa 0,75 l",
        "price": 248,
        "unit": "KOM"
    },
    {
        "id": 1123,
        "name": "SOS burger Gurman 2/1",
        "price": 610,
        "unit": "KOM"
    },
    {
        "id": 1124,
        "name": "SOS kari Pemy 3 kg + 150 g",
        "price": 690,
        "unit": "KOM"
    },
    {
        "id": 1125,
        "name": "SOS od ostriga 2270 g",
        "price": 2300,
        "unit": "KOM"
    },
    {
        "id": 1126,
        "name": "SOS od ribe 700 ml",
        "price": 645,
        "unit": "KOM"
    },
    {
        "id": 1127,
        "name": "SOS opako ljuti Gurman 20 g",
        "price": 13,
        "unit": "KOM"
    },
    {
        "id": 1128,
        "name": "SOS PESTO 980g MC",
        "price": 858,
        "unit": "KOM"
    },
    {
        "id": 1129,
        "name": "SOYA SOS 1l Greenfood",
        "price": 296,
        "unit": "KOM"
    },
    {
        "id": 1130,
        "name": "SPANAĆ smrznuti 10/1",
        "price": 180,
        "unit": "KG"
    },
    {
        "id": 1131,
        "name": "SPINACH MIX bezglutenska smeša 500g 14/1",
        "price": 187,
        "unit": "KOM"
    },
    {
        "id": 1132,
        "name": "SPIRALA bez glutena 400 g 12/1",
        "price": 214,
        "unit": "KOM"
    },
    {
        "id": 1133,
        "name": "SPIRALA integralna 500g Divella",
        "price": 160,
        "unit": "KOM"
    },
    {
        "id": 1134,
        "name": "SPIRULINA San Sebastian 300 tableta",
        "price": 785,
        "unit": "KOM"
    },
    {
        "id": 1135,
        "name": "SPIRULINA u prahu 100 gr",
        "price": 744,
        "unit": "KOM"
    },
    {
        "id": 1136,
        "name": "SRCA bela jestiva 20g 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1137,
        "name": "SRCA crvena  jestiva 20 g 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1138,
        "name": "SRCA roza jestiva 20 g 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1139,
        "name": "SRCA srebrna 20g 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1140,
        "name": "SRCA zlatna jestiva 20g 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1141,
        "name": "SREBRNA kap menta /eukalipt. 20 ml (zeleni)",
        "price": 366,
        "unit": "KOM"
    },
    {
        "id": 1142,
        "name": "SREBRNA kap pantenol propolis 20 ml (zuti)",
        "price": 326,
        "unit": "KOM"
    },
    {
        "id": 1143,
        "name": "SREBRNA kap sa jonima srebra 20 ml (plavi)",
        "price": 304,
        "unit": "KOM"
    },
    {
        "id": 1144,
        "name": "SREBRNA kap Sinalzan 20 ml (crven)",
        "price": 488,
        "unit": "KOM"
    },
    {
        "id": 1145,
        "name": "SREBRNA KAP zalfija/timijan 20 ml (ljubičast)",
        "price": 382,
        "unit": "KOM"
    },
    {
        "id": 1146,
        "name": "SREBRNA voda 30 ppm 500 ml staklo",
        "price": 667,
        "unit": "KOM"
    },
    {
        "id": 1147,
        "name": "SREBRNA VODA 500+500ml gratis",
        "price": 477,
        "unit": "KOM"
    },
    {
        "id": 1148,
        "name": "SREBRNI MELEM 30ml",
        "price": 318,
        "unit": "KOM"
    },
    {
        "id": 1149,
        "name": "SREBRNI sapun 80g",
        "price": 335,
        "unit": "KOM"
    },
    {
        "id": 1150,
        "name": "SREBROSEPT pasta za zube 100g",
        "price": 262,
        "unit": "KOM"
    },
    {
        "id": 1151,
        "name": "STEVIA lux kesice 1,2 g (120 kom)",
        "price": 883,
        "unit": "KOM"
    },
    {
        "id": 1152,
        "name": "STEVIA prah HUXOL 75 g 6/1",
        "price": 319,
        "unit": "KOM"
    },
    {
        "id": 1153,
        "name": "STEVIJA lux 60 tableta",
        "price": 342,
        "unit": "KOM"
    },
    {
        "id": 1154,
        "name": "STEVIJA lux tečna 120ml",
        "price": 847,
        "unit": "KOM"
    },
    {
        "id": 1155,
        "name": "STREČ folija 30 cm 12 mikrona",
        "price": 671,
        "unit": "KOM"
    },
    {
        "id": 1156,
        "name": "SUNCOKRET jezgro pečeno 2/1",
        "price": 248,
        "unit": "KG"
    },
    {
        "id": 1157,
        "name": "SUNCOKRET jezgro sirovo 1/1",
        "price": 170,
        "unit": "KG"
    },
    {
        "id": 1158,
        "name": "SUNCOKRET pečeni slani šareni 3/1",
        "price": 198,
        "unit": "KG"
    },
    {
        "id": 1159,
        "name": "SURUTKA u prahu 1/1",
        "price": 215,
        "unit": "KG"
    },
    {
        "id": 1160,
        "name": "SUSAM crni 1/1",
        "price": 1272,
        "unit": "KG"
    },
    {
        "id": 1161,
        "name": "SUSAM seme 1/1",
        "price": 280,
        "unit": "KG"
    },
    {
        "id": 1162,
        "name": "SUSAM seme 3/1",
        "price": 270,
        "unit": "KG"
    },
    {
        "id": 1163,
        "name": "SVEĆICA 12/1 crvena (511)",
        "price": 46,
        "unit": "KOM"
    },
    {
        "id": 1164,
        "name": "SVEĆICA 12/1 plava  (512)",
        "price": 46,
        "unit": "KOM"
    },
    {
        "id": 1165,
        "name": "SVEĆICA magični broj 0 (710)",
        "price": 103,
        "unit": "KOM"
    },
    {
        "id": 1166,
        "name": "SVEĆICA magični broj 1 (701)",
        "price": 103,
        "unit": "KOM"
    },
    {
        "id": 1167,
        "name": "SVEĆICA magični broj 2(702)",
        "price": 73,
        "unit": "KOM"
    },
    {
        "id": 1168,
        "name": "SVEĆICA magični broj 3 (703)",
        "price": 73,
        "unit": "KOM"
    },
    {
        "id": 1169,
        "name": "SVEĆICA magični broj 4 (704)",
        "price": 103,
        "unit": "KOM"
    },
    {
        "id": 1170,
        "name": "SVEĆICA magični broj 5 (705)",
        "price": 103,
        "unit": "KOM"
    },
    {
        "id": 1171,
        "name": "SVEĆICA magični broj 6 (706)",
        "price": 103,
        "unit": "KOM"
    },
    {
        "id": 1172,
        "name": "SVEĆICA magični broj 7 (707)",
        "price": 103,
        "unit": "KOM"
    },
    {
        "id": 1173,
        "name": "SVEĆICA magični broj 8 (708)",
        "price": 73,
        "unit": "KOM"
    },
    {
        "id": 1174,
        "name": "SVEĆICA magični broj 9 (709)",
        "price": 73,
        "unit": "KOM"
    },
    {
        "id": 1175,
        "name": "SVEĆICA mega srebrna broj 0 (190)",
        "price": 113,
        "unit": "KOM"
    },
    {
        "id": 1176,
        "name": "SVEĆICA mega srebrna broj 1 (181)",
        "price": 113,
        "unit": "KOM"
    },
    {
        "id": 1177,
        "name": "SVEĆICA mega srebrna broj 2 (182)",
        "price": 113,
        "unit": "KOM"
    },
    {
        "id": 1178,
        "name": "SVEĆICA mega srebrna broj 3 (183)",
        "price": 155,
        "unit": "KOM"
    },
    {
        "id": 1179,
        "name": "SVEĆICA mega srebrna broj 4 (184)",
        "price": 113,
        "unit": "KOM"
    },
    {
        "id": 1180,
        "name": "SVEĆICA mega srebrna broj 5 (185)",
        "price": 155,
        "unit": "KOM"
    },
    {
        "id": 1181,
        "name": "SVEĆICA mega srebrna broj 6 (186)",
        "price": 113,
        "unit": "KOM"
    },
    {
        "id": 1182,
        "name": "SVEĆICA mega srebrna broj 7 (187)",
        "price": 113,
        "unit": "KOM"
    },
    {
        "id": 1183,
        "name": "SVEĆICA mega srebrna broj 8 (188)",
        "price": 113,
        "unit": "KOM"
    },
    {
        "id": 1184,
        "name": "SVEĆICA mega srebrna broj 9 (189)",
        "price": 113,
        "unit": "KOM"
    },
    {
        "id": 1185,
        "name": "SVEĆICA muzički  broj 4 (114)",
        "price": 118,
        "unit": "KOM"
    },
    {
        "id": 1186,
        "name": "SVEĆICA muzički broj 1 (111)",
        "price": 118,
        "unit": "KOM"
    },
    {
        "id": 1187,
        "name": "SVEĆICA muzički broj 3 (113)",
        "price": 118,
        "unit": "KOM"
    },
    {
        "id": 1188,
        "name": "SVEĆICA muzički broj 5 (115)",
        "price": 118,
        "unit": "KOM"
    },
    {
        "id": 1189,
        "name": "SVEĆICA veliki broj 0 (110",
        "price": 44,
        "unit": "KOM"
    },
    {
        "id": 1190,
        "name": "SVEĆICA veliki broj 1 (101)",
        "price": 58,
        "unit": "KOM"
    },
    {
        "id": 1191,
        "name": "SVEĆICA veliki broj 2 (102)",
        "price": 44,
        "unit": "KOM"
    },
    {
        "id": 1192,
        "name": "SVEĆICA veliki broj 3 (103)",
        "price": 58,
        "unit": "KOM"
    },
    {
        "id": 1193,
        "name": "SVEĆICA veliki broj 4 (104)",
        "price": 44,
        "unit": "KOM"
    },
    {
        "id": 1194,
        "name": "SVEĆICA veliki broj 5 (105)",
        "price": 57,
        "unit": "KOM"
    },
    {
        "id": 1195,
        "name": "SVEĆICA veliki broj 6 (106)",
        "price": 57,
        "unit": "KOM"
    },
    {
        "id": 1196,
        "name": "SVEĆICA veliki broj 7 (107)",
        "price": 44,
        "unit": "KOM"
    },
    {
        "id": 1197,
        "name": "SVEĆICA veliki broj 8 (108)",
        "price": 44,
        "unit": "KOM"
    },
    {
        "id": 1198,
        "name": "SVEĆICA veliki broj 9 (109)",
        "price": 57,
        "unit": "KOM"
    },
    {
        "id": 1199,
        "name": "SVEĆICA zlatna br",
        "price": 124,
        "unit": "KOM"
    },
    {
        "id": 1200,
        "name": "SVEĆICA zlatna spiralna",
        "price": 74,
        "unit": "KOM"
    },
    {
        "id": 1201,
        "name": "SWEDEN BITTER GOLDEN 250ml",
        "price": 1500,
        "unit": "KOM"
    },
    {
        "id": 1202,
        "name": "SWEETENER  stevia 200 tab",
        "price": 218,
        "unit": "KOM"
    },
    {
        "id": 1203,
        "name": "SWEETENER tablete 150 kom",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1204,
        "name": "SWEETENER tablete 600",
        "price": 158,
        "unit": "KOM"
    },
    {
        "id": 1205,
        "name": "ŠAMPINJONI REZANI 2.7 kg City",
        "price": 1340,
        "unit": "KOM"
    },
    {
        "id": 1206,
        "name": "ŠAMPON kamilica 250 ml",
        "price": 202,
        "unit": "KOM"
    },
    {
        "id": 1207,
        "name": "ŠAMPON kesten 250ml",
        "price": 184,
        "unit": "KOM"
    },
    {
        "id": 1208,
        "name": "ŠAMPON protiv peruti, opadanja kose 250ml",
        "price": 294,
        "unit": "KOM"
    },
    {
        "id": 1209,
        "name": "ŠAMPON za jacanje kose 250ml",
        "price": 294,
        "unit": "KOM"
    },
    {
        "id": 1210,
        "name": "ŠAMPON za masnu kosu 250ml",
        "price": 294,
        "unit": "KOM"
    },
    {
        "id": 1211,
        "name": "ŠAMPON za normalnu kosu 200ml",
        "price": 203,
        "unit": "KOM"
    },
    {
        "id": 1212,
        "name": "ŠAMPON za suvu kosu 250ml",
        "price": 276,
        "unit": "KOM"
    },
    {
        "id": 1213,
        "name": "ŠARGAREPA smrznuta 10/1",
        "price": 115,
        "unit": "KG"
    },
    {
        "id": 1214,
        "name": "ŠEĆER 1/1 10/1",
        "price": 98,
        "unit": "KG"
    },
    {
        "id": 1215,
        "name": "ŠEĆER DEMERA smeđi od trske 500g 20/1",
        "price": 173,
        "unit": "KOM"
    },
    {
        "id": 1216,
        "name": "ŠEĆER KOKOSOV organski 200g 25/1",
        "price": 180,
        "unit": "KOM"
    },
    {
        "id": 1217,
        "name": "ŠEĆER smeđi 1/1",
        "price": 270,
        "unit": "KG"
    },
    {
        "id": 1218,
        "name": "ŠEĆER u prahu 1/1",
        "price": 135,
        "unit": "KG"
    },
    {
        "id": 1219,
        "name": "ŠEĆER u prahu 250g 20/1",
        "price": 49,
        "unit": "KOM"
    },
    {
        "id": 1220,
        "name": "ŠEĆER u prahu 3/1",
        "price": 130,
        "unit": "KG"
    },
    {
        "id": 1221,
        "name": "ŠEĆER u prahu 500g 10/1",
        "price": 58,
        "unit": "KOM"
    },
    {
        "id": 1222,
        "name": "ŠLAG pena 1 kg Joker 10/1",
        "price": 341,
        "unit": "KG"
    },
    {
        "id": 1223,
        "name": "ŠLAG pena TOFINO Bonita 1kg 20/1",
        "price": 404,
        "unit": "KG"
    },
    {
        "id": 1224,
        "name": "ŠLAG posni 2/1",
        "price": 779,
        "unit": "KG"
    },
    {
        "id": 1225,
        "name": "ŠLJIVA suva 1/1",
        "price": 528,
        "unit": "KG"
    },
    {
        "id": 1226,
        "name": "ŠLJIVA suva b/k rf",
        "price": 518,
        "unit": "KG"
    },
    {
        "id": 1227,
        "name": "ŠPAGETI bez glutena 400 g",
        "price": 225,
        "unit": "KOM"
    },
    {
        "id": 1228,
        "name": "ŠPAGETI integralni 500 g Divela",
        "price": 180,
        "unit": "KOM"
    },
    {
        "id": 1229,
        "name": "TEČNOST za sudove 5 l",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 1230,
        "name": "TESTENINA fida 3/1",
        "price": 118,
        "unit": "KG"
    },
    {
        "id": 1231,
        "name": "TESTENINA flekice 500 g",
        "price": 65,
        "unit": "KOM"
    },
    {
        "id": 1232,
        "name": "TESTENINA heljda 300 g",
        "price": 111,
        "unit": "KOM"
    },
    {
        "id": 1233,
        "name": "TESTENINA hrono 300 g",
        "price": 113,
        "unit": "KOM"
    },
    {
        "id": 1234,
        "name": "TESTENINA integralna 300 g",
        "price": 99,
        "unit": "KOM"
    },
    {
        "id": 1235,
        "name": "TESTENINA ječam 300 g",
        "price": 96,
        "unit": "KOM"
    },
    {
        "id": 1236,
        "name": "TESTENINA LASAGNE 500g Divella 12/1",
        "price": 273,
        "unit": "KOM"
    },
    {
        "id": 1237,
        "name": "TESTENINA MAKARON integralna 5/1",
        "price": 161,
        "unit": "KG"
    },
    {
        "id": 1238,
        "name": "TESTENINA ORZO 3/1",
        "price": 118,
        "unit": "KG"
    },
    {
        "id": 1239,
        "name": "TESTENINA ovas 300 g",
        "price": 103,
        "unit": "KOM"
    },
    {
        "id": 1240,
        "name": "TESTENINA PENNE 5/1",
        "price": 118,
        "unit": "KG"
    },
    {
        "id": 1241,
        "name": "TESTENINA penne rigate 1/1 Divella",
        "price": 247,
        "unit": "KG"
    },
    {
        "id": 1242,
        "name": "TESTENINA pirinčana fussili 250 g Bayana",
        "price": 184,
        "unit": "KOM"
    },
    {
        "id": 1243,
        "name": "TESTENINA pirinčana -kari 250g Bayana",
        "price": 184,
        "unit": "KOM"
    },
    {
        "id": 1244,
        "name": "TESTENINA pirinčana- španac 250 g Bayana",
        "price": 184,
        "unit": "KOM"
    },
    {
        "id": 1245,
        "name": "TESTENINA povrće 300 g",
        "price": 103,
        "unit": "KOM"
    },
    {
        "id": 1246,
        "name": "TESTENINA raž 300 g",
        "price": 96,
        "unit": "KOM"
    },
    {
        "id": 1247,
        "name": "TESTENINA spelta 300 g",
        "price": 107,
        "unit": "KOM"
    },
    {
        "id": 1248,
        "name": "TESTENINA SPIRALA 1/1",
        "price": 150,
        "unit": "KOM"
    },
    {
        "id": 1249,
        "name": "TESTENINA špagete 1/1 Divella",
        "price": 247,
        "unit": "KG"
    },
    {
        "id": 1250,
        "name": "TESTENINA špagete 3/1",
        "price": 118,
        "unit": "KG"
    },
    {
        "id": 1251,
        "name": "TESTENINA TALJATELE 3/1 Divella",
        "price": 345,
        "unit": "KG"
    },
    {
        "id": 1252,
        "name": "TESTENINA TARANA  3/1",
        "price": 118,
        "unit": "KG"
    },
    {
        "id": 1253,
        "name": "TESTENINA zvezdice  5/1",
        "price": 118,
        "unit": "KG"
    },
    {
        "id": 1254,
        "name": "TINKTURA Crnog oraha 50m Golden Oil 10/1",
        "price": 297,
        "unit": "KOM"
    },
    {
        "id": 1255,
        "name": "TINKTURA gloga 50ml Golden oil 10/1",
        "price": 152,
        "unit": "KOM"
    },
    {
        "id": 1256,
        "name": "TINKTURA Karanfilića 50ml Golden Oil 10/1",
        "price": 297,
        "unit": "KOM"
    },
    {
        "id": 1257,
        "name": "TINKTURA Lavlje grive 30 ml",
        "price": 845,
        "unit": "KOM"
    },
    {
        "id": 1258,
        "name": "TINKTURA Maslačak koren 50ml Golden Oil 10/1",
        "price": 297,
        "unit": "KOM"
    },
    {
        "id": 1259,
        "name": "TINKTURA Pelina 50ml Golden Oil",
        "price": 297,
        "unit": "KOM"
    },
    {
        "id": 1260,
        "name": "TINKTURA Rastavića 50ml Golden Oil",
        "price": 194,
        "unit": "KOM"
    },
    {
        "id": 1261,
        "name": "TINKTURA Reiši pečurke 30 ml",
        "price": 845,
        "unit": "KOM"
    },
    {
        "id": 1262,
        "name": "TINKTURA valerijana Golden Oil  50 ml",
        "price": 183,
        "unit": "KOM"
    },
    {
        "id": 1263,
        "name": "TINKTURA virka 50 ml Golden oil",
        "price": 297,
        "unit": "KOM"
    },
    {
        "id": 1264,
        "name": "TOFU KREM mirođija 150 g",
        "price": 126,
        "unit": "KOM"
    },
    {
        "id": 1265,
        "name": "TOFU KREM ren 150 g",
        "price": 126,
        "unit": "KOM"
    },
    {
        "id": 1266,
        "name": "TOFU SIR DIMSI dimljeni 200 g",
        "price": 161,
        "unit": "KOM"
    },
    {
        "id": 1267,
        "name": "TOFU SIR natural 200 g",
        "price": 161,
        "unit": "KOM"
    },
    {
        "id": 1268,
        "name": "TONIAKTIV 250ml",
        "price": 322,
        "unit": "KOM"
    },
    {
        "id": 1269,
        "name": "TOPING ČOKOLADA 900 g",
        "price": 299,
        "unit": "KOM"
    },
    {
        "id": 1270,
        "name": "TOPING JAGODA 900g",
        "price": 299,
        "unit": "KOM"
    },
    {
        "id": 1271,
        "name": "TOPING KARAMELA 900 g",
        "price": 299,
        "unit": "KOM"
    },
    {
        "id": 1272,
        "name": "TOPING ŠUMSKO VOĆE  900 g 6/1",
        "price": 299,
        "unit": "KOM"
    },
    {
        "id": 1273,
        "name": "TORTILJA 900g 12/1",
        "price": 228,
        "unit": "KOM"
    },
    {
        "id": 1274,
        "name": "TORTILJA mexicana 320 g",
        "price": 160,
        "unit": "KOM"
    },
    {
        "id": 1275,
        "name": "TOST HLEB 500g",
        "price": 165,
        "unit": "KOM"
    },
    {
        "id": 1276,
        "name": "TOST HLEB CLASSIC 500g 8/1",
        "price": 145,
        "unit": "KOM"
    },
    {
        "id": 1277,
        "name": "TOST HLEB INTEGRALNI sa semenkama 500g",
        "price": 155,
        "unit": "KOM"
    },
    {
        "id": 1278,
        "name": "TOST HLEB PUTERO 500g 8/1",
        "price": 155,
        "unit": "KOM"
    },
    {
        "id": 1279,
        "name": "TOST HLEB RAŽENI 500g 8/1",
        "price": 160,
        "unit": "KOM"
    },
    {
        "id": 1280,
        "name": "TOST HLEB TAMNI 500g 8/1",
        "price": 150,
        "unit": "KOM"
    },
    {
        "id": 1281,
        "name": "TRAPIST Paladin rf",
        "price": 668,
        "unit": "KG"
    },
    {
        "id": 1282,
        "name": "TREŠNJA kandirana 1/1",
        "price": 930,
        "unit": "KG"
    },
    {
        "id": 1283,
        "name": "TREŠNJE u sirupu-Maraschino Cherries 1,9l",
        "price": 2075,
        "unit": "KOM"
    },
    {
        "id": 1284,
        "name": "TRIBULUS prah 150gr",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1285,
        "name": "TUNA komadi u maslinovom ulju 160g Gold 48/1",
        "price": 140,
        "unit": "KOM"
    },
    {
        "id": 1286,
        "name": "TUNA komadi u ulju 170g Gold  48/1",
        "price": 125,
        "unit": "KOM"
    },
    {
        "id": 1287,
        "name": "TUNA komadići  170 g 48/1 Giana",
        "price": 90,
        "unit": "KOM"
    },
    {
        "id": 1288,
        "name": "TUNJEVINA komadi u paradaiz sosu 185g Gold 48/1",
        "price": 117,
        "unit": "KOM"
    },
    {
        "id": 1289,
        "name": "TUNJEVINA s mediteranskom salatom 170 g Gold 48/1",
        "price": 115,
        "unit": "KOM"
    },
    {
        "id": 1290,
        "name": "TUNJEVINA sa kaliforniskom salatom 170 g Gold 48/1",
        "price": 115,
        "unit": "KOM"
    },
    {
        "id": 1291,
        "name": "TUNJEVINA u exotic salati 185g Gold 48/1",
        "price": 117,
        "unit": "KOM"
    },
    {
        "id": 1292,
        "name": "TUNJEVINA u mexico salati 185g Gold 48/1",
        "price": 117,
        "unit": "KOM"
    },
    {
        "id": 1293,
        "name": "Twix 50g 30/1",
        "price": 63,
        "unit": "KOM"
    },
    {
        "id": 1294,
        "name": "ULJE ARGAN 50 ml",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 1295,
        "name": "ULJE ASHWAGANDHA  10ml",
        "price": 660,
        "unit": "KOM"
    },
    {
        "id": 1296,
        "name": "ULJE Avokado 100 ml",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1297,
        "name": "Ulje bergamot eterično 10ml DEV",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 1298,
        "name": "Ulje bosiljka eterično  10ml DEV",
        "price": 276,
        "unit": "KOM"
    },
    {
        "id": 1299,
        "name": "ULJE BRAHMI 10ml",
        "price": 660,
        "unit": "KOM"
    },
    {
        "id": 1300,
        "name": "ULJE BRAHMI amla 100ml",
        "price": 448,
        "unit": "KOM"
    },
    {
        "id": 1301,
        "name": "ULJE BUNDEVINO 250ml Multifood 6/1",
        "price": 655,
        "unit": "KOM"
    },
    {
        "id": 1302,
        "name": "ULJE crnog  kumina 125 ml Probot.",
        "price": 805,
        "unit": "KOM"
    },
    {
        "id": 1303,
        "name": "ULJE CRNOG KIMA 250ml",
        "price": 1088,
        "unit": "KOM"
    },
    {
        "id": 1304,
        "name": "ULJE crnog kumina 0,25l Probotanic",
        "price": 1496,
        "unit": "KOM"
    },
    {
        "id": 1305,
        "name": "ULJE čajevac eterično 10 ml Dev.",
        "price": 322,
        "unit": "KOM"
    },
    {
        "id": 1306,
        "name": "ULJE ČETIRI LOPOVA 30ml",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1307,
        "name": "ULJE ČETIRI LOPOVA sa moringom 50ml",
        "price": 854,
        "unit": "KOM"
    },
    {
        "id": 1308,
        "name": "ULJE Damiana 10 l ml",
        "price": 660,
        "unit": "KOM"
    },
    {
        "id": 1309,
        "name": "ULJE DIVLJE RUŽE 50ml",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 1310,
        "name": "ULJE divljeg origana 10 ml Prob.",
        "price": 1317,
        "unit": "KOM"
    },
    {
        "id": 1311,
        "name": "ULJE divljeg origana 20ml Terra",
        "price": 1145,
        "unit": "KOM"
    },
    {
        "id": 1312,
        "name": "ULJE ĐUMBIRA 15 ml",
        "price": 594,
        "unit": "KOM"
    },
    {
        "id": 1313,
        "name": "ULJE eukaliptus eterično 10ml  Dev.",
        "price": 276,
        "unit": "KOM"
    },
    {
        "id": 1314,
        "name": "ULJE Germanska kamilica 5 ml",
        "price": 1088,
        "unit": "KOM"
    },
    {
        "id": 1315,
        "name": "ULJE GREJPFRUTA 30ml",
        "price": 622,
        "unit": "KOM"
    },
    {
        "id": 1316,
        "name": "ULJE himalajske kapi 50ml",
        "price": 854,
        "unit": "KOM"
    },
    {
        "id": 1317,
        "name": "ULJE JASMIN 10ml",
        "price": 854,
        "unit": "KOM"
    },
    {
        "id": 1318,
        "name": "ULJE jojobe 50 ml Probotanic",
        "price": 580,
        "unit": "KOM"
    },
    {
        "id": 1319,
        "name": "ULJE jojobe 50ml",
        "price": 427,
        "unit": "KOM"
    },
    {
        "id": 1320,
        "name": "ULJE kantariona 30 ml Dev.",
        "price": 165,
        "unit": "KOM"
    },
    {
        "id": 1321,
        "name": "ULJE KANTARIONA za spoljašnju upotrebu 30ml",
        "price": 200,
        "unit": "KOM"
    },
    {
        "id": 1322,
        "name": "ULJE KANTARIONA za unutrašnju upotrebu 30ml",
        "price": 173,
        "unit": "KOM"
    },
    {
        "id": 1323,
        "name": "ULJE KARANFILICA 30 ml",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1324,
        "name": "ULJE KARANFILIĆA  20ml Probotanic",
        "price": 343,
        "unit": "KOM"
    },
    {
        "id": 1325,
        "name": "ULJE karanfilića eterično 10ml DEV.",
        "price": 307,
        "unit": "KOM"
    },
    {
        "id": 1326,
        "name": "ULJE KEDAR 30 ml",
        "price": 594,
        "unit": "KOM"
    },
    {
        "id": 1327,
        "name": "ULJE KOKOSOVO extra devičansko 300g",
        "price": 360,
        "unit": "KOM"
    },
    {
        "id": 1328,
        "name": "ULJE KOKOSOVO hladno ceđeno 630g",
        "price": 720,
        "unit": "KOM"
    },
    {
        "id": 1329,
        "name": "ULJE KOKOSOVO neraf. organsko 310 g",
        "price": 412,
        "unit": "KOM"
    },
    {
        "id": 1330,
        "name": "ULJE kokosovo rafinisano 3/1",
        "price": 550,
        "unit": "KG"
    },
    {
        "id": 1331,
        "name": "ULJE koštice grožđa Capitano 1l 12/1",
        "price": 720,
        "unit": "KOM"
    },
    {
        "id": 1332,
        "name": "ULJE kukuruznih klica 500 ml",
        "price": 337,
        "unit": "KOM"
    },
    {
        "id": 1333,
        "name": "ULJE LANA 250 ml Multifood 24/1",
        "price": 240,
        "unit": "KOM"
    },
    {
        "id": 1334,
        "name": "ULJE lavande eterično 10ml  Dev.",
        "price": 267,
        "unit": "KOM"
    },
    {
        "id": 1335,
        "name": "ULJE limun trave eterično 10ml Dev.",
        "price": 350,
        "unit": "KOM"
    },
    {
        "id": 1336,
        "name": "ULJE MAČJA KANDŽA 30ml",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1337,
        "name": "ULJE MAKADAMIJA 100ml",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1338,
        "name": "ULJE maslinovo 0,5 l Allegro",
        "price": 595,
        "unit": "KOM"
    },
    {
        "id": 1339,
        "name": "ULJE maslinovo 0,75 Allegro",
        "price": 850,
        "unit": "KOM"
    },
    {
        "id": 1340,
        "name": "ULJE maslinovo extra vergine 1l CIty 12/1",
        "price": 1065,
        "unit": "KOM"
    },
    {
        "id": 1341,
        "name": "ULJE maslinovo od komine 1l pvc 12/1",
        "price": 495,
        "unit": "KOM"
    },
    {
        "id": 1342,
        "name": "ULJE maslinovo sa belim tartufima 5l",
        "price": 11895,
        "unit": "KOM"
    },
    {
        "id": 1343,
        "name": "ULJE maslinovo u spreju Allegro 200 ml",
        "price": 388,
        "unit": "KOM"
    },
    {
        "id": 1344,
        "name": "ULJE maslinovo YBARRA 0,25l",
        "price": 325,
        "unit": "KOM"
    },
    {
        "id": 1345,
        "name": "ULJE maslinovo YBARRA 0,5l",
        "price": 630,
        "unit": "KOM"
    },
    {
        "id": 1346,
        "name": "ULJE maslinovo YBARRA 1l",
        "price": 1110,
        "unit": "KOM"
    },
    {
        "id": 1347,
        "name": "ULJE mente eterično 10ml  Dev.",
        "price": 276,
        "unit": "KOM"
    },
    {
        "id": 1348,
        "name": "ULJE MIRO 10ml",
        "price": 817,
        "unit": "KOM"
    },
    {
        "id": 1349,
        "name": "ULJE MORINGE 50ml",
        "price": 700,
        "unit": "KOM"
    },
    {
        "id": 1350,
        "name": "ULJE NEROLI 10 ml",
        "price": 669,
        "unit": "KOM"
    },
    {
        "id": 1351,
        "name": "ULJE nevena 30 ml Dev.",
        "price": 205,
        "unit": "KOM"
    },
    {
        "id": 1352,
        "name": "ULJE NIMA 30ml",
        "price": 311,
        "unit": "KOM"
    },
    {
        "id": 1353,
        "name": "ULJE PALMINO 20/1 kanta",
        "price": 168,
        "unit": "L"
    },
    {
        "id": 1354,
        "name": "ULJE pomorandze eterično 10ml Dev.",
        "price": 230,
        "unit": "KOM"
    },
    {
        "id": 1355,
        "name": "ULJE pšeničnih klica 0,25ml",
        "price": 777,
        "unit": "KOM"
    },
    {
        "id": 1356,
        "name": "ULJE pšeničnih klica 100 ml",
        "price": 340,
        "unit": "KOM"
    },
    {
        "id": 1357,
        "name": "ULJE REVITALUM 10 ml",
        "price": 815,
        "unit": "KOM"
    },
    {
        "id": 1358,
        "name": "ULJE ricinusa 100 ml Dev.",
        "price": 295,
        "unit": "KOM"
    },
    {
        "id": 1359,
        "name": "ULJE RICINUSOVO 50ml",
        "price": 216,
        "unit": "KOM"
    },
    {
        "id": 1360,
        "name": "ULJE ruzmarina eteričnob 10 ml DEV",
        "price": 295,
        "unit": "KOM"
    },
    {
        "id": 1361,
        "name": "ULJE RUŽE 5ml",
        "price": 932,
        "unit": "KOM"
    },
    {
        "id": 1362,
        "name": "ULJE SANDAL 15ml",
        "price": 743,
        "unit": "KOM"
    },
    {
        "id": 1363,
        "name": "ULJE semena maline 50 ml",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1364,
        "name": "ULJE SMILJA 10ml",
        "price": 854,
        "unit": "KOM"
    },
    {
        "id": 1365,
        "name": "ULJE suncokreta 1/1 15/1",
        "price": 174,
        "unit": "L"
    },
    {
        "id": 1366,
        "name": "ULJE suncokretovo hladno ceđeno 1/1 Biser",
        "price": 330,
        "unit": "KOM"
    },
    {
        "id": 1367,
        "name": "ULJE SUSAMA 250ml Multifood 6/1",
        "price": 420,
        "unit": "KOM"
    },
    {
        "id": 1368,
        "name": "ULJE ŠARGAREPA seme 10 ml",
        "price": 932,
        "unit": "KOM"
    },
    {
        "id": 1369,
        "name": "ULJE Tajlandski đumbir 15 ml",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1370,
        "name": "ULJE TAMJAN 15ml",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1371,
        "name": "ULJE TAMJANA 10ml Probotanic",
        "price": 437,
        "unit": "KOM"
    },
    {
        "id": 1372,
        "name": "ULJE TIMIJAN 15ml",
        "price": 621,
        "unit": "KOM"
    },
    {
        "id": 1373,
        "name": "ULJE Ylang ylang 10ml",
        "price": 522,
        "unit": "KOM"
    },
    {
        "id": 1374,
        "name": "ULJE žutog nocurka 30ml Dev.",
        "price": 203,
        "unit": "KOM"
    },
    {
        "id": 1375,
        "name": "ULJE žutog noćurka za unutra 30 ml (zelena)",
        "price": 460,
        "unit": "KOM"
    },
    {
        "id": 1376,
        "name": "URMA kandirana 200g tacna 25/1",
        "price": 58,
        "unit": "KOM"
    },
    {
        "id": 1377,
        "name": "URMA sveza krupna 5/1",
        "price": 725,
        "unit": "KG"
    },
    {
        "id": 1378,
        "name": "URMA sveža( 600 g) 12/1",
        "price": 207,
        "unit": "KOM"
    },
    {
        "id": 1379,
        "name": "VAGINALETE  10/1",
        "price": 260,
        "unit": "KOM"
    },
    {
        "id": 1380,
        "name": "Vanil šećer 10g",
        "price": 4.8,
        "unit": "KOM"
    },
    {
        "id": 1381,
        "name": "VANIL šećer kristal 1/1",
        "price": 199,
        "unit": "KG"
    },
    {
        "id": 1382,
        "name": "VANILA ŠIPKA 3 g",
        "price": 430,
        "unit": "KOM"
    },
    {
        "id": 1383,
        "name": "VAPOSALVE za disajne puteve 50ml DEV krema",
        "price": 405,
        "unit": "KOM"
    },
    {
        "id": 1384,
        "name": "VEGETA 2kg  kutija 6/1",
        "price": 1178,
        "unit": "KOM"
    },
    {
        "id": 1385,
        "name": "VENO SALVE gel 100ml",
        "price": 598,
        "unit": "KOM"
    },
    {
        "id": 1386,
        "name": "VINO kupinovo 0.75 l Moć Prirode 6/1",
        "price": 388,
        "unit": "KOM"
    },
    {
        "id": 1387,
        "name": "VIŠNJA smrznuta rf",
        "price": 713,
        "unit": "KG"
    },
    {
        "id": 1388,
        "name": "VIŠNJA susena",
        "price": 2070,
        "unit": "KG"
    },
    {
        "id": 1389,
        "name": "VITAMIN C 1000 liposomalni ampule",
        "price": 1479,
        "unit": "KOM"
    },
    {
        "id": 1390,
        "name": "VITAMIN C 500 10/1",
        "price": 205,
        "unit": "KOM"
    },
    {
        "id": 1391,
        "name": "VITANOVA jagoda 25g 18/1",
        "price": 34,
        "unit": "KOM"
    },
    {
        "id": 1392,
        "name": "VITANOVA narandža 25g 18/1",
        "price": 28,
        "unit": "KOM"
    },
    {
        "id": 1393,
        "name": "VOĆNI MIX smrznuto",
        "price": 360,
        "unit": "KG"
    },
    {
        "id": 1394,
        "name": "VOĆNI nadev jabuka 6/1",
        "price": 866,
        "unit": "KOM"
    },
    {
        "id": 1395,
        "name": "VOĆNI nadev Jagoda 6/1",
        "price": 1242,
        "unit": "KOM"
    },
    {
        "id": 1396,
        "name": "VOĆNI nadev malina 6/1",
        "price": 1730,
        "unit": "KOM"
    },
    {
        "id": 1397,
        "name": "VOĆNI nadev šumsko voće 6/1",
        "price": 1350,
        "unit": "KOM"
    },
    {
        "id": 1398,
        "name": "VOĆNI nadev višnja 6/1",
        "price": 1690,
        "unit": "KOM"
    },
    {
        "id": 1399,
        "name": "WHEY-PROTEIN čokolada 30g 20/1",
        "price": 111,
        "unit": "KOM"
    },
    {
        "id": 1400,
        "name": "WHEY-PROTEIN jagoda 30g 20/1",
        "price": 111,
        "unit": "KOM"
    },
    {
        "id": 1401,
        "name": "WHEY-PROTEIN lešnik 30g 20/1",
        "price": 111,
        "unit": "KOM"
    },
    {
        "id": 1402,
        "name": "WHEY-PROTEIN vanila 30g 20/1",
        "price": 111,
        "unit": "KOM"
    },
    {
        "id": 1403,
        "name": "WHITE fungi prah 50 g Lekovito",
        "price": 1380,
        "unit": "KOM"
    },
    {
        "id": 1404,
        "name": "WHITE MIX bezglutenska smeša 500g 14/1",
        "price": 340,
        "unit": "KOM"
    },
    {
        "id": 1405,
        "name": "ZEOLIT 800 g",
        "price": 427,
        "unit": "KOM"
    },
    {
        "id": 1406,
        "name": "ZLATNA MAKA kapsule 60/1",
        "price": 1110,
        "unit": "KOM"
    },
    {
        "id": 1407,
        "name": "ZVEZDICE bele jestive 20 gr 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1408,
        "name": "ZVEZDICE crvene jestive 20 g 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1409,
        "name": "ZVEZDICE plave jestive 20 g 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1410,
        "name": "ZVEZDICE srebrne jestive 20 g 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1411,
        "name": "ZVEZDICE zlatne jestive 20 g 18/1",
        "price": 88,
        "unit": "KOM"
    },
    {
        "id": 1412,
        "name": "ŽELATIN goveđi 1/1",
        "price": 1000,
        "unit": "KG"
    },
    {
        "id": 1413,
        "name": "ŽELE KOCKA 3/1",
        "price": 267,
        "unit": "KG"
    }
];
