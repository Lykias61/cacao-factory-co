if (window.siteEnglish) {
  const categories = {
    "Tatlılar": "Desserts",
    "Kruvasanlar": "Croissants",
    "Sıcak kahveler": "Hot Coffees",
    "Soğuk kahveler": "Iced Coffees",
    "Mokteyller": "Mocktails",
    "Kahvaltı": "Breakfast",
    "Kruvasan sandviçler": "Croissant Sandwiches",
    "Sıcak içecekler": "Hot Drinks",
    "Bitki çayları": "Herbal Teas",
    "Soğuk içecekler": "Cold Drinks",
    "Milkshake": "Milkshakes",
    "Detoks içecekleri": "Detox Drinks",
    "Bowl": "Bowls",
    "Frozen": "Frozen Drinks",
    "Ekstralar": "Extras"
  };
  const products = {
    "007-abelia": {
      "desc": "Plain cake, Bueno hazelnut cream, banana, hazelnut pieces, Belgian milk chocolate"
    },
    "008-aloevera": {
      "desc": "Pistachio cream, plain cream, cocoa cake, banana, Belgian milk chocolate, whipped cream, strawberries, ground pistachios"
    },
    "009-aster": {
      "desc": "Cocoa cake, Belgian white chocolate, Belgian milk chocolate, red berry cream, whipped cream, strawberries, blackberries"
    },
    "010-berry-velvet": {
      "desc": "Blueberry cream, plain cream, blackberries, strawberries, red velvet cake, whipped cream, Belgian milk chocolate"
    },
    "011-bery-glow": {
      "desc": "Plain cream, blackberries, raspberry extract, red velvet cake, Belgian milk chocolate, strawberries, white Crispearls"
    },
    "012-blossom": {
      "desc": "Plain cream, banana, strawberries, Belgian milk chocolate, crêpe flakes, white Crispearls, hazelnut pieces"
    },
    "013-cacao-cream": {
      "desc": "Devil’s food cake, ice cream, banana, sour cherries, crêpe flakes, Belgian milk chocolate, white Crispearls"
    },
    "014-cosmos": {
      "desc": "Cocoa cake, plain cream, white Crispearls, Belgian milk chocolate, dark Crispearls"
    },
    "015-dark-orange": {
      "desc": "Orange cream, cookie, sour cherries, Belgian dark chocolate, white Crispearls"
    },
    "016-dubai-krep": {
      "name": "Dubai Crêpe",
      "desc": "Crêpe, Dubai-style filling, Belgian milk chocolate, Belgian white chocolate, ground pistachios"
    },
    "017-figue": {
      "desc": "Fig cream, plain cake, walnuts, pumpkin filling"
    },
    "018-fiorneve": {
      "desc": "Red velvet cake, apple and cinnamon cream, brown sugar, apple, Belgian milk chocolate, caramelised apple"
    },
    "019-fistora": {
      "desc": "Devil’s food cake, plain cream, Dubai-style cream, shredded kataifi pastry, Belgian milk chocolate, Belgian dark chocolate, ground pistachios"
    },
    "020-grass": {
      "desc": "Hazelnut cream, milk chocolate, hazelnut pieces, crêpe flakes, caramelised banana"
    },
    "021-iris": {
      "name": "Iris",
      "desc": "Pineapple cream, devil’s food cake, blackberries, flaked almonds, Belgian milk chocolate, dark Crispearls"
    },
    "022-jasmine": {
      "desc": "Plain cream, strawberries, banana, crêpe flakes, Belgian milk chocolate, whipped cream"
    },
    "023-julius": {
      "desc": "Cocoa cake, espresso, plain cream, espresso bean"
    },
    "024-lavinia": {
      "desc": "Blueberry cream, cookie, Belgian milk chocolate, strawberries, white Crispearls"
    },
    "025-lily": {
      "desc": "Cocoa cake, plain cream, banana, crêpe flakes, Belgian milk chocolate, ground pistachios, hazelnut pieces, strawberries"
    },
    "026-lemon-aura": {
      "desc": "Plain cake, mango cream, flaked almonds, strawberries, lemon extract, currants"
    },
    "027-lotus": {
      "desc": "Cocoa cake, Lotus spread, Belgian milk chocolate, Lotus biscuit, Lotus biscuit pieces"
    },
    "028-lydia": {
      "desc": "Red velvet cake, plain cream, strawberries, blackberries, blueberry cream, Belgian milk chocolate"
    },
    "029-manca": {
      "desc": "Orange cream, devil’s food cake, banana, hazelnut pieces, white Crispearls, Belgian milk chocolate"
    },
    "030-nucifera": {
      "desc": "Coconut cream, kiwi, plain cake, flaked almonds, milk chocolate"
    },
    "031-oasis": {
      "desc": "Dubai-style filling, pistachio cream, cocoa cake, milk chocolate, ground pistachios"
    },
    "032-orange-bills": {
      "desc": "Devil’s food cake, espresso, orange cream, dark chocolate, orange slice, espresso bean"
    },
    "033-peony": {
      "desc": "French éclair, pistachio cream, milk chocolate, dark Crispearls, white Crispearls"
    },
    "034-popcorn": {
      "desc": "Popcorn cream, crêpe flakes, milk chocolate, flaked almonds"
    },
    "035-roll-krep": {
      "name": "Rolled Crêpe",
      "desc": "Crêpe, plain cream, banana, strawberries, crêpe flakes, ground pistachios, flaked almonds, Belgian milk chocolate, Belgian white chocolate"
    },
    "037-orman-meyveli-cheesecake": {
      "name": "Forest Berry Cheesecake",
      "desc": "Lotus biscuit, butter, vanilla syrup, labneh, cream, egg, sour cherries, blackberries"
    },
    "038-squash": {
      "desc": "Pumpkin filling, plain cream, milk chocolate, tahini, walnuts"
    },
    "039-thistle-cream": {
      "desc": "Scottish cream, plain cream, sour cherries, cookie, milk chocolate, whipped cream"
    },
    "040-velmora": {
      "desc": "Cookie, pineapple cream, sour cherries, strawberries, Belgian white chocolate, Belgian milk chocolate, crêpe flakes, white Crispearls"
    },
    "041-cikolatali-kruvasan": {
      "name": "Chocolate Croissant",
      "desc": "Belgian milk chocolate, icing sugar"
    },
    "042-dubai-kruvasan": {
      "name": "Dubai Croissant",
      "desc": "Pistachio cream, Dubai-style filling, ground pistachios, milk chocolate"
    },
    "043-findik-kremali-kruvasan": {
      "name": "Hazelnut Cream Croissant",
      "desc": "Hazelnut cream, chopped hazelnuts, banana, Belgian milk chocolate, icing sugar, crêpe flakes"
    },
    "044-lotus-kruvasan": {
      "name": "Lotus Croissant",
      "desc": "Lotus spread, Lotus biscuits, Lotus biscuit pieces, Belgian milk chocolate"
    },
    "045-mini-kruvasan": {
      "name": "Mini Croissants",
      "desc": "Four mini croissants"
    },
    "046-roll-kruvasan-kirmizi-meyveli": {
      "name": "Red Berry Croissant Roll",
      "desc": "Forest berry cream, icing sugar, blackberries, strawberries, Belgian white chocolate, crêpe flakes"
    },
    "047-roll-kruvasan-sade-kremali": {
      "name": "Cream Croissant Roll",
      "desc": "Plain cream, banana, strawberries, Belgian milk chocolate, crêpe flakes"
    },
    "048-sade-kremali-kruvasan": {
      "name": "Cream-Filled Croissant",
      "desc": "Plain cream, banana, strawberries, Belgian milk chocolate, crêpe flakes, hazelnut pieces"
    },
    "051-aci-portakal-latte": {
      "name": "Bitter Orange Latte"
    },
    "055-cappucino": {
      "name": "Cappuccino"
    },
    "059-demleme-klasik-filtre-kahve": {
      "name": "Classic Filter Coffee"
    },
    "061-double-turk-kahvesi": {
      "name": "Double Turkish Coffee"
    },
    "064-karamel-latte": {
      "name": "Caramel Latte"
    },
    "066-karamel-mocha": {
      "name": "Caramel Mocha"
    },
    "068-pekan-coconat-latte": {
      "name": "Pecan Coconut Latte"
    },
    "070-turk-kahvesi": {
      "name": "Turkish Coffee"
    },
    "071-vanilya-karamel-latte": {
      "name": "Vanilla Caramel Latte"
    },
    "073-vanilya-latte": {
      "name": "Vanilla Latte"
    },
    "074-ice-americano": {
      "name": "Iced Americano"
    },
    "075-ice-filtre-kahve": {
      "name": "Iced Filter Coffee"
    },
    "076-ice-karamel-latte": {
      "name": "Iced Caramel Latte"
    },
    "077-ice-latte": {
      "name": "Iced Latte"
    },
    "078-ice-mocha": {
      "name": "Iced Mocha"
    },
    "079-ice-vanilya-karamel-latte": {
      "name": "Iced Vanilla Caramel Latte"
    },
    "080-ice-white-mocha": {
      "name": "Iced White Mocha"
    },
    "107-ibiza": {
      "name": "Ibiza",
      "desc": "Blue bitter orange, lavender, lemonade, butterfly pea tea"
    },
    "108-monaco": {
      "desc": "Blue bitter orange, rose, lemonade, hibiscus tea, dried rose"
    },
    "109-portofino": {
      "desc": "Watermelon, lychee, lemonade, hibiscus tea, lime"
    },
    "110-rio": {
      "desc": "Apple syrup, mint, lemonade, butterfly pea tea, lime"
    },
    "000-iki-kisilik-cacao-kahvalti": {
      "name": "Cacao Breakfast for Two",
      "desc": "Charcuterie platter, cheese platter, selection of sauces and jams, simit, croissant, bread, fruit platter, boiled egg, salad platter, French fries, sausage, crispy rolled pastries, crispy potato bites, chocolate and unlimited tea"
    },
    "001-iki-kisilik-kahvalti-menemenli": {
      "name": "Breakfast for Two with Menemen",
      "desc": "Menemen, pan-fried eggs, charcuterie platter, cheese platter, selection of sauces and jams, simit, croissant, bread, fruit platter, boiled egg, salad platter, French fries, sausage, crispy rolled pastries, crispy potato bites, chocolate and unlimited tea"
    },
    "002-menemen": {
      "desc": "Menemen"
    },
    "003-omlet": {
      "name": "Omelette",
      "desc": "Omelette for one"
    },
    "004-sahanda-yumurta": {
      "name": "Pan-Fried Eggs",
      "desc": "Pan-fried eggs"
    },
    "005-tek-kisilik-cacao-kahvalti": {
      "name": "Cacao Breakfast for One",
      "desc": "Charcuterie platter, cheese platter, selection of sauces and jams, simit, croissant, bread, fruit platter, boiled egg, salad platter, French fries"
    },
    "006-kuymak": {
      "desc": "Kuymak"
    },
    "049-jambon-kasar-kruvasan": {
      "name": "Beef Ham & Kaşar Cheese Croissant",
      "desc": "Croissant, house sauce, curly lettuce, kaşar cheese, beef ham, tomato"
    },
    "050-omlet-kruvasan": {
      "name": "Omelette Croissant",
      "desc": "Omelette in a butter croissant, smoked turkey, cheese, fresh lettuce and house cheese sauce"
    },
    "081-beyaz-sicak-cikolata": {
      "name": "White Hot Chocolate"
    },
    "082-cay": {
      "name": "Turkish Tea"
    },
    "083-fincan-cay": {
      "name": "Cup of Tea"
    },
    "084-sahlep": {
      "name": "Salep"
    },
    "085-sutlu-sicak-cikolata": {
      "name": "Milk Hot Chocolate"
    },
    "086-ahududu-cilek-cayi": {
      "name": "Raspberry & Strawberry Tea",
      "desc": "Honey, lemon slice"
    },
    "087-ekinezya-portakal-cicegi-cayi": {
      "name": "Echinacea & Orange Blossom Tea",
      "desc": "Honey, lemon slice"
    },
    "088-elma-tarcin-cayi": {
      "name": "Apple & Cinnamon Tea",
      "desc": "Honey, lemon slice"
    },
    "089-ihlamur-cayi": {
      "name": "Linden Tea",
      "desc": "Honey, lemon slice"
    },
    "090-kis-cayi": {
      "name": "Winter Tea",
      "desc": "Honey, lemon slice"
    },
    "091-mango-gul-cayi": {
      "name": "Mango & Rose Tea",
      "desc": "Honey, lemon slice"
    },
    "092-yaseminli-yesilcay": {
      "name": "Jasmine Green Tea",
      "desc": "Honey, lemon slice"
    },
    "093-berry-hibiscus": {
      "desc": "Hibiscus tea, Menta Cubana, blackberries, pomegranate"
    },
    "094-blueberry-limonata": {
      "name": "Blueberry Lemonade"
    },
    "095-cool-lime": {
      "desc": "Lime, Menta Cubana, mint"
    },
    "097-cilekli-limonata": {
      "name": "Strawberry Lemonade"
    },
    "098-limonata": {
      "name": "Lemonade"
    },
    "099-naneli-limonata": {
      "name": "Mint Lemonade"
    },
    "100-portakal-suyu": {
      "name": "Orange Juice"
    },
    "101-soda": {
      "name": "Sparkling Mineral Water"
    },
    "102-su": {
      "name": "Water"
    },
    "103-cikolata-milkshake": {
      "name": "Chocolate Milkshake"
    },
    "104-cilek-milkshake": {
      "name": "Strawberry Milkshake"
    },
    "105-muz-milkshake": {
      "name": "Banana Milkshake"
    },
    "106-vanilya-milkshake": {
      "name": "Vanilla Milkshake"
    },
    "115-bogurtlenli-bowl": {
      "name": "Blackberry Bowl"
    },
    "116-hindistan-cevizli-bowl": {
      "name": "Coconut Bowl"
    },
    "117-ananas-frozen": {
      "name": "Frozen Pineapple"
    },
    "118-bogurtlen-frozen": {
      "name": "Frozen Blackberry"
    },
    "119-cilek-frozen": {
      "name": "Frozen Strawberry"
    },
    "120-karadut-frozen": {
      "name": "Frozen Black Mulberry"
    },
    "121-mango-ananas-frozen": {
      "name": "Frozen Mango & Pineapple"
    },
    "122-cookie-tabagi": {
      "name": "Cookie Plate",
      "desc": "Two cookies"
    },
    "123-cilek-kaplama": {
      "name": "Coated Strawberries"
    },
    "124-dondurma": {
      "name": "Ice Cream"
    },
    "126-kivi-cilek-salatasi": {
      "name": "Kiwi & Strawberry Salad"
    },
    "127-meyve-salatasi": {
      "name": "Fruit Salad"
    },
    "128-patates-kizartmasi": {
      "name": "French Fries"
    },
    "129-pot-cikolata": {
      "name": "Chocolate Pot"
    }
  };
  for (const category of cacaoMenu) {
    category.name = categories[category.name] || category.name;
    for (const product of category.products) {
      const key = product.img.split('/').pop().replace(/\.webp$/, '');
      Object.assign(product, products[key]);
    }
  }
}
