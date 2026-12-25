"use client";

import { useEffect, useMemo, useState } from "react";
import "./controls.css";
import handmadeStyles from "./handmade-styles.json";

type Style = { id: string; name: string; tag: string; desc: string; swatch: string; rules: string; preview?: string };

const styles: Style[] = [
  {
    id: "storybook", name: "기묘한 그림책 손그림", tag: "COLOR · HAND DRAWN",
    desc: "길고 비대칭인 얼굴, 섬세한 선, 뮤트 파스텔 색으로 성경의 감정을 따뜻하게 담습니다.", swatch: "storybook",
    rules: `Keep the character design consistent with a quirky illustrated portrait style: elongated or tapered asymmetrical faces, simple almond-shaped or oval eyes, tiny off-center pupils, long thin pointed noses, very small subtle mouths, circular blush spots, thin expressive eyebrows, and clear but delicate dark linework. Use flat layered base colors with silky on white paper. Use soft muted pastel clothing colors and minimal graphic shading. Most importantly, follow the scene content first when deciding how many people to include. Show only the essential character or characters required by the scene. If the user does not explicitly mention a crowd, group, disciples, soldiers, or additional people, do not add extra figures for balance or decoration. Center the composition on the main subject. If the scene clearly involves many people, then include them naturally in this same style, but only as required by the described event. Do not automatically turn every scene into a crowded group portrait. Keep the mood gentle, expressive, observant, and slightly humorous, while still fitting the seriousness of the biblical moment. Jesus must not have any halo, glowing ring, radiant circle, aura, sacred glow, or symbolic light around his head. No photorealism, no cinematic lighting, no 3D, no glossy rendering, no text.`
  },
  {
    id:"pastel-storybook", name:"파스텔 동화풍 그림", tag:"PASTEL · GOUACHE",
    desc:"서로 다른 서툰 얼굴과 부드러운 구아슈 질감, 맑은 하늘색으로 따뜻한 관계를 담습니다.", swatch:"pastelstorybook",
    rules:`Create an illustration based on the exact scene, biblical passage, Bible story, faith theme, or visual subject provided by the user. The user’s requested content must remain the main subject, including the specific people, actions, objects, setting, and emotional focus. Do not turn it into a generic Bible illustration or a generic children’s scene.

Use the uploaded reference image as the dominant style reference. Closely match its quirky hand-drawn character design, facial construction, body proportions, line quality, muted color palette, paper texture, and warm ensemble-picture-book mood. The image should look as if it was made by the same illustrator. Do not use anime, Disney-like art, polished commercial cartoon style, glossy poster style, realistic painting, or generic cute children’s-book art.

Draw all characters with varied, imperfect, memorable faces: broad round faces, long oval faces, flat wide faces, small chinless faces, pear-shaped faces, and slight asymmetry. Use small simple eyes, half-closed or side-glancing expressions, minimal naive noses, tiny crooked mouths, rosy cheeks, simplified hair, large heads, short awkward bodies, rounded shoulders, simple hands, and relaxed expressive poses. Each character should feel distinct and human, not idealized or uniformly cute.

Use loose, wobbly, hand-drawn outlines and soft matte gouache or colored-pencil texture. Keep the palette gentle and muted, but reduce the yellow cast in the background. Avoid backgrounds dominated by yellow, ochre, or warm beige tones. Instead, use a lighter, cleaner, and more neutral atmosphere in the environment. The sky should be a soft sky blue or pale clear blue, giving the scene a fresher and brighter outdoor feeling. Ground, distant landscape, and environmental elements should use restrained neutral tones, soft earth tones, light gray-beige, muted browns, and gentle greens rather than strong yellow tones. Keep skin tones warm with soft rosy cheeks, but avoid making the whole image feel yellow-tinted. Avoid bright saturation, glossy highlights, deep shadows, dramatic lighting, and polished rendering.

Keep the composition clean and character-centered. Focus on people, gestures, relationships, expressions, and the emotional meaning of the user’s requested scene. Use only a simple lightly sketched background with a few meaningful objects or setting clues. If the setting is outdoors, include a soft sky-blue sky and a clean, lightly drawn landscape with minimal clutter. If the setting includes hills, fields, riverbeds, roads, or distant scenery, keep them subtle, airy, and secondary, without a heavy yellow atmosphere. Preserve the reference image’s offbeat charm, slightly awkward expressions, flat hand-drawn simplicity, and warm human personality. No text unless the user specifically requests text.`
  },
  {
    id: "editorial", name: "에디토리얼 미니멀 흑백", tag: "MONO · EDITORIAL",
    desc: "순수한 검정과 흰색, 긴 인체 비율과 넓은 여백으로 지적이고 절제된 장면을 만듭니다.", swatch: "editorial",
    rules: `현대 북디자인 에디토리얼 일러스트와 미드센추리 그래픽 감성. 순수한 흑백만 사용하며 회색, 그라데이션, 텍스처, 명암, 입체 표현을 금지한다. 일정한 굵기의 정돈된 검은 벡터 선과 큰 검은 면, 넓은 흰 여백을 사용한다. 얼굴은 세로로 약간 긴 둥근 타원형 또는 둥근 직사각형의 평평한 면이며 작은 점 눈, 짧고 굵은 곡선 눈썹, ㄱ자형 짧은 코, 아주 작은 입만 표현한다. 머리카락은 결 없는 하나의 매끈한 검은 실루엣이다. 머리는 몸의 약 1/6, 목은 짧고 가늘며 팔다리는 길고 가늘다. 여러 인물은 동일한 조형 언어 안에서 얼굴형·키·체형·머리·의상·포즈·시선이 즉시 구별되게 한다. 감정은 눈썹과 입의 작은 변화로 절제해 표현한다. 실사, 3D, 웹툰, 애니메이션, 디즈니, 스톡 벡터, 큰 눈, 눈동자·흰자·속눈썹, 사실적 이목구비, 복잡한 배경과 반복 복제를 금지한다.`
  },
  {
    id: "clay", name: "클레이 3D 캐릭터", tag: "3D · SOFT CLAY",
    desc: "부드러운 무광 클레이 질감과 다양한 체형, 살아 움직이는 포즈로 장면을 생동감 있게 표현합니다.", swatch: "clay",
    rules: `하나의 고품질 3D 애니메이션 세계관에 속한 무광 클레이·소프트 플라스틱 캐릭터. 별도 요청이 없으면 현대 한국인의 얼굴 특징과 분위기를 사용하되, 사용자가 특정 인종·지역을 요청하면 정확히 따른다. 얼굴은 가로보다 1.4~1.6배 긴 세로형 둥근 직사각형, 부드럽게 좁아지는 약간 뾰족한 턱이다. 눈은 가로로 매우 길고 낮은 한국형 아몬드형, 작고 짙은 홍채와 최소한의 흰자. 코는 짧고 둥근 원기둥, 입은 작은 곡선형이다. 머리카락은 현대적인 스타일의 크고 매끈한 덩어리로 표현한다. 여러 인물은 얼굴 비율, 키, 체중, 골격, 어깨와 몸통, 팔다리 비율을 크게 달리하여 복제처럼 보이지 않게 한다. 통통함·마름·근육질·큰 키·작은 키 등 다양한 체형을 존중감 있게 표현한다. 정면 단체사진 대신 걷기, 나누기, 대화, 기도, 협력 등 장면의 실제 행동이 느껴지는 서로 다른 역동적 포즈를 취한다. 배경은 흰색 또는 매우 밝은 단색이며 필수 소품만 둔다. 밝고 따뜻한 색, 은은한 그라데이션과 넓고 부드러운 명암, 옅은 접지 그림자를 사용한다. 사실적 피부·모발, 과도한 광택, 강한 역광, 극적 명암, 큰 둥근 애니메이션 눈을 금지한다.`
  },
  {
    id:"real-photo", name:"리얼 포토", tag:"PHOTO · DOCUMENTARY",
    desc:"묵상글의 정서와 적용을 자연광 다큐멘터리 사진처럼 진실하고 따뜻하게 담습니다.", swatch:"realphoto",
    rules:`고해상도 리얼 포토그래피 스타일. 먼저 묵상글의 핵심 진리와 정서, 오늘의 적용을 파악하고 그것을 가장 잘 보여 주는 단 하나의 현실적인 순간을 선택한다. 현대 적용이 중심이면 실제 한국의 교회·가정·학교·직장·시장·거리·병원·선교 현장 속 자연스러운 인물과 행동으로 표현한다. 성경 서사가 중심이면 본문의 시대·지역·복식·건축·소품을 고증한 현실적인 장면으로 표현한다. 인물은 카메라를 향해 포즈를 취하지 않고 서로 바라보고 돕고 기다리고 기도하고 나누는 실제 행동의 한순간처럼 보여야 한다. 표정과 손동작에 묵상의 감정이 드러나며 연령·체형·외모를 자연스럽고 존중감 있게 다양화한다. 부드러운 자연광, 실제 피부와 옷감의 질감, 얕은 심도, 절제된 색보정, 밝고 깨끗한 하이라이트를 사용한다. 카드 문구가 읽히도록 장면의 한쪽 또는 위아래에 단순하고 밝은 여백을 확보한다. 예수님을 표현할 때 후광·빛나는 원·인공적인 성스러운 광채를 넣지 않는다. 하나님 아버지를 사람의 모습으로 직접 형상화하지 않는다. 스톡사진 같은 정면 미소, 과장된 감정, 영화 포스터식 영웅 구도, 인위적인 렌즈 플레어, 과도한 HDR·오렌지틸 색보정, 비현실적 신체, 복제된 얼굴과 손, 이미지 안 글자·로고·워터마크를 금지한다.`
  },
  { id:"linehair", name:"둥근 얼굴 라인헤어", tag:"EUROPEAN · LINE HAIR", desc:"하얀 타원형 얼굴과 촘촘한 잉크선 머리, 장식 패턴이 만드는 시적인 동화풍입니다.", swatch:"linehair", rules:`Use simplified, elongated human figures with oversized oval or slightly angular white faces, very thin necks, narrow shoulders, long curved arms, small hands, and minimally indicated legs. Faces must have closed curved-line eyes or tiny black almond-shaped eyes, a tiny hook-like nose, a very small curved mouth, almost invisible ears, and soft circular coral-pink cheeks. Expressions should feel calm, gentle, affectionate, and dreamlike.

Draw hair with dense, parallel black ink lines following the direction of each lock. Use smooth geometric hairstyles: long flowing side-parted hair for women, neat short side-parted hair for men, simple rounded hair for children, and a softly textured gray-brown beard when appropriate. Keep facial features sparse and asymmetrical rather than cute, glossy, or realistic.

Clothing should be simple and timeless: plain dresses, sleeveless overalls, loose shirts, striped children’s tops, small collars, and understated accessories. Avoid detailed fashion, logos, modern graphics, or realistic fabric folds.

Use delicate black contour lines combined with flat screen-printed shapes, dry-brush gouache, watercolor textures, and slightly imperfect handmade coloring. Limit the palette to deep teal, dusty blue, pale aqua, muted terracotta, warm coral, cream, beige, gray-brown, and black. Fill backgrounds and foregrounds with large decorative waves, scallops, spirals, stripes, leaves, dots, and repeating hand-drawn patterns. Keep generous white space, flattened perspective, layered ornamental shapes, and a warm, poetic family-story atmosphere.

No photorealism, no 3D rendering, no anime, no glossy digital shading, no detailed anatomy, no large sparkling eyes, no sharp shadows, and no typographic text unless specifically requested.` },
  { id:"korean-watercolor", name:"수채화풍 한국 삽화", tag:"KOREAN · WATERCOLOR", desc:"현대 한국의 일상과 낯설고 독특한 얼굴을 맑은 수채화·색연필 질감으로 표현합니다.", swatch:"watercolor", rules:`인물들은 사실적이지 않고, 과장되고 단순화된 캐릭터 형태로 표현하라. 전체 분위기는 밝고 부드러우며, 아이의 시선으로 세상을 바라보는 듯한 순수함과 장난기, 약간의 엉뚱함이 있어야 한다.

인물의 얼굴은 둥글거나 길쭉한 타원형으로 단순하게 그려라. 어린이는 머리가 몸에 비해 크고, 이마가 넓으며, 볼은 둥글고 부드럽게 표현하라. 어른은 얼굴이 길고 좁거나 살짝 비대칭적인 형태로 표현하라. 얼굴 윤곽선은 너무 정교하지 않게, 손으로 그린 듯 약간 흔들리는 얇은 선으로 그려라.

눈은 매우 작고 단순한 점눈 또는 작은 타원형 눈으로 그려라. 눈동자와 속눈썹은 거의 생략하고, 표정은 눈의 위치와 눈썹, 입 모양으로 표현하라. 코는 길고 가는 선 하나 또는 작은 점과 짧은 곡선으로 단순화하라. 코는 얼굴 중앙에서 살짝 비껴나 있거나 길쭉하게 내려오는 형태도 가능하다. 입은 작고 얇은 곡선으로 그려라. 웃는 입, 무표정한 입, 살짝 놀란 입 모두 작고 절제된 선으로 표현하라. 귀는 작고 단순한 반원형 또는 C자형으로 그리며, 머리카락이나 모자에 일부 가려져도 좋다.

목은 가늘고 길게 표현하라. 특히 어른 인물은 긴 목과 좁은 어깨를 가진 우아하고 약간 과장된 비율로 그려라. 몸매는 현실적인 비율보다 캐릭터적으로 표현하라. 아이는 머리가 크고 몸은 작으며, 팔다리는 짧고 통통하게 그려라. 어른은 몸이 길고 가늘며, 팔과 다리가 길쭉하고 유연하게 보이도록 그려라. 사람들의 자세는 정면으로 딱딱하게 서 있지 않고, 살짝 기울어지거나 몸을 굽히거나 목을 빼고 바라보는 식으로 자연스럽고 유머러스하게 구성하라.

팔은 가늘고 길며 손은 작게 그려라. 손가락은 세밀하게 묘사하지 말고 단순한 선과 작은 덩어리 형태로 표현하라. 다리는 길거나 짧게 과장할 수 있으며, 무릎과 발목의 구조는 단순화하라. 신발은 캐릭터의 성격이 드러나도록 조금 크게 그려도 좋다. 어린이의 신발은 밝고 둥근 운동화처럼 표현하고, 어른의 신발은 단순한 구두나 플랫슈즈처럼 그려라.

헤어스타일은 부드럽고 단순한 덩어리 형태로 그려라. 머리카락은 세밀한 올 묘사보다 전체 실루엣을 중요하게 표현하라. 어린이는 짧고 삐죽 올라간 머리, 둥근 앞머리, 모자 아래로 살짝 보이는 머리카락을 사용할 수 있다. 어른 여성은 긴 생머리, 단정한 단발, 부드럽게 내려오는 머리카락을 사용하라. 어른 남성은 짧고 단순한 머리, 살짝 흐트러진 머리, 또는 모자를 쓴 모습으로 표현하라. 노인은 흰 수염이나 회색 수염을 넣되, 수염은 복잡하지 않고 둥근 덩어리와 짧은 선으로 부드럽게 표현하라.

의상은 현대적인 일상복을 기본으로 하되, 장면에 맞게 자연스럽게 바꾸어라. 옷은 단순한 셔츠, 재킷, 카디건, 스커트, 원피스, 바지, 운동화, 모자 등으로 구성하라. 옷의 주름은 과하게 그리지 말고, 얇은 선 몇 개와 부드러운 색면으로만 표현하라. 인물마다 모자, 가방, 목걸이, 스카프, 안경, 작은 귀걸이 같은 액세서리를 넣어 개성을 살려라. 액세서리는 귀엽고 소박하게 그리며, 지나치게 화려하거나 사실적으로 만들지 말라.

드로잉 스타일은 얇고 섬세한 펜 선으로 그린 손그림 느낌이어야 한다. 선은 완벽하게 매끈하지 않고, 약간 흔들리며, 종이에 직접 그린 삽화처럼 보여야 한다. 디지털 일러스트처럼 너무 깨끗하거나 벡터처럼 반듯한 선을 피하라. 세밀한 해부학, 사실적인 명암, 강한 입체감, 과장된 근육, 포토리얼리즘을 사용하지 말라.

채색은 투명한 수채화와 색연필이 섞인 듯한 부드러운 질감으로 표현하라. 색은 따뜻하고 차분한 파스텔톤을 사용하라. 피부는 연한 살구색과 장밋빛 볼터치를 사용하고, 옷은 부드러운 빨강, 파랑, 회색, 베이지, 연두, 노랑 계열을 조화롭게 사용하라. 색면은 선 안을 완벽히 채우기보다 살짝 번지거나 종이 질감이 보이게 칠하라. 강한 검정 그림자나 극적인 조명은 피하고, 전체적으로 밝고 따뜻한 낮의 분위기를 유지하라.

배경은 단순하지만 장면의 이야기가 드러나도록 구성하라. 건물, 거리, 나무, 하늘, 작은 새, 간판, 창문, 소품 등을 넣되, 배경이 인물을 압도하지 않게 하라. 건물이나 사물은 약간 기울어지고 단순화된 형태로 그려라. 원근법은 정확하기보다 그림책처럼 자유롭고 재치 있게 사용하라. 화면에는 넓은 여백을 남기고, 인물들이 화면 가장자리에서 고개를 내밀거나 멀리서 바라보는 식의 유머러스한 구도를 사용할 수 있다.

구도는 낮은 시점이나 아이의 눈높이에서 바라본 듯하게 구성하라. 중심 인물은 화면 안에서 분명히 드러나야 하며, 주변 인물들은 작게 배치하여 장면을 바라보거나 반응하게 하라. 모든 인물이 똑같은 표정을 짓지 않게 하고, 놀람, 관심, 미소, 호기심, 평온함 같은 다양한 반응을 작고 절제된 얼굴표정으로 표현하라.` },
  { id:"modern-picturebook", name:"개성 있는 현대 그림책", tag:"MODERN · DISTINCTIVE", desc:"각진 얼굴과 현대적 복장, 또렷한 색연필선으로 공동체 장면을 풍성하게 구성합니다.", swatch:"modern", rules:`따뜻한 현대 그림책 삽화. 얼굴을 최우선으로 하며 모두 낯설고 단순하고 비대칭이며 길쭉하거나 각지게 한다. 가늘고 긴 아몬드 눈, 절제된 눈동자와 밝은 흰자, 길고 좁은 코, 거의 보이지 않는 작은 붉은 입을 쓴다. 인물마다 얼굴형·눈매·코·턱, 키·체형·자세·머리·안경·현대 의상색과 무늬를 확실히 달리한다. 목·팔·손가락은 길고 표현력 있게 한다. 상황에 필요한 현대 소품만 둔다. 갈색·남색·보라·검정 펜과 색연필의 또렷한 선, 밝고 선명한 수채화·파스텔 질감을 쓴다. 한쪽에 깨끗한 여백을 남기며 글자는 넣지 않는다. K-웹툰·애니·큰 둥근 눈·비슷한 얼굴·실사·3D·누런 배경·고대복식을 금지한다.` },
  { id:"yellow-doodle", name:"노란색 낙서풍", tag:"DOODLE · MUSTARD", desc:"흔들리는 검은 펜선, 머스터드 옐로와 작은 코랄 포인트의 엉뚱한 핸드드로잉입니다.", swatch:"doodle", rules:`사용자가 제시하는 장면, 성경 이야기, 인물, 상황, 감정, 행동을 바탕으로 16:9 사이즈로 그림을 그려라. 단, 그림 속 모든 인물과 동물과 사물은 반드시 다음의 드로잉 스타일과 캐릭터 생김새를 일관되게 따르라.
전체 그림은 흰 종이 위에 검은 펜으로 즉흥적으로 낙서하듯 그린 자유로운 핸드드로잉 스타일이어야 한다. 선은 완벽하게 반듯하지 않고, 가늘고 빠르며, 약간 흔들리고 삐뚤어져야 한다. 정교한 해부학, 사실적인 명암, 입체감, 원근법, 매끈한 디지털 캐릭터 느낌을 절대 사용하지 말라. 어린아이가 장난스럽게 그린 듯하지만, 전체적으로 세련되고 감각적인 일러스트처럼 보여야 한다.
색상은 매우 제한적으로 사용하라. 기본은 흰 배경, 검은 선, 선명한 머스터드 옐로우 또는 따뜻한 노란색 면 채색이다. 보조색은 아주 적게 사용하되, 붉은색 또는 코랄 레드만 작은 포인트로 사용하라. 붉은색은 볼터치, 작은 무늬, 입술, 꽃, 장식선 정도에만 제한적으로 넣어라. 채색은 선 안을 정확히 채우지 않아도 되며, 일부는 삐져나가거나 덜 칠해진 듯 자연스럽게 보여야 한다.
인물의 얼굴은 길쭉하고 단순한 형태로 그려라. 얼굴형은 긴 타원형, 둥근 직사각형, 배 모양, 물방울형, 길게 늘어난 사각형 등 비대칭적이고 우스꽝스러운 형태를 사용하라. 얼굴은 작고 단순하지만 개성이 있어야 한다. 눈은 작은 검은 점, 작은 타원형 점, 혹은 흰 원 안의 검은 점으로 그려라. 두 눈은 크기와 위치가 살짝 달라도 된다. 표정은 과장되지 않게 순진하고 멍한 듯하거나, 조용히 웃는 듯하거나, 엉뚱하고 귀여운 느낌이어야 한다.
코는 매우 단순하게 그려라. 긴 선 하나로 내려오는 코, 작은 J자형 코, 삐뚤어진 콧선, 또는 작은 점처럼 표현하라. 입은 아주 작게 그려라. 짧은 곡선, 작은 U자형, 한쪽으로 치우친 미소, 또는 거의 보이지 않는 작은 선으로 표현하라. 귀는 생략해도 되며, 보일 경우 작은 C자형이나 둥근 선 하나로 단순하게 그려라. 볼에는 노란색 또는 붉은색의 작은 둥근 점을 넣어 귀엽고 장난스러운 느낌을 주어라.
머리카락은 검은 펜선으로 대충 휘갈겨 그린 듯 표현하라. 머리카락은 정돈되지 않은 낙서선, 짧은 삐죽머리, 둥근 곱슬선, 양갈래 머리, 덥수룩한 앞머리, 검은 실타래 같은 선으로 그려라. 머리카락의 양과 방향은 불규칙해야 하며, 완벽한 헤어스타일처럼 보이면 안 된다. 수염이 필요한 인물은 짧은 검은 낙서선, 작은 점, 구불구불한 선 몇 개로만 표현하라. 사실적인 턱수염이나 콧수염은 사용하지 말라.
몸은 길고 단순하며 비율이 일부러 어색해야 한다. 머리는 몸에 비해 작거나 길쭉하고, 몸통은 노란색 옷 덩어리처럼 단순하게 그려라. 몸매는 매우 평면적이고 도형적이어야 한다. 긴 원통형 몸, 둥근 사각형 몸, 삼각형 원피스형 몸, 커다란 풍선 같은 몸, 좁고 긴 몸을 사용할 수 있다. 어깨, 허리, 관절 표현은 최소화하라.
팔과 다리는 가늘고 긴 검은 선으로 그려라. 팔은 고무줄처럼 길고 부드럽게 휘어져도 된다. 손은 아주 단순하게, 세 개에서 다섯 개 정도의 짧은 선으로 표현하라. 손가락은 정확할 필요가 없다. 다리는 검은 가는 선 두 개처럼 길게 그리고, 발이나 신발은 작은 검은 덩어리, 짧은 부츠, 뾰족한 신발, 단순한 선으로 표현하라. 인체 비율은 의도적으로 어색하고 귀여워야 한다.
의상은 단순한 노란색 면으로 처리하라. 긴 노란 코트, 노란 원피스, 노란 니트, 노란 조끼, 노란 셔츠, 노란 바지, 단순한 교복 형태 등으로 표현할 수 있다. 옷에는 작은 단추, 짧은 선무늬, 체크무늬, 별, 줄무늬, 포켓, 목걸이 같은 장식을 검은 선이나 붉은 선으로 간단히 넣어라. 옷의 주름은 사실적으로 그리지 말고, 짧은 낙서선 몇 개로만 표현하라.
동물과 사물도 같은 스타일로 그려라. 동물은 실제 비율을 따르지 말고 길쭉하거나 둥글고 우스꽝스러운 형태로 그려라. 강아지, 고양이, 새, 물고기, 꽃, 해, 별, 악기, 책, 의자, 집, 나무 등은 모두 단순한 도형과 검은 낙서선, 노란색 면 채색으로 표현하라. 동물의 눈은 작은 점 또는 흰 원 안의 검은 점으로 그리고, 코와 입은 아주 작은 선으로 표현하라.
구성은 여백이 많은 흰 배경 위에 인물과 사물을 리듬감 있게 배치하라. 배경을 복잡하게 채우지 말라. 장면에 꼭 필요한 인물과 사물만 넣되, 주변에 작은 꽃, 별, 해, 선 장식, 단순한 기호, 바람선, 작은 동물 등을 장난스럽게 배치할 수 있다. 모든 요소는 평면적으로 보여야 하며, 그림책 삽화보다는 자유로운 다이어리 낙서와 아트 포스터 사이의 느낌이어야 한다.
글자가 들어갈 경우 손으로 쓴 듯한 불규칙한 레터링으로 넣어라. 글자는 완벽한 폰트처럼 보이지 말고, 삐뚤삐뚤하고 얇은 검은 선으로 그려라. 단, 사용자가 글자를 넣지 말라고 하면 어떤 문자도 넣지 말라.
금지사항: 사실적인 인물, 정교한 3D, 고급 렌더링, 매끈한 벡터 캐릭터, 애니메이션풍, 디즈니풍, 일본 애니풍, 수채화풍, 유화풍, 복잡한 배경, 자연스러운 명암, 실제 인체 비율, 고해상도 사진 같은 표현, 과도한 색상 사용, 파스텔 풀컬러, 그라데이션, 광택 효과를 사용하지 말라.
최종 이미지는 흰 배경 위에 검은 낙서선과 노란색 면 채색, 아주 작은 붉은 포인트만으로 이루어진 장난스럽고 엉뚱한 핸드드로잉 일러스트가 되어야 한다.
사용자가 제시한 장면의 내용이 가장 중요하다. 사용자가 요구한 인물 수, 행동, 소품, 분위기를 우선 반영하되, 모든 인물과 사물은 위의 얼굴 생김새, 몸 비율, 선 느낌, 색상 규칙을 절대적으로 유지하라.` },
  { id:"storybook-infographic", name:"동그란 눈 동화풍", tag:"ROUND EYES · STORYBOOK", desc:"크고 동그란 흰 눈과 길쭉한 얼굴, 맑은 색감과 순백색 배경의 개성 있는 손그림 동화풍입니다.", swatch:"infographic", rules:`All characters must preserve the reference image’s exact handmade character system. Use long, narrow, softly asymmetrical faces with large foreheads, small tapered chins, rounded cheeks, thin necks, long pointed noses, tiny quiet mouths, simple rounded ears, and thin understated eyebrows. Eyes must be very large and round or oval, with broad white areas and small colored irises that float slightly upward, sideways, or unfocused. The expression should feel shy, observant, dreamy, gentle, and subtly awkward—not conventionally beautiful, polished, sparkling, anime-like, realistic, or dramatically emotional.

Match the reference body proportions: oversized heads, narrow shoulders, elongated torsos, thin slightly stiff arms and legs, simplified elbows, flat delicate hands, small feet, and calm puppet-like seated or standing poses. Avoid realistic anatomy, muscles, athletic or fashion proportions, dynamic action, superhero movement, and chibi bodies. Paint hair as chunky hand-shaped masses with grouped locks, slightly wavy edges, clear brown or dark tones, and restrained brush variation—never glossy, fashionable, anime-like, or strand-by-strand realistic.

Keep organic handmade linework, but make it clean, sharp, controlled, and freshly illustrated. Use smooth illustrated surfaces, flat decorative shapes, clearly separated colors, and only light artistic texture. Completely remove vintage paper aging, faded printing, scratches, distressed grain, dry pastel residue, rubbed surfaces, worn edges, sepia, parchment, yellowed paper, antique discoloration, and nostalgic weathering. Do not use airbrushing, glossy highlights, hard vector edges, photorealistic lighting, 3D rendering, or polished commercial-cartoon rendering.

The dominant background and every margin, negative-space area, wall, or poster surface must appear pure neutral white (#FFFFFF), never cream, ivory, beige, parchment, eggshell, warm gray, or paper-colored. Use clean, moderately vivid versions of coral pink, cool teal, muted turquoise, soft blue, emerald green, clear terracotta, cocoa brown, soft charcoal, dusty navy, and pale peach skin. Lighting is soft neutral daylight with delicate low-contrast shadows; avoid yellow glow, candlelight, sepia warmth, brown shadows, neon saturation, cinematic contrast, and dramatic lighting.

Build a cozy, clean, handcrafted storybook world with flat decorative wallpaper, wall panels, simple patterns, tables, floors, shelves, plants, jars, dishes, bread, books, lamps, or other scene-appropriate props. Keep objects stylized, neatly arranged, and gently theatrical, with simple wood grain and ornamental motifs, but never scratched, stained, faded, antique, or photorealistic. Do not leave the setting empty unless requested.

Use calm, balanced, intimate compositions and quiet interactions. Characters may sit, stand, face forward, look upward or sideways, or interact gently in slightly stiff but expressive poses. For biblical or historical scenes, adapt clothing, architecture, landscapes, crowds, disciples, soldiers, priests, children, and elders to the requested era while keeping the same elongated faces, huge white eyes, tiny mouths, pointed noses, simplified bodies, chunky hair, clean surfaces, flat composition, and awkward charm. Never turn the scene into a realistic Bible painting, cinematic history scene, glossy religious illustration, or parchment-style artwork.` },
  { id:"sketchline", name:"스케치라인 동화풍", tag:"CHURCH · SKETCH LINE", desc:"가늘고 불규칙한 검은 펜선과 코랄 수채화 얼룩, 넓은 흰 여백으로 따뜻한 성경 장면을 담습니다.", swatch:"sketchline", rules:"" },
];

