"""Original bilingual myth summaries for the twelve zodiac constellations.

The English and Simplified Chinese texts below are original editorial
summaries written for this project.  They are not copied from Theoi, from Mary
Grant's translation, or from any modern translation.  The Latin text of Hyginus
is the primary basis; Theoi is used as a finding aid and for alternative
traditions.  Chinese text is machine-generated draft content and has not been
human-reviewed.
"""


def b(en: str, zh: str) -> dict:
    return {"en": en, "zh-Hans": zh}


MYTHOLOGY = {
    "aries": {
        "summary": b(
            "Aries is the ram with the golden fleece. In Hyginus's account, Nephele (the Cloud) rescued Phrixus and his sister Helle, set them on the ram, and sent them across the Hellespont. Helle fell into the sea; Phrixus reached Colchis, sacrificed the ram, and placed its fleece in a temple. The ram was then placed among the stars.",
            "白羊座是长着金羊毛的公羊。许癸努斯记载，涅斐勒（云）救出佛里克索斯与妹妹赫勒，把他们扶上公羊，送他们渡过赫勒斯滂海峡。赫勒坠海；佛里克索斯抵达科尔基斯，献祭公羊并把羊毛挂在神庙中。公羊后来被置于群星之间。",
        ),
        "keywords": {
            "en": ["golden fleece", "Phrixus", "Helle", "Nephele", "Colchis"],
            "zh-Hans": ["金羊毛", "佛里克索斯", "赫勒", "涅斐勒", "科尔基斯"],
        },
        "characterIds": ["chrysomallus", "nephele", "phrixus", "helle", "ino", "athamas", "aeetes"],
        "variants": [
            {
                "id": "aries-chrysomallus",
                "label": b("The ram of the golden fleece", "金羊毛公羊"),
                "tradition": b(
                    "Hesiod, Pherecydes and Eratosthenes via Hyginus",
                    "赫西俄德、斐瑞居德斯与厄拉托斯忒尼斯（经许癸努斯）",
                ),
                "summary": b(
                    "The ram carries Phrixus and Helle across the Hellespont; Helle falls, and Phrixus reaches Colchis, where the fleece is dedicated. Hyginus cites Hesiod, Pherecydes and Eratosthenes for the golden fleece.",
                    "公羊背负佛里克索斯与赫勒渡过赫勒斯滂海峡；赫勒坠海，佛里克索斯抵达科尔基斯，金羊毛被献入神庙。许癸努斯为此说引用了赫西俄德、斐瑞居德斯与厄拉托斯忒尼斯。",
                ),
                "sourceRefs": ["hyginus-astr-2.20", "apollodorus-bibliotheca"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "aries-ammon-hermippus",
                "label": b("The ram of Ammon (Hermippus)", "阿蒙之羊（赫米普斯）"),
                "tradition": b("Hermippus via Hyginus", "赫米普斯（经许癸努斯）"),
                "summary": b(
                    "Hyginus also reports Hermippus's story that a ram led Dionysus's thirsty army to water in Africa; the place became the sanctuary of Zeus Ammon, and the ram was placed among the stars.",
                    "许癸努斯还记载赫米普斯的说法：一头公羊把狄俄尼索斯干渴的军队引到非洲的水源；该地后来成为宙斯·阿蒙的圣地，公羊也被置于群星之间。",
                ),
                "sourceRefs": ["hyginus-astr-2.20"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "aries-ammon-leon",
                "label": b("The ram of Ammon (Leon)", "阿蒙之羊（莱昂）"),
                "tradition": b("Leon via Hyginus, as summarized by Theoi", "莱昂（经许癸努斯，据 Theoi 转述）"),
                "summary": b(
                    "A further tradition, attributed to Leon, makes the ram a memorial of Hammon, who first herded flocks. Theoi's summary preserves this variant; the Latin chapter available to this project does not preserve its full wording.",
                    "另一说归于莱昂，认为公羊是对最早牧羊者哈蒙的纪念。Theoi 的综述保留了这一异说；本项目所据的拉丁文本未保留其完整表述。",
                ),
                "sourceRefs": ["hyginus-astr-2.20", "theoi-star-myths"],
                "verificationStatus": "secondary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.20", "apollodorus-bibliotheca", "theoi-star-myths"],
        "uncertainties": [
            b(
                "The Latin chapter calls Nephele 'Nubes' (Cloud) and calls Helle Phrixus's sister; the explicit mother relationship is supplied by the secondary summary rather than stated in the surviving Latin wording.",
                "拉丁文本称涅斐勒为“Nubes”（云），并称赫勒为佛里克索斯的妹妹；明确的母子关系来自二手综述，而非现存拉丁文本的明文。",
            )
        ],
    },
    "taurus": {
        "summary": b(
            "Taurus is the bull. Hyginus reports the view that it commemorates Zeus carrying Europa safely to Crete; another view identifies it with Io after her transformation into a cow, with only the forepart visible as a bull. The Hyades, the stars in the bull's face, are called nurses of Dionysus; the Pleiades are placed at the bull's tail, and Orion's pursuit of them belongs to their catasterism story.",
            "金牛座是公牛。许癸努斯记载，一种说法认为它纪念宙斯化作公牛把欧罗巴安全带到克里特；另一种说法认为它是伊俄变形为牛后的形象，只有前部像公牛。毕星团（许阿得斯姊妹）位于牛脸，被称为狄俄尼索斯的乳母；昴星团（普勒阿得斯姊妹）位于牛尾，俄里翁追逐她们的故事也与升天有关。",
        ),
        "keywords": {
            "en": ["Europa", "Io", "Hyades", "Pleiades", "Orion"],
            "zh-Hans": ["欧罗巴", "伊俄", "毕星团", "昴星团", "俄里翁"],
        },
        "characterIds": ["zeus", "europa", "io", "hyades", "pleiades", "orion", "dionysus"],
        "variants": [
            {
                "id": "taurus-europa",
                "label": b("The bull of Europa", "欧罗巴之牛"),
                "tradition": b("Euripides via Hyginus", "欧里庇得斯（经许癸努斯）"),
                "summary": b(
                    "Zeus took the form of a bull and carried Europa safely to Crete; the constellation commemorates that journey.",
                    "宙斯化作公牛，把欧罗巴安全带到克里特；星座纪念这次旅程。",
                ),
                "sourceRefs": ["hyginus-astr-2.21", "ovid-metamorphoses"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "taurus-io",
                "label": b("Io as the cow", "伊俄化牛"),
                "tradition": b("Hyginus", "许癸努斯"),
                "summary": b(
                    "Another identification takes the bull to be Io after she was changed into a cow; only the forepart of the figure appears bull-like, while the rest is faint.",
                    "另一种说法认为公牛是伊俄变形为牛后的形象；图形只有前部像公牛，其余部分较暗。",
                ),
                "sourceRefs": ["hyginus-astr-2.21", "theoi-star-myths"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "taurus-hyades",
                "label": b("The Hyades, nurses of Dionysus", "毕星团：狄俄尼索斯的乳母"),
                "tradition": b("Pherecydes via Hyginus", "斐瑞居德斯（经许癸努斯）"),
                "summary": b(
                    "The Hyades are the stars in the bull's face. Pherecydes calls them the seven nurses of Dionysus; Hyginus reports that Zeus rewarded them with a place among the stars.",
                    "毕星团是牛脸上的星群。斐瑞居德斯称她们为狄俄尼索斯的七位乳母；许癸努斯记载宙斯赏赐她们升上星空。",
                ),
                "sourceRefs": ["hyginus-astr-2.21"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "taurus-pleiades",
                "label": b("The Pleiades and Orion", "昴星团与俄里翁"),
                "tradition": b("Musaeus and others via Hyginus", "穆赛俄斯等（经许癸努斯）"),
                "summary": b(
                    "The Pleiades are placed at the bull's tail. Hyginus reports their pursuit by Orion and Zeus's rescue of them by placing them among the stars; the faintest sister is explained by her marriage to a mortal.",
                    "昴星团位于牛尾。许癸努斯记载俄里翁追逐她们，宙斯把她们置于群星以相救；其中最暗的一颗被解释为嫁给了凡人。",
                ),
                "sourceRefs": ["hyginus-astr-2.21"],
                "verificationStatus": "primary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.21", "ovid-metamorphoses", "theoi-star-myths"],
        "uncertainties": [
            b(
                "Hyginus preserves several competing identifications of the bull. The chapter does not reduce them to a single authoritative version.",
                "许癸努斯保留了关于公牛身份的多种竞争性说法，本章并未把它们归结为唯一权威版本。",
            )
        ],
    },
    "gemini": {
        "summary": b(
            "Gemini is the pair Castor and Pollux, the Dioscuri, celebrated for their mutual devotion. Hyginus says Zeus placed them among the stars, while Poseidon gave them horses and the power to aid sailors. Other traditions identify the twins as Heracles and Apollo, or as Triptolemus and Iasion. Castor was mortal and died; Pollux shared his immortality with him, so the two alternate in the sky.",
            "双子座是卡斯托耳与波吕丢刻斯这对狄俄斯库里兄弟，以手足之情著称。许癸努斯说宙斯把他们置于群星之间，波塞冬赐予他们马匹和救助海员的能力。另有传统认为这对双子是赫拉克勒斯与阿波罗，或特里普托勒摩斯与伊阿西翁。卡斯托耳是凡人并死去；波吕丢刻斯与他分享不朽，因此两人轮流在天上显现。",
        ),
        "keywords": {
            "en": ["Dioscuri", "Castor", "Pollux", "immortality", "sailors"],
            "zh-Hans": ["狄俄斯库里", "卡斯托耳", "波吕丢刻斯", "不朽", "海员"],
        },
        "characterIds": ["castor", "polydeuces", "zeus", "poseidon", "herakles", "apollo"],
        "variants": [
            {
                "id": "gemini-dioscuri",
                "label": b("Castor and Pollux", "卡斯托耳与波吕丢刻斯"),
                "tradition": b("Homer and the common tradition via Hyginus", "荷马与通行传统（经许癸努斯）"),
                "summary": b(
                    "The Dioscuri are honored for their friendship: they never quarrelled over precedence and acted only with common counsel. Zeus placed them among the stars; Poseidon gave them horses and the power to save the shipwrecked. Castor died, and Pollux shared half his life with him.",
                    "狄俄斯库里兄弟因友爱而受尊崇：他们从不争夺首位，凡事共同商议。宙斯把他们置于群星；波塞冬赐予他们马匹和救助遇难者的能力。卡斯托耳死去，波吕丢刻斯与他分享自己一半的生命。",
                ),
                "sourceRefs": ["hyginus-astr-2.22"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "gemini-herakles-apollo",
                "label": b("Heracles and Apollo", "赫拉克勒斯与阿波罗"),
                "tradition": b("Alternative tradition reported by Hyginus", "许癸努斯记载的异说"),
                "summary": b(
                    "Some identified the twins as Heracles and Apollo; Theoi's summary connects this with their contest over the Delphic tripod.",
                    "有人把这对双子认作赫拉克勒斯与阿波罗；Theoi 的综述把这一说法与两人争夺德尔斐三脚架的故事联系起来。",
                ),
                "sourceRefs": ["hyginus-astr-2.22", "theoi-star-myths"],
                "verificationStatus": "secondary-source",
            },
            {
                "id": "gemini-triptolemus-iasion",
                "label": b("Triptolemus and Iasion", "特里普托勒摩斯与伊阿西翁"),
                "tradition": b("Alternative tradition reported by Hyginus", "许癸努斯记载的异说"),
                "summary": b(
                    "A further tradition makes the twins Triptolemus and Iasion, both said to have been beloved by Demeter and translated to the stars.",
                    "另一说认为双子是特里普托勒摩斯与伊阿西翁；两人都被说成得墨忒耳所爱，并被带到星空。",
                ),
                "sourceRefs": ["hyginus-astr-2.22"],
                "verificationStatus": "primary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.22", "theoi-star-myths"],
        "uncertainties": [
            b(
                "Hyginus's chapter focuses on the Dioscuri's mutual devotion and catasterism; it does not narrate their parentage. The parentage of Castor and Pollux is supplied by the wider tradition and marked accordingly in the relationship data.",
                "许癸努斯本章着重于狄俄斯库里兄弟的友爱与升天，并未叙述他们的出身。卡斯托耳与波吕丢刻斯的父母关系来自更广泛的神话传统，并在关系数据中作了标记。",
            )
        ],
    },
    "cancer": {
        "summary": b(
            "Cancer is the crab that Hera sent to help the Hydra while Heracles fought it. The crab seized Heracles' foot and was killed; Hera placed it among the stars. Hyginus also records the Aselli, the two donkeys that carried Dionysus through a marsh and were rewarded with a place in the sky.",
            "巨蟹座是赫拉派去协助九头蛇、在赫拉克勒斯与之搏斗时咬住他脚踝的螃蟹。螃蟹被赫拉克勒斯杀死，赫拉把它置于群星之间。许癸努斯还记载了“驴子”（Aselli）：两头驴曾驮狄俄尼索斯穿过沼泽，因而被赏赐升天。",
        ),
        "keywords": {
            "en": ["Hera", "Heracles", "Hydra", "Aselli", "Dionysus"],
            "zh-Hans": ["赫拉", "赫拉克勒斯", "九头蛇", "阿塞利", "狄俄尼索斯"],
        },
        "characterIds": ["hera", "carcinus", "herakles", "hydra", "aselli", "dionysus"],
        "variants": [
            {
                "id": "cancer-crab",
                "label": b("The crab of Hera", "赫拉之蟹"),
                "tradition": b("Hyginus", "许癸努斯"),
                "summary": b(
                    "While Heracles fought the Lernaean Hydra, a crab came out of the marsh and bit his foot. Heracles killed it, and Hera placed it among the twelve signs.",
                    "赫拉克勒斯与勒拿九头蛇搏斗时，一只螃蟹从沼泽中出来咬住他的脚。赫拉克勒斯杀死螃蟹，赫拉把它置于黄道十二宫之中。",
                ),
                "sourceRefs": ["hyginus-astr-2.23"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "cancer-aselli-liber",
                "label": b("The Aselli of Dionysus", "狄俄尼索斯的驴子"),
                "tradition": b("Hyginus", "许癸努斯"),
                "summary": b(
                    "Dionysus, driven mad by Hera, was carried across a marsh by two donkeys. After he was freed from the madness at Dodona, he rewarded the animals with a place among the stars.",
                    "狄俄尼索斯被赫拉逼疯，两头驴驮他穿过沼泽。他在多多纳恢复神智后，赏赐这两头动物升上星空。",
                ),
                "sourceRefs": ["hyginus-astr-2.23"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "cancer-aselli-gigantomachy",
                "label": b("The Aselli and the Giants", "驴子与巨人"),
                "tradition": b("Eratosthenes via Hyginus", "厄拉托斯忒尼斯（经许癸努斯）"),
                "summary": b(
                    "Eratosthenes tells a different story: the donkeys carrying Dionysus, Hephaestus and the Sileni brayed in fear near the Giants, and the unfamiliar noise put the Giants to flight.",
                    "厄拉托斯忒尼斯讲述了另一种故事：驮着狄俄尼索斯、赫菲斯托斯与西勒诺斯的驴子在巨人附近受惊嘶鸣，这陌生的声音把巨人吓得溃逃。",
                ),
                "sourceRefs": ["hyginus-astr-2.23"],
                "verificationStatus": "primary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.23", "theoi-star-myths"],
        "uncertainties": [
            b(
                "The Aselli are a distinct star group within Cancer, not the crab itself. Hyginus gives two different explanations for the donkeys.",
                "阿塞利是巨蟹座内的独立星群，并非螃蟹本身。许癸努斯为这两头驴给出了两种不同解释。",
            )
        ],
    },
    "leo": {
        "summary": b(
            "Leo is the Nemean Lion, the beast Heracles strangled as his first labour. Hyginus says Zeus placed the lion among the stars because it is the king of beasts; other accounts credit Hera. The lion's hide was impervious to weapons, so Heracles killed it with his bare hands.",
            "狮子座是涅墨亚狮子，赫拉克勒斯的第一项功绩就是徒手扼杀这头猛兽。许癸努斯说宙斯因狮子为百兽之王而把它置于群星；另有说法归功于赫拉。狮皮刀枪不入，因此赫拉克勒斯只能徒手将它杀死。",
        ),
        "keywords": {
            "en": ["Nemean Lion", "Heracles", "Hera", "first labour"],
            "zh-Hans": ["涅墨亚狮子", "赫拉克勒斯", "赫拉", "第一项功绩"],
        },
        "characterIds": ["nemean_lion", "herakles", "hera", "zeus", "berenice_ii"],
        "variants": [
            {
                "id": "leo-nemean-lion",
                "label": b("The Nemean Lion", "涅墨亚狮子"),
                "tradition": b("Hyginus, following Pisander and others", "许癸努斯，依据皮珊德罗斯等人"),
                "summary": b(
                    "The lion was Heracles' first contest. Its hide could not be pierced, and Heracles killed it unarmed; Zeus placed it among the stars.",
                    "这头狮子是赫拉克勒斯的第一项试炼。它的皮无法被刺穿，赫拉克勒斯徒手将它杀死；宙斯把它置于群星。",
                ),
                "sourceRefs": ["hyginus-astr-2.24", "theoi-star-myths"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "leo-king-of-beasts",
                "label": b("The lion as king of beasts", "百兽之王的狮子"),
                "tradition": b("Hyginus (Zeus); Theoi summary (Hera)", "许癸努斯（宙斯）；Theoi 综述（赫拉）"),
                "summary": b(
                    "Hyginus says Zeus placed the lion among the stars because it is the prince of beasts. Theoi's summary instead credits Hera, who favored the lion; both traditions are recorded here.",
                    "许癸努斯说宙斯因狮子为百兽之王而把它置于群星。Theoi 的综述则归功于偏爱狮子的赫拉；此处两种传统都予以保留。",
                ),
                "sourceRefs": ["hyginus-astr-2.24", "theoi-star-myths"],
                "verificationStatus": "secondary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.24", "theoi-star-myths"],
        "uncertainties": [
            b(
                "Hyginus credits Zeus with the catasterism; Theoi's summary credits Hera. The archive records both rather than choosing one.",
                "许癸努斯把升天归功于宙斯；Theoi 的综述归功于赫拉。本档案同时保留两说，不作单一裁决。",
            )
        ],
    },
    "virgo": {
        "summary": b(
            "Virgo is the maiden, most often identified with Astraea, the goddess of justice, who left the earth at the end of the golden age. Hyginus reports Hesiod's view that she is the daughter of Zeus and Themis, and Aratus's view that she is the daughter of Astraeus and Aurora. Other traditions identify her with Demeter, Tyche, Erigone, or Parthenos.",
            "处女座是那位少女，最常被认作正义女神阿斯特赖亚；她在黄金时代结束时离开了大地。许癸努斯记载了赫西俄德的说法，认为她是宙斯与忒弥斯的女儿；也记载了阿拉托斯的说法，认为她是阿斯特赖俄斯与厄俄斯的女儿。另有传统把她认作得墨忒耳、堤喀、厄里戈涅或帕耳忒诺斯。",
        ),
        "keywords": {
            "en": ["Astraea", "Justice", "Demeter", "Tyche", "Erigone"],
            "zh-Hans": ["阿斯特赖亚", "正义", "得墨忒耳", "堤喀", "厄里戈涅"],
        },
        "characterIds": ["astraea", "zeus", "themis", "demeter", "tyche", "erigone", "icarius"],
        "variants": [
            {
                "id": "virgo-astraea",
                "label": b("Astraea, Justice", "正义女神阿斯特赖亚"),
                "tradition": b("Hesiod and Aratus via Hyginus", "赫西俄德与阿拉托斯（经许癸努斯）"),
                "summary": b(
                    "Hesiod makes her the daughter of Zeus and Themis; Aratus makes her the daughter of Astraeus and Aurora. As Justice she lived among the golden-age humans and flew to the stars when the age of bronze began.",
                    "赫西俄德说她是宙斯与忒弥斯的女儿；阿拉托斯说她是阿斯特赖俄斯与厄俄斯的女儿。作为正义女神，她曾与黄金时代的人类同住，在青铜时代来临时飞向星空。",
                ),
                "sourceRefs": ["hyginus-astr-2.25", "aratus-phaenomena"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "virgo-demeter",
                "label": b("Demeter", "得墨忒耳"),
                "tradition": b("Alternative tradition reported by Hyginus", "许癸努斯记载的异说"),
                "summary": b(
                    "Some identified the maiden with Demeter, the goddess of agriculture, who is often shown holding a sheaf of wheat.",
                    "有人把这位少女认作农业女神得墨忒耳；她常被描绘为手持一束麦穗。",
                ),
                "sourceRefs": ["hyginus-astr-2.25", "theoi-star-myths"],
                "verificationStatus": "secondary-source",
            },
            {
                "id": "virgo-tyche",
                "label": b("Tyche, Fortune", "命运女神堤喀"),
                "tradition": b("Alternative tradition reported by Hyginus", "许癸努斯记载的异说"),
                "summary": b(
                    "Others called the figure Fortune (Tyche), whose scales were placed beside her as Libra.",
                    "另一些人称这位形象为命运女神堤喀，她的秤被置于她身旁，成为天秤座。",
                ),
                "sourceRefs": ["hyginus-astr-2.25", "theoi-star-myths"],
                "verificationStatus": "secondary-source",
            },
            {
                "id": "virgo-erigone",
                "label": b("Erigone", "厄里戈涅"),
                "tradition": b("Alternative tradition reported by Hyginus", "许癸努斯记载的异说"),
                "summary": b(
                    "Some called her Erigone, daughter of Icarius; her story is treated more fully in the wider Erigone tradition.",
                    "有人称她为伊卡里俄斯的女儿厄里戈涅；她的故事在更广泛的厄里戈涅传统中有更完整的叙述。",
                ),
                "sourceRefs": ["hyginus-astr-2.25", "theoi-star-myths"],
                "verificationStatus": "secondary-source",
            },
            {
                "id": "virgo-parthenos",
                "label": b("Parthenos", "帕耳忒诺斯"),
                "tradition": b("Alternative tradition reported by Hyginus", "许癸努斯记载的异说"),
                "summary": b(
                    "A further tradition makes her Parthenos, daughter of Apollo and Chrysothemis, who died young and was placed among the stars by her father.",
                    "另一说认为她是阿波罗与克律索忒弥斯的女儿帕耳忒诺斯；她年少而亡，被父亲置于群星。",
                ),
                "sourceRefs": ["hyginus-astr-2.25"],
                "verificationStatus": "primary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.25", "aratus-phaenomena", "theoi-star-myths"],
        "uncertainties": [
            b(
                "Hyginus explicitly presents several identifications of Virgo. No single identification should be presented as the only ancient view.",
                "许癸努斯明确列出了处女座的多种身份说法，不应把其中任何一种当作唯一的古代观点。",
            )
        ],
    },
    "libra": {
        "summary": b(
            "Libra is the Scales. In Hyginus's chapter on Scorpius, Libra is treated as part of the scorpion's body, its claws, while other traditions call it the scales of Astraea (Justice) or of Tyche (Fortune). The constellation is therefore a good example of how one figure can be interpreted through more than one myth.",
            "天秤座是“秤”。在许癸努斯关于天蝎座的章节中，天秤被当作天蝎身体的一部分，即它的螯；另有传统称它为阿斯特赖亚（正义）或堤喀（命运）的秤。这个星座因此是同一图形可被多种神话解释的好例子。",
        ),
        "keywords": {
            "en": ["scales", "Astraea", "Tyche", "scorpion's claws"],
            "zh-Hans": ["秤", "阿斯特赖亚", "堤喀", "天蝎之螯"],
        },
        "characterIds": ["astraea", "tyche", "scorpion"],
        "variants": [
            {
                "id": "libra-scales-astraea",
                "label": b("The scales of Astraea", "阿斯特赖亚的秤"),
                "tradition": b("Theoi summary of the star myth", "Theoi 星神话综述"),
                "summary": b(
                    "The scales are those of Astraea, the goddess of justice, placed beside Virgo in the sky.",
                    "这杆秤属于正义女神阿斯特赖亚，被置于天上的处女座旁边。",
                ),
                "sourceRefs": ["theoi-star-myths", "hyginus-astr-2.25"],
                "verificationStatus": "secondary-source",
            },
            {
                "id": "libra-scales-tyche",
                "label": b("The scales of Tyche", "堤喀的秤"),
                "tradition": b("Theoi summary of the star myth", "Theoi 星神话综述"),
                "summary": b(
                    "Others call the scales those of Tyche, the goddess of fortune, who was also identified with Virgo.",
                    "另一些人称这杆秤属于命运女神堤喀；堤喀也曾被认作处女座。",
                ),
                "sourceRefs": ["theoi-star-myths", "hyginus-astr-2.25"],
                "verificationStatus": "secondary-source",
            },
            {
                "id": "libra-scorpion-claws",
                "label": b("The claws of the scorpion", "天蝎之螯"),
                "tradition": b("Hyginus", "许癸努斯"),
                "summary": b(
                    "Hyginus treats Libra as the claws of Scorpius: the scorpion's body is divided into two signs, and one of them is called Libra.",
                    "许癸努斯把天秤视为天蝎之螯：天蝎的身体被分为两个星座，其中之一被称为天秤。",
                ),
                "sourceRefs": ["hyginus-astr-2.26", "aratus-phaenomena"],
                "verificationStatus": "primary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.26", "aratus-phaenomena", "theoi-star-myths"],
        "uncertainties": [
            b(
                "Hyginus's chapter is titled Scorpius and treats Libra as part of that figure; the separate 'scales' tradition is preserved by secondary summaries.",
                "许癸努斯本章标题为“天蝎座”，并把天秤视为该图形的一部分；独立的“秤”传统由二手综述保留。",
            )
        ],
    },
    "scorpius": {
        "summary": b(
            "Scorpius is the scorpion sent by Earth (Gaia) to kill Orion after he boasted that he could kill every creature. Zeus placed both Orion and the scorpion among the stars, and their rising and setting are opposed. Artemis, who favored Orion, asked Zeus to honor him as well. Hyginus also notes that Libra was regarded as part of the scorpion.",
            "天蝎座是大地女神盖亚派去杀死俄里翁的蝎子。俄里翁夸口能杀死一切生物，盖亚便派蝎子将他杀死。宙斯把俄里翁与蝎子都置于群星，并让它们的升落彼此相对。偏爱俄里翁的阿尔忒弥斯也请求宙斯给予他同样的荣誉。许癸努斯还指出，天秤座曾被看作天蝎的一部分。",
        ),
        "keywords": {
            "en": ["Orion", "Gaia", "Artemis", "scorpion", "catasterism"],
            "zh-Hans": ["俄里翁", "盖亚", "阿尔忒弥斯", "蝎子", "升天"],
        },
        "characterIds": ["scorpion", "orion", "gaia", "zeus", "artemis"],
        "variants": [
            {
                "id": "scorpius-gaia",
                "label": b("The scorpion of Gaia", "盖亚的蝎子"),
                "tradition": b("Hyginus", "许癸努斯"),
                "summary": b(
                    "Orion boasted to Artemis and Leto that he could kill every creature born of the earth. Earth sent a scorpion, which killed him; Zeus admired both and placed them among the stars.",
                    "俄里翁向阿尔忒弥斯与勒托夸口，说自己能杀死大地上生出的一切生物。大地派出一只蝎子将他杀死；宙斯赞叹两者，把它们都置于群星。",
                ),
                "sourceRefs": ["hyginus-astr-2.26"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "scorpius-orion-catasterism",
                "label": b("Orion and the scorpion in the sky", "天上的俄里翁与蝎子"),
                "tradition": b("Hyginus", "许癸努斯"),
                "summary": b(
                    "Artemis asked Zeus to grant Orion the same honor that Earth had received for the scorpion. The two were arranged so that Orion sets as the scorpion rises.",
                    "阿尔忒弥斯请求宙斯赐予俄里翁与蝎子同等的荣誉。两者被安排成：蝎子升起时，俄里翁沉落。",
                ),
                "sourceRefs": ["hyginus-astr-2.26", "aratus-phaenomena"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "scorpius-libra-claws",
                "label": b("Libra as the scorpion's claws", "天秤作为天蝎之螯"),
                "tradition": b("Hyginus", "许癸努斯"),
                "summary": b(
                    "Because the scorpion's body was divided into two signs, one part was called Libra by the Romans.",
                    "由于天蝎的身体被分为两个星座，其中一部分被罗马人称为天秤。",
                ),
                "sourceRefs": ["hyginus-astr-2.26"],
                "verificationStatus": "primary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.26", "aratus-phaenomena", "theoi-star-myths"],
        "uncertainties": [
            b(
                "The chapter's main etiological point is the opposite rising and setting of Orion and Scorpius; the identity of the scorpion's sender is Earth/Gaia in this version.",
                "本章的主要成因解释是俄里翁与天蝎的升落相对；在这一版本中，派遣蝎子的是大地女神盖亚。",
            )
        ],
    },
    "sagittarius": {
        "summary": b(
            "Sagittarius is the Archer. Hyginus reports that many identify him as a Centaur, but others deny this because Centaurs did not use bows. He records the alternative that the figure is Crotus, son of Eupheme, the nurse of the Muses: a swift hunter and musician whom the Muses asked Zeus to place among the stars. His horse legs, arrows and satyr tail each signify an aspect of his skills.",
            "射手座是弓箭手。许癸努斯记载，许多人认为他是半人马，但也有人否认，因为半人马并不使用弓箭。他记录另一种说法：这个形象是克罗托斯，母亲是缪斯的乳母欧斐墨；克罗托斯是迅捷的猎手和乐师，缪斯请求宙斯把他置于群星。他的马腿、箭和萨提尔式的尾巴分别象征他的技艺。",
        ),
        "keywords": {
            "en": ["Crotus", "Muses", "Centaur", "Chiron", "archery"],
            "zh-Hans": ["克罗托斯", "缪斯", "半人马", "喀戎", "射箭"],
        },
        "characterIds": ["crotus", "eupheme", "muses", "zeus", "chiron"],
        "variants": [
            {
                "id": "sagittarius-crotus",
                "label": b("Crotus, son of Eupheme", "欧斐墨之子克罗托斯"),
                "tradition": b("Sositheus via Hyginus", "索西忒俄斯（经许癸努斯）"),
                "summary": b(
                    "Crotus lived on Mount Helicon with the Muses, excelling as a hunter and musician. The Muses asked Zeus to place him among the stars; his horse legs, arrows and satyr tail represent his speed, archery and musical nature.",
                    "克罗托斯与缪斯同住赫利孔山，既是出色的猎手，也是出色的乐师。缪斯请求宙斯把他置于群星；他的马腿、箭和萨提尔尾巴分别象征他的速度、箭术与音乐天性。",
                ),
                "sourceRefs": ["hyginus-astr-2.27"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "sagittarius-centaur",
                "label": b("The Centaur, and Chiron", "半人马与喀戎"),
                "tradition": b("Common tradition; Chiron in Theoi's summary", "通行传统；Theoi 综述中的喀戎"),
                "summary": b(
                    "Many called the figure a Centaur, though some objected that Centaurs did not use bows. Theoi's summary associates the archer with Chiron; Hyginus's own preferred account in this chapter is Crotus.",
                    "许多人称这个形象为半人马，但也有人反驳说半人马并不使用弓箭。Theoi 的综述把这位弓箭手与喀戎联系起来；许癸努斯本章更倾向的说法则是克罗托斯。",
                ),
                "sourceRefs": ["hyginus-astr-2.27", "theoi-star-myths"],
                "verificationStatus": "secondary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.27", "theoi-star-myths"],
        "uncertainties": [
            b(
                "The identification with Chiron is not Hyginus's preferred account; the chapter's Crotus narrative is treated here as the primary version.",
                "与喀戎的认同并非许癸努斯的首选说法；本档案把本章的克罗托斯叙事视为主要版本。",
            )
        ],
    },
    "capricornus": {
        "summary": b(
            "Capricornus is the Sea Goat, whose form resembles Aegipan. Hyginus says Zeus, who was nursed with him, placed him among the stars. In one account Aegipan was the first to strike panic into the Titans; in another, Pan leaped into a river while fleeing Typhon and his lower body became fish-like. The constellation combines goat and fish.",
            "摩羯座是“海山羊”，形象类似埃癸潘。许癸努斯说，宙斯曾与埃癸潘一同被抚育，因此把他置于群星。一种说法称埃癸潘最先让提坦神陷入恐慌；另一种说法称潘在躲避堤丰时跳入河中，下半身变成鱼形。这个星座因此兼具山羊与鱼的特征。",
        ),
        "keywords": {
            "en": ["Aegipan", "Pan", "Typhon", "goat", "fish"],
            "zh-Hans": ["埃癸潘", "潘", "堤丰", "山羊", "鱼"],
        },
        "characterIds": ["aegipan", "zeus", "pan", "typhon", "amalthea"],
        "variants": [
            {
                "id": "capricornus-aegipan",
                "label": b("Aegipan and the goat nurse", "埃癸潘与母山羊乳母"),
                "tradition": b("Hyginus, following Eratosthenes", "许癸努斯，依据厄拉托斯忒尼斯"),
                "summary": b(
                    "Zeus was nursed with Aegipan and wished to honor him among the stars. Aegipan was said to have first struck the Titans with panic, and his lower body was fish-shaped because he hurled shells at the enemy.",
                    "宙斯曾与埃癸潘一同被抚养，因此想把他置于群星以示尊崇。据说埃癸潘最先让提坦神陷入恐慌；他的下半身呈鱼形，是因为他曾向敌人投掷贝壳。",
                ),
                "sourceRefs": ["hyginus-astr-2.28"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "capricornus-pan-typhon",
                "label": b("Pan, Typhon, and the fish tail", "潘、堤丰与鱼尾"),
                "tradition": b("Egyptian priests and poets via Hyginus", "埃及祭司与诗人（经许癸努斯）"),
                "summary": b(
                    "When Typhon attacked the gods in Egypt, Pan leaped into the river and changed his lower body into a fish while keeping his upper body as a goat. Zeus admired the invention and fixed the image among the stars.",
                    "堤丰在埃及袭击众神时，潘跳入河中，把下半身变成鱼，上半身仍保持山羊形。宙斯赞赏这一创造，把该形象固定在群星之间。",
                ),
                "sourceRefs": ["hyginus-astr-2.28"],
                "verificationStatus": "primary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.28", "theoi-star-myths"],
        "uncertainties": [
            b(
                "Hyginus uses both Aegipan and Pan in the same chapter; the relationship between the two figures is not fully consistent. The name Amalthea for the goat nurse comes from the wider tradition and is marked as secondary.",
                "许癸努斯在同一章中同时使用埃癸潘与潘，两个形象之间的关系并不完全一致。母山羊乳母名为阿玛尔忒亚，来自更广泛的神话传统，已标记为二手来源。",
            )
        ],
    },
    "aquarius": {
        "summary": b(
            "Aquarius is the Water Bearer. Hyginus reports the common identification with Ganymede, whom Zeus carried off for his beauty and made a cupbearer of the gods. Other accounts identify the figure with Deucalion, during whose reign the great flood occurred, or with Cecrops, an early Athenian king who established libations with water before wine was known.",
            "水瓶座是“持水者”。许癸努斯记载，最常见的说法认为他是伽倪墨得斯；宙斯因他的美貌把他带走，让他担任众神的斟酒者。另有说法认为他是丢卡利翁——在他统治时期发生了大洪水；或认为是刻克洛普斯——这位雅典早期国王在葡萄酒出现之前确立了以水奠酒的做法。",
        ),
        "keywords": {
            "en": ["Ganymede", "Deucalion", "Cecrops", "flood", "libation"],
            "zh-Hans": ["伽倪墨得斯", "丢卡利翁", "刻克洛普斯", "洪水", "奠酒"],
        },
        "characterIds": ["ganymede", "zeus", "deucalion", "cecrops", "tros"],
        "variants": [
            {
                "id": "aquarius-ganymede",
                "label": b("Ganymede, cupbearer of the gods", "众神的斟酒者伽倪墨得斯"),
                "tradition": b("Common tradition via Hyginus", "通行传统（经许癸努斯）"),
                "summary": b(
                    "Zeus carried off Ganymede for his beauty and made him the gods' cupbearer; the constellation shows him pouring water.",
                    "宙斯因伽倪墨得斯美貌而把他带走，让他担任众神的斟酒者；星座表现他倾倒清水。",
                ),
                "sourceRefs": ["hyginus-astr-2.29"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "aquarius-deucalion",
                "label": b("Deucalion and the flood", "丢卡利翁与大洪水"),
                "tradition": b("Hegesianax via Hyginus", "赫格西阿纳克斯（经许癸努斯）"),
                "summary": b(
                    "Hegesianax identified the Water Bearer with Deucalion, because in his reign so much water poured from the sky that the great flood occurred.",
                    "赫格西阿纳克斯认为持水者是丢卡利翁，因为在他统治时期天上倾泻大量雨水，形成了大洪水。",
                ),
                "sourceRefs": ["hyginus-astr-2.29"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "aquarius-cecrops",
                "label": b("Cecrops and water libations", "刻克洛普斯与水奠"),
                "tradition": b("Eubulus via Hyginus", "欧布洛斯（经许癸努斯）"),
                "summary": b(
                    "Eubulus identified the figure with Cecrops, arguing that before wine was known the gods were honored with water libations.",
                    "欧布洛斯认为这个形象是刻克洛普斯，并指出在葡萄酒出现之前，人们以水奠酒敬神。",
                ),
                "sourceRefs": ["hyginus-astr-2.29"],
                "verificationStatus": "primary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.29", "theoi-star-myths"],
        "uncertainties": [
            b(
                "The three identifications are alternatives in Hyginus; the chapter does not establish one as definitive.",
                "这三种身份说法在许癸努斯笔下是并列异说，本章并未确立唯一的权威版本。",
            )
        ],
    },
    "pisces": {
        "summary": b(
            "Pisces is the pair of Fishes. Hyginus, following Diognetus of Erythrae, says Aphrodite and her son Eros came to the Euphrates in Syria; when Typhon suddenly appeared, they leaped into the river and took the form of fish. The Syrians therefore abstained from eating fish. Eratosthenes is cited for a different account of the fish's origin.",
            "双鱼座是一对鱼。许癸努斯依据厄律特赖的狄奥格涅托斯说，阿佛洛狄忒与儿子厄洛斯来到叙利亚的幼发拉底河；堤丰突然出现，他们跳入河中，化作鱼形。因此叙利亚人忌讳吃鱼。许癸努斯还引用了厄拉托斯忒尼斯的另一种说法。",
        ),
        "keywords": {
            "en": ["Aphrodite", "Eros", "Typhon", "Euphrates", "fish"],
            "zh-Hans": ["阿佛洛狄忒", "厄洛斯", "堤丰", "幼发拉底河", "鱼"],
        },
        "characterIds": ["aphrodite", "eros", "typhon"],
        "variants": [
            {
                "id": "pisces-aphrodite-eros",
                "label": b("Aphrodite and Eros as fishes", "化作鱼形的阿佛洛狄忒与厄洛斯"),
                "tradition": b("Diognetus of Erythrae via Hyginus", "厄律特赖的狄奥格涅托斯（经许癸努斯）"),
                "summary": b(
                    "Aphrodite and Eros were at the Euphrates when Typhon appeared. They threw themselves into the river and changed into fish, escaping the monster; the Syrians thereafter abstained from fish.",
                    "阿佛洛狄忒与厄洛斯在幼发拉底河畔时，堤丰突然出现。他们跳入河中化作鱼，逃过怪物；此后叙利亚人忌讳吃鱼。",
                ),
                "sourceRefs": ["hyginus-astr-2.30"],
                "verificationStatus": "primary-source",
            },
            {
                "id": "pisces-eratosthenes",
                "label": b("Eratosthenes' alternative", "厄拉托斯忒尼斯的异说"),
                "tradition": b("Eratosthenes via Hyginus", "厄拉托斯忒尼斯（经许癸努斯）"),
                "summary": b(
                    "Hyginus cites Eratosthenes for a different account of the fish's origin, but the surviving chapter does not narrate its details.",
                    "许癸努斯引用了厄拉托斯忒尼斯关于鱼之起源的另一种说法，但现存本章并未叙述其细节。",
                ),
                "sourceRefs": ["hyginus-astr-2.30"],
                "verificationStatus": "primary-source",
            },
        ],
        "sourceRefs": ["hyginus-astr-2.30", "aratus-phaenomena", "theoi-star-myths"],
        "uncertainties": [
            b(
                "Hyginus mentions Eratosthenes' alternative but does not preserve its narrative. The archive does not reconstruct the missing details.",
                "许癸努斯提到厄拉托斯忒尼斯的异说，却未保留其叙事。本档案不重构这些缺失的细节。",
            )
        ],
    },
}
