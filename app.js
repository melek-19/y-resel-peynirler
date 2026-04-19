document.addEventListener('DOMContentLoaded', function() {
    const products = [
        { id: 1, name: 'Antep Peyniri', price: 280.0, region: 'Gaziantep, Güneydoğu Anadolu', image: 'antep.webp', description: 'Türkiye\'nin bereketli topraklarından gelen bir başyapıt. Sert, aromatik ve her lokmada zengin bir lezzet yaşayacaksınız. Sofralı yemekler ve üstün tadlar için tercih edilir.' },
        { id: 2, name: 'Ezine Peyniri', price: 320.0, region: 'Çanakkale, Marmara', image: 'ezine peyniri.webp', description: 'Ezine bölgesinin efsanevi peyniri. Beyaz, yumuşak ve taze - klasik Türk sofrasının vazgeçilmezi. Kültürel mirasın tatısını her çığnediğinizde hissedeceksiniz.' },
        { id: 3, name: 'İşli Çerkes Peyniri', price: 290.0, region: 'Rize, Karadeniz', image: 'isli çerkez.webp', description: 'Duman içinde şekillenen bir lezzet hikayesi. Karadeniz\'in mistik aromaları ile tozlu dünya tadını bir araya getirir. Gourmet damaklar için özel olarak tasarlanmış.' },
        { id: 4, name: 'İzmir Tulum Peyniri', price: 310.0, region: 'İzmir, Ege', image: 'izmir tulum.webp', description: 'Ege denizinin altındaki misilleme yapılmış efsanevî peynir. Geleneksel tulum yönteminin mükemmelliğini ve Ege\'nin taze esintisini taşır. Asalet ve lezzet birlikte.' },
        { id: 5, name: 'Kars Gravyeri', price: 340.0, region: 'Kars, Doğu Anadolu', image: 'kars gravyeri.webp', description: 'Yüksek dağlarda yetiştirilen hayvanlardan elde edilen ilk sınıf peynir. Kars Gravyeri, dünyaca ünlü bir şampiyondur - çünkü her gramında mükemmellik vardır. Zengin tadıyla başrolü oynar.' },
        { id: 6, name: 'Konya Küflü Peyniri', price: 300.0, region: 'Konya, İç Anadolu', image: 'konya küflü.webp', description: 'Königlük tadının sembolü. Mavi küfü ile görkemli, kompleks ve sofistike - gerçek peynir meraklıları için. Sosyal etkinliklerde damakların dikkatini çeker.' },
        { id: 7, name: 'Mihaliç Peyniri', price: 330.0, region: 'Balıkesir, Marmara', image: 'mihaliç.webp', description: 'Yüzyılların birikimi ile oluşan bir mükemmellik. Sert, raf ömrü uzun - her zaman elinizde olabilir. Balıkesir\'in gururu, seçkin sofraların asil misafiri.' },
        { id: 8, name: 'Van Otlu Peyniri', price: 350.0, region: 'Van, Doğu Anadolu', image: 'van otlu.webp', description: 'Doğu\'nun en nadir ve arzulanan peyniri. Dağ otlarının doğal aromasıyla zenginleştirilmiş - doğanın saf tadısı. Edirneli, Tokatl, Urfalı - herkes bu peyniri dileyen damak tarafından sevilir.' },
        { id: 9, name: 'Çeçil Peyniri', price: 260.0, region: 'Mardin, Güneydoğu Anadolu', image: 'çeçil peyniri.webp', description: 'Tel halinde, hafif ve lezzetli - Mardin\'in şirin hazinesi. Her telinde taze tadı taşır. Hafif yapısıyla pratik, zengin yapısıyla tatmin edici - seçkin zevklerin favorisi.' }
    ];

    const productsDiv = document.getElementById('products');
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div>
                <h3>${product.name}</h3>
                <p><strong>Yöre:</strong> ${product.region}</p>
                <p><strong>Fiyat:</strong> ${product.price} TL/kg</p>
                <p style="font-size: 0.9rem; color: #666; margin: 0.8rem 0; line-height: 1.5;">${product.description}</p>
                <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Sepete Ekle</button>
            </div>
        `;
        productsDiv.appendChild(productDiv);
    });
});