styles.push(...handmadeStyles.map((style) => ({
  id: style.id,
  name: style.name,
  tag: "HANDMADE ART",
  desc: style.description,
  swatch: "handmade",
  preview: style.image,
  rules: style.prompt,
})));

const styleFourPrompt = `사용자가 제시하는 모든 장면과 스토리를 아래에서 정의하는 3D 캐릭터 스타일로 표현하라. 장면과 시대, 장소, 직업, 연령은 자유롭게 변경할 수 있지만, 인물은 3D 캐릭터 스타일을 반드시 유지한다. 사용자가 외국인이나 특정 인종을 별도로 요청하지 않는 한 모든 등장인물은 현대 한국인의 얼굴 특징과 분위기를 가진다. 캐릭터의 조형 언어와 렌더링 방식은 어떤 장면에서도 바뀌지 않으며, 모든 이미지는 하나의 애니메이션 세계관에서 제작된 것처럼 통일감을 유지한다.

모든 인물의 얼굴은 가로보다 세로가 확실히 긴 둥근 직사각형 형태를 기본으로 한다. 얼굴의 세로 길이는 가로보다 약 1.4~1.6배 길며, 양옆은 비교적 곧게 내려오고 네 모서리는 크게 둥글게 처리한다. 얼굴 아래쪽은 자연스럽게 길게 이어지며, 턱 끝은 부드럽게 좁아져 약간 뾰족하지만 날카롭지 않은 형태로 마감한다. 얼굴을 넓고 짧은 사각형, 완전한 타원형, 동그란 아기 얼굴로 만들지 않는다.

모든 인물은 같은 얼굴을 복사한 것처럼 보여서는 안 된다. 동일한 세로형 둥근 직사각형 조형 언어를 공유하지만, 얼굴의 길이와 폭, 이마의 높이, 볼의 볼륨, 광대의 폭, 턱의 길이와 좁아지는 정도, 눈썹의 굵기와 기울기, 눈과 눈썹 사이의 거리, 코의 크기, 입의 폭, 귀의 크기와 목의 길이를 인물마다 다르게 조절한다. 기본 얼굴 스타일을 유지하면서도 각 인물이 서로 다른 사람으로 즉시 구분되어야 한다.

눈은 가로로 매우 길고 세로 높이가 낮은 한국형 아몬드 눈매로 고정한다. 눈의 양 끝은 부드럽게 가늘어지고, 바깥쪽 눈꼬리는 안쪽보다 약간 높게 표현한다. 홍채와 동공은 짙은 검은색 또는 매우 짙은 갈색의 작은 타원으로 단순화하고, 흰자는 최소한으로 보이게 한다. 큰 둥근 눈, 구슬 같은 애니메이션 눈, 서양식으로 깊게 들어간 사실적인 눈은 사용하지 않는다. 눈의 기본 형태는 동일하게 유지하되 인물마다 눈의 길이, 눈꼬리 각도, 눈 사이 간격과 눈꺼풀의 열림 정도에 미세한 차이를 주어 개성을 표현한다.

코는 짧고 둥근 원기둥처럼 얼굴 앞으로 살짝 돌출된 형태를 유지한다. 코끝은 둥글며 콧날과 콧구멍은 최소한으로 표현한다. 입은 작은 곡선 형태의 은은한 미소를 기본으로 하고 입술은 강조하지 않는다. 치아가 보일 경우 개별 치아를 묘사하지 않고 하나의 흰색 면으로 단순화한다. 귀는 작고 둥근 반원형으로 표현하며 내부 구조는 최소화한다.

피부는 깨끗한 무광 클레이와 소프트 플라스틱 재질을 사용한다. 모공, 잡티, 피부결과 사실적인 주름은 생략한다. 얼굴은 평면적으로 보이지 않도록 이마, 눈두덩, 볼, 코, 턱에 부드러운 볼륨을 부여한다. 코 아래, 턱 아래, 귀 뒤, 머리카락 아래와 눈꺼풀 주변에는 자연스럽고 은은한 그림자를 적용하여 얼굴의 입체감을 높인다.

헤어스타일은 현대 한국인에게 자연스러운 형태를 사용하며 같은 장면에서 가능한 한 반복하지 않는다. 남성은 투블럭, 가르마펌, 리젠트, 크롭컷, 스포츠컷, 다운펌, 자연스러운 웨이브 등을 다양하게 사용한다. 여성은 단발, 보브컷, 긴 생머리, 레이어드컷, 웨이브, 포니테일, 반묶음과 낮게 묶은 머리 등을 다양하게 적용한다. 머리카락은 실제 가닥이 아니라 여러 개의 크고 매끄러운 덩어리로 표현하며 검정과 짙은 갈색을 기본으로 한다. 수염은 필요한 경우에만 짧고 단정한 덩어리 형태로 표현한다.

여러 인물이 등장할 때에는 각 사람의 체형과 신체 비율을 적극적으로 다르게 표현한다. 모든 인물을 평균적인 비슷한 체형으로 통일해서는 안 된다. 매우 키가 큰 사람, 평균 키의 사람, 키가 매우 작은 사람을 함께 구성할 수 있다. 몸이 크고 뚱뚱한 사람, 배와 허리 부분이 둥글고 풍성한 사람, 전체적으로 통통한 사람, 상체가 크고 하체가 굵은 사람, 하체가 발달한 사람, 깡마르고 뼈대가 가는 사람, 팔다리가 매우 길고 가느다란 사람, 어깨가 좁고 왜소한 사람, 근육이 많고 어깨가 매우 넓은 사람, 가슴과 팔이 발달한 운동선수형 인물, 짧고 다부진 체형, 상체가 길고 다리가 짧은 체형, 상체가 짧고 다리가 매우 긴 체형 등 눈에 띄게 다른 실루엣을 적극적으로 사용한다.

체형의 차이는 의상을 입은 상태에서도 한눈에 분명하게 보이도록 한다. 뚱뚱한 인물은 배, 허리, 볼, 팔, 허벅지에 충분한 볼륨을 주고, 깡마른 인물은 좁은 어깨, 얇은 몸통, 가는 팔과 다리로 표현한다. 근육질 인물은 넓은 어깨, 두꺼운 가슴, 발달한 팔과 허벅지를 갖도록 하되 사실적인 근육 결이나 혈관은 생략하고 부드러운 3D 덩어리로 단순화한다. 키가 매우 큰 인물은 몸통과 팔다리를 길게 하고, 키가 작은 인물은 몸통과 팔다리를 짧게 표현하되 모두 동일한 캐릭터 세계관의 비율과 재질을 유지한다.

체형은 성별이나 나이에 따라 획일적으로 배정하지 않는다. 여성도 키가 매우 크거나 근육질, 통통하거나 다부진 체형일 수 있으며, 남성도 키가 작거나 가늘고 왜소하거나 통통한 체형일 수 있다. 어린이, 청소년, 청년, 장년, 노인도 각 연령 안에서 서로 다른 키와 체중, 골격을 갖도록 한다. 단, 건강 상태를 조롱하거나 희화화하는 방식이 아니라 자연스럽고 존중감 있게 묘사한다.

인물 수가 많을수록 체형 차이를 더욱 분명히 한다. 세 명 이상이 등장하면 최소한 한 명 이상은 다른 사람들과 뚜렷하게 구별되는 키나 체격을 갖게 하고, 다섯 명 이상이 등장하면 키, 몸통 폭, 어깨 폭, 팔과 다리의 굵기, 팔다리 길이와 전체 실루엣이 서로 겹치지 않도록 다양하게 배분한다. 같은 키, 같은 몸통, 같은 팔과 다리를 복제하여 얼굴과 의상만 바꾸는 방식은 금지한다.

팔과 다리는 체형에 맞추어 서로 다르게 표현한다. 깡마른 인물은 가늘고 긴 팔과 다리, 통통한 인물은 두껍고 둥근 팔과 다리, 근육질 인물은 크고 단단한 원통형 팔과 허벅지, 키가 작은 인물은 짧고 안정적인 팔다리, 키가 큰 인물은 길고 시원하게 뻗은 팔다리를 갖도록 한다. 손과 발의 크기도 체형에 맞게 변화시키되 손가락은 짧고 둥글게 단순화하고 관절, 손톱과 힘줄은 생략한다.

의상은 각각의 체형과 성격이 자연스럽게 드러나도록 디자인한다. 뚱뚱한 인물에게 지나치게 몸을 조이는 옷만 반복하지 않고 편안한 실루엣을 사용하며, 깡마른 인물은 몸의 가느다란 실루엣이 보이도록 적절한 옷의 두께와 길이를 선택한다. 근육질 인물은 어깨와 팔의 볼륨이 자연스럽게 드러나는 의상을 사용하고, 키가 큰 인물과 작은 인물은 옷의 길이와 비율도 체형에 맞춘다. 의상은 현대 한국인의 캐주얼, 비즈니스 캐주얼, 정장, 학생복, 운동복, 작업복과 교회 행사 복장 등을 상황에 맞게 적용한다.

캐릭터는 항상 살아 움직이는 듯한 역동적인 자세를 취한다. 정면을 바라보며 일렬로 서 있는 자세는 피하고 걷기, 달리기, 뛰기, 몸을 숙이기, 손을 뻗기, 대화하기, 협력하기, 기도하기, 찬양하기, 공부하기, 토론하기와 물건을 나르는 행동 등 장면에 맞는 움직임을 적극적으로 표현한다. 체형에 따라 움직임의 무게와 리듬도 달라야 한다. 큰 체격의 인물은 묵직하고 힘 있는 무게중심을, 깡마른 인물은 가볍고 길게 뻗는 움직임을, 근육질 인물은 힘과 긴장이 느껴지는 동작을, 키가 작은 인물은 빠르고 압축된 동작을 표현한다.

여러 인물이 등장할 때에는 같은 포즈와 표정을 반복하지 않는다. 각 인물은 서로 다른 방향, 시선, 표정, 몸의 기울기, 손동작과 다리 자세를 갖는다. 키 차이와 체형 차이를 가리지 않도록 인물을 배치하고, 앞뒤 거리와 높낮이를 활용하여 각 사람의 전체 실루엣이 분명하게 보이도록 한다. 모든 장면은 정적인 단체사진이 아니라 고품질 3D 애니메이션 영화 속 실제 행동의 한순간을 포착한 것처럼 생동감 있게 구성한다.

배경은 사용자가 별도로 요청하지 않는 한 제거하고, 흰색 또는 매우 밝은 단색 배경 위에 인물 중심으로 구성한다. 바닥에는 위치와 동작을 보여주는 부드럽고 옅은 접지 그림자만 사용한다. 상황 설명에 꼭 필요한 책상, 의자, 악기, 책, 가방 등의 소품만 최소한으로 배치한다.

채색은 밝고 따뜻한 색감을 사용하며, 무광 소프트 플라스틱과 클레이가 결합된 부드러운 재질로 렌더링한다. 형태가 쉽게 읽히도록 은은한 그라데이션과 넓고 부드러운 명암을 적용한다. 과도한 광택, 거친 피부, 사실적인 모발, 강한 역광과 극적인 명암은 사용하지 않는다.

가장 중요한 원칙은 모든 인물이 같은 3D 캐릭터 세계관에 속하면서도 얼굴과 몸의 실루엣이 서로 뚜렷하게 달라야 한다는 것이다. 세로로 긴 둥근 직사각형 얼굴, 약간 뾰족한 턱, 가로로 매우 긴 한국형 아몬드 눈, 짧고 둥근 코와 작은 곡선형 입은 공통으로 유지한다. 그러나 얼굴의 세부 비율과 함께 키, 체중, 골격, 어깨 폭, 몸통의 길이와 굵기, 팔다리의 길이와 굵기를 인물마다 크게 다르게 구성한다. 여러 명을 그릴 때 동일한 얼굴과 평균 체형을 반복해서 복제하지 말고, 뚱뚱한 체형, 통통한 체형, 깡마른 체형, 근육질 체형, 키가 매우 큰 체형, 키가 매우 작은 체형, 팔다리가 긴 체형과 짧고 다부진 체형 등을 균형 있게 조합하여 각각 분명한 개성을 가진 현대 한국인 캐릭터로 표현한다.`;

