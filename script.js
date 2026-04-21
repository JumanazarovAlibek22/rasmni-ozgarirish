  (function() {
        // 1. FON RASMLARI RO‘YXATI (chiroyli va har xil)
        const backgrounds = [
            "https://picsum.photos/id/104/1920/1080",   // toza tabiat, it va ko‘l
            "https://picsum.photos/id/15/1920/1080",    // yaproqli o'rmon
            "https://picsum.photos/id/29/1920/1080",    // shahar, arxitektura
            "https://picsum.photos/id/39/1920/1080",    // g‘or va o‘rmon
            "https://picsum.photos/id/96/1920/1080",    // tog‘ yo‘li
            "https://picsum.photos/id/169/1920/1080",   // quyosh botishi, daraxt
            "https://picsum.photos/id/155/1920/1080",   // osmon, bulutlar
            "https://picsum.photos/id/42/1920/1080"     // pianino, romantik
        ];

        // 2. HAR BIR FONGA MOS STYLE CLASS VA LABEL
        // styleClass: kartaga qo‘shiladigan class nomi
        // styleName: ko‘rinadigan uslub nomi
        const styleMap = [
            { class: "", styleName: "🌿 Tabiiy yumshoq" },                // indeks 0
            { class: "style-dark", styleName: "🌙 Qorong'u glamur" },     // indeks 1
            { class: "style-glass", styleName: "🔮 Shisha (Glassmorphism)" }, // 2
            { class: "style-neon", styleName: "⚡ Neon tunda" },           // 3
            { class: "style-soft", styleName: "🍂 Kremli yumshoq" }        // 4
        ];
        
        // Har bir fon rasmiga mos keladigan uslub indeksini belgilaymiz (o‘zgaruvchanlik va moslik)
        // Qiziqarli bo‘lishi uchun fon va uslub bir-biriga bog‘liq, lekin ba’zida takror bo‘lishi mumkin.
        // Biz har bir bosganda birgalikda fon va uslubni oshiramiz (siklik)
        // Quyidagi massiv: har bir background uchun qaysi styleMap index ishlatilishini aniqlaymiz.
        // Yoki oddiyroq: index bo‘yicha aylantirish. Lekin har safar oldingisidan farqli bo‘lishi uchun.
        // Eng chiroyli: ketma-ketlikda background aylanadi va style ham aylanadi (5 xil style, 8 ta fon)
        // Ammo style o‘zgarishi 5 xil bo‘lgani uchun: styleIndex = backgroundIndex % styleMap.length
        // SHUNDA QILAMIZ: har bir yangi rasmda yangi style class qo‘shiladi.
        
        // Holatni saqlash
        let currentBgIndex = 0;    // hozirgi fon indeksi
        let currentStyleClass = "";  // hozirgi class nomi (default "")
        
        const bodyEl = document.body;
        const cardEl = document.getElementById("appCard");
        const styleLabelSpan = document.getElementById("styleLabel");
        const changeBtn = document.getElementById("changeBtn");
        
        // Funksiya: fon va uslubni o‘zgartirish (index bo‘yicha)
        function applyBackgroundAndStyle(bgIndex) {
            // 1. Fonni o‘zgartirish
            const newBgUrl = backgrounds[bgIndex % backgrounds.length];
            bodyEl.style.backgroundImage = `url('${newBgUrl}')`;
            
            // 2. Uslubni aniqlash: styleMap ichidan bgIndex ga mos keladiganini olamiz
            //    Har xil bo‘lishi uchun bgIndex % styleMap.length
            const styleObj = styleMap[bgIndex % styleMap.length];
            const newStyleClass = styleObj.class;
            const newStyleName = styleObj.styleName;
            
            // 3. Eski classlarni olib tashlash (style-dark, style-glass, style-neon, style-soft)
            //    Lekin default classlarni saqlaymiz. "style-dark" vs boshqalarni filter qilish.
            const styleClasses = ["style-dark", "style-glass", "style-neon", "style-soft"];
            styleClasses.forEach(cls => {
                if (cardEl.classList.contains(cls)) {
                    cardEl.classList.remove(cls);
                }
            });
            // Yangi class qo‘shish (agar bo‘sh string bo‘lsa hech narsa qo‘shilmaydi)
            if (newStyleClass && newStyleClass.trim() !== "") {
                cardEl.classList.add(newStyleClass);
            }
            
            // 4. Labelni yangilash
            styleLabelSpan.textContent = `🎭 Uslub: ${newStyleName}`;
            
            // 5. Joriy classni eslab qolish (faqat ko‘rinish uchun)
            currentStyleClass = newStyleClass;
        }
        
        // Tugma bosilganda: keyingi rasm + style o‘zgaradi
        function nextBackground() {
            // indexni oshirish (siklik)
            currentBgIndex = (currentBgIndex + 1) % backgrounds.length;
            applyBackgroundAndStyle(currentBgIndex);
            
            // Qo‘shimcha effekt: tugma bosilganda kichik animatsiya (ixtiyoriy)
            changeBtn.style.transform = "scale(0.96)";
            setTimeout(() => {
                changeBtn.style.transform = "";
            }, 120);
        }
        
        // Dastlabki yuklashda random yoki birinchi rasmni qo‘llaymiz, lekin aynan index 0 bilan boshlaymiz.
        // Ammo qiziqarli bo‘lsin: birinchi yuklanishda random qilaylik? yoki default index 0. Hozir index 0 da boshlaymiz.
        // Agar random istasangiz, quyidagi qatorni ishga tushirish mumkin:
        // currentBgIndex = Math.floor(Math.random() * backgrounds.length);
        // Boshida tasodifiy bo‘lsin, lekin style mos tushadi.
        currentBgIndex = Math.floor(Math.random() * backgrounds.length);
        applyBackgroundAndStyle(currentBgIndex);
        
        // Tugmaga hodisa biriktirish
        changeBtn.addEventListener("click", nextBackground);
        
        // Bonus: klaviaturadan "ArrowRight" yoki "Space" bilan ham o‘zgartirish mumkin (qulay)
        window.addEventListener("keydown", (e) => {
            if (e.code === "Space" || e.code === "ArrowRight" || e.code === "ArrowUp") {
                e.preventDefault();  // space sahifani pastga aylantirmasin
                nextBackground();
            } else if (e.code === "ArrowLeft") {
                // chap strelka orqaga qaytarish (iste'molchi xohlasa)
                e.preventDefault();
                currentBgIndex = (currentBgIndex - 1 + backgrounds.length) % backgrounds.length;
                applyBackgroundAndStyle(currentBgIndex);
            }
        });
        
        // Konsolga chiroyli xabar
        console.log("✅ Fon rasmi va style o‘zgartiruvchi tayyor! Tugmani bosing yoki → strelka/space bosing.");
    })();