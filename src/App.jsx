import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════
   FONTS & THEME
═══════════════════════════════════════════════════════ */
const FontLoader = ({ dark }) => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Cinzel:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'DM Sans',sans-serif;background:${dark?"#0A0A0A":"#F5F0E8"};color:${dark?"#F0F0F0":"#1A1A1A"};transition:background .4s,color .4s}
    h1,h2,h3{font-family:'Cormorant Garamond',serif}
    @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes spin{to{transform:rotate(360deg)}}
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-thumb{background:#8B0000;border-radius:2px}
    select option{background:${dark?"#1E1E1E":"#fff"};color:${dark?"#F0F0F0":"#1A1A1A"}}
    input::placeholder,textarea::placeholder{color:${dark?"#555":"#AAA"}}
  `}</style>
);

/* ═══════════════════════════════════════════════════════
   TRADUCTIONS — 7 LANGUES
═══════════════════════════════════════════════════════ */
const LANG = {
  fr:{flag:"🇫🇷",label:"Français",appName:"Kalko",tagline:"Trouvez le meilleur coin pour manger",subtagline:"partout à Madagascar",chooseCity:"Choisissez votre ville",explore:"Explorer",top:"Top",premium:"Premium",policy:"Charte",dashboard:"Admin",login:"Connexion",logout:"Déconnexion",profile:"Mon profil",myReviews:"Mes avis",myFavorites:"Mes favoris",mySubscription:"Mon abonnement",search:"Un mot suffit : pizza, romazava, sushi...",district:"Quartier",category:"Catégorie",reset:"Réinitialiser",noResult:"Aucun résultat",infos:"Infos",contact:"Contact",reviews:"Avis",rate:"Noter",subscribe:"Abonnements",free:"Gratuit",perMonth:"/ mois",forever:"pour toujours",startFree:"Commencer gratuitement",subscribePremium:"S'abonner Premium",becomePartner:"Devenir Partenaire",payWhatsapp:"Payer via WhatsApp",payInfo:"Envoyez le paiement via MVola au +261344302429 puis confirmez ici.",loginTitle:"Bienvenue sur Kalko",loginSub:"Connectez-vous pour noter et sauvegarder vos restaurants",withGoogle:"Continuer avec Google",withFacebook:"Continuer avec Facebook",withEmail:"Continuer avec Email",emailPh:"Email",passwordPh:"Mot de passe",namePh:"Nom complet",createAccount:"Créer un compte",alreadyAccount:"Déjà un compte ?",noAccount:"Pas de compte ?",connect:"Se connecter",adminTitle:"Tableau de bord Admin",adminSub:"Gestion des abonnements Kalko",subscribers:"Abonnés",activate:"Activer",deactivate:"Désactiver",active:"Actif",inactive:"Inactif",endDate:"Fin",publishReview:"Publier mon avis",reviewPh:"Décrivez votre expérience...",globalNote:"Note globale",thankReview:"Merci pour votre avis !",thankReviewSub:"Votre contribution aide toute la communauté Kalko.",recommended:"RECOMMANDÉ",vip:"VIP",founder:"Fondatrice & Conceptrice",payments:"Paiements acceptés",cities:"Villes",rights:"Tous droits réservés",editProfile:"Modifier",saveProfile:"Enregistrer",currentPlan:"Plan actuel",noSubscription:"Aucun abonnement actif",renewSubscription:"Renouveler",languages:"Langues",modeJour:"Mode jour",modeNuit:"Mode nuit",addRestaurant:"+ Ajouter",addToFav:"Ajouter aux favoris",removeFromFav:"Retirer des favoris"},
  mg:{flag:"🇲🇬",label:"Malagasy",appName:"Kalko",tagline:"Hahita ny toerana tsara indrindra hisakafo",subtagline:"eran'i Madagasikara",chooseCity:"Misafidiana ny tanananao",explore:"Hikaroka",top:"Tsara",premium:"Premium",policy:"Fitsipika",dashboard:"Admin",login:"Hiditra",logout:"Hiala",profile:"Ny kaontiko",myReviews:"Ny hevitrako",myFavorites:"Ny tiana",mySubscription:"Ny famandrihana",search:"Teny iray ampy...",district:"Fokontany",category:"Karazana",reset:"Averina",noResult:"Tsy hita",infos:"Fampahalalana",contact:"Mifandray",reviews:"Hevitra",rate:"Manome tarika",subscribe:"Famandrihana",free:"Maimaim-poana",perMonth:"/ volana",forever:"mandrakizay",startFree:"Atombohy",subscribePremium:"Premium",becomePartner:"Mpiara-miasa",payWhatsapp:"Alefa amin'ny WhatsApp",payInfo:"Alefa ny vola amin'ny MVola +261344302429.",loginTitle:"Tonga soa eto Kalko",loginSub:"Midira mba hanome tarika",withGoogle:"Google",withFacebook:"Facebook",withEmail:"Email",emailPh:"Emailinao",passwordPh:"Teny miafina",namePh:"Anaranao",createAccount:"Hamorona kaonty",alreadyAccount:"Misy kaonty ?",noAccount:"Tsy misy kaonty ?",connect:"Midira",adminTitle:"Fitantanana Admin",adminSub:"Fitantanana ny famandrihana",subscribers:"Mpikambana",activate:"Ampandeha",deactivate:"Atsaharo",active:"Miasa",inactive:"Tsy miasa",endDate:"Farany",publishReview:"Omeo",reviewPh:"Lazao ny fihetsikao...",globalNote:"Tarika",thankReview:"Misaotra !",thankReviewSub:"Manampy ny fiaraha-monina Kalko.",recommended:"TSARA",vip:"VIP",founder:"Mpanorina",payments:"Fandoavana",cities:"Tanana",rights:"Zo voatokana",editProfile:"Hanova",saveProfile:"Tehirizo",currentPlan:"Drafitra",noSubscription:"Tsy misy famandrihana",renewSubscription:"Havaozina",languages:"Fiteny",modeJour:"Mazava",modeNuit:"Alina",addRestaurant:"+ Hanampy",addToFav:"Tiana",removeFromFav:"Esorina"},
  en:{flag:"🇬🇧",label:"English",appName:"Kalko",tagline:"Find the best place to eat",subtagline:"all over Madagascar",chooseCity:"Choose your city",explore:"Explore",top:"Top",premium:"Premium",policy:"Policy",dashboard:"Admin",login:"Login",logout:"Logout",profile:"My profile",myReviews:"My reviews",myFavorites:"My favorites",mySubscription:"My subscription",search:"One word is enough: pizza, sushi...",district:"District",category:"Category",reset:"Reset",noResult:"No results",infos:"Info",contact:"Contact",reviews:"Reviews",rate:"Rate",subscribe:"Subscriptions",free:"Free",perMonth:"/ month",forever:"forever",startFree:"Start for free",subscribePremium:"Subscribe Premium",becomePartner:"Become a Partner",payWhatsapp:"Pay via WhatsApp",payInfo:"Send payment via MVola to +261344302429 then confirm here.",loginTitle:"Welcome to Kalko",loginSub:"Sign in to rate and save your favorites",withGoogle:"Continue with Google",withFacebook:"Continue with Facebook",withEmail:"Continue with Email",emailPh:"Email",passwordPh:"Password",namePh:"Full name",createAccount:"Create account",alreadyAccount:"Already have an account?",noAccount:"No account yet?",connect:"Sign in",adminTitle:"Admin Dashboard",adminSub:"Subscription management",subscribers:"Subscribers",activate:"Activate",deactivate:"Deactivate",active:"Active",inactive:"Inactive",endDate:"End date",publishReview:"Publish",reviewPh:"Describe your experience...",globalNote:"Overall rating",thankReview:"Thank you!",thankReviewSub:"Your review helps the Kalko community.",recommended:"RECOMMENDED",vip:"VIP",founder:"Founder & Designer",payments:"Accepted payments",cities:"Cities",rights:"All rights reserved",editProfile:"Edit",saveProfile:"Save",currentPlan:"Current plan",noSubscription:"No active subscription",renewSubscription:"Renew",languages:"Languages",modeJour:"Day mode",modeNuit:"Night mode",addRestaurant:"+ Add",addToFav:"Add to favorites",removeFromFav:"Remove"},
  zh:{flag:"🇨🇳",label:"中文",appName:"Kalko",tagline:"在马达加斯加找到最好的餐厅",subtagline:"遍布全岛",chooseCity:"选择您的城市",explore:"探索",top:"排行",premium:"高级",policy:"政策",dashboard:"管理",login:"登录",logout:"退出",profile:"我的账户",myReviews:"我的评论",myFavorites:"我的收藏",mySubscription:"我的订阅",search:"一个词就够了：披萨，寿司...",district:"区域",category:"类别",reset:"重置",noResult:"没有结果",infos:"信息",contact:"联系",reviews:"评论",rate:"评分",subscribe:"订阅",free:"免费",perMonth:"/ 月",forever:"永久",startFree:"免费开始",subscribePremium:"订阅高级版",becomePartner:"成为合作伙伴",payWhatsapp:"通过WhatsApp支付",payInfo:"通过MVola发送付款至+261344302429",loginTitle:"欢迎来到Kalko",loginSub:"登录以评分和保存您的最爱",withGoogle:"使用Google继续",withFacebook:"使用Facebook继续",withEmail:"使用电子邮件继续",emailPh:"电子邮件",passwordPh:"密码",namePh:"全名",createAccount:"创建账户",alreadyAccount:"已有账户？",noAccount:"还没有账户？",connect:"登录",adminTitle:"管理员仪表板",adminSub:"订阅管理",subscribers:"订阅者",activate:"激活",deactivate:"停用",active:"活跃",inactive:"非活跃",endDate:"结束日期",publishReview:"发布",reviewPh:"描述您的体验...",globalNote:"总体评分",thankReview:"谢谢！",thankReviewSub:"您的评论帮助了Kalko社区。",recommended:"推荐",vip:"VIP",founder:"创始人",payments:"接受的付款",cities:"城市",rights:"版权所有",editProfile:"编辑",saveProfile:"保存",currentPlan:"当前计划",noSubscription:"没有有效订阅",renewSubscription:"续订",languages:"语言",modeJour:"白天",modeNuit:"夜晚",addRestaurant:"+ 添加",addToFav:"收藏",removeFromFav:"取消收藏"},
  ar:{flag:"🇸🇦",label:"العربية",appName:"كالكو",tagline:"اعثر على أفضل مطعم",subtagline:"في جميع أنحاء مدغشقر",chooseCity:"اختر مدينتك",explore:"استكشاف",top:"الأفضل",premium:"مميز",policy:"السياسة",dashboard:"الإدارة",login:"دخول",logout:"خروج",profile:"ملفي",myReviews:"تقييماتي",myFavorites:"مفضلاتي",mySubscription:"اشتراكي",search:"كلمة واحدة تكفي...",district:"الحي",category:"الفئة",reset:"إعادة",noResult:"لا نتائج",infos:"معلومات",contact:"اتصال",reviews:"تقييمات",rate:"قيّم",subscribe:"الاشتراكات",free:"مجاني",perMonth:"/ شهر",forever:"للأبد",startFree:"ابدأ مجاناً",subscribePremium:"اشترك مميز",becomePartner:"كن شريكاً",payWhatsapp:"ادفع عبر واتساب",payInfo:"أرسل الدفع عبر MVola إلى +261344302429",loginTitle:"مرحباً في كالكو",loginSub:"سجل الدخول لتقييم مطاعمك",withGoogle:"Google",withFacebook:"Facebook",withEmail:"البريد الإلكتروني",emailPh:"البريد الإلكتروني",passwordPh:"كلمة المرور",namePh:"الاسم الكامل",createAccount:"إنشاء حساب",alreadyAccount:"لديك حساب؟",noAccount:"ليس لديك حساب؟",connect:"دخول",adminTitle:"لوحة الإدارة",adminSub:"إدارة الاشتراكات",subscribers:"المشتركون",activate:"تفعيل",deactivate:"إلغاء",active:"نشط",inactive:"غير نشط",endDate:"الانتهاء",publishReview:"نشر",reviewPh:"صف تجربتك...",globalNote:"التقييم",thankReview:"شكراً!",thankReviewSub:"مراجعتك تساعد مجتمع كالكو.",recommended:"موصى به",vip:"VIP",founder:"المؤسسة",payments:"طرق الدفع",cities:"المدن",rights:"جميع الحقوق",editProfile:"تعديل",saveProfile:"حفظ",currentPlan:"الخطة",noSubscription:"لا يوجد اشتراك",renewSubscription:"تجديد",languages:"اللغات",modeJour:"نهار",modeNuit:"ليل",addRestaurant:"+ إضافة",addToFav:"حفظ",removeFromFav:"إزالة"},
  de:{flag:"🇩🇪",label:"Deutsch",appName:"Kalko",tagline:"Finden Sie die besten Restaurants",subtagline:"in ganz Madagaskar",chooseCity:"Wählen Sie Ihre Stadt",explore:"Erkunden",top:"Top",premium:"Premium",policy:"Richtlinie",dashboard:"Admin",login:"Anmelden",logout:"Abmelden",profile:"Mein Profil",myReviews:"Meine Bewertungen",myFavorites:"Meine Favoriten",mySubscription:"Mein Abonnement",search:"Ein Wort reicht: Pizza, Sushi...",district:"Bezirk",category:"Kategorie",reset:"Zurücksetzen",noResult:"Keine Ergebnisse",infos:"Info",contact:"Kontakt",reviews:"Bewertungen",rate:"Bewerten",subscribe:"Abonnements",free:"Kostenlos",perMonth:"/ Monat",forever:"für immer",startFree:"Kostenlos starten",subscribePremium:"Premium abonnieren",becomePartner:"Partner werden",payWhatsapp:"Über WhatsApp bezahlen",payInfo:"Senden Sie die Zahlung über MVola an +261344302429",loginTitle:"Willkommen bei Kalko",loginSub:"Melden Sie sich an, um zu bewerten",withGoogle:"Mit Google",withFacebook:"Mit Facebook",withEmail:"Mit E-Mail",emailPh:"E-Mail",passwordPh:"Passwort",namePh:"Vollständiger Name",createAccount:"Konto erstellen",alreadyAccount:"Bereits ein Konto?",noAccount:"Noch kein Konto?",connect:"Anmelden",adminTitle:"Admin-Dashboard",adminSub:"Abonnementverwaltung",subscribers:"Abonnenten",activate:"Aktivieren",deactivate:"Deaktivieren",active:"Aktiv",inactive:"Inaktiv",endDate:"Enddatum",publishReview:"Veröffentlichen",reviewPh:"Beschreiben Sie Ihre Erfahrung...",globalNote:"Gesamtbewertung",thankReview:"Danke!",thankReviewSub:"Ihre Bewertung hilft der Kalko-Community.",recommended:"EMPFOHLEN",vip:"VIP",founder:"Gründerin",payments:"Akzeptierte Zahlungen",cities:"Städte",rights:"Alle Rechte vorbehalten",editProfile:"Bearbeiten",saveProfile:"Speichern",currentPlan:"Aktueller Plan",noSubscription:"Kein Abonnement",renewSubscription:"Erneuern",languages:"Sprachen",modeJour:"Tagesmodus",modeNuit:"Nachtmodus",addRestaurant:"+ Hinzufügen",addToFav:"Favorit",removeFromFav:"Entfernen"},
  it:{flag:"🇮🇹",label:"Italiano",appName:"Kalko",tagline:"Trova i migliori ristoranti",subtagline:"in tutto il Madagascar",chooseCity:"Scegli la tua città",explore:"Esplora",top:"Top",premium:"Premium",policy:"Politica",dashboard:"Admin",login:"Accedi",logout:"Esci",profile:"Il mio profilo",myReviews:"Le mie recensioni",myFavorites:"I miei preferiti",mySubscription:"Il mio abbonamento",search:"Una parola basta: pizza, sushi...",district:"Quartiere",category:"Categoria",reset:"Reimposta",noResult:"Nessun risultato",infos:"Info",contact:"Contatto",reviews:"Recensioni",rate:"Valuta",subscribe:"Abbonamenti",free:"Gratuito",perMonth:"/ mese",forever:"per sempre",startFree:"Inizia gratis",subscribePremium:"Abbonati Premium",becomePartner:"Diventa Partner",payWhatsapp:"Paga via WhatsApp",payInfo:"Invia il pagamento via MVola a +261344302429",loginTitle:"Benvenuto su Kalko",loginSub:"Accedi per valutare i tuoi ristoranti",withGoogle:"Con Google",withFacebook:"Con Facebook",withEmail:"Con Email",emailPh:"Email",passwordPh:"Password",namePh:"Nome completo",createAccount:"Crea account",alreadyAccount:"Hai già un account?",noAccount:"Non hai un account?",connect:"Accedi",adminTitle:"Dashboard Admin",adminSub:"Gestione abbonamenti",subscribers:"Abbonati",activate:"Attiva",deactivate:"Disattiva",active:"Attivo",inactive:"Inattivo",endDate:"Data fine",publishReview:"Pubblica",reviewPh:"Descrivi la tua esperienza...",globalNote:"Valutazione globale",thankReview:"Grazie!",thankReviewSub:"La tua recensione aiuta la comunità Kalko.",recommended:"CONSIGLIATO",vip:"VIP",founder:"Fondatrice",payments:"Pagamenti accettati",cities:"Città",rights:"Tutti i diritti riservati",editProfile:"Modifica",saveProfile:"Salva",currentPlan:"Piano attuale",noSubscription:"Nessun abbonamento",renewSubscription:"Rinnova",languages:"Lingue",modeJour:"Modalità giorno",modeNuit:"Modalità notte",addRestaurant:"+ Aggiungi",addToFav:"Preferiti",removeFromFav:"Rimuovi"},
};

/* ═══════════════════════════════════════════════════════
   DATA — 23 VILLES / 38 CATEGORIES / RESTAURANTS
═══════════════════════════════════════════════════════ */
const VILLES = ["Antananarivo","Antsirabe","Ambatolampy","Ambositra","Fianarantsoa","Toamasina","Maroantsetra","Manakara","Farafangana","Mahajanga","Ambanja","Morondava","Maintirano","Toliara","Fort Dauphin","Ambovombe","Antsiranana","Nosy Be","Sambava","Antalaha","Vohemar","Ambatondrazaka","Moramanga"];
const VEMOJI = {"Antananarivo":"🏙️","Antsirabe":"🌿","Ambatolampy":"⛰️","Ambositra":"🏔️","Fianarantsoa":"🎓","Toamasina":"⛵","Maroantsetra":"🌿","Manakara":"🐚","Farafangana":"🌊","Mahajanga":"🌊","Ambanja":"🌺","Morondava":"🌅","Maintirano":"🏜️","Toliara":"🏖️","Fort Dauphin":"🦁","Ambovombe":"🌵","Antsiranana":"⚓","Nosy Be":"🌴","Sambava":"🌿","Antalaha":"🌺","Vohemar":"🐋","Ambatondrazaka":"🌾","Moramanga":"🦎"};
const QUARTIERS = {
  "Antananarivo":["Tous","Analakely","Haute-Ville","Isotry","Ivandry","Ambatobe","Ambohimanambola","Itaosy","Ambohimanarina","Andohatapenaka","Anosizato","Andravoahangy","Ankazomanga","67ha","Mahamasina","Tsaralalana","Antehiroka","Ambohidratrimo","Talatamaty","Sabotsy Namehana","Alasora","Tanjombato","Bemasoandro","Ambohitrarahaba"],
  "Antsirabe":["Tous","Centre-ville","Ambohimahazo","Andranobe","Antsenakely"],
  "Fianarantsoa":["Tous","Haute-ville","Basse-ville","Tsianolondroa"],
  "Toamasina":["Tous","Centre-ville","Anjoma","Morafeno","Tanambao"],
  "Mahajanga":["Tous","Centre-ville","Mahabibo","Amborovy","Tsaramandroso"],
  "Toliara":["Tous","Centre-ville","Mahavatse","Besakoa"],
  "Antsiranana":["Tous","Centre-ville","Lazaret"],
  "Nosy Be":["Tous","Hell-Ville","Ambatoloaka","Dzamandzar"],
  "Fort Dauphin":["Tous","Centre-ville","Libanona"],
};
const CATEGORIES = ["Tous","Malgache traditionnel","Hotely (Gargote)","Vary sy laoka","Romazava","Ravitoto","Akoho sy voanio","Cuisine francaise","Cuisine chinoise","Cuisine indienne","Cuisine japonaise","Cuisine italienne","Cuisine libanaise","Cuisine americaine","Restaurant gastronomique","Brasserie","Cafe & Brunch","Fast-food","Pizza","Burger","Sandwich","Food Truck","Street food","Snack","Fruits de mer","Poissons","Grillades","Brochettes","Sushi & Sashimi","Ramen & Nouilles","Vegetarien","Vegan","Patisserie & Boulangerie","Glaces & Desserts","Jus & Smoothies","Bar & Cocktails","Cafe specialite","Bubble tea"];
const RESTAURANTS = [
  {id:1,name:"Sakamaly",ville:"Antananarivo",quartier:"Ivandry",categorie:"Malgache traditionnel",prix:"$$",note:4.8,nbAvis:312,phone:"+261 34 12 345 67",facebook:"facebook.com/sakamaly",instagram:"@sakamaly_tana",email:"contact@sakamaly.mg",horaires:"Lun-Sam 11h-22h",ferme:"Dim soir",description:"Le meilleur romazava et ravitoto en plein coeur d'Ivandry. Cadre chaleureux, portions generreuses.",tags:["Romazava","Ravitoto","Vary sy laoka"],img:"🍲",color:"#8B4513",premium:true,avis:[{user:"Miora R.",note:5,date:"Mars 2025",texte:"Incroyable ! Le romazava etait exactement comme chez ma grand-mere."},{user:"Hery T.",note:5,date:"Fev 2025",texte:"Meilleur restaurant malgache d'Antananarivo."}]},
  {id:2,name:"Le Baobab Cafe",ville:"Antananarivo",quartier:"Haute-Ville",categorie:"Cafe & Brunch",prix:"$$",note:4.6,nbAvis:189,phone:"+261 33 87 654 32",facebook:"facebook.com/baobabcafe",instagram:"@baobab_cafe_tana",email:"bonjour@baobabcafe.mg",horaires:"Mar-Dim 7h30-18h",ferme:"Lundi",description:"Brunch franco-malgache avec vue panoramique. Cafe de specialite et patisseries maison.",tags:["Brunch","Cafe specialite","Crepes"],img:"☕",color:"#6B4226",premium:true,avis:[{user:"Lalaina P.",note:5,date:"Mars 2025",texte:"Le meilleur cafe d'Antananarivo, la vue est sublime."}]},
  {id:3,name:"Hotely Neny",ville:"Antananarivo",quartier:"Andravoahangy",categorie:"Hotely (Gargote)",prix:"$",note:4.7,nbAvis:521,phone:"+261 32 45 678 90",facebook:"facebook.com/hotelyneny",instagram:"@hotely_neny",email:"neny@gmail.com",horaires:"Lun-Sam 6h-15h",ferme:"Dimanche",description:"La vraie gargote populaire depuis 1998. Prix imbattables.",tags:["Vary sy laoka","Bouillon","Prix populaires"],img:"🍛",color:"#8B0000",premium:false,avis:[{user:"Zo A.",note:5,date:"Mars 2025",texte:"Authentique a 100%. Le vary sy laoka a 2500Ar."}]},
  {id:4,name:"Chez Papillon",ville:"Antananarivo",quartier:"Ambatobe",categorie:"Restaurant gastronomique",prix:"$$$",note:4.5,nbAvis:143,phone:"+261 34 56 789 01",facebook:"facebook.com/chezpapillon",instagram:"@chez_papillon_tana",email:"reservation@chezpapillon.mg",horaires:"Mar-Dim 12h-23h",ferme:"Lundi",description:"Restaurant gastronomique franco-asiatique dans un jardin tropical.",tags:["Gastronomique","Fusion","Poissons"],img:"🦋",color:"#4A0080",premium:true,avis:[{user:"Princia L.",note:5,date:"Mars 2025",texte:"Le homard au curry est une merveille. Service impeccable."}]},
  {id:5,name:"Pizza Mada",ville:"Antananarivo",quartier:"67ha",categorie:"Pizza",prix:"$",note:4.3,nbAvis:267,phone:"+261 33 23 456 78",facebook:"facebook.com/pizzamada",instagram:"@pizza_mada",email:"commande@pizzamada.mg",horaires:"Tous les jours 10h-22h",ferme:"-",description:"Pizzas cuites au feu de bois avec des ingredients locaux.",tags:["Pizza","Livraison","Burger"],img:"🍕",color:"#8B0000",premium:false,avis:[{user:"Toky B.",note:5,date:"Mars 2025",texte:"La pizza zebu-fromage est unique au monde !"}]},
  {id:6,name:"Sushi Manja",ville:"Antananarivo",quartier:"Ivandry",categorie:"Sushi & Sashimi",prix:"$$$",note:4.4,nbAvis:98,phone:"+261 34 98 765 43",facebook:"facebook.com/sushimanja",instagram:"@sushi_manja",email:"info@sushimanja.mg",horaires:"Mar-Dim 12h-22h30",ferme:"Lundi",description:"Seul vrai restaurant japonais de la capitale. Poisson frais livre chaque matin.",tags:["Sushi","Sashimi","Ramen & Nouilles"],img:"🍣",color:"#006400",premium:false,avis:[{user:"Rutchianah N.",note:5,date:"Mars 2025",texte:"Qualite Tokyo a Antananarivo."}]},
  {id:7,name:"Food Truck Vary",ville:"Antananarivo",quartier:"Anosizato",categorie:"Food Truck",prix:"$",note:4.6,nbAvis:344,phone:"+261 32 11 222 33",facebook:"facebook.com/foodtruckvary",instagram:"@foodtruck_vary",email:"vary@gmail.com",horaires:"Lun-Ven 11h30-21h",ferme:"Week-end",description:"Le food truck le plus populaire. Repas complets a partir de 3 000 Ar.",tags:["Street food","Vary sy laoka","Economique"],img:"🚚",color:"#006400",premium:false,avis:[{user:"Emma R.",note:5,date:"Mars 2025",texte:"Ca vaut tellement le coup !"}]},
  {id:8,name:"La Terrasse Royale",ville:"Antananarivo",quartier:"Analakely",categorie:"Brasserie",prix:"$$",note:4.2,nbAvis:201,phone:"+261 33 67 890 12",facebook:"facebook.com/terrasseroyale",instagram:"@terrasse_royale_tana",email:"contact@terrasseroyale.mg",horaires:"Lun-Sam 11h-23h",ferme:"-",description:"Brasserie en plein air. Grillades, cocktails et musique live.",tags:["Grillades","Cocktails","Terrasse"],img:"🌿",color:"#8B0000",premium:false,avis:[{user:"Herinandriana V.",note:4,date:"Mars 2025",texte:"Super ambiance !"}]},
  {id:9,name:"Le Zoma Grill",ville:"Toamasina",quartier:"Centre-ville",categorie:"Grillades",prix:"$$",note:4.5,nbAvis:87,phone:"+261 34 77 888 99",facebook:"facebook.com/zomagrill",instagram:"@zoma_grill",email:"zoma@gmail.com",horaires:"Mar-Dim 11h-22h",ferme:"Lundi",description:"Le meilleur grill de Toamasina. Poissons frais et grillades.",tags:["Grillades","Poissons","Fruits de mer"],img:"🔥",color:"#8B4513",premium:false,avis:[{user:"Tiana M.",note:5,date:"Mars 2025",texte:"Les poissons grilles sont exceptionnels !"}]},
  {id:10,name:"Mahajanga Beach Food",ville:"Mahajanga",quartier:"Centre-ville",categorie:"Fruits de mer",prix:"$$",note:4.7,nbAvis:156,phone:"+261 32 55 666 77",facebook:"facebook.com/mahajangabeach",instagram:"@mahajanga_food",email:"beach@gmail.com",horaires:"Tous les jours 10h-22h",ferme:"-",description:"Vue sur mer, poissons frais et fruits de mer. L'adresse incontournable.",tags:["Fruits de mer","Poissons","Vue mer"],img:"🦞",color:"#006699",premium:true,avis:[{user:"Rakoto P.",note:5,date:"Fev 2025",texte:"Vue magnifique et poissons ultra frais !"}]},
  {id:11,name:"Nosy Be Sunset Bar",ville:"Nosy Be",quartier:"Ambatoloaka",categorie:"Bar & Cocktails",prix:"$$",note:4.8,nbAvis:203,phone:"+261 34 88 999 00",facebook:"facebook.com/nosybesunset",instagram:"@nosybe_sunset",email:"sunset@nosybe.mg",horaires:"Tous les jours 16h-01h",ferme:"-",description:"Bar de plage avec vue spectaculaire sur le coucher de soleil. Cocktails locaux.",tags:["Bar & Cocktails","Coucher de soleil","Fruits de mer"],img:"🌅",color:"#FF6B00",premium:true,avis:[{user:"Sophie M.",note:5,date:"Mars 2025",texte:"Le meilleur coucher de soleil de Madagascar !"}]},
  {id:12,name:"Fort Dauphin Seafood",ville:"Fort Dauphin",quartier:"Libanona",categorie:"Fruits de mer",prix:"$$",note:4.6,nbAvis:94,phone:"+261 32 99 111 22",facebook:"facebook.com/ftdauphinfood",instagram:"@ftdauphin_food",email:"food@ftdauphin.mg",horaires:"Lun-Sam 11h-22h",ferme:"Dimanche",description:"Restaurant de fruits de mer sur la plage de Libanona. Langoustes et crevettes fraiches.",tags:["Fruits de mer","Langoustes","Plage"],img:"🦀",color:"#E65100",premium:false,avis:[{user:"Marc T.",note:5,date:"Fev 2025",texte:"Les langoustes sont incroyables !"}]},
];
const FAKE_SUBS = [
  {id:1,name:"Jean Rakoto",phone:"+261 34 111 222",plan:"Premium",active:true,start:"2025-03-01",end:"2025-04-01"},
  {id:2,name:"Marie Rabe",phone:"+261 33 333 444",plan:"Restaurateur Pro",active:true,start:"2025-03-05",end:"2025-04-05"},
  {id:3,name:"Paul Andry",phone:"+261 32 555 666",plan:"Premium",active:false,start:"2025-02-01",end:"2025-03-01"},
  {id:4,name:"Sophie Razafy",phone:"+261 34 777 888",plan:"Premium",active:true,start:"2025-03-15",end:"2025-04-15"},
];

/* ═══════════════════════════════════════════════════════
   COMPOSANTS UTILITAIRES
═══════════════════════════════════════════════════════ */
function Stars({note,size=16,interactive=false,onChange}){
  const [hover,setHover]=useState(0);
  const d=interactive?(hover||note):note;
  return <span style={{display:"inline-flex",gap:2}}>{[1,2,3,4,5].map(i=><span key={i} onClick={()=>interactive&&onChange&&onChange(i)} onMouseEnter={()=>interactive&&setHover(i)} onMouseLeave={()=>interactive&&setHover(0)} style={{fontSize:size,color:i<=d?"#C8960C":"#888",cursor:interactive?"pointer":"default",transition:"color .15s"}}>★</span>)}</span>;
}

/* ═══════════════════════════════════════════════════════
   CARD RESTAURANT
═══════════════════════════════════════════════════════ */
function Card({r,onClick,delay=0,favorites=[],onFav,dark,bg2,border,txt,txt2}){
  const [hov,setHov]=useState(false);
  const isFav=favorites.includes(r.id);
  return(
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{background:bg2,borderRadius:16,overflow:"hidden",cursor:"pointer",border:hov?`1px solid #8B0000`:`1px solid ${border}`,boxShadow:hov?"0 16px 48px rgba(139,0,0,.25)":"0 4px 20px rgba(0,0,0,.1)",transform:hov?"translateY(-5px)":"translateY(0)",transition:"all .3s",animation:`fadeUp .5s ease ${delay}ms both`,position:"relative"}}>
      <div onClick={()=>onClick(r)} style={{height:140,background:`linear-gradient(135deg,${r.color}33,${r.color}88)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:60}}>
        {r.premium&&<span style={{position:"absolute",top:10,right:10,background:"linear-gradient(135deg,#C8960C,#E6B020)",color:"#000",fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:20,fontFamily:"'Cinzel',serif",zIndex:1}}>VIP</span>}
        {r.img}
      </div>
      {onFav&&<button onClick={e=>{e.stopPropagation();onFav(r.id);}} style={{position:"absolute",top:10,left:10,background:"rgba(0,0,0,.6)",border:"none",borderRadius:"50%",width:32,height:32,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center",zIndex:1,transition:"transform .2s"}} onMouseEnter={e=>e.currentTarget.style.transform="scale(1.2)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>{isFav?"❤️":"🤍"}</button>}
      <div onClick={()=>onClick(r)} style={{padding:"14px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
          <div><h3 style={{fontSize:17,fontWeight:700,color:txt,fontFamily:"'Cormorant Garamond',serif",marginBottom:2}}>{r.name}</h3><span style={{fontSize:11,color:txt2}}>📍 {r.quartier} · {r.ville}</span></div>
          <span style={{background:"#2A1F00",border:"1px solid #C8960C",color:"#C8960C",fontWeight:700,fontSize:12,padding:"3px 10px",borderRadius:10,flexShrink:0,marginLeft:8}}>{r.prix}</span>
        </div>
        <div style={{fontSize:11,color:"#B22222",background:"#2A0000",padding:"3px 10px",borderRadius:8,display:"inline-block",marginBottom:10,fontWeight:600}}>{r.categorie}</div>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}><Stars note={Math.round(r.note)} size={14}/><strong style={{fontSize:14,color:txt}}>{r.note}</strong><span style={{fontSize:12,color:txt2}}>({r.nbAvis})</span></div>
        <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{r.tags.slice(0,3).map(t=><span key={t} style={{fontSize:11,background:dark?"#1E1E1E":"#F0EDE4",color:"#C8960C",padding:"2px 8px",borderRadius:20,fontWeight:600,border:`1px solid ${border}`}}>{t}</span>)}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MODAL RESTAURANT
═══════════════════════════════════════════════════════ */
function Modal({r,onClose,T,dark,bg2,bg3,border,txt,txt2}){
  const [tab,setTab]=useState("info");
  const [rNote,setRNote]=useState(0);
  const [rText,setRText]=useState("");
  const [sent,setSent]=useState(false);
  const ref=useRef();
  useEffect(()=>{const h=e=>{if(ref.current&&!ref.current.contains(e.target))onClose();};document.addEventListener("mousedown",h);return()=>document.removeEventListener("mousedown",h);},[]);
  const inputStyle={width:"100%",padding:"10px 14px",borderRadius:12,border:`2px solid ${border}`,resize:"none",height:90,fontSize:13,fontFamily:"'DM Sans',sans-serif",outline:"none",background:bg3,color:txt,marginBottom:14};
  return(
    <div style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(0,0,0,.85)",backdropFilter:"blur(8px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,animation:"fadeIn .2s ease"}}>
      <div ref={ref} style={{background:bg2,borderRadius:24,width:"100%",maxWidth:620,maxHeight:"90vh",overflow:"auto",animation:"fadeUp .3s ease",border:`1px solid ${border}`}}>
        <div style={{height:180,background:`linear-gradient(135deg,${r.color}44,${r.color}AA)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:88,position:"relative"}}>
          <button onClick={onClose} style={{position:"absolute",top:14,right:14,background:"rgba(0,0,0,.7)",border:`1px solid #444`,borderRadius:"50%",width:34,height:34,cursor:"pointer",fontSize:16,color:"#FFF",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          {r.premium&&<span style={{position:"absolute",top:14,left:14,background:"linear-gradient(135deg,#C8960C,#E6B020)",color:"#000",fontSize:10,fontWeight:700,padding:"4px 12px",borderRadius:20,fontFamily:"'Cinzel',serif"}}>{T.vip}</span>}
          {r.img}
        </div>
        <div style={{padding:"20px 24px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
            <h2 style={{fontSize:26,color:txt,fontFamily:"'Cormorant Garamond',serif"}}>{r.name}</h2>
            <span style={{background:"#2A1F00",border:"1px solid #C8960C",color:"#C8960C",fontWeight:700,fontSize:13,padding:"4px 12px",borderRadius:10}}>{r.prix}</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:16}}><Stars note={Math.round(r.note)} size={16}/><strong style={{fontSize:16,color:txt}}>{r.note}</strong><span style={{color:txt2,fontSize:12}}>· {r.nbAvis} avis</span><span style={{background:"#2A0000",color:"#B22222",fontSize:11,padding:"2px 10px",borderRadius:20,fontWeight:600}}>{r.categorie}</span></div>
          <div style={{display:"flex",gap:4,marginBottom:18,background:dark?"#0A0A0A":"#F0EDE4",borderRadius:12,padding:4}}>
            {["info","contact","avis","noter"].map(t=><button key={t} onClick={()=>setTab(t)} style={{flex:1,padding:"7px 0",border:"none",borderRadius:9,background:tab===t?bg2:"transparent",color:tab===t?"#B22222":txt2,fontWeight:tab===t?700:500,fontSize:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",transition:"all .2s"}}>{t==="info"?T.infos:t==="contact"?T.contact:t==="avis"?T.reviews:T.rate}</button>)}
          </div>
          {tab==="info"&&<div><p style={{color:txt2,lineHeight:1.7,marginBottom:16,fontSize:14}}>{r.description}</p>{[["📍","Ville / Quartier",r.ville+" · "+r.quartier],["🕐","Horaires",r.horaires],["📵","Fermeture",r.ferme]].map(([i,l,v])=><div key={l} style={{display:"flex",gap:10,marginBottom:12}}><span style={{fontSize:16,minWidth:22}}>{i}</span><div><div style={{fontSize:10,fontWeight:700,color:txt2,textTransform:"uppercase",letterSpacing:.5,marginBottom:1}}>{l}</div><div style={{fontSize:13,color:txt}}>{v}</div></div></div>)}<div style={{marginTop:12,display:"flex",flexWrap:"wrap",gap:6}}>{r.tags.map(t=><span key={t} style={{background:dark?"#1E1E1E":"#F0EDE4",color:"#C8960C",padding:"5px 12px",borderRadius:20,fontSize:12,fontWeight:600,border:`1px solid ${border}`}}>{t}</span>)}</div></div>}
          {tab==="contact"&&<div>{[["📞","Tel",r.phone,`tel:${r.phone}`,"#4CAF50"],["📘","Facebook",r.facebook,`https://${r.facebook}`,"#1877F2"],["📸","Instagram",r.instagram,`https://instagram.com/${r.instagram.replace("@","")}`,"#E1306C"],["✉️","Email",r.email,`mailto:${r.email}`,"#B22222"]].map(([ico,label,val,href,col])=><a key={label} href={href} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",background:dark?`${col}11`:`${col}11`,borderRadius:14,marginBottom:10,textDecoration:"none",border:`1px solid ${col}33`}}><span style={{fontSize:22}}>{ico}</span><div style={{flex:1}}><div style={{fontSize:10,fontWeight:700,color:txt2,textTransform:"uppercase",letterSpacing:.5,marginBottom:2}}>{label}</div><div style={{fontSize:14,color:col,fontWeight:600}}>{val}</div></div><span style={{fontSize:16,color:col}}>→</span></a>)}</div>}
          {tab==="avis"&&<div>{r.avis.map((a,i)=><div key={i} style={{background:bg3,borderRadius:14,padding:"14px 16px",marginBottom:10,border:`1px solid ${border}`}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:6,alignItems:"center"}}><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:34,height:34,borderRadius:"50%",background:"linear-gradient(135deg,#8B0000,#B22222)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:13}}>{a.user[0]}</div><div><div style={{fontWeight:700,fontSize:13,color:txt}}>{a.user}</div><div style={{fontSize:11,color:txt2}}>{a.date}</div></div></div><Stars note={a.note} size={13}/></div><p style={{fontSize:13,color:txt2,lineHeight:1.6}}>"{a.texte}"</p></div>)}</div>}
          {tab==="noter"&&<div>{sent?<div style={{textAlign:"center",padding:"28px 0"}}><div style={{fontSize:56,marginBottom:12}}>🎉</div><h3 style={{fontSize:20,marginBottom:6,color:"#C8960C",fontFamily:"'Cormorant Garamond',serif"}}>{T.thankReview}</h3><p style={{color:txt2,fontSize:13}}>{T.thankReviewSub}</p></div>:<><div style={{marginBottom:18}}><div style={{fontSize:12,fontWeight:700,color:txt,marginBottom:8}}>{T.globalNote}</div><Stars note={rNote} size={34} interactive onChange={setRNote}/>{rNote>0&&<span style={{fontSize:12,color:"#C8960C",fontWeight:600,marginLeft:10}}>{["","😕","😐","🙂","😊","🤩"][rNote]}</span>}</div><textarea value={rText} onChange={e=>setRText(e.target.value)} placeholder={T.reviewPh} style={inputStyle} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/><button onClick={()=>{if(rNote>0&&rText.length>=5)setSent(true);}} style={{width:"100%",padding:"13px 0",background:rNote>0&&rText.length>=5?"linear-gradient(135deg,#8B0000,#B22222)":bg3,color:rNote>0&&rText.length>=5?"#fff":txt2,border:"none",borderRadius:12,fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>{T.publishReview}</button></>}</div>}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE CONNEXION
═══════════════════════════════════════════════════════ */
function LoginPage({T,onLogin,dark,bg,bg2,bg3,border,txt,txt2}){
  const [mode,setMode]=useState("options");
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [pw,setPw]=useState("");
  const [loading,setLoading]=useState(false);
  const inp={width:"100%",padding:"13px 16px",background:bg3,border:`2px solid ${border}`,borderRadius:12,color:txt,fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:"none",marginBottom:12};
  const fakeLogin=(method)=>{setLoading(true);setTimeout(()=>{setLoading(false);onLogin({name:name||"Utilisateur",email:email||`user@${method}.com`,method,plan:null,favorites:[]});},1500);};
  return(
    <div style={{minHeight:"100vh",background:bg,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{width:"100%",maxWidth:400,animation:"fadeUp .5s ease"}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{width:64,height:64,borderRadius:18,background:"linear-gradient(135deg,#8B0000,#B22222)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,margin:"0 auto 16px"}}>🍴</div>
          <h1 style={{fontSize:28,color:txt,marginBottom:8,fontFamily:"'Cormorant Garamond',serif"}}>{T.loginTitle}</h1>
          <p style={{color:txt2,fontSize:14,lineHeight:1.6}}>{T.loginSub}</p>
        </div>
        {loading&&<div style={{textAlign:"center",padding:"30px 0"}}><div style={{width:40,height:40,border:"3px solid #2A2A2A",borderTop:"3px solid #8B0000",borderRadius:"50%",margin:"0 auto",animation:"spin 1s linear infinite"}}/></div>}
        {!loading&&mode==="options"&&<div>
          {[{icon:"🇬",label:T.withGoogle,color:"#EA4335",method:"google"},{icon:"📘",label:T.withFacebook,color:"#1877F2",method:"facebook"}].map(s=><button key={s.method} onClick={()=>fakeLogin(s.method)} style={{width:"100%",padding:"14px 20px",background:`${s.color}11`,border:`1px solid ${s.color}44`,borderRadius:14,color:s.color,fontWeight:700,fontSize:14,cursor:"pointer",marginBottom:12,display:"flex",alignItems:"center",gap:14,fontFamily:"'DM Sans',sans-serif"}}><span style={{fontSize:22}}>{s.icon}</span>{s.label}</button>)}
          <div style={{display:"flex",alignItems:"center",gap:12,margin:"20px 0"}}><div style={{flex:1,height:1,background:border}}/><span style={{color:txt2,fontSize:12}}>ou</span><div style={{flex:1,height:1,background:border}}/></div>
          <button onClick={()=>setMode("email")} style={{width:"100%",padding:"14px",background:bg3,border:`1px solid ${border}`,borderRadius:14,color:txt,fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>✉️ {T.withEmail}</button>
        </div>}
        {!loading&&mode==="email"&&<div><input value={email} onChange={e=>setEmail(e.target.value)} placeholder={T.emailPh} style={inp} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/><input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder={T.passwordPh} style={inp} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/><button onClick={()=>fakeLogin("email")} style={{width:"100%",padding:"14px",background:"linear-gradient(135deg,#8B0000,#B22222)",border:"none",borderRadius:12,color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer",marginBottom:12,fontFamily:"'DM Sans',sans-serif"}}>{T.connect}</button><button onClick={()=>setMode("register")} style={{width:"100%",padding:"12px",background:bg3,border:`1px solid ${border}`,borderRadius:12,color:txt2,fontSize:13,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>{T.noAccount} {T.createAccount}</button><button onClick={()=>setMode("options")} style={{width:"100%",padding:"10px",background:"transparent",border:"none",color:txt2,fontSize:12,cursor:"pointer",marginTop:8,fontFamily:"'DM Sans',sans-serif"}}>← Retour</button></div>}
        {!loading&&mode==="register"&&<div><input value={name} onChange={e=>setName(e.target.value)} placeholder={T.namePh} style={inp} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/><input value={email} onChange={e=>setEmail(e.target.value)} placeholder={T.emailPh} style={inp} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/><input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder={T.passwordPh} style={inp} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/><button onClick={()=>fakeLogin("email")} style={{width:"100%",padding:"14px",background:"linear-gradient(135deg,#8B0000,#B22222)",border:"none",borderRadius:12,color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer",marginBottom:12,fontFamily:"'DM Sans',sans-serif"}}>{T.createAccount}</button><button onClick={()=>setMode("email")} style={{width:"100%",padding:"10px",background:"transparent",border:"none",color:txt2,fontSize:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>← {T.alreadyAccount} {T.connect}</button></div>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PAGE PROFIL UTILISATEUR
═══════════════════════════════════════════════════════ */
function ProfilePage({T,user,setUser,onClose,dark,bg,bg2,bg3,border,txt,txt2}){
  const [tab,setTab]=useState("info");
  const [name,setName]=useState(user.name);
  const [email,setEmail]=useState(user.email);
  const [selected,setSelected]=useState(null);
  const favRests=RESTAURANTS.filter(r=>user.favorites?.includes(r.id));
  const inp={width:"100%",padding:"13px 16px",background:bg3,border:`2px solid ${border}`,borderRadius:12,color:txt,fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:"none",marginBottom:12};
  const toggleFav=(id)=>setUser({...user,favorites:user.favorites?.includes(id)?user.favorites.filter(f=>f!==id):[...(user.favorites||[]),id]});
  return(
    <div style={{minHeight:"100vh",background:bg,padding:20}}>
      <div style={{maxWidth:700,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24,flexWrap:"wrap",gap:10}}>
          <h2 style={{fontSize:28,color:txt,fontFamily:"'Cormorant Garamond',serif"}}>{T.profile}</h2>
          <button onClick={onClose} style={{padding:"8px 18px",background:bg3,border:`1px solid ${border}`,borderRadius:10,color:txt2,fontSize:13,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>← Retour</button>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:24,background:bg2,padding:"20px",borderRadius:16,border:`1px solid ${border}`}}>
          <div style={{width:60,height:60,borderRadius:"50%",background:"linear-gradient(135deg,#8B0000,#B22222)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:26,flexShrink:0}}>{user.name[0]}</div>
          <div><div style={{fontWeight:700,fontSize:18,color:txt,fontFamily:"'Cormorant Garamond',serif"}}>{user.name}</div><div style={{fontSize:13,color:txt2,marginTop:2}}>{user.email}</div><div style={{fontSize:11,color:dark?"#555":"#AAA",marginTop:4}}>via {user.method}</div></div>
        </div>
        <div style={{display:"flex",gap:4,marginBottom:20,background:dark?"#0A0A0A":"#F0EDE4",borderRadius:12,padding:4}}>
          {["info","reviews","favorites","subscription"].map(t=><button key={t} onClick={()=>setTab(t)} style={{flex:1,padding:"8px 0",border:"none",borderRadius:9,background:tab===t?bg2:"transparent",color:tab===t?"#B22222":txt2,fontWeight:tab===t?700:500,fontSize:11,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",transition:"all .2s"}}>{t==="info"?T.infos:t==="reviews"?T.myReviews:t==="favorites"?T.myFavorites:T.mySubscription}</button>)}
        </div>
        {tab==="info"&&<div><input value={name} onChange={e=>setName(e.target.value)} placeholder={T.namePh} style={inp} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/><input value={email} onChange={e=>setEmail(e.target.value)} placeholder={T.emailPh} style={inp} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/><button onClick={()=>setUser({...user,name,email})} style={{width:"100%",padding:"13px",background:"linear-gradient(135deg,#8B0000,#B22222)",border:"none",borderRadius:12,color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>{T.saveProfile}</button></div>}
        {tab==="reviews"&&<div style={{textAlign:"center",padding:"60px 0"}}><div style={{fontSize:48,marginBottom:12}}>📝</div><p style={{color:txt2,fontSize:14}}>Vos avis apparaitront ici apres inscription officielle avec Firebase.</p></div>}
        {tab==="favorites"&&<div>{favRests.length===0?<div style={{textAlign:"center",padding:"60px 0"}}><div style={{fontSize:48,marginBottom:12}}>❤️</div><p style={{color:txt2,fontSize:14}}>Appuyez sur le coeur sur une carte pour ajouter aux favoris.</p></div>:<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:16}}>{favRests.map((r,i)=><Card key={r.id} r={r} onClick={setSelected} delay={i*60} favorites={user.favorites} onFav={toggleFav} dark={dark} bg2={bg2} border={border} txt={txt} txt2={txt2}/>)}</div>}</div>}
        {tab==="subscription"&&<div style={{background:bg2,borderRadius:16,padding:"28px",border:`1px solid ${border}`,textAlign:"center"}}>{user.plan?<><div style={{fontSize:11,fontWeight:700,color:"#C8960C",textTransform:"uppercase",letterSpacing:2,marginBottom:8,fontFamily:"'Cinzel',serif"}}>{T.currentPlan}</div><div style={{fontSize:32,fontWeight:700,color:txt,marginBottom:4,fontFamily:"'Cormorant Garamond',serif"}}>{user.plan}</div><button onClick={()=>{}} style={{marginTop:16,padding:"12px 28px",background:"linear-gradient(135deg,#25D366,#128C7E)",border:"none",borderRadius:12,color:"#fff",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"'Cinzel',serif"}}>📱 {T.renewSubscription}</button></>:<><div style={{fontSize:48,marginBottom:12}}>💎</div><p style={{color:txt2,fontSize:14,marginBottom:16}}>{T.noSubscription}</p><button onClick={()=>{}} style={{padding:"12px 28px",background:"linear-gradient(135deg,#8B0000,#B22222)",border:"none",borderRadius:12,color:"#fff",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"'Cinzel',serif"}}>{T.subscribePremium}</button></>}</div>}
        {selected&&<Modal r={selected} onClose={()=>setSelected(null)} T={T} dark={dark} bg2={bg2} bg3={bg3} border={border} txt={txt} txt2={txt2}/>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   TABLEAU DE BORD ADMIN
═══════════════════════════════════════════════════════ */
function AdminDashboard({T,onClose,dark,bg,bg2,bg3,border,txt,txt2}){
  const [subs,setSubs]=useState(FAKE_SUBS);
  const [pw,setPw]=useState("");
  const [auth,setAuth]=useState(false);
  const [wrong,setWrong]=useState(false);
  const inp={width:"100%",padding:"13px 16px",background:bg3,border:`2px solid ${border}`,borderRadius:12,color:txt,fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:"none",marginBottom:12};
  const toggle=(id)=>setSubs(p=>p.map(s=>s.id===id?{...s,active:!s.active}:s));
  if(!auth) return(
    <div style={{minHeight:"100vh",background:bg,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{width:"100%",maxWidth:380}}>
        <div style={{textAlign:"center",marginBottom:28}}><div style={{fontSize:44,marginBottom:12}}>🔐</div><h2 style={{fontSize:26,color:txt,fontFamily:"'Cormorant Garamond',serif",marginBottom:6}}>{T.adminTitle}</h2><p style={{color:txt2,fontSize:13}}>{T.adminSub}</p></div>
        <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Mot de passe admin" style={inp} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/>
        {wrong&&<p style={{color:"#B22222",fontSize:12,marginBottom:12}}>Mot de passe incorrect</p>}
        <button onClick={()=>{if(pw==="HERILALAINAPRINCIA"){setAuth(true);setWrong(false);}else setWrong(true);}} style={{width:"100%",padding:"14px",background:"linear-gradient(135deg,#8B0000,#B22222)",border:"none",borderRadius:12,color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer",marginBottom:12,fontFamily:"'DM Sans',sans-serif"}}>Entrer</button>
        <button onClick={onClose} style={{width:"100%",padding:"12px",background:bg3,border:`1px solid ${border}`,borderRadius:12,color:txt2,fontSize:13,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>← Retour</button>
      </div>
    </div>
  );
  const actifs=subs.filter(s=>s.active).length;
  return(
    <div style={{minHeight:"100vh",background:bg,padding:20}}>
      <div style={{maxWidth:860,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24,flexWrap:"wrap",gap:10}}>
          <div><h2 style={{fontSize:28,color:txt,fontFamily:"'Cormorant Garamond',serif"}}>{T.adminTitle}</h2><p style={{color:txt2,fontSize:13}}>{T.adminSub}</p></div>
          <button onClick={onClose} style={{padding:"8px 18px",background:bg3,border:`1px solid ${border}`,borderRadius:10,color:txt2,fontSize:13,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>← Retour</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:12,marginBottom:24}}>
          {[["👥","Total abonnes",subs.length],["✅","Actifs",actifs],["❌","Inactifs",subs.length-actifs],["💰","Revenus est.","+"+(actifs*3000).toLocaleString()+" Ar"]].map(([ico,l,v])=><div key={l} style={{background:bg2,borderRadius:14,padding:"16px",border:`1px solid ${border}`,textAlign:"center"}}><div style={{fontSize:24,marginBottom:6}}>{ico}</div><div style={{fontSize:10,color:txt2,marginBottom:4,textTransform:"uppercase",letterSpacing:.5}}>{l}</div><div style={{fontSize:20,fontWeight:700,color:"#C8960C",fontFamily:"'Cinzel',serif"}}>{v}</div></div>)}
        </div>
        <div style={{background:bg2,borderRadius:16,border:`1px solid ${border}`,overflow:"hidden",marginBottom:20}}>
          <div style={{padding:"14px 20px",borderBottom:`1px solid ${border}`}}><h3 style={{fontSize:18,color:txt,fontFamily:"'Cormorant Garamond',serif"}}>{T.subscribers}</h3></div>
          {subs.map((s,i)=><div key={s.id} style={{display:"flex",alignItems:"center",gap:10,padding:"14px 20px",borderBottom:i<subs.length-1?`1px solid ${border}`:"none",flexWrap:"wrap"}}>
            <div style={{width:38,height:38,borderRadius:"50%",background:"linear-gradient(135deg,#8B0000,#B22222)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:15,flexShrink:0}}>{s.name[0]}</div>
            <div style={{flex:1,minWidth:120}}><div style={{fontWeight:700,fontSize:14,color:txt}}>{s.name}</div><div style={{fontSize:12,color:txt2}}>{s.phone}</div></div>
            <span style={{fontSize:11,background:s.plan==="Premium"?"#2A1F00":"#2A0000",color:s.plan==="Premium"?"#C8960C":"#B22222",padding:"3px 10px",borderRadius:20,fontWeight:700,flexShrink:0}}>{s.plan}</span>
            <div style={{fontSize:12,color:txt2,flexShrink:0}}>{T.endDate}: {s.end}</div>
            <span style={{fontSize:11,background:s.active?"#0A1F0A":"#1F0A0A",color:s.active?"#4CAF50":"#B22222",padding:"3px 10px",borderRadius:20,fontWeight:700,flexShrink:0}}>{s.active?T.active:T.inactive}</span>
            <button onClick={()=>toggle(s.id)} style={{padding:"6px 12px",background:s.active?"#2A0000":"#0A1F0A",border:`1px solid ${s.active?"#8B0000":"#2E7D32"}`,borderRadius:9,color:s.active?"#B22222":"#4CAF50",fontWeight:700,fontSize:12,cursor:"pointer",flexShrink:0,fontFamily:"'DM Sans',sans-serif"}}>{s.active?T.deactivate:T.activate}</button>
          </div>)}
        </div>
        <div style={{background:bg2,borderRadius:16,padding:"20px",border:`1px solid ${border}`}}>
          <h3 style={{fontSize:16,color:txt,marginBottom:14,fontFamily:"'Cormorant Garamond',serif"}}>Ajouter un abonne manuellement</h3>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            <input placeholder="Nom" style={{flex:"1 1 130px",padding:"10px 14px",background:bg3,border:`1px solid ${border}`,borderRadius:10,color:txt,fontSize:13,fontFamily:"'DM Sans',sans-serif",outline:"none"}}/>
            <input placeholder="Telephone" style={{flex:"1 1 140px",padding:"10px 14px",background:bg3,border:`1px solid ${border}`,borderRadius:10,color:txt,fontSize:13,fontFamily:"'DM Sans',sans-serif",outline:"none"}}/>
            <select style={{flex:"1 1 120px",padding:"10px 14px",background:bg3,border:`1px solid ${border}`,borderRadius:10,color:txt,fontSize:13,fontFamily:"'DM Sans',sans-serif",outline:"none"}}><option>Premium</option><option>Restaurateur Pro</option></select>
            <button style={{padding:"10px 20px",background:"linear-gradient(135deg,#8B0000,#B22222)",border:"none",borderRadius:10,color:"#fff",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>+ Ajouter</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   APPLICATION PRINCIPALE
═══════════════════════════════════════════════════════ */
export default function KalKo(){
  /* — ÉTAT GLOBAL — */
  const [lang,setLang]=useState("fr");
  const T=LANG[lang];
  const [dark,setDark]=useState(true);
  const [user,setUser]=useState(null);
  const [showLogin,setShowLogin]=useState(false);
  const [showAdmin,setShowAdmin]=useState(false);
  const [showProfile,setShowProfile]=useState(false);
  const [ville,setVille]=useState("");
  const [quartier,setQuartier]=useState("Tous");
  const [search,setSearch]=useState("");
  const [categorie,setCategorie]=useState("Tous");
  const [selected,setSelected]=useState(null);
  const [page,setPage]=useState("accueil");
  const [heroVisible,setHeroVisible]=useState(false);
  const [showLangMenu,setShowLangMenu]=useState(false);
  const [showUserMenu,setShowUserMenu]=useState(false);

  /* — THEME TOKENS — */
  const bg   = dark?"#0A0A0A":"#F5F0E8";
  const bg2  = dark?"#141414":"#FFFFFF";
  const bg3  = dark?"#1E1E1E":"#F0EDE4";
  const border=dark?"#2A2A2A":"#DDD";
  const txt  = dark?"#F0F0F0":"#1A1A1A";
  const txt2 = dark?"#888":"#666";
  const theme={dark,bg,bg2,bg3,border,txt,txt2};

  useEffect(()=>{setTimeout(()=>setHeroVisible(true),100);},[]);

  /* — DONNÉES FILTRÉES — */
  const quartiersVille=ville?(QUARTIERS[ville]||["Tous"]):["Tous"];
  const filtered=RESTAURANTS.filter(r=>{
    const q=search.toLowerCase();
    return(!ville||r.ville===ville)&&(quartier==="Tous"||r.quartier===quartier)&&(categorie==="Tous"||r.categorie===categorie)&&(!q||[r.name,r.categorie,r.quartier,r.ville,r.description,...r.tags].some(s=>s.toLowerCase().includes(q)));
  });
  const top=[...RESTAURANTS].sort((a,b)=>b.note-a.note);
  const toggleFav=(id)=>{if(!user)return;setUser({...user,favorites:user.favorites?.includes(id)?user.favorites.filter(f=>f!==id):[...(user.favorites||[]),id]});};
  const whatsApp=(plan,prix)=>{const m=encodeURIComponent(`Bonjour, je souhaite m'abonner au plan ${plan} (${prix}) sur Kalko. Nom : ${user?.name||"..."}`);window.open(`https://wa.me/261344302429?text=${m}`,"_blank");};

  /* — PAGES DÉDIÉES — */
  if(showAdmin) return <AdminDashboard T={T} onClose={()=>setShowAdmin(false)} {...theme}/>;
  if(showLogin) return <LoginPage T={T} onLogin={u=>{setUser(u);setShowLogin(false);}} {...theme}/>;
  if(showProfile&&user) return <ProfilePage T={T} user={user} setUser={setUser} onClose={()=>setShowProfile(false)} {...theme}/>;

  /* — SELECT STYLE — */
  const selStyle={padding:"9px 12px",border:`2px solid ${border}`,borderRadius:9,fontSize:12,fontFamily:"'DM Sans',sans-serif",background:bg3,color:txt,outline:"none",cursor:"pointer",width:"100%"};

  return(
    <div style={{minHeight:"100vh",background:bg,transition:"background .4s,color .4s"}}>
      <FontLoader dark={dark}/>

      {/* ══ NAVIGATION ══ */}
      <nav style={{position:"sticky",top:0,zIndex:100,background:dark?"rgba(10,10,10,.96)":"rgba(245,240,232,.97)",backdropFilter:"blur(12px)",borderBottom:`1px solid ${border}`,transition:"background .4s"}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"0 16px",height:58,display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
          {/* Logo */}
          <button onClick={()=>{setPage("accueil");setVille("");}} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
            <div style={{width:32,height:32,borderRadius:9,background:"linear-gradient(135deg,#8B0000,#B22222)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🍴</div>
            <span style={{fontFamily:"'Cinzel',serif",fontSize:18,fontWeight:700,color:txt}}>Kalko</span>
          </button>
          {/* Nav links */}
          <div style={{display:"flex",gap:3,alignItems:"center",flex:1,justifyContent:"center",flexWrap:"wrap"}}>
            {ville&&[["explorer",T.explore],["top",T.top]].map(([p,l])=><button key={p} onClick={()=>setPage(p)} style={{padding:"5px 10px",borderRadius:8,border:"none",background:page===p?"#2A0000":"transparent",color:page===p?"#B22222":txt2,fontSize:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>{l}</button>)}
            {[["abonnement",T.premium],["politique",T.policy]].map(([p,l])=><button key={p} onClick={()=>setPage(p)} style={{padding:"5px 10px",borderRadius:8,border:"none",background:page===p?"#2A0000":"transparent",color:page===p?"#B22222":txt2,fontSize:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>{l}</button>)}
            <button onClick={()=>setShowAdmin(true)} style={{padding:"5px 10px",borderRadius:8,border:"none",background:"transparent",color:dark?"#333":"#CCC",fontSize:11,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>{T.dashboard}</button>
          </div>
          {/* Right controls */}
          <div style={{display:"flex",alignItems:"center",gap:6,flexShrink:0}}>
            {/* Dark/Light toggle */}
            <button onClick={()=>setDark(!dark)} title={dark?T.modeJour:T.modeNuit} style={{padding:"5px 9px",background:bg3,border:`1px solid ${border}`,borderRadius:8,fontSize:15,cursor:"pointer",transition:"all .3s"}}>{dark?"☀️":"🌙"}</button>
            {/* Language selector */}
            <div style={{position:"relative"}}>
              <button onClick={()=>{setShowLangMenu(!showLangMenu);setShowUserMenu(false);}} style={{padding:"5px 10px",background:bg3,border:`1px solid ${border}`,borderRadius:8,color:txt2,fontSize:12,cursor:"pointer"}}>{LANG[lang].flag}</button>
              {showLangMenu&&<div style={{position:"absolute",top:"120%",right:0,background:bg2,border:`1px solid ${border}`,borderRadius:12,overflow:"hidden",zIndex:200,minWidth:140,boxShadow:"0 8px 32px rgba(0,0,0,.2)"}}>
                {Object.entries(LANG).map(([code,l])=><button key={code} onClick={()=>{setLang(code);setShowLangMenu(false);}} style={{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"10px 14px",background:lang===code?"#2A0000":"transparent",border:"none",color:lang===code?"#B22222":txt2,fontSize:13,cursor:"pointer",fontFamily:"'DM Sans',sans-serif",textAlign:"left"}}>{l.flag} {l.label}</button>)}
              </div>}
            </div>
            {/* User */}
            {user?(
              <div style={{position:"relative"}}>
                <button onClick={()=>{setShowUserMenu(!showUserMenu);setShowLangMenu(false);}} style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#8B0000,#B22222)",border:"none",color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>{user.name[0]}</button>
                {showUserMenu&&<div style={{position:"absolute",top:"120%",right:0,background:bg2,border:`1px solid ${border}`,borderRadius:12,overflow:"hidden",zIndex:200,minWidth:170,boxShadow:"0 8px 32px rgba(0,0,0,.2)"}}>
                  <div style={{padding:"12px 16px",borderBottom:`1px solid ${border}`}}><div style={{fontWeight:700,fontSize:13,color:txt}}>{user.name}</div><div style={{fontSize:11,color:txt2}}>{user.email}</div></div>
                  <button onClick={()=>{setShowProfile(true);setShowUserMenu(false);}} style={{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"10px 16px",background:"transparent",border:"none",color:txt2,fontSize:13,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>👤 {T.profile}</button>
                  <button onClick={()=>{setUser(null);setShowUserMenu(false);}} style={{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"10px 16px",background:"transparent",border:"none",color:"#B22222",fontSize:13,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>🚪 {T.logout}</button>
                </div>}
              </div>
            ):(
              <button onClick={()=>setShowLogin(true)} style={{padding:"7px 14px",background:"linear-gradient(135deg,#8B0000,#B22222)",border:"none",borderRadius:9,color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"'Cinzel',serif"}}>{T.login}</button>
            )}
          </div>
        </div>
      </nav>

      {/* ══ PAGE ACCUEIL ══ */}
      {(page==="accueil"||!ville)&&page!=="abonnement"&&page!=="politique"&&(
        <div>
          {/* Hero */}
          <div style={{background:dark?"linear-gradient(160deg,#0A0A0A,#1A0000,#0A0A0A)":"linear-gradient(160deg,#F5E8E8,#EDD0D0,#F5E8E8)",padding:"70px 20px 80px",position:"relative",overflow:"hidden",transition:"background .4s"}}>
            <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:600,height:600,borderRadius:"50%",background:"radial-gradient(circle,rgba(139,0,0,.12) 0%,transparent 70%)",pointerEvents:"none"}}/>
            <div style={{maxWidth:660,margin:"0 auto",textAlign:"center",position:"relative"}}>
              <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(139,0,0,.2)",borderRadius:20,padding:"5px 16px",marginBottom:20,border:"1px solid rgba(139,0,0,.3)",opacity:heroVisible?1:0,transition:"all .6s",transform:heroVisible?"translateY(0)":"translateY(16px)"}}>
                <span>🇲🇬</span><span style={{color:"rgba(255,255,255,.85)",fontSize:12,fontFamily:"'Cinzel',serif",letterSpacing:.5}}>Madagascar</span>
              </div>
              <h1 style={{fontSize:"clamp(28px,6vw,54px)",color:"#F0F0F0",lineHeight:1.2,marginBottom:14,opacity:heroVisible?1:0,transition:"all .6s .1s",transform:heroVisible?"translateY(0)":"translateY(24px)",textShadow:"0 2px 20px rgba(0,0,0,.5)"}}>
                {T.tagline}<br/><span style={{color:"#B22222"}}>{T.subtagline}</span>
              </h1>
              <p style={{color:"rgba(255,255,255,.75)",fontSize:14,marginBottom:40,opacity:heroVisible?1:0,transition:"all .6s .2s",transform:heroVisible?"translateY(0)":"translateY(24px)"}}>
                {RESTAURANTS.length}+ restaurants · {VILLES.length} villes · {CATEGORIES.length-1} categories
              </p>
              {/* Search bar */}
              <div style={{display:"flex",maxWidth:520,margin:"0 auto 40px",background:bg2,borderRadius:14,overflow:"hidden",boxShadow:"0 20px 60px rgba(0,0,0,.3)",opacity:heroVisible?1:0,transition:"all .6s .3s",transform:heroVisible?"translateY(0)":"translateY(24px)"}}>
                <span style={{padding:"0 14px",display:"flex",alignItems:"center",fontSize:17,color:txt2}}>🔍</span>
                <input value={search} onChange={e=>{setSearch(e.target.value);if(e.target.value){setVille("");setPage("accueil");}}} placeholder={T.search} style={{flex:1,padding:"14px 8px",border:"none",outline:"none",fontSize:14,fontFamily:"'DM Sans',sans-serif",color:txt,background:"transparent"}}/>
                <button onClick={()=>{if(search&&!ville)setVille("Antananarivo");}} style={{padding:"14px 20px",background:"linear-gradient(135deg,#8B0000,#B22222)",color:"#fff",border:"none",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"'Cinzel',serif"}}>Go</button>
              </div>
              {/* City dropdown */}
              <div style={{opacity:heroVisible?1:0,transition:"all .6s .35s",transform:heroVisible?"translateY(0)":"translateY(24px)",maxWidth:420,margin:"0 auto"}}>
                <div style={{fontSize:11,fontWeight:700,color:"#B22222",textTransform:"uppercase",letterSpacing:2,marginBottom:14,fontFamily:"'Cinzel',serif"}}>🏙️ {T.chooseCity}</div>
                <div style={{position:"relative"}}>
                  <select
                    value={ville}
                    onChange={e=>{
                      if(e.target.value){
                        setVille(e.target.value);
                        setQuartier("Tous");
                        setSearch("");
                        setPage("explorer");
                      }
                    }}
                    style={{
                      width:"100%",
                      padding:"16px 48px 16px 20px",
                      background:dark?"rgba(20,20,20,.95)":"rgba(255,255,255,.95)",
                      border:"2px solid #8B0000",
                      borderRadius:14,
                      color:ville?txt:"#888",
                      fontSize:15,
                      fontFamily:"'Cormorant Garamond',serif",
                      fontWeight:600,
                      cursor:"pointer",
                      outline:"none",
                      appearance:"none",
                      WebkitAppearance:"none",
                      boxShadow:"0 8px 32px rgba(139,0,0,.3)",
                      transition:"all .3s",
                    }}
                    onFocus={e=>e.target.style.borderColor="#C8960C"}
                    onBlur={e=>e.target.style.borderColor="#8B0000"}
                  >
                    <option value="" disabled style={{color:"#888",background:dark?"#1E1E1E":"#fff"}}>{T.chooseCity}...</option>
                    {VILLES.map(v=>(
                      <option key={v} value={v} style={{background:dark?"#1E1E1E":"#fff",color:txt,fontFamily:"Arial"}}>
                        {VEMOJI[v]||"📍"} {v}
                      </option>
                    ))}
                  </select>
                  <span style={{position:"absolute",right:16,top:"50%",transform:"translateY(-50%)",fontSize:18,pointerEvents:"none",color:"#8B0000"}}>⌄</span>
                </div>
                <p style={{fontSize:12,color:"rgba(255,255,255,.5)",marginTop:10,textAlign:"center"}}>{VILLES.length} villes disponibles</p>
              </div>
            </div>
          </div>
          {/* Stats */}
          <div style={{background:bg2,padding:"0 20px",borderBottom:`1px solid ${border}`,transition:"background .4s"}}>
            <div style={{maxWidth:1100,margin:"0 auto",display:"flex",justifyContent:"center",flexWrap:"wrap"}}>
              {[[RESTAURANTS.length+"+","Restaurants"],[VILLES.length,"Villes"],[CATEGORIES.length-1,"Categories"],["4.5★","Note moy."]].map(([n,l])=><div key={l} style={{padding:"14px 28px",textAlign:"center",borderRight:`1px solid ${border}`}}><div style={{fontSize:18,fontWeight:900,color:"#C8960C",fontFamily:"'Cinzel',serif"}}>{n}</div><div style={{fontSize:11,color:txt2,marginTop:2}}>{l}</div></div>)}
            </div>
          </div>
          {/* Top restaurants */}
          <div style={{maxWidth:1100,margin:"0 auto",padding:"48px 20px"}}>
            <div style={{marginBottom:24}}><div style={{fontSize:11,fontWeight:700,color:"#B22222",textTransform:"uppercase",letterSpacing:2,marginBottom:5,fontFamily:"'Cinzel',serif"}}>⭐ Top</div><h2 style={{fontSize:28,color:txt}}>Les mieux notes de Madagascar</h2></div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:18}}>
              {top.slice(0,3).map((r,i)=><Card key={r.id} r={r} onClick={setSelected} delay={i*80} favorites={user?.favorites||[]} onFav={user?toggleFav:null} {...theme}/>)}
            </div>
          </div>
          {/* Search results inline */}
          {search&&(
            <div style={{maxWidth:1100,margin:"0 auto",padding:"0 20px 48px"}}>
              <div style={{marginBottom:16}}><h2 style={{fontSize:22,color:txt}}>Resultats pour "<span style={{color:"#B22222"}}>{search}</span>"</h2><p style={{color:txt2,fontSize:13,marginTop:4}}>{RESTAURANTS.filter(r=>[r.name,r.categorie,r.quartier,r.ville,...r.tags].some(s=>s.toLowerCase().includes(search.toLowerCase()))).length} resultat(s)</p></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:18}}>
                {RESTAURANTS.filter(r=>{const q=search.toLowerCase();return[r.name,r.categorie,r.quartier,r.ville,r.description,...r.tags].some(s=>s.toLowerCase().includes(q));}).map((r,i)=><Card key={r.id} r={r} onClick={setSelected} delay={i*60} favorites={user?.favorites||[]} onFav={user?toggleFav:null} {...theme}/>)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ══ PAGE EXPLORER ══ */}
      {page==="explorer"&&ville&&(
        <div style={{maxWidth:1100,margin:"0 auto",padding:"30px 20px"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4,flexWrap:"wrap"}}>
            <h2 style={{fontSize:26,color:txt}}>Restaurants a <span style={{color:"#B22222"}}>{ville}</span></h2>
            <button onClick={()=>{setVille("");setPage("accueil");}} style={{fontSize:12,background:"#2A0000",border:"1px solid #8B0000",color:"#B22222",padding:"4px 10px",borderRadius:8,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>Changer de ville</button>
          </div>
          <p style={{color:txt2,marginBottom:20,fontSize:13}}>{filtered.length} resultat{filtered.length!==1?"s":""} — <em>tapez un seul mot pour chercher</em></p>
          <div style={{background:bg2,borderRadius:16,padding:"16px 18px",marginBottom:20,border:`1px solid ${border}`,display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"}}>
            <div style={{flex:"1 1 180px"}}>
              <div style={{fontSize:10,fontWeight:700,color:txt2,textTransform:"uppercase",letterSpacing:.5,marginBottom:5}}>🔍</div>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={T.search} style={{width:"100%",padding:"9px 12px",border:`2px solid ${border}`,borderRadius:9,fontSize:13,fontFamily:"'DM Sans',sans-serif",outline:"none",background:bg3,color:txt,transition:"border-color .2s"}} onFocus={e=>e.target.style.borderColor="#8B0000"} onBlur={e=>e.target.style.borderColor=border}/>
            </div>
            <div style={{flex:"1 1 120px"}}>
              <div style={{fontSize:10,fontWeight:700,color:txt2,textTransform:"uppercase",letterSpacing:.5,marginBottom:5}}>📍 {T.district}</div>
              <select value={quartier} onChange={e=>setQuartier(e.target.value)} style={selStyle}>{quartiersVille.map(q=><option key={q}>{q}</option>)}</select>
            </div>
            <div style={{flex:"1 1 160px"}}>
              <div style={{fontSize:10,fontWeight:700,color:txt2,textTransform:"uppercase",letterSpacing:.5,marginBottom:5}}>🍽️ {T.category}</div>
              <select value={categorie} onChange={e=>setCategorie(e.target.value)} style={selStyle}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select>
            </div>
            {(search||quartier!=="Tous"||categorie!=="Tous")&&<button onClick={()=>{setSearch("");setQuartier("Tous");setCategorie("Tous");}} style={{alignSelf:"flex-end",padding:"9px 14px",background:"#2A0000",border:"none",borderRadius:9,color:"#B22222",fontWeight:600,fontSize:12,cursor:"pointer"}}>✕ {T.reset}</button>}
          </div>
          {filtered.length===0?<div style={{textAlign:"center",padding:"70px 0"}}><div style={{fontSize:52,marginBottom:12}}>🍽️</div><h3 style={{fontSize:20,color:txt,fontFamily:"'Cormorant Garamond',serif",marginBottom:8}}>{T.noResult}</h3></div>:
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:18}}>{filtered.map((r,i)=><Card key={r.id} r={r} onClick={setSelected} delay={i*60} favorites={user?.favorites||[]} onFav={user?toggleFav:null} {...theme}/>)}</div>}
        </div>
      )}

      {/* ══ PAGE TOP ══ */}
      {page==="top"&&ville&&(
        <div style={{maxWidth:1100,margin:"0 auto",padding:"30px 20px"}}>
          <div style={{marginBottom:24}}><div style={{fontSize:11,fontWeight:700,color:"#B22222",textTransform:"uppercase",letterSpacing:2,marginBottom:5,fontFamily:"'Cinzel',serif"}}>⭐ Classement</div><h2 style={{fontSize:30,color:txt}}>{T.top} — <span style={{color:"#B22222"}}>{ville}</span></h2></div>
          {top.filter(r=>r.ville===ville).length===0?<div style={{textAlign:"center",padding:"60px 0"}}><div style={{fontSize:52,marginBottom:12}}>🍽️</div><p style={{color:txt2}}>Aucun restaurant pour {ville} pour le moment.</p></div>:
          top.filter(r=>r.ville===ville).map((r,i)=>(
            <div key={r.id} onClick={()=>setSelected(r)} style={{display:"flex",alignItems:"center",gap:14,background:bg2,borderRadius:16,padding:"16px 18px",marginBottom:10,cursor:"pointer",border:i<3?`1px solid ${["#C8960C","#888","#CD7F32"][i]}44`:`1px solid ${border}`,transition:"all .3s",animation:`fadeUp .4s ease ${i*60}ms both`}}
              onMouseEnter={e=>e.currentTarget.style.borderColor="#8B0000"} onMouseLeave={e=>e.currentTarget.style.borderColor=i<3?`${["#C8960C","#888","#CD7F32"][i]}44`:border}>
              <div style={{width:40,height:40,borderRadius:"50%",flexShrink:0,background:i<3?`linear-gradient(135deg,${["#C8960C,#E6B020","#888,#AAA","#CD7F32,#E8A040"][i]})`:`${border}`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:15,color:i<3?"#000":txt2,fontFamily:"'Cinzel',serif"}}>{i+1}</div>
              <div style={{width:44,height:44,borderRadius:11,flexShrink:0,background:`linear-gradient(135deg,${r.color}22,${r.color}77)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>{r.img}</div>
              <div style={{flex:1,minWidth:0}}><div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3}}><h3 style={{fontSize:16,color:txt,fontFamily:"'Cormorant Garamond',serif"}}>{r.name}</h3>{r.premium&&<span style={{fontSize:10,background:"linear-gradient(135deg,#C8960C,#E6B020)",color:"#000",padding:"2px 7px",borderRadius:9,fontFamily:"'Cinzel',serif"}}>{T.vip}</span>}</div><span style={{fontSize:11,color:txt2}}>📍 {r.quartier} · {r.categorie}</span></div>
              <div style={{textAlign:"right",flexShrink:0}}><div style={{display:"flex",alignItems:"center",gap:5,justifyContent:"flex-end",marginBottom:2}}><Stars note={Math.round(r.note)} size={13}/><strong style={{fontSize:17,color:txt}}>{r.note}</strong></div><span style={{fontSize:11,color:txt2}}>{r.nbAvis} avis</span></div>
            </div>
          ))}
        </div>
      )}

      {/* ══ PAGE ABONNEMENT ══ */}
      {page==="abonnement"&&(
        <div style={{maxWidth:960,margin:"0 auto",padding:"34px 20px"}}>
          <div style={{textAlign:"center",marginBottom:40}}><div style={{fontSize:11,fontWeight:700,color:"#B22222",textTransform:"uppercase",letterSpacing:2,marginBottom:7,fontFamily:"'Cinzel',serif"}}>💎 Plans & Tarifs</div><h2 style={{fontSize:34,color:txt,marginBottom:10}}>{T.subscribe}</h2><p style={{color:txt2,fontSize:14}}>Paiement via MVola, Airtel Money ou Orange Money</p></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:18,marginBottom:32}}>
            {[
              {nom:T.free,prix:"0 Ar",periode:T.forever,couleur:"#888",recommande:false,avantages:["23 villes de Madagascar","38 categories","Recherche intelligente","Consulter les avis"],inconvenients:["Publicites affichees","Pas d'offres exclusives"],plan:null},
              {nom:"Premium",prix:"3 000 Ar",periode:T.perMonth,couleur:"#C8960C",recommande:true,avantages:["Tout le plan Gratuit","Sans publicites","Offres et reductions exclusives","Favoris illimites","Acces anticipe nouveaux restaurants"],inconvenients:[],plan:"Premium"},
              {nom:"Restaurateur Pro",prix:"30 000 Ar",periode:T.perMonth,couleur:"#B22222",recommande:false,avantages:["Fiche etablissement complete","Photos et menu illimites","Badge VIP verifie","Mise en avant sur l'accueil","Statistiques de visites","Repondre aux avis clients"],inconvenients:[],plan:"Restaurateur Pro"},
            ].map((a,idx)=>(
              <div key={idx} style={{background:bg2,borderRadius:18,padding:"22px 18px",border:a.recommande?`2px solid ${a.couleur}`:`1px solid ${border}`,position:"relative",boxShadow:a.recommande?"0 8px 40px rgba(200,150,12,.15)":"none",transition:"all .3s"}}>
                {a.recommande&&<div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg,#C8960C,#E6B020)",color:"#000",fontSize:10,fontWeight:700,padding:"4px 14px",borderRadius:20,fontFamily:"'Cinzel',serif",whiteSpace:"nowrap"}}>⭐ {T.recommended}</div>}
                <div style={{textAlign:"center",marginBottom:16}}><div style={{fontSize:10,fontWeight:700,color:a.couleur,textTransform:"uppercase",letterSpacing:2,marginBottom:5,fontFamily:"'Cinzel',serif"}}>{a.nom}</div><div style={{fontSize:30,fontWeight:700,color:txt,fontFamily:"'Cormorant Garamond',serif"}}>{a.prix}</div><div style={{fontSize:12,color:txt2}}>{a.periode}</div></div>
                <div style={{marginBottom:16}}>{a.avantages.map(v=><div key={v} style={{display:"flex",gap:8,marginBottom:6,fontSize:13}}><span style={{color:"#4CAF50",flexShrink:0}}>✓</span><span style={{color:txt}}>{v}</span></div>)}{a.inconvenients.map(v=><div key={v} style={{display:"flex",gap:8,marginBottom:6,fontSize:13}}><span style={{color:dark?"#444":"#CCC",flexShrink:0}}>✗</span><span style={{color:txt2}}>{v}</span></div>)}</div>
                {a.plan?<><button onClick={()=>whatsApp(a.plan,a.prix)} style={{width:"100%",padding:"11px 0",background:"linear-gradient(135deg,#25D366,#128C7E)",border:"none",borderRadius:11,color:"#fff",fontWeight:700,fontSize:13,cursor:"pointer",marginBottom:10,fontFamily:"'Cinzel',serif"}}>📱 {T.payWhatsapp}</button><p style={{fontSize:11,color:txt2,textAlign:"center",lineHeight:1.5}}>{T.payInfo}</p></>:<button style={{width:"100%",padding:"11px 0",background:bg3,border:`1px solid ${border}`,borderRadius:11,color:txt2,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"'Cinzel',serif"}}>{T.startFree}</button>}
              </div>
            ))}
          </div>
          <div style={{background:bg2,borderRadius:16,padding:"20px 24px",border:`1px solid ${border}`}}><h3 style={{fontSize:18,color:txt,marginBottom:12,fontFamily:"'Cormorant Garamond',serif"}}>{T.payments}</h3><div style={{display:"flex",flexWrap:"wrap",gap:10}}>{["📱 MVola (Telma)","📱 Airtel Money","📱 Orange Money","💳 Carte bancaire","💵 Especes (point relais)"].map(m=><span key={m} style={{background:bg3,border:`1px solid ${border}`,padding:"7px 14px",borderRadius:20,fontSize:13,fontWeight:600,color:"#C8960C"}}>{m}</span>)}</div></div>
        </div>
      )}

      {/* ══ PAGE POLITIQUE ══ */}
      {page==="politique"&&(
        <div style={{maxWidth:780,margin:"0 auto",padding:"34px 20px"}}>
          <div style={{marginBottom:24}}><div style={{fontSize:11,fontWeight:700,color:"#B22222",textTransform:"uppercase",letterSpacing:2,marginBottom:7,fontFamily:"'Cinzel',serif"}}>📜 {T.policy}</div><h2 style={{fontSize:32,color:txt,marginBottom:6}}>Politique de l'application Kalko</h2><p style={{color:txt2,fontSize:12}}>Mars 2025</p></div>
          {[{t:"1. Objet",c:"Kalko est une plateforme de notation et repertoire des restaurants a Madagascar. Elle permet de decouvrir, noter et partager des etablissements de restauration partout dans le pays."},{t:"2. Donnees personnelles",c:"Kalko collecte uniquement les donnees necessaires : nom d'utilisateur, email et avis publies. Aucune donnee sensible n'est collectee sans consentement explicite."},{t:"3. Utilisation des donnees",c:"Vos donnees servent uniquement a personnaliser votre experience sur Kalko. Elles ne sont jamais vendues ni partagees avec des tiers a des fins commerciales."},{t:"4. Avis publies",c:"En publiant un avis, vous acceptez qu'il soit visible publiquement. Tout contenu diffamatoire ou inapproprie sera supprime. Kalko se reserve le droit de moderer les avis."},{t:"5. Droits des restaurants",c:"Les informations publiques des restaurants peuvent etre listees sans accord prealable. Les photos et menus detailles necessitent l'accord du proprietaire."},{t:"6. Abonnements",c:"Les abonnements sont renouveles automatiquement chaque mois. Annulation possible a tout moment. Paiements securises via MVola, Airtel Money, Orange Money et carte bancaire."},{t:"7. Responsabilite",c:"Kalko n'est pas responsable de l'exactitude des avis publies. Les informations sont fournies a titre indicatif."},{t:"8. Contact",c:"Pour toute question : contact@kalko.mg | WhatsApp : +261344302429"}].map(s=><div key={s.t} style={{marginBottom:20,paddingBottom:20,borderBottom:`1px solid ${border}`}}><h3 style={{fontSize:17,color:"#C8960C",fontFamily:"'Cormorant Garamond',serif",marginBottom:8}}>{s.t}</h3><p style={{fontSize:14,color:txt2,lineHeight:1.8}}>{s.c}</p></div>)}
        </div>
      )}

      {/* ══ FOOTER ══ */}
      <footer style={{background:dark?"#050505":bg2,borderTop:`1px solid ${border}`,padding:"40px 20px 26px",marginTop:70,transition:"background .4s"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:24,marginBottom:28}}>
            <div style={{maxWidth:220}}>
              <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:12}}><div style={{width:32,height:32,borderRadius:9,background:"linear-gradient(135deg,#8B0000,#B22222)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🍴</div><span style={{fontFamily:"'Cinzel',serif",fontSize:17,fontWeight:700,color:txt}}>Kalko</span></div>
              <p style={{fontSize:12,lineHeight:1.7,color:txt2}}>Le repertoire des meilleurs coins pour manger partout a Madagascar. Fait avec ❤️ par des Malgaches.</p>
            </div>
            <div><div style={{fontWeight:700,color:txt,marginBottom:10,fontSize:12,fontFamily:"'Cinzel',serif"}}>{T.cities}</div>{VILLES.slice(0,8).map(v=><div key={v} style={{marginBottom:5}}><button onClick={()=>{setVille(v);setPage("explorer");}} style={{background:"none",border:"none",color:txt2,fontSize:12,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>{VEMOJI[v]} {v}</button></div>)}</div>
            <div><div style={{fontWeight:700,color:txt,marginBottom:10,fontSize:12,fontFamily:"'Cinzel',serif"}}>{T.payments}</div>{["📱 MVola","📱 Airtel Money","📱 Orange Money","💳 Carte"].map(l=><div key={l} style={{marginBottom:5,fontSize:12,color:txt2}}>{l}</div>)}</div>
            <div><div style={{fontWeight:700,color:txt,marginBottom:10,fontSize:12,fontFamily:"'Cinzel',serif"}}>{T.languages}</div>{Object.entries(LANG).map(([code,l])=><button key={code} onClick={()=>setLang(code)} style={{display:"block",background:"none",border:"none",color:lang===code?"#C8960C":txt2,fontSize:12,cursor:"pointer",marginBottom:5,fontFamily:"'DM Sans',sans-serif",fontWeight:lang===code?700:400}}>{l.flag} {l.label}</button>)}</div>
            <div><div style={{fontWeight:700,color:txt,marginBottom:10,fontSize:12,fontFamily:"'Cinzel',serif"}}>Fondatrice</div><div style={{fontSize:13,color:"#C8960C",fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic"}}>Princia Ralaikoa</div><div style={{fontSize:11,color:txt2,marginTop:4}}>{T.founder}</div><div style={{marginTop:12}}><button onClick={()=>setDark(!dark)} style={{padding:"7px 14px",background:bg3,border:`1px solid ${border}`,borderRadius:9,color:txt2,fontSize:12,cursor:"pointer"}}>{dark?"☀️ "+T.modeJour:"🌙 "+T.modeNuit}</button></div></div>
          </div>
          <div style={{borderTop:`1px solid ${border}`,paddingTop:18,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}><span style={{fontSize:11,color:dark?"#333":txt2}}>2025 Kalko — Madagascar</span><span style={{fontSize:11,color:dark?"#333":txt2}}>{T.rights}</span></div>
        </div>
      </footer>

      {/* ══ MODAL RESTAURANT ══ */}
      {selected&&<Modal r={selected} onClose={()=>setSelected(null)} T={T} {...theme}/>}
    </div>
  );
}