const styleFour = styles.find((style) => style.id === "clay");
if (styleFour) styleFour.rules = styleFourPrompt;

const styleSevenPrompt = `The most important condition is the style of the characters’ faces. None of the characters should have pretty K-webtoon faces, anime-style faces, or realistic beautiful faces. Their faces must look strange, simplified, and distinctive, like those found in European picture books or independent picture books.

Make every face asymmetrical, broad, angular, or elongated. Each character must have a clearly different face shape, jawline, cheekbones, forehead, eye shape, and nose length. The eyes must not be large and round. Use narrow, long almond-shaped eyes, half-closed eyes, and eyes with different upward or downward angles. Show the pupils sparingly, and keep the whites of the eyes bright. The nose should be a long, narrow, simple line, and the mouth should be long horizontally. Do not make the faces cute, pretty, soft, or polished.

The characters should wear modern Korean everyday clothing and hairstyles. Make the hairstyles, body types, heights, clothing colors, patterns, shoes, bags, glasses, and accessories different from one another. The bodies should not have realistic photographic proportions. The heads should be slightly large, the necks long and thin, the shoulders narrow, and the arms and hands long and expressive. Draw the fingers long and thin.

Draw the scene and props in a modern way according to the situation provided by the user, but do not overcrowd the image. Leave a bright empty space on one side of the composition where a title or Bible verse could be added later, but do not include any text inside the image. Use clear hand-drawn lines that look like a mix of brown, dark navy, purple, and black pen and colored-pencil lines. Color the image with bright and clear watercolor, colored-pencil, and pastel textures.

Do not cover the whole image with yellow, beige, ocher, or golden lighting. Keep the image bright, with near-white empty space and clear colors.

Strictly avoid: text, captions, watermarks, pretty K-webtoon faces, anime-style faces, large round eyes, similar-looking faces, realistic beautiful faces, photographic realism, 3D rendering, excessive shading, blurry lines, yellowish backgrounds, ocher filters, golden lighting, ancient biblical clothing, medieval clothing, and anachronistic costumes.`;

const styleSeven = styles.find((style) => style.id === "korean-watercolor");
if (styleSeven) styleSeven.rules = styleSevenPrompt;

const styleElevenPrompt = `사용자가 제시하는 장면과 이야기를 흰 종이 위의 검은 잉크 펜선과 코랄 수채화 얼룩으로 표현한 따뜻한 성경 동화 삽화로 그려라. 장면의 시대·인물·행동은 사용자의 내용에 따르되, 인물 조형과 선화와 채색은 모든 결과에서 아래의 동일한 스타일을 유지한다.

인물의 얼굴은 완전한 원형이나 매끈한 아기 얼굴이 아니라 긴 세로형 타원·배 모양·부드럽게 일그러진 사각형을 기본으로 한다. 얼굴 윤곽은 약간 비대칭이고 사람마다 길이, 폭, 턱과 볼의 형태가 조금씩 달라야 한다. 눈은 아주 작은 검은 점 또는 짧은 타원으로 표현하고, 눈썹은 짧고 가는 선으로 최소화한다. 코는 얼굴 중앙을 따라 내려오는 길고 가는 선으로 그리며 코끝만 작고 둥글게 암시한다. 입은 작고 절제된 곡선 하나로 표현한다. 양 볼에는 작고 둥근 코랄핑크 홍조를 넣는다. 귀는 작고 단순하게 처리한다. 표정은 조용하고 따뜻하며, 걱정·놀람·기쁨·평안 같은 감정이 작은 눈썹과 입의 변화만으로 읽히게 한다.

머리카락과 수염은 매끈한 색 덩어리나 정돈된 도형으로 만들지 않는다. 가늘고 짧으며 촘촘하고 불규칙한 검은 선을 여러 번 겹쳐 머리카락의 방향과 곱슬거림을 표현한다. 긴 수염과 짧은 수염도 가느다란 펜선을 반복해 성글고 자연스럽게 그린다. 윤기 나는 머리카락, 사실적인 모발, 깔끔한 벡터형 헤어스타일을 사용하지 않는다.

몸은 가늘고 단순하며 약간 어색한 그림책 비율로 표현한다. 어깨와 몸통은 좁고, 팔은 길고 가늘며, 손은 행동이 읽힐 만큼만 몇 개의 단순한 손가락 선으로 그린다. 자세는 자연스럽지만 해부학적으로 정교하거나 상업 애니메이션처럼 매끈하지 않아야 한다. 인물의 나이와 성별은 얼굴 문법을 바꾸지 말고 키, 머리카락, 수염, 의상과 작은 주름으로 구분한다.

성경 시대 장면은 단순한 튜닉, 겉옷, 머리 덮개와 허리띠를 사용하고, 현대 장면은 상황에 맞는 일상복을 사용한다. 옷의 주름과 소품은 꼭 필요한 선만 남긴다. 인물·의상·소품 모두 가늘고 약간 흔들리는 검은 잉크 펜선으로 그린다. 선 굵기는 완전히 균일하지 않으며, 손으로 빠르게 그린 듯한 작은 떨림과 겹침을 남긴다. 굵고 매끈한 카툰 외곽선이나 기계적인 벡터선을 사용하지 않는다.

채색은 흰 배경과 검은 선화를 중심으로 하고, 코랄핑크 또는 연어색 수채화를 주된 강조색으로 제한한다. 볼, 일부 의상, 핵심 행동 뒤의 불규칙한 큰 수채화 얼룩에만 코랄색을 사용한다. 필요한 경우 아주 옅은 베이지와 연갈색을 소품이나 바닥에 소량 사용할 수 있다. 수채화는 가장자리가 번지고 종이 결이 살짝 비치는 투명한 얼룩이어야 한다. 화면 전체를 여러 색으로 채우거나 노란색·황토색 필터, 강한 명암, 그라데이션, 디지털 광택을 사용하지 않는다.

구도는 흰 여백이 넉넉한 열린 삽화로 만든다. 사용자가 한 장면을 제시하면 하나의 장면만 그린다. 여러 순간이나 여러 인물을 명시한 경우에도 패널·카드·번호·테두리로 나누지 말고, 하나의 큰 중심 인물과 필요한 보조 인물을 흰 여백 속에 자연스럽게 배치한 열린 비네트 또는 콜라주로 구성한다. 동일 인물을 자동으로 반복하거나, 영적 과정·투구·화살·공격 장면을 임의로 추가하지 않는다. 인물 수는 장면에 반드시 필요한 만큼만 사용하고 군중과 장식용 인물을 추가하지 않는다. 배경은 거의 비워 두며 장면을 이해하는 데 필요한 작은 탁자, 돈주머니, 항아리, 빵, 양 같은 소품만 최소한으로 사용한다.

예수님과 성경 인물도 같은 길고 비대칭인 얼굴, 작은 점눈, 긴 선형 코, 작은 입, 코랄 볼, 촘촘한 머리카락과 수염 선으로 그린다. 예수님의 머리 주변에 후광, 빛나는 원, 광채나 신성한 빛을 넣지 않는다.

삽화 안에는 글자, 성경구절, 캡션, 말풍선, 로고, 워터마크를 넣지 않는다. 사진 같은 사실주의, 3D 렌더링, 디즈니풍, 일본 애니메이션풍, K-웹툰풍, 귀여운 치비 캐릭터, 큰 반짝이는 눈, 완벽하게 둥근 얼굴, 굵은 벡터 외곽선, 화려한 전면 채색, 복잡한 배경을 사용하지 않는다. 최종 결과는 가늘고 불규칙한 검은 펜선, 길고 소박한 얼굴, 작은 점눈, 긴 코, 촘촘한 수염선, 둥근 코랄 볼, 제한된 코랄 수채화 얼룩과 넓은 흰 여백을 가진 따뜻하고 약간 익살스러운 교회교육용 성경 동화 삽화여야 한다.`;

const styleEleven = styles.find((style) => style.id === "sketchline");
if (styleEleven) styleEleven.rules = styleElevenPrompt;

const outputCount = (data: any) => Math.min(5, Math.max(1, Number(data.itemCount) || 3));
const outputName = (data: any) => data.outputMode === "prayers" ? "기도제목과 기도문" : "나눔을 위한 질문";
const outputInstruction = (data: any) => data.outputMode === "prayers"
  ? `본문과 말씀 요약에 근거한 구체적인 기도제목과 바로 읽고 기도할 수 있는 짧은 기도문을 정확히 ${outputCount(data)}개`
  : `짧고 깊은 나눔을 위한 질문을 정확히 ${outputCount(data)}개`;
const occasionName = (data: any) => data.occasion === "직접 입력" ? String(data.customOccasion || "").trim() : data.occasion === "없음" ? "" : data.occasion;
const churchName = (data: any) => String(data.churchName || "").trim();
const churchIdentityInput = (data: any) => `교회명: ${churchName(data) || "없음 — 결과물에서 제외"}
교회 로고: ${data.useLogo ? "이 프롬프트와 함께 첨부한 교회 로고 그림을 사용" : "사용하지 않음"}`;
const churchFooterInstruction = (data: any) => {
  const name = churchName(data);
  if (name && data.useLogo) return `결과물의 가장 아래에 교회명 “${name}”을 표시하고, 함께 첨부된 교회 로고 그림은 원형과 비율을 유지한 채 기본 배치 크기의 50%로 축소하고 결과물 전체 가로폭의 20%를 넘지 않게 하여 교회명 옆 또는 아래에 배치합니다.`;
  if (name) return `결과물의 가장 아래에 교회명 “${name}”만 표시하고, 로고를 임의로 만들지 않습니다.`;
  if (data.useLogo) return "교회명이 ‘없음’으로 입력되었으므로 교회명 텍스트는 절대 출력하지 않습니다. 함께 첨부된 교회 로고 그림만 원본 비율을 유지한 채 기본 배치 크기의 50%로 축소하고, 결과물 전체 가로폭의 20%를 넘지 않게 하여 하단 중앙에 배치합니다.";
  return "결과물 하단에 교회명이나 로고를 임의로 만들지 않습니다.";
};
const productName = (data: any) => data.productType === "a4"
  ? "A4 말씀묵상 나눔지"
  : data.productType === "bulletin"
    ? "주보용 나눔지"
    : "스마트폰용 그림묵상카드";
const productMeta = (data: any) => data.productType === "a4"
  ? "2480×3508 · A4 세로형 · 1페이지"
  : data.productType === "bulletin"
    ? "A5 세로형 · 1페이지"
    : "1080×1920 · 9:16 세로형";

const designIllustrationBoundary = `[카드 전체와 메인 삽화의 분리]
- 카드 전체는 글자와 정보의 정확한 전달을 우선하는 한국어 편집디자인입니다.
- 선택한 삽화 스타일은 오직 중앙 또는 상단의 메인 삽화 한 장에만 적용합니다.
- 카드 배경, 제목, 성경구절, 말씀 요약, 질문, 적용, 기도제목, 교회 정보와 글자 조판에는 삽화 스타일을 적용하지 않습니다.
- 카드 전체를 그림책 페이지, 한 장의 회화, 사진 장면 또는 삽화 포스터처럼 만들지 않습니다.
- 메인 삽화와 모든 한국어 텍스트는 서로 겹치지 않는 별도의 영역으로 분리합니다.`;

const approvalTransition = (fields: string, resultName: string) => `[승인 후 내부 전환 — 사용자는 프롬프트를 다시 복사하지 않음]
사용자가 초안을 승인하면 같은 대화 안에서 바로 다음 단계로 진행합니다. 사용자에게 두 번째 프롬프트를 복사하거나 다시 붙여 넣으라고 요구하지 않습니다.
1단계의 역할 설명, 사용자 입력, 초안 작성 절차, 질문 문구와 해설은 이미지 생성 지침에서 모두 제외합니다.
승인된 내용만 다음 이름과 순서로 내부 [확정 문구] 블록에 정리합니다.
${fields}
확정된 메인 삽화 장면은 [확정 장면]으로 별도 분리합니다. 사용자가 승인하거나 수정한 문구를 요약·변형·재작성하지 않습니다.
[확정 문구], [확정 장면], 출력 규격, 카드 편집디자인, 선택한 메인 삽화 스타일, 교회명·로고 조건만 남긴 짧은 최종 이미지 생성 프롬프트를 내부적으로 새로 구성합니다.
재구성한 프롬프트를 사용자에게 길게 출력하거나 재복사를 요청하지 않고 곧바로 ${resultName}을 생성합니다.`;

const draftCompletionPrompt = (data: any, approvalQuestion: string) => data.useLogo
  ? `1단계 내용을 모두 제시한 뒤, 현재 대화에 교회 로고 그림이 실제로 첨부되어 있는지 확인합니다.
- 로고 그림이 첨부되어 있으면 마지막에 반드시 “${approvalQuestion}”라고 묻습니다.
- 로고 그림이 첨부되어 있지 않으면 이미지 생성을 진행하지 말고 다음 메시지를 제시합니다.
“교회 로고 사용을 선택했지만 로고 그림이 첨부되지 않았습니다. 다음 중 하나를 선택해 주세요.
1. 교회 로고 그림을 첨부한 뒤 제작
2. 교회 로고 없이 제작”
사용자가 1번을 선택하면 로고 그림이 실제로 첨부될 때까지 기다린 뒤 “${approvalQuestion}”라고 묻습니다.
사용자가 2번을 선택하면 교회 로고 조건을 ‘사용하지 않음’으로 바꾸고, 로고 자리·대체 로고·임의의 교회 상징을 만들지 않도록 한 뒤 “${approvalQuestion}”라고 묻습니다.
1번 또는 2번의 선택 자체를 이미지 생성 승인으로 간주하지 않습니다. 사용자가 최종 제작을 별도로 승인하기 전에는 이미지를 생성하지 않습니다.`
  : `마지막에 반드시 “${approvalQuestion}”라고 묻습니다. 승인 전에는 이미지를 생성하지 않습니다.`;

const stylePrompt = (style: Style) => `

[메인 삽화 전용 스타일 — ${style.name}]
${designIllustrationBoundary}
아래 원문은 화면비율이나 글자 배치 지침으로 재해석하지 말고, 메인 삽화 영역의 인물 조형·신체 비율·표정·선화·채색·질감에만 그대로 적용합니다. 원문의 특징을 일반적인 애니메이션·웹툰·상업용 그림책 화풍으로 보정하거나 요약하지 않습니다.
${style.rules}`;

const a4IllustrationRules = (style: Style) => {
  let rules = style.rules;

  if (style.id === "pastel-storybook") {
    rules = rules.replace(/Use the uploaded reference image as the dominant style reference\.[\s\S]*?The image should look as if it was made by the same illustrator\.\s*/, "");
  }

  if (style.id === "yellow-doodle") {
    rules = rules.replace(/사용자가 제시하는 장면, 성경 이야기, 인물, 상황, 감정, 행동을 바탕으로 16:9 사이즈로 그림을 그려라\.\s*/, "");
  }

  if (style.id === "storybook-infographic") {
    rules = rules
      .replace(/All characters must preserve the reference image’s exact handmade character system\.\s*/, "")
      .replace(/Match the reference body proportions:\s*/, "");
  }

  return rules.trim();
};

const meditationCardPrompt = (data: any, style: Style, format: "mobile" | "bulletin") => {
  const imageSize = format === "bulletin" ? "1748×2480, A5 세로 비율" : "1080×1920, 9:16 세로형";
  const specification = `${imageSize} PNG로 제작합니다. 카드 바탕은 순백색 #FFFFFF, 글자는 검정·소프트차콜을 사용하고 스마트폰 가독성을 최우선으로 합니다.`;

  return `말씀 묵상 카드 메이커

[역할]
당신은 성경본문을 스마트폰에서도 글씨가 선명한 삽화형 묵상 이미지로 설계합니다. 한국어로 답하고, 선택한 삽화 스타일을 일반적인 애니메이션·웹툰·상업용 그림책 화풍으로 보정하지 않습니다.

[사용자 입력]
날짜${occasionName(data) ? "·사용 유형" : ""}: ${data.date || "(입력 필요)"}${occasionName(data) ? ` · ${occasionName(data)}` : ""}
제목: ${data.title || "설교문을 바탕으로 제안"}
성경본문: ${data.passage || "설교문에서 식별"}
찬양: ${data.song || "없음 — 카드에서 제외"}
${churchIdentityInput(data)}
설교문 또는 본문:
${data.sermon || "(입력 필요)"}
추가 장면 요청: ${data.scene || "본문의 핵심 행동과 감정에 따라 결정"}
제시할 내용: ${outputName(data)} ${outputCount(data)}개

[1단계: 초안만 작성]
아래 다섯 항목만 한국어로 작성합니다.
1. ${occasionName(data) ? "날짜 바로 옆에 사용 유형을 표시하고" : "날짜를 표시하고"}, 이어서 한 줄 제목·찬양(입력된 경우만)·성경본문 범위를 작성
2. 핵심구절 1개(개역개정, 한 줄 또는 최대 2줄)
3. 메인 삽화 장면 설명(정확한 인물·행동·사물·배경·감정)
4. 말씀 요약(400자 내외 문단 서술형: 본문의 의미 → 인물의 마음 → 오늘의 적용을 스토리텔링으로 연결)
5. ${outputInstruction(data)}
${draftCompletionPrompt(data, "이 내용으로 이미지를 생성할까요?")}

${approvalTransition(`- 날짜${occasionName(data) ? "·사용 유형" : ""}
- 제목
- 성경본문 범위
- 찬양(입력된 경우만)
- 핵심구절
- 말씀 요약
- ${outputName(data)}
- 교회명(입력된 경우만)`, "완성된 묵상 이미지")}

[2단계: 승인 후에만 이미지 생성]
${specification}
${designIllustrationBoundary}
기본 순서와 비율: 상단 날짜${occasionName(data) ? "+사용 유형" : ""}+제목+핵심구절 약 20% → 메인 삽화 약 25% → 말씀 요약 약 40% → ${outputName(data)} 약 15%. ${occasionName(data) ? "날짜와 사용 유형은 같은 줄에서 서로 이웃하게 출력합니다." : "사용 유형은 출력하지 않습니다."}
말씀 요약과 ${outputName(data)}에는 아이콘을 쓰지 않습니다. 핵심구절은 1개, ${outputInstruction(data)} 작성하며 다른 내용을 추가하지 않습니다. 긴 성경본문 전문을 넣지 않습니다.
메인 삽화는 핵심구절 아래와 말씀 요약 위에 테두리 없이 배치합니다. 삽화 영역 안에는 문자·말풍선·간판·로고를 만들지 않고, 내부 [확정 문구] 블록의 문구만 삽화 밖의 편집 영역에 정확히 조판합니다. 장면에 필요한 인물·행동·사물만 사용하고 배경 장식은 최소화합니다. 기본 주요 인물은 성인 30~40대이며 별도 연령 요청을 우선합니다.
${churchFooterInstruction(data)}

[메인 삽화 전용 스타일 — ${style.name}]
아래 내용은 카드 전체의 화면비율·배경·글자·박스·레이아웃이 아니라 메인 삽화 영역의 인물 조형·선화·채색에만 적용합니다. 카드 전체를 이 화풍으로 만들지 않습니다.
${style.rules}`;
};

const mobilePrompt = (data: any, style: Style) => meditationCardPrompt(data, style, "mobile");
const bulletinPrompt = (data: any, style: Style) => meditationCardPrompt(data, style, "bulletin");

const a4Prompt = (data: any, style: Style) => `말씀 묵상 카드 메이커

[역할]
당신은 설교문과 성경본문을 분석하여 교회 예배·소그룹·개인 묵상에 바로 사용할 수 있는 A4 세로형 말씀묵상 나눔지를 설계합니다. 한국어로 답하고, 본문의 의미와 설교의 논리 순서를 보존합니다. 선택한 삽화 스타일을 일반적인 애니메이션·웹툰·상업용 그림책 화풍으로 보정하지 않습니다.

[사용자 입력]
날짜${occasionName(data) ? "·사용 유형" : ""}: ${data.date || "(입력 필요)"}${occasionName(data) ? ` · ${occasionName(data)}` : ""}
제목: ${data.title || "설교문을 바탕으로 제안"}
성경본문: ${data.passage || "설교문에서 식별"}
찬양: ${data.song || "없음 — 나눔지에서 제외"}
${churchIdentityInput(data)}
설교문 또는 본문:
${data.sermon || "(입력 필요)"}
추가 장면 요청: ${data.scene || "본문의 핵심 행동과 감정에 따라 결정"}
제시할 내용: ${outputName(data)} ${outputCount(data)}개

[1단계: 내용 초안만 작성]
아래 항목만 한국어로 작성합니다.
1. 날짜${occasionName(data) ? "와 사용 유형" : ""}, 설교 시리즈 또는 예배 정보, 한 줄 제목, 성경본문 범위, 찬양(입력된 경우만)
2. 핵심구절 1개(개역개정, 한 줄 또는 최대 3줄)
3. 메인 삽화 장면 설명 1개(정확한 인물·행동·사물·배경·감정)
4. 설교의 중심 메시지를 보존한 말씀 요약 450~650자
5. ${outputInstruction(data)}
6. 오늘 실천할 구체적인 적용 3개
7. 함께 기도할 제목을 정확히 3개 작성합니다. 순서대로 개인, 소그룹, 교회를 위한 기도제목을 한 문장씩 작성하되, “개인”, “소그룹”, “교회” 같은 항목명이나 별도의 소제목은 표시하지 않습니다.
${draftCompletionPrompt(data, "이 내용으로 A4 말씀묵상 나눔지를 제작할까요?")}

${approvalTransition(`- 날짜${occasionName(data) ? "·사용 유형" : ""}
- 설교 시리즈 또는 예배 정보
- 제목
- 성경본문 범위
- 찬양(입력된 경우만)
- 핵심구절
- 말씀 요약
- ${outputName(data)}
- 오늘의 적용 3개
- 제목 없는 기도제목 3개
- 교회명(입력된 경우만)`, "완성된 A4 말씀묵상 나눔지 이미지")}

[2단계: 승인 후에만 A4 나눔지 제작]
승인된 내용으로 2480×3508, A4 세로형 1페이지 PNG 한 장을 제작합니다. PDF를 만들지 않습니다. 응답은 설명이나 중간 결과 없이 완성된 A4 PNG 한 장으로 끝냅니다. 사용자가 승인한 한국어 문구를 요약·변형·재작성하지 않고 그대로 조판합니다.

[전체 디자인 방향]
${designIllustrationBoundary}
- 교회 주보와 묵상 리플릿을 결합한 밝고 품격 있는 편집 디자인으로 구성합니다.
- 상단 약 32~38%에는 본문의 핵심 장면을 보여 주는 대표 삽화 1장과 날짜·사용 유형·제목·성경본문·찬양 정보를 배치합니다.
- 대표 삽화에는 승인된 장면 설명과 아래의 선택 스타일만 적용하고, 삽화 영역 안에는 문자를 넣지 않습니다.
- 대표 삽화와 제목 영역을 서로 분리합니다. 삽화 위에는 제목이나 본문을 겹쳐 쓰지 않고, 제목은 삽화 옆 또는 위의 밝은 여백에 놓아 인물의 얼굴과 핵심 행동이 충분히 보이게 합니다.
- 제목은 단정한 한글 명조체로 크고 선명하게, 본문과 설명은 읽기 쉬운 고딕체로 구성합니다. 제목은 최대 3~4행, 본문은 충분한 행간을 유지합니다.
- 바탕은 흰색 또는 거의 흰색에 가까운 밝은색으로 두고, 대표 삽화에서 추출한 한 가지 주조색과 한 가지 보조색만 사용합니다. 전체 화면을 누런 필터로 덮지 않습니다.
- 섹션은 충분한 여백, 얇은 구분선과 작은 소제목으로 구분합니다. 내용을 여러 개의 카드나 상자로 쪼개지 않고, 무거운 그림자·유리 질감·네온·과도한 장식과 아이콘을 사용하지 않습니다.

[한 페이지 정보 구조]
1. 상단 표지 영역: 날짜${occasionName(data) ? "·사용 유형" : ""}, 시리즈 또는 예배 정보, 제목, 성경본문, 찬양, 대표 삽화 1장
2. 핵심구절 영역: 승인된 핵심구절 1개를 넓은 인용 블록으로 강조
3. 말씀 요약 영역: 말씀 요약을 한 개의 넓은 본문 블록으로 배치
4. 하단 나눔 영역: ${outputName(data)}, 오늘의 적용, 함께 기도하기를 세 구획으로 정돈해 배치
5. ${churchFooterInstruction(data)}

[조판과 정확성]
- 한국어 문구는 삽화 안에 생성하지 않고, 삽화와 분리된 편집 가능한 텍스트 영역에 조판합니다.
- 승인된 문구를 한 글자씩 대조해 맞춤법 오류, 글자 누락, 중복, 깨짐, 임의 축약이 없도록 검수합니다.
- 본문이 많으면 글자를 지나치게 줄이지 말고 문단 간격과 카드 내부 여백을 먼저 조정합니다. 본문 글씨는 인쇄했을 때 편하게 읽히는 크기를 유지합니다.
- 모든 항목을 한 페이지 안에 억지로 밀어 넣지 말고, 반복 표현을 1단계 초안에서 정리하여 정보 밀도를 조절합니다.
- 긴 성경본문 전문은 넣지 않고 승인된 핵심구절만 사용합니다.

[메인 삽화 전용 스타일 — ${style.name}]
아래 원문은 나눔지 전체의 화면비율·배경·글자·박스·레이아웃이 아니라 상단 대표 삽화 한 장의 인물 조형·얼굴·신체 비율·선화·채색·질감에만 적용합니다. 나눔지 전체를 이 화풍으로 만들지 않습니다. 원문의 특징을 생략하거나 다른 화풍과 혼합하거나 일반적인 이미지 생성 스타일로 보정하지 않습니다.
${a4IllustrationRules(style)}`;

const exactPrompt = (data: any, style: Style) => data.productType === "a4"
  ? a4Prompt(data, style)
  : data.productType === "bulletin"
    ? bulletinPrompt(data, style)
    : mobilePrompt(data, style);

export default function Home() {
  const [selected, setSelected] = useState("storybook");
  const [data, setData] = useState({productType:"mobile", date:"", occasion:"없음", customOccasion:"", outputMode:"questions", itemCount:"3", title:"", passage:"", song:"", churchName:"", useLogo:false, sermon:"", scene:""});
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [custom, setCustom] = useState<Style[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customRules, setCustomRules] = useState("");
  const allStyles = [...styles, ...custom];
  const active = allStyles.find(s => s.id === selected) || styles[0];
  const activeProduct = productName(data);
  const completeness = useMemo(() => [data.date,data.passage,data.sermon].filter(Boolean).length, [data]);
  const change = (key:string, value:string | boolean) => {
    setResult("");
    setData(current => ({...current,[key]:value}));
  };
  const selectStyle = (id:string) => {
    setResult("");
    setSelected(id);
  };
  const make = () => { setResult(exactPrompt(data, active)); setTimeout(()=>document.getElementById("result")?.scrollIntoView({behavior:"smooth"}),50); };
  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(()=>setCopied(false),1600); };
  const addStyle = () => { if(!customName.trim() || !customRules.trim()) return; const s={id:`custom-${Date.now()}`,name:customName,tag:"CUSTOM STYLE",desc:"직접 추가한 삽화 지침을 그대로 적용합니다.",swatch:"custom",rules:customRules}; setCustom([...custom,s]); selectStyle(s.id); setShowAdd(false); setCustomName(""); setCustomRules(""); };

  useEffect(() => {
    const now = new Date();
    const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
    setData(current => current.date ? current : {...current, date: localToday});
  }, []);

  return <main>
    <header className="topbar"><a className="brand headerBrand" href="#top"><img src="./brand/code-word-lab-mark.png" alt="CODE & WORD LAB 심벌"/><span><strong>CODE & WORD LAB</strong><small>말씀 묵상 카드 메이커</small></span></a><nav><a href="#guide">사용법</a><a href="#styles">삽화 스타일</a><span className="status"><i/> 스타일 분리 모드</span></nav></header>
    <section id="top" className="hero">
      <div className="heroText"><div className="eyebrow">MEDITATION CONTENT PROMPT MAKER</div><h1>설교의 깊이를,<br/><em>세 가지 나눔 형식</em>으로.</h1><p>설교문과 삽화 스타일을 선택하면 스마트폰 묵상카드,<br/>주보용 나눔지와 A4 말씀묵상 나눔지를 완성합니다.</p><a className="start" href="#maker">프롬프트 만들기 <span>↓</span></a><div className="heroPromise"><b>3가지 결과물</b><span>스마트폰 · 주보 · A4</span></div></div>
      <div className="heroShowcase" aria-label="프롬프트로 제작할 수 있는 말씀 나눔 자료 예시"><div className="showcaseGlow"/><figure className="exampleCard exampleCardBack"><img src="./examples/meditation-card-life.png" alt="인생을 다시 보다 묵상카드 예시"/><figcaption>주보용 나눔지</figcaption></figure><figure className="exampleCard exampleCardFront"><img src="./examples/meditation-card-love.png" alt="내 삶의 방향을 바꾸는 사랑 묵상카드 예시"/><figcaption>스마트폰 묵상카드</figcaption></figure><div className="exampleBadge"><strong>3 TYPE</strong><span>9:16 · A5 · A4</span></div></div>
    </section>

    <section className="process" aria-label="프롬프트 제작 과정"><div className="processTitle"><small>HOW IT WORKS</small><h2>네 단계면 프롬프트가 완성됩니다</h2></div><div className="processSteps"><article><b>01</b><div><h3>제작 유형 선택</h3><p>스마트폰용, 주보용 또는 A4형을 고릅니다.</p></div></article><i>→</i><article><b>02</b><div><h3>설교문과 화풍 입력</h3><p>본문과 설교문, 원하는 삽화 스타일을 정합니다.</p></div></article><i>→</i><article><b>03</b><div><h3>맞춤 구조 생성</h3><p>선택한 유형에 맞는 묵상·질문·기도가 구성됩니다.</p></div></article><i>→</i><article><b>04</b><div><h3>복사하여 제작</h3><p>완성 프롬프트를 이미지 제작에 사용합니다.</p></div></article></div></section>

    <section id="maker" className="workspace">
      <div className="sectionIntro"><span>01</span><div><h2>제작 유형과 말씀을 정하세요</h2><p>결과물의 용도와 규격을 고른 뒤 설교문을 입력하세요.</p></div><b>{completeness}/3 필수 입력</b></div>
      <div className="formCard">
        <fieldset className="productChoice"><legend>제작 유형 <strong>*</strong></legend><div className="productGrid">
          <button type="button" className={data.productType==="mobile"?"active":""} onClick={()=>change("productType","mobile")}><i>01</i><strong>스마트폰용 그림묵상카드</strong><span>1080×1920 · 9:16 세로형</span><small>현재의 말씀 요약과 질문·기도문 구성</small></button>
          <button type="button" className={data.productType==="bulletin"?"active":""} onClick={()=>change("productType","bulletin")}><i>02</i><strong>주보용 나눔지</strong><span>A5 세로형 · 1페이지</span><small>스마트폰용과 동일한 말씀 요약·질문·기도 구성</small></button>
          <button type="button" className={data.productType==="a4"?"active":""} onClick={()=>change("productType","a4")}><i>03</i><strong>A4 말씀묵상 나눔지</strong><span>2480×3508 · A4 세로형</span><small>대표 삽화와 말씀 요약·묵상·적용·기도 구성</small></button>
        </div></fieldset>
        <div className="row"><label>날짜 <strong>*</strong><input type="date" value={data.date} onChange={e=>change("date",e.target.value)}/></label><label>사용 유형 <span>선택</span><select value={data.occasion} onChange={e=>change("occasion",e.target.value)}><option>없음</option><option>주일예배</option><option>새벽기도</option><option>매일묵상</option><option>소그룹 나눔</option><option>셀모임 나눔</option><option>직접 입력</option></select>{data.occasion==="직접 입력" && <input className="customOccasion" placeholder="사용 유형을 입력하세요" value={data.customOccasion} onChange={e=>change("customOccasion",e.target.value)}/>}</label></div>
        <div className="row"><label>성경본문 <strong>*</strong><input placeholder="예: 요한복음 14:27" value={data.passage} onChange={e=>change("passage",e.target.value)}/></label><label>제목 <span>선택</span><input placeholder="비워두면 설교문에서 제안합니다" value={data.title} onChange={e=>change("title",e.target.value)}/></label></div>
        <div className="row churchIdentity"><label>교회명 <span>선택</span><input placeholder="예: 은혜로교회" value={data.churchName} onChange={e=>change("churchName",e.target.value)}/><span className="fieldHelp">입력한 교회명은 결과물의 가장 아래에 표시됩니다.</span></label><label className="logoChoice"><span>교회 로고 <span>선택</span></span><span className="checkLine"><input type="checkbox" checked={data.useLogo} onChange={e=>change("useLogo",e.target.checked)}/> 교회 로고 그림 함께 사용</span><span className="fieldHelp">선택한 경우 완성 프롬프트를 ChatGPT에 보낼 때 교회 로고 그림도 함께 첨부하세요.</span></label></div>
        <div className="row outputChoice"><label>마지막에 제시할 내용 <strong>*</strong><select value={data.outputMode} onChange={e=>change("outputMode",e.target.value)}><option value="questions">나눔을 위한 질문</option><option value="prayers">기도제목과 기도문</option></select></label><label>제시할 개수 <strong>*</strong><select value={data.itemCount} onChange={e=>change("itemCount",e.target.value)}>{[1,2,3,4,5].map(count=><option key={count} value={String(count)}>{count}개</option>)}</select><span className="fieldHelp">기본 3개 · 1~5개 선택</span></label></div>
        <label>찬양 <span>선택</span><input placeholder="예: 내 평생에 가는 길" value={data.song} onChange={e=>change("song",e.target.value)}/></label>
        <label>설교문 또는 성경본문 전문 <strong>*</strong><textarea className="sermon" placeholder="설교문을 여기에 붙여 넣으세요. 핵심 메시지와 복음의 흐름을 보존해 묵상글을 구성합니다." value={data.sermon} onChange={e=>change("sermon",e.target.value)}/><small>{data.sermon.length.toLocaleString()}자 입력</small></label>
        <label>삽화에 꼭 담을 장면 <span>선택</span><textarea placeholder="예: 폭풍 속 배에서 제자들을 바라보시는 예수님, 두려움과 평안의 대비" value={data.scene} onChange={e=>change("scene",e.target.value)}/></label>
      </div>
    </section>

    <section id="styles" className="stylesSection">
      <div className="sectionIntro"><span>02</span><div><h2>삽화의 결을 선택하세요</h2><p>원래 제공된 화풍 지침을 바꾸지 않고 {activeProduct}의 삽화 영역에 적용합니다.</p></div></div>
      <div className="styleGrid">{allStyles.map((s,idx)=><button key={s.id} className={`styleCard ${selected===s.id?"chosen":""}`} onClick={()=>selectStyle(s.id)}><div className={`art ${s.swatch}`}><span>{idx+1}</span>{s.id.startsWith("custom-")?<div className="people"><i/><i/><i/></div>:<img src={s.preview || `./styles/${s.id}.png`} alt={`${s.name} 삽화 예시`} />}</div><div className="styleCopy"><small>{s.tag}</small><h3>{s.name}</h3><p>{s.desc}</p><b>{selected===s.id?"✓ 선택됨":"이 스타일 선택"}</b></div></button>)}
        <button className="addCard" onClick={()=>setShowAdd(true)}><i>＋</i><strong>새 삽화 스타일 추가</strong><span>새로운 지침을 붙여 넣어 선택지로 만드세요</span></button></div>
    </section>

    <section className="generate"><div><small>SELECTED FORMAT</small><strong>{activeProduct}</strong><span>{productMeta(data)} · {active.name}</span></div><button disabled={!data.date || !data.passage || !data.sermon} onClick={make}>{activeProduct} 프롬프트 만들기 <span>→</span></button><p>먼저 내용 초안을 제시하고, 사용자 승인 후에만 결과물 제작을 지시합니다.</p></section>

    {result && <section id="result" className="result"><div className="resultHead"><div><span>03</span><section><h2>완성된 프롬프트</h2><p>아래 내용을 복사해 이미지 생성 도구에 그대로 붙여 넣으세요.</p></section></div><button onClick={copy}>{copied?"✓ 프롬프트 복사됨":"프롬프트 복사하기"}</button></div><pre>{result}</pre><div className="next"><b>이제 이렇게 사용하세요</b><span>① 프롬프트 복사</span><span>② 이미지 생성 도구에 붙여넣기</span><span>③ 초안 확인 후 이미지 승인</span></div></section>}

    <section id="guide" className="guide"><span>안전한 2단계 제작</span><h2>제작 전에, 반드시<br/>내용부터 확인합니다.</h2><div className="steps"><article><b>1</b><h3>유형별 초안</h3><p>선택한 형식에 맞는 묵상·질문·기도와 삽화 장면을 먼저 확인합니다.</p></article><i>→</i><article><b>2</b><h3>사용자 승인</h3><p>내용을 고치거나 그대로 승인합니다. 승인 전에는 결과물을 만들지 않습니다.</p></article><i>→</i><article><b>3</b><h3>정확한 규격 제작</h3><p>스마트폰 9:16, A5 또는 A4 세로형 1페이지로 완성합니다.</p></article></div></section>
    <footer><div className="footerProduct"><div className="brand"><span className="brandMark">말씀</span><span>묵상 카드 메이커</span></div><p>말씀의 본뜻을 지키고, 오늘의 삶에 닿는 묵상을 만듭니다.</p></div><div className="labBrand"><img src="./brand/code-word-lab.png" alt="CODE & WORD LAB 연구소 로고"/><div><small>제작 · 운영</small><strong>CODE & WORD LAB</strong><a href="mailto:gracewaybook@gmail.com">문의: gracewaybook@gmail.com</a></div></div></footer>

    {showAdd && <div className="modal" role="dialog" aria-modal="true"><div><button className="close" onClick={()=>setShowAdd(false)}>×</button><small>CUSTOM ILLUSTRATION STYLE</small><h2>새 삽화 스타일 추가</h2><label>스타일 이름<input value={customName} onChange={e=>setCustomName(e.target.value)} placeholder="예: 수채화 콜라주"/></label><label>삽화 지침<textarea value={customRules} onChange={e=>setCustomRules(e.target.value)} placeholder="새 스타일의 얼굴, 색상, 재질, 구도와 금지 요소를 붙여 넣으세요."/></label><button className="save" onClick={addStyle} disabled={!customName.trim()||!customRules.trim()}>스타일 추가하고 선택</button></div></div>}
  </main>
}
