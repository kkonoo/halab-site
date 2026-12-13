/* ============================================================
   CARD NEWS 데이터 — 자동 생성 파일. 직접 수정하지 마세요.
   생성: lab-monitor/publish_to_site.py  (소스: wiki/cards/*.json|*.md)
   ============================================================ */
window.CARDNEWS = [
  {
    "date": "2026-12-13",
    "count": 32,
    "papers": [
      {
        "title": "Ancestry bias in variant effect predictors.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43167361/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43167361/",
        "doi": "https://doi.org/10.1038/s41588-026-02873-8",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Pathak AK",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "55개 missense VEP의 점수 분포를 14개 ancestry 그룹의 변이에서 비교함",
          "임상·인구 변이 데이터로 학습한 VEP와 그러지 않은 VEP를 대조함",
          "ancestry 대표성 차이와 예측 편향의 관계를 조사함"
        ],
        "concepts": [
          "cross-ancestry-transferability"
        ],
        "tldr": "55개 missense variant effect predictor를 14개 ancestry 그룹에서 평가해, 다수가 비유럽계에서 damaging 비율을 더 높게 예측하는 ancestry bias를 보임.",
        "question": "VEP의 출력이 ancestry에 따라 체계적으로 달라지는가?",
        "key_result": "일부 VEP는 과소대표 집단에서 damaging 비율을 뚜렷하게 높게 예측함. 임상·인구 변이에 노출되지 않고 개발된 VEP는 집단 간 병원성 부담이 더 일정했음. 편향은 변이 자원의 ancestry 대표성 차이와 일치했음.",
        "why_for_us": "변이 우선순위화와 fine-mapping 후 기능 주석에 VEP를 쓸 때 cross-ancestry 편향을 고려해야 함.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Genome-wide analyses identify 147 loci associated with obstructive sleep apnea.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43167359/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43167359/",
        "doi": "https://doi.org/10.1038/s41588-026-02881-8",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "García-Marín LM",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "5개국 European-ancestry 데이터로 OSA GWAS 메타분석 수행",
          "African-ancestry 메타분석을 별도로 수행(사례 46,834명, 대조 149,192명)",
          "공간 분해 유전자 enrichment 분석으로 관련 신경 회로를 탐색",
          "PRS로 임상 OSA, Fitbit 수면 특성, 증상 기반 OSA 위험과 코골이를 예측",
          "인과 관계를 추정하는 분석(MR 계열로 추정)을 수행"
        ],
        "concepts": [
          "cross-ancestry-transferability",
          "credible-set"
        ],
        "tldr": "European-ancestry OSA GWAS 메타분석(사례 232,292명, 대조 1,259,390명)에서 147개 locus를 찾음. SNP heritability는 16%였고, 시냅스 기능과 corticothalamic 회로가 관여함을 시사함.",
        "question": "OSA의 유전적 구성은 무엇이며 BMI와 공유되는 효과를 넘어서는 신경생물학적 경로가 있는가?",
        "key_result": "European-ancestry에서 147개 독립 locus와 SNP heritability 16%를 확인함. African-ancestry에서는 6개 locus를 찾음. enrichment는 GABA성·글루탐산성 신호와 세포골격 재구성에 나타남. ADHD, 우울증, 만성 통증, BMI, 조현병과 인과 가능성이 있는 관계가 추정됨.",
        "why_for_us": "대규모 GWAS, heritability, PRS의 다계통 이식성, 인과 추론을 함께 다루고, neuro 질환(MDD, SCZ)과의 유전적 연결도 포함함.",
        "limitations": "초록에 명시 없음. 인과 관계는 'putative'로 표현됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Collateral mutagenesis funnels varied DNA damage types into signature SBS5.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43161489/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43161489/",
        "doi": "https://doi.org/10.1038/s41586-026-11407-5",
        "journal": "Nature",
        "year": "2026",
        "author": "Spisak N",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "돌연변이가 손상 종류, 복제 오류, 수리 기전의 합산 결과라는 전제에서 출발함",
          "SBS5가 분열하지 않는 신경세포와 남녀 생식계열에서 모두 관찰된다는 점을 문제로 제시함"
        ],
        "concepts": [
          "aging-genetics",
          "cancer-evolution-single-cell",
          "de-novo-variants"
        ],
        "tldr": "여러 세포 유형과 생식계열에서 공통으로 나타나는 체세포 돌연변이 서명 SBS5가 서로 다른 DNA 손상 유형이 모여서 생기는 것이라는 논문. 초록이 중간에 끊겨 있어 세부 결과는 확인되지 않음.",
        "question": "세포 유형과 변이원 노출이 다른데도 SBS5가 왜 모든 조직에서 공통으로 나타나는가?",
        "key_result": "초록에 명시 없음. 제목상 서로 다른 DNA 손상이 부수적(collateral) 돌연변이 생성을 거쳐 SBS5로 모인다는 결론임.",
        "why_for_us": "노화와 암 진화 연구에서 돌연변이 서명을 해석할 때 SBS5의 기원이 배경 지식으로 필요함.",
        "limitations": "초록이 잘려 있어 방법과 데이터 규모를 알 수 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Transposable element co-option drives transcription factor neofunctionalization.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43160208/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43160208/",
        "doi": "https://doi.org/10.1016/j.cell.2026.11.011",
        "journal": "Cell",
        "year": "2026",
        "author": "Rosspopoff O",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "일부 KZFP에 있는 DUF3669 도메인의 기원을 L1 TE 조각으로 추적함",
          "도메인이 삼량체화, foci 형성, RNA 연관 특성을 만드는지 조사함",
          "인간 배아줄기세포에서 TE 유래 도메인이 게놈 결합과 계통 특이 활성에 미치는 영향을 분석함"
        ],
        "concepts": [
          "cis-regulatory-element-mapping",
          "chip-seq"
        ],
        "tldr": "KRAB zinc-finger protein(KZFP)의 DUF3669 도메인이 LINE-1(L1) 전이인자 조각의 co-option에서 유래했음을 보인 논문. 이 도메인이 KZFP의 기능을 새롭게 바꿈.",
        "question": "유전자 중복과 도메인 획득은 전사인자(TF)의 기능과 진화에 어떤 영향을 주는가?",
        "key_result": "DUF3669는 L1 조상 단백질처럼 KZFP 삼량체화와 foci 형성을 촉진하고 RNA 연관 특성을 부여함. 이 도메인은 hESC에서 TF의 게놈 recruitment와 계통 지정 활성에 영향을 줌.",
        "why_for_us": "HERV·TE와 후성유전 조절 아이디어에 TE 유래 TF 도메인이 조절망을 바꾸는 사례로 참고할 수 있음.",
        "limitations": "초록 기준으로 hESC 모델에 한정됨. 질환 연관성은 다루지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Rare variant analyses identify coronary artery disease susceptibility genes and suggest HEATR5A and IFIH1 as therapeutic targets.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43149782/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43149782/",
        "doi": "https://doi.org/10.1038/s41588-026-02840-3",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Helgadottir A",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "희귀 LoF 변이의 유전자 단위 burden test를 수행함",
          "개별 missense 변이의 CAD 연관을 검정함",
          "대규모 유럽계 사례-대조군 자료를 사용함"
        ],
        "concepts": [
          "autoinflammatory-interferonopathies"
        ],
        "tldr": "CAD 사례 최대 272,007명과 대조군 1,519,081명(유럽계)에서 희귀 LoF burden과 missense 변이를 분석해 새 감수성 유전자를 찾고 HEATR5A와 IFIH1을 치료 표적으로 제시함.",
        "question": "희귀 predicted LoF 변이와 missense 변이는 CAD의 어떤 유전자와 치료 표적을 드러내는가?",
        "key_result": "LoF burden test에서 새 CAD 연관 3개를 찾았고 그중 하나가 TTN임(OR=1.53, P=6.7×10 이하 지수는 초록 잘림). HEATR5A와 IFIH1이 치료 표적 후보로 제안됨.",
        "why_for_us": "희귀변이 burden 분석과 대규모 coding 변이 기반 표적 발굴의 사례로 유용함. IFIH1은 interferon 신호 관련 유전자라 자가면역·자가염증 연구와도 연결됨.",
        "limitations": "초록이 잘려 나머지 결과 수치를 확인할 수 없음. 비유럽계 일반화 가능성은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "MeCP2-dependent genome-lamina reorganization precedes long gene activation during mouse corticogenesis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43161456/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43161456/",
        "doi": "https://doi.org/10.1038/s41588-026-02817-2",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Rullens PMJ",
        "rating": 3,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "in utero electroporation과 scDam&T-seq를 결합해 genome-lamina 접촉과 전사체를 단일세포에서 동시 프로파일링함",
          "긴 유전자(≥100 kb)에서 lamina 분리와 전사 활성화의 시간 순서를 비교함",
          "MeCP2 결합과 교란 실험으로 MeCP2의 역할을 검증함"
        ],
        "concepts": [
          "3d-genome-organization",
          "chromatin-accessibility"
        ],
        "tldr": "scDam&T-seq로 마우스 피질 발생 중 핵막(lamina)-게놈 접촉과 전사체를 단일세포에서 함께 측정한 Nature Genetics 2026 논문. MeCP2가 긴 신경 유전자의 lamina 분리를 매개함.",
        "question": "피질 발생에서 핵 lamina와의 상호작용이 유전자 발현을 어떻게 조율하는가.",
        "key_result": "genome-lamina 재편이 긴 신경 유전자(≥100 kb)에 치우쳐 나타나고, 이 유전자는 자폐 스펙트럼 장애 등 신경발달장애와 연관됨. lamina 분리는 전사 활성화보다 먼저 일어나며, MeCP2가 분리 전에 lamina에서 이 유전자에 결합함. MeCP2를 교란하면 재배치와 신경발생이 손상됨.",
        "why_for_us": "ASD 연관 긴 유전자의 조절 기전을 3D 게놈과 단일세포 멀티오믹스 관점에서 보여 주어, 비코딩 변이와 조절 해석에 참고가 됨.",
        "limitations": "마우스 배아 피질 데이터이고 사람 조직 검증은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Limb cell-fate commissioning is guided by widespread coordinated genome detachment from the nuclear lamina.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43161455/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43161455/",
        "doi": "https://doi.org/10.1038/s41588-026-02818-1",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Chudzik K",
        "rating": 3,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "단일세포에서 lamina-associated domain과 전사를 동시에 추적하는 형질전환 마우스 플랫폼을 개발함",
          "초기 사지 전구세포에서 lamina 분리와 chromatin 개방, 전사인자 결합 부위를 비교함",
          "TAD 경계가 lamina 분리 확산을 막는지 분석함"
        ],
        "concepts": [
          "3d-genome-organization",
          "chromatin-accessibility",
          "cis-regulatory-element-mapping"
        ],
        "tldr": "사지 발생에서 수백 개 유전자 조절 도메인이 핵 lamina에서 동시에 분리되어 이후 세포 운명 유전자 활성화를 준비시킨다는 Nature Genetics 2026 논문.",
        "question": "핵 곳곳에 흩어진 많은 유전자의 발현 프로그램이 공간적으로 어떻게 조율되는가.",
        "key_result": "초기 사지 전구세포에서 수백 개 유전자 조절 도메인이 동시에 lamina를 벗어나며, 이는 핵심 전사인자 결합 부위의 chromatin 개방과 겹침. lamina 분리는 계통 특이적 유전자 활성화보다 먼저 일어나고, TAD 경계가 이웃 영역으로의 확산을 막음.",
        "why_for_us": "3D 게놈 구조와 chromatin 접근성, 발현을 단일세포 수준에서 통합하는 방법의 사례임.",
        "limitations": "마우스 사지 발생 모델에 한정되고, 질환과의 직접 연결은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Molecular architecture of excitatory synapses onto parvalbumin inhibitory interneurons.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43160212/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43160212/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.11.005",
        "journal": "Neuron",
        "year": "2026",
        "author": "Zeng M",
        "rating": 3,
        "emoji": "🧪",
        "domain": "단백체",
        "what_they_did": [
          "세포 유형 특이적 proximity labeling과 정량 단백체학을 결합함",
          "expansion microscopy와 전기생리학으로 구조와 기능을 검증함",
          "PV-IN과 pyramidal 뉴런의 흥분성 시냅스를 비교함"
        ],
        "concepts": [
          "brain-cell-type-vocabulary",
          "brain-cell-atlas"
        ],
        "tldr": "세포 유형 특이적 proximity labeling과 정량 단백체학으로 parvalbumin 억제 뉴런(PV-IN)에 닿는 흥분성 시냅스의 분자 구성을 pyramidal 뉴런과 비교한 Neuron 2026 논문.",
        "question": "소수 뉴런 아형에 닿는 시냅스는 분자 구성과 구조가 어떻게 다른가.",
        "key_result": "PV-IN 시냅스에서 고유 구성요소, 특정 family 구성원, 다른 단백질 isoform, 비전형적 수용체 분포를 확인함. 이 맞춤형 구성이 PV-IN 고유의 구조적·기능적 특성을 만들고 뇌 항상성에 필수적임.",
        "why_for_us": "뇌 세포 유형별 단백체 해상도를 얻는 전략이며, 신경질환 유전자를 세포 유형 맥락에서 해석하는 데 참고됨.",
        "limitations": "마우스 뇌 데이터이고 질환 연관 분석은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Distinct Gut Viral Alterations as Biomarkers for Colorectal Cancer Diagnosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43172368/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43172368/",
        "doi": "https://doi.org/10.1053/j.gastro.2026.11.021",
        "journal": "Gastroenterology",
        "year": "2026",
        "author": "Ding Y",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "CRC 11명과 건강 대조 10명의 분변을 VLP 농축 후 초심층 long-read 시퀀싱함",
          "viral genome 22,751개를 조립했고 그중 5,204개가 신규임",
          "phage-host 예측과 virulence 유전자 밀도를 비교함",
          "random forest로 biomarker를 선택하고 in-house 419명, 외부 554명 코호트에서 검증함"
        ],
        "concepts": [
          "compositional-data-analysis"
        ],
        "tldr": "VLP 농축 PacBio long-read 시퀀싱으로 장내 바이러스 게놈 22,751개를 조립하고, 19개 viral biomarker와 나이로 CRC 진단 분류기를 만듦.",
        "question": "장내 virome이 CRC에서 어떻게 달라지고, 비침습 진단 biomarker로 쓸 수 있는가?",
        "key_result": "19개 viral biomarker와 나이를 쓴 분류기의 AUC는 테스트 코호트에서 90.9%였고 4개 독립 검증 코호트에서 72.6~85.2%였음. CRC 유래 viral genome은 virulence 유전자 밀도가 더 높았음(P=.02).",
        "why_for_us": "CRC 도메인에서 metagenomics 기반 biomarker 개발과 virome 참조 자원 확장의 사례임.",
        "limitations": "long-read 발견 코호트가 21명으로 작음. 진단 성능은 외부 코호트에서 편차가 큼.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Body-brain communication across the microbiota-gut-brain axis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43155119/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43155119/",
        "doi": "https://doi.org/10.1038/s41583-026-01106-5",
        "journal": "Nature reviews. Neuroscience",
        "year": "2026",
        "author": "Venkatesh S",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "SCFA, 2차 담즙산, 방향족 아미노산 대사체, N-acylamide 등 미생물 대사체가 수용체를 활성화하는 경로를 정리함",
          "세균 세포외 소포의 전달 역할을 정리함",
          "시상하부·habenula·insula 회로를 통한 뇌-장 방향 조절을 정리함"
        ],
        "concepts": [
          "brain-body-immune-circuits",
          "circulating-factors-brain"
        ],
        "tldr": "장내 미생물-장-뇌 축을 대사·신경·내분비·면역 경로가 통합된 양방향 네트워크로 정리한 리뷰.",
        "question": "미생물 신호와 뇌 신호는 어떤 경로로 서로 소통하며 행동과 면역·대사 항상성에 영향을 주는가?",
        "key_result": "미생물 대사체가 장벽 투과성, 장 호르몬 분비, 감각 구심성 활동, HPA 축 반응성을 바꿔 신경발달·행동·불안·인지에 영향을 줌. 반대로 뇌에서 장으로 가는 자율신경·신경내분비·일주기 경로가 장 면역·대사와 미생물 군집 조성을 조절함.",
        "why_for_us": "미생물 대사체와 신경정신질환(MDD, ASD, AD, PD)을 연결하는 메타게노믹스·대사체학 해석의 배경으로 유용함.",
        "limitations": "리뷰이므로 새로운 데이터는 없음. 인간 인과성 근거 수준은 초록에 명시 없음.",
        "reuse": "",
        "next_step": "미생물 생합성 유전자, 숙주 수용체, 신경 회로를 규명하는 것이 향후 과제로 제시됨."
      },
      {
        "title": "Genetic determinants of Epstein-Barr virus persistence and multiple sclerosis converge in infected memory B cells.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43171443/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43171443/",
        "doi": "https://doi.org/10.1126/sciimmunol.aei0178",
        "journal": "Science immunology",
        "year": "2026",
        "author": "Yasumizu Y",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "EBV DNA positivity에 대한 cross-ancestry GWAS를 수행함",
          "초록이 잘려 있어 이후 분석 방법은 확인 불가"
        ],
        "concepts": [
          "b-cell-tolerance-autoreactivity"
        ],
        "tldr": "EBV DNA positivity의 cross-ancestry GWAS로 EBV 지속 감염의 유전 결정 요인과 MS 유전 요인이 감염된 memory B cell에서 수렴함을 보임.",
        "question": "숙주 유전이 EBV 활동과 다발성경화증(MS)을 어떻게 연결하는가?",
        "key_result": "초록이 잘려 있어 구체 수치는 확인 불가. 제목상 EBV 지속성과 MS의 유전 요인이 감염된 memory B cell에서 수렴함.",
        "why_for_us": "자가면역 도메인에서 B cell과 바이러스 감염의 유전학적 연결을 다루며, HLA·B cell 연구와 GWAS 해석에 참고가 됨.",
        "limitations": "초록이 불완전해 세부 평가 불가.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Plasma cell identity escape is associated with resistance to anti-BCMA T cell-redirecting therapy in multiple myeloma.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43155175/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43155175/",
        "doi": "https://doi.org/10.1038/s41588-026-02869-4",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Maura F",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "항BCMA CAR-T 또는 TCE를 받은 환자 102명의 골수종세포에서 전장 유전체 시퀀싱(WGS)을 수행함",
          "환자 16명을 대상으로 단일세포 RNA 시퀀싱을 수행함",
          "마우스 모델로 증식성·계통 이탈 상태로의 진화를 기능적으로 검증함"
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "cancer-immune-escape-hla"
        ],
        "tldr": "항BCMA CAR-T·TCE 치료에 대한 다발골수종의 일차 내성이 형질세포 정체성 소실('plasma cell identity escape')과 연관됨을 WGS와 scRNA-seq로 보인 연구.",
        "question": "항BCMA T 세포 재지향 치료에 대한 다발골수종의 일차 내성은 어떤 세포·분자 기전으로 생기는가?",
        "key_result": "치료 반응이 나쁜 환자는 TP53 변이 같은 높은 유전체 복잡성과 형질세포 정체성 조절 유전자의 변이를 보였음. CAR-T 비반응자의 골수종세포는 증식 신호가 높고 BCMA(TNFRSF17) 발현과 형질세포 프로그램이 낮았으며, 이는 CD8 T 세포의 활성화·exhaustion 증가와 상관됨.",
        "why_for_us": "세포 면역치료 내성, T 세포 exhaustion, 단일세포 기반 종양 진화를 함께 다루어 암 면역 주제와 직접 연결됨.",
        "limitations": "scRNA-seq가 16명으로 적음. 초록에 외부 코호트 검증은 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "CD8",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43154145/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43154145/",
        "doi": "https://doi.org/10.1016/j.immuni.2026.11.003",
        "journal": "Immunity",
        "year": "2026",
        "author": "Mangani D",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "time-resolved 단일세포 RNA 시퀀싱으로 흑색종 면역 지형을 종단적으로 분석함",
          "종양 침윤 면역세포의 abundance, 유전자 발현, 경로 활성 변화를 평가함"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "differential-abundance"
        ],
        "tldr": "시간 분해 단일세포 전사체로 흑색종 진행에 따라 변하는 종양 면역 환경을 추적한 연구.",
        "question": "종양 진행에 따라 TME의 면역세포 조성과 유전자 발현, 경로 활성은 어떻게 변하는가?",
        "key_result": "침윤 면역세포의 abundance, 발현, 경로 활성이 변한다는 점이 관찰됨. CD8 T 세포 관련 세부 결과는 초록이 잘려 있어 명시 없음.",
        "why_for_us": "T cell exhaustion과 TME의 시간적 동역학을 단일세포 수준으로 다루므로 랩의 암 면역 관심사와 직접 맞닿음.",
        "limitations": "초록이 잘려 구체적 결과와 모델 종류를 확인할 수 없음. 마우스 모델 여부도 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Dynamic optimization of extrachromosomal DNA copy number promotes tumor growth.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43167360/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43167360/",
        "doi": "https://doi.org/10.1038/s41588-026-02879-2",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Gnanasekar A",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "단일세포 multiomics 시퀀싱과 현미경으로 copy number와 발현 프로그램을 연결함",
          "live-cell lineage tracking으로 copy number 이질성이 생기는 속도와 분열 시점을 측정함",
          "CHK1 억제 약물 압력 하의 선택을 관찰함",
          "in vivo에서 종양 형성능을 비교함"
        ],
        "concepts": [
          "cancer-evolution-single-cell"
        ],
        "tldr": "단일세포 multiomics와 live-cell 추적으로 ecDNA copy number 이질성이 유전자 발현 프로그램으로 전달되며, 중간 copy number가 증식 적합도를 최대화함을 보임.",
        "question": "ecDNA copy number 이질성은 어떻게 기능적 이질성이 되고 종양 성장에 영향을 주는가?",
        "key_result": "ecDNA copy number 이질성은 몇 번의 세포 분열 안에 생김. 기저 상태에서는 중간 copy number가 증식 적합도를 최대화했고 CHK1 억제에서는 낮은 copy number 세포가 선택됨. 새 최적 copy number로의 이동은 in vivo 종양 형성능을 높였음.",
        "why_for_us": "cancer evolution과 single-cell multiomics 해석의 참고 사례임.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A tumor-to-brainstem circuit drives sympathetic outflow and myelopoiesis in",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43165659/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43165659/",
        "doi": "https://doi.org/10.1126/science.aed1271",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Yang X",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "다중 시냅스 추적(multisynaptic tracing)과 전뇌·전신 투명화(clearing)를 결합함",
          "BRCA1-associated protein 1(BAP1)과 관련된 종양에서 뇌로 이어지는 순행성(anterograde) 회로를 기술함"
        ],
        "concepts": [
          "brain-body-immune-circuits"
        ],
        "tldr": "종양이 뇌간 회로를 통해 교감신경 출력을 높이고 골수성 조혈(myelopoiesis)을 촉진한다는 Science 논문. 종양이 전신 자율신경 항상성을 바꾸는 경로를 보임.",
        "question": "종양은 어떤 신경 회로를 거쳐 자율신경·내분비 항상성을 깨뜨리고 전신 면역(골수성 세포 생성)에 영향을 주는가?",
        "key_result": "종양에서 뇌간으로 가는 회로가 교감신경 출력과 myelopoiesis를 유도함. 세부 수치는 초록이 잘려 있어 확인되지 않음.",
        "why_for_us": "종양미세환경과 전신 면역(골수 유래 세포)이 신경 회로로 조절된다는 점에서 cancer immunology와 brain-body 면역 회로 주제에 연결됨.",
        "limitations": "초록이 중간에 끊겨 있어 종양 종류, 모델, 인간 데이터 검증 여부가 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Paralogue screens reveal RNF19A-RNF19B as redundant suppressors of tumour immunity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43161483/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43161483/",
        "doi": "https://doi.org/10.1038/s41586-026-11404-8",
        "journal": "Nature",
        "year": "2026",
        "author": "Jiang A",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "paralogue 쌍을 대상으로 CRISPR screen을 수행함",
          "단일 유전자 제거로는 표현형이 나타나지 않는 문제를 해결하려 함"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "cancer-immune-escape-hla",
          "crispr-enhancer-mapping"
        ],
        "tldr": "paralogue를 함께 제거하는 CRISPR screen으로 RNF19A와 RNF19B가 서로 중복되어 종양 면역을 억제함을 밝힌 논문. 초록이 잘려 있음.",
        "question": "유전적 중복성 때문에 가려진 종양 면역 조절 유전자를 paralogue 동시 교란으로 찾을 수 있는가?",
        "key_result": "RNF19A-RNF19B가 중복된 종양 면역 억제자로 식별됨.",
        "why_for_us": "종양 면역 치료 표적 발굴과 면역 회피 기전 연구의 참고 자료임.",
        "limitations": "초록이 잘려 있어 모델과 효과 크기를 알 수 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Phosphatidylethanolamine lipids secreted by CD8",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43161482/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43161482/",
        "doi": "https://doi.org/10.1038/s41586-026-11400-y",
        "journal": "Nature",
        "year": "2026",
        "author": "Cheng Z",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "T 세포 면역 연구가 단백질 인자에 치우쳐 있다는 점을 문제로 제시함"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "antibody-fc-effector-functions"
        ],
        "tldr": "CD8 T 세포가 분비하는 phosphatidylethanolamine 지질이 단백질 인자 외의 면역 매개체로 작용함을 다룬 논문. 초록이 잘려 있어 세부 내용은 확인되지 않음.",
        "question": "perforin이나 granzyme 같은 단백질 외에 CD8 T 세포가 분비하는 지질이 면역 기능을 매개하는가?",
        "key_result": "초록에 명시 없음. 제목상 CD8 T 세포가 분비하는 PE 지질이 효과를 매개함.",
        "why_for_us": "T 세포 기능과 지질 대사를 함께 보는 면역치료 연구의 참고 자료임.",
        "limitations": "초록이 잘려 있어 암 모델 여부와 기전을 알 수 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Lipid kinase PI5P4Kγ suppresses dendritic cell-driven anti-tumour immunity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43161471/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43161471/",
        "doi": "https://doi.org/10.1038/s41586-026-11130-1",
        "journal": "Nature",
        "year": "2026",
        "author": "Dixon KO",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "DC 특이적으로 Pip4k2c를 결손시킨 마우스를 제작함",
          "PI5P4Kγ만 선택적으로 분해하는 저분자 degrader를 개발함",
          "종양 내 DC 빈도와 CD4·CD8 effector T 세포 기능을 평가함"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "antigen-processing-presentation"
        ],
        "tldr": "지질 키나아제 PI5P4Kγ(Pip4k2c)가 수지상세포(DC)의 항종양 면역을 억제함을 보인 Nature 2026 논문. 선택적 degrader로 종양 성장도 지연시킴.",
        "question": "phosphoinositide 신호 중 PI5P4Kγ는 종양 면역에서 어떤 역할을 하는가.",
        "key_result": "DC에서 Pip4k2c를 결손시키면 종양 부담이 유의하게 줄고, 종양 내 DC 빈도와 기능적 CD4·CD8 effector T 세포가 늘어남. degrader 처리만으로도 종양 성장이 지연되고 항종양 면역이 강화됨.",
        "why_for_us": "종양 미세환경에서 DC가 T 세포 반응을 조절하는 경로를 보여 주어 cancer immunology 관점의 표적 후보가 됨.",
        "limitations": "마우스 모델 결과이고 사람 종양에서의 검증은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Sacituzumab Tirumotecan in Untreated Advanced Triple-Negative Breast Cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43158512/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43158512/",
        "doi": "https://doi.org/10.1056/NEJMoa2611997",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Fan L",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "중국 71개 기관에서 537명(ADC 267명, 화학요법 270명)을 1:1로 무작위 배정함",
          "1차 평가변수는 BICR 평가 PFS와 OS이며 첫 중간분석을 보고함"
        ],
        "concepts": [],
        "tldr": "미치료 진행성 TNBC에서 TROP2 표적 ADC인 sacituzumab tirumotecan이 항암화학요법보다 PFS를 늘린 phase 3 시험.",
        "question": "TROP2 표적 ADC가 미치료 진행성 삼중음성유방암(TNBC)의 1차 치료로 화학요법보다 나은가?",
        "key_result": "중앙 추적 13.2개월에서 중앙 PFS가 12.1개월 대 6.0개월(HR 0.41, 95% CI 0.32~0.52, P<0.001)이었음. 3등급 이상 이상반응은 53.6% 대 56.3%였고, OS는 아직 미성숙함.",
        "why_for_us": "BRCA 및 TROP2 관련 프로젝트에서 TROP2 ADC의 임상 근거로 인용할 수 있음.",
        "limitations": "OS 데이터가 미성숙한 중간분석임. 대상이 사실상 PD-L1 CPS 10 미만 환자(99.8%)이고 중국 내 시험임. 오픈라벨 설계임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Trastuzumab Deruxtecan for Active Brain Metastases in HER2-Low Metastatic Breast Cancer: A Multicenter Phase II Trial.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43158273/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43158273/",
        "doi": "https://doi.org/10.1200/JCO-26-01863",
        "journal": "Journal of clinical oncology : official journal of the American Society of Clinical Oncology",
        "year": "2026",
        "author": "Marhold M",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "활동성 뇌전이를 가진 HER2-low 유방암 28명(luminal 19명, TNBC 9명)에게 T-DXd 5.4 mg/kg을 3주마다 투여함",
          "RANO-BM 기준 두개내 ORR을 1차 평가변수로 삼음(기준값 29.6% 이상)"
        ],
        "concepts": [],
        "tldr": "HER2-low 유방암의 활동성 뇌전이에서 trastuzumab deruxtecan(T-DXd)의 두개내 반응을 본 단일군 phase II(TUXEDO-4).",
        "question": "T-DXd는 HER2-low 유방암 뇌전이 환자에서 의미 있는 두개내 활성을 보이는가?",
        "key_result": "두개내 반응이 11/28명(39.3%)에서 나타나 1차 평가변수를 충족함. luminal 42.1%, TNBC 33.3%였고, TNBC 반응자 3명 중 2명은 이전에 sacituzumab govitecan을 받았음.",
        "why_for_us": "유방암 뇌전이 프로젝트에서 치료 맥락과 ADC 반응 근거로 참고할 수 있음.",
        "limitations": "n=28의 단일군 시험이고 추적이 짧음(중앙 10.8개월). TNBC는 9명뿐임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Neuronal STRIP1 links stress to tumor immune evasion via meningeal lymphatics.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43148564/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43148564/",
        "doi": "https://doi.org/10.1016/j.cell.2026.11.018",
        "journal": "Cell",
        "year": "2026",
        "author": "Cao Z",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "마우스에서 locus coeruleus noradrenergic 신경세포 → β2-adrenergic receptor → TMED10 매개 비전통적 분비 경로로 피질 glutamatergic 신경세포가 STRIP1을 분비함을 규명함",
          "meningeal lymphatic vessels가 STRIP1을 순환계와 종양 미세환경으로 운반함을 보임",
          "STRIP1이 종양세포의 CD44-TM4SF1 복합체에 결합해 SRC-STAT3 신호와 PD-L1 발현을 활성화함을 확인함",
          "이 축을 차단하고 PD-1 차단과 병용해 저항성 종양을 제거하는 효과를 평가함",
          "환자 혈청 STRIP1과 예후·재발의 관계를 분석함"
        ],
        "concepts": [
          "brain-body-immune-circuits",
          "cancer-immune-escape-hla",
          "cancer-immunity-cycle",
          "cytokine-signaling-networks"
        ],
        "tldr": "스트레스가 뇌의 noradrenergic 신경세포를 활성화해 STRIP1을 분비시키고, 이것이 meningeal lymphatics를 거쳐 종양의 PD-L1을 올려 면역 회피를 일으킨다는 마우스·환자 연구.",
        "question": "만성 스트레스는 어떤 뇌-신체 경로로 종양의 면역 회피를 촉진하는가?",
        "key_result": "이 축을 차단하면 스트레스로 빨라진 종양 성장이 멈추고 PD-1 차단과 시너지를 보임. 환자에서 혈청 STRIP1이 높으면 생존이 나쁘고 재발을 따라 변하며, 뇌척수액 대 혈청 농도비가 종 사이에서 10:1 넘게 유지됨.",
        "why_for_us": "뇌-신체 면역 회로와 PD-L1 매개 종양 면역 회피를 다루므로 cancer immunology 및 brain-body 축 관심과 맞닿음. 다만 유전체·오믹스 방법론 논문은 아님.",
        "limitations": "초록에 명시 없음(주로 마우스 모델이며 환자 코호트 규모는 초록에 없음).",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multi-ancestry phenotypic and genetic analyses demonstrate a pervasive role of physical activity in mental health.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43155137/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43155137/",
        "doi": "https://doi.org/10.1038/s41380-026-03942-4",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Galimberti M",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "다중 ancestry 표현형 분석을 수행함",
          "유럽계 자료로 정신질환 중심 PheWAS, 전체·국소 유전 상관, PRS를 분석함",
          "multi-trait colocalization을 수행함",
          "양방향 Mendelian Randomization으로 인과성을 검정함",
          "MVP와 UK Biobank 자기보고 여가 PA GWAS 메타분석 요약통계를 사용함"
        ],
        "concepts": [
          "colocalization",
          "aging-genetics"
        ],
        "tldr": "여가 신체활동(PA) GWAS 메타분석(N=511,310)을 이용해 PA와 여러 정신질환의 관계를 표현형과 유전 수준에서 분석함. 대부분의 정신질환에서 보호 효과가 관찰됨.",
        "question": "신체활동은 여러 정신질환의 위험과 표현형적·유전적으로 어떻게 연결되며, 인과 방향은 어떠한가?",
        "key_result": "거의 모든 경우에 PA는 정신질환 형질과 음의 연관을 보였음. 대상은 ADHD, 불안, MDD, PTSD, 대마·아편계 사용장애, 흡연 형질이었음. 18개 locus에서 PA와 정신질환 형질이 colocalize했고, 가장 높은 posterior probability는 PA와 MDD가 공유한 PDIA6 rs1734338이었음.",
        "why_for_us": "MDD를 포함한 정신질환에 대해 유전 상관, PRS, MR, colocalization을 한 번에 엮은 분석 틀이어서 랩의 통계유전학 워크플로 참고 사례로 적합함.",
        "limitations": "유전 분석은 유럽계에 한정됨. PA는 자기보고 여가 활동이라 측정 오차 가능성이 있음. 세부 MR 결과와 pleiotropy 처리는 초록에 명시 없음.",
        "reuse": "multi-trait colocalization과 local genetic correlation을 결합한 설계를 다른 질환 쌍 분석에 재사용할 수 있음. 구체적 코드·데이터 공개 여부는 초록에 명시 없음.",
        "next_step": ""
      },
      {
        "title": "Comparative transcriptomics reveal molecular convergence and divergence in parkinsonian disorders.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42052893/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42052893/",
        "doi": "https://doi.org/10.1093/brain/awag153",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Geithus S",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "사후 전전두엽 977건 분석: PD 448, DLB 80, MSA 35, PSP 42, CBD 17, AD 72, 대조군 283",
          "나이, 성별, RIN, 뇌은행, 세포 조성을 공변량으로 보정하고 질환별 DEG와 경로를 비교함",
          "질환 간 유사도 클러스터링을 수행하고 웹 리소스 parkdb.decode-pd.org를 공개함"
        ],
        "concepts": [
          "cell-type-deconvolution",
          "count-based-deg",
          "alpha-synuclein-proteostasis",
          "brain-region-map"
        ],
        "tldr": "파킨슨증 5종과 AD, 대조군의 사후 전전두엽 bulk RNA-seq 977건을 비교한 대규모 연구. 질환 간 공통·고유 발현 패턴과 웹 리소스(ParkDB)를 제공함.",
        "question": "파킨슨증 질환들은 전사체 수준에서 어떤 분자 과정을 공유하고, 어디서 갈라지는가?",
        "key_result": "모든 질환에서 뉴런 전사체가 감소하고 glia 신호가 증가함. 단백질 항상성, 미토콘드리아 에너지 대사, RNA 처리, DNA 복구 경로가 파킨슨증 전반에서 하향됨. Lewy body 질환과 tauopathy가 별개 클러스터를 이루고 MSA는 중간에 위치함.",
        "why_for_us": "PD·AD 뇌 bulk 전사체의 대규모 비교 자료이며, 세포 조성 보정 방식과 질환 간 비교 설계를 참고할 수 있음.",
        "limitations": "bulk 전사체이고 전전두엽 한 영역만 다룸. 희소 질환(CBD, MSA)은 표본이 작음. 인과 해석은 초록에 명시 없음.",
        "reuse": "ParkDB 웹 리소스로 유전자·경로별 질환 간 DEG를 조회할 수 있음.",
        "next_step": ""
      },
      {
        "title": "Maternal infection and inflammation are not associated with childhood autistic traits in a large population-based cohort study.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43173216/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43173216/",
        "doi": "https://doi.org/10.1038/s41380-026-03985-7",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Gigase FAJ",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "산모 혈청 cytokine, CRP, 자가보고 발열, 산모 CRP polygenic score, 제대혈 CRP methylation profile score를 노출로 사용함",
          "Social Responsiveness Scale을 평균 6세와 13세에 측정함",
          "선형 혼합모형으로 공변량을 보정해 연관을 추정함",
          "아동 자폐 polygenic score와 노출의 상호작용항을 검정함"
        ],
        "concepts": [
          "differential-methylation"
        ],
        "tldr": "Generation R 코호트(5075 mother-child dyad)에서 산모 염증·감염 노출과 아동 자폐 특성 사이에 의미 있는 크기의 연관이 없었음.",
        "question": "임신 중 산모의 염증·감염 노출이 아동의 자폐 특성과 연관되는가, 그리고 아동의 자폐 polygenic score가 이 연관을 조절하는가?",
        "key_result": "연속형 점수와 임상 기준 초과 여부 모두에서 의미 있는 크기의 연관이 없었음. 유전자-환경 상호작용에서도 추가 위험의 근거가 없었음.",
        "why_for_us": "ASD 연구에서 PRS, methylation score, 혈청 단백질 노출을 한 모형에 통합하는 설계의 참고 사례임. 음성 결과도 maternal immune activation 가설을 평가하는 근거가 됨.",
        "limitations": "일반 인구의 subclinical 수준 면역 변동만 다룸. 중증 면역 활성화가 있는 임상 집단의 연관은 배제하지 못함.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Age-dependent cGAS-STING activation impairs microglial amyloid clearance.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43161474/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43161474/",
        "doi": "https://doi.org/10.1038/s41586-026-11362-1",
        "journal": "Nature",
        "year": "2026",
        "author": "Lee S",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "노화와 아밀로이드-β 병리 전 과정에 걸쳐 마우스 해마의 유전자 발현과 chromatin accessibility를 프로파일링함",
          "고령 마우스에 STING 약물 억제제를 투여해 공간 기억, 플라크 부담, 미세아교세포 상태를 평가함",
          "MEF2 활성과 인핸서 점유(occupancy)를 확인함",
          "알츠하이머병 환자 해마 미세아교세포를 분석하고 MEF2C 결핍 인간 iPSC 유래 미세아교세포에서 탐식을 검증함"
        ],
        "concepts": [
          "cgas-sting-regulation",
          "aging-genetics",
          "chromatin-accessibility",
          "brain-cell-type-vocabulary",
          "autoinflammatory-interferonopathies"
        ],
        "tldr": "노화와 아밀로이드 병리가 진행되면서 해마 미세아교세포에서 cGAS-STING 경로가 점점 더 활성화됨. 이 활성화가 MEF2 활성을 낮춰 아밀로이드-β 탐식을 떨어뜨림. STING을 억제하면 탐식 프로그램이 회복됨.",
        "question": "노화는 어떤 기전으로 미세아교세포의 아밀로이드-β 제거 능력을 떨어뜨려 알츠하이머병 진행을 촉진하는가?",
        "key_result": "노화에 따라 cGAS-STING와 interferon 반응성 미세아교세포 상태가 진행적으로 가속 활성화됨. 고령 마우스에서 STING 억제는 공간 기억을 개선하고 아밀로이드-β 플라크를 줄였으며 미세아교세포를 탐식 프로그램으로 이동시킴. cGAS-STING 활성화는 탐식 관련 유전자 인핸서에서 MEF2 활성과 점유를 낮췄고, 억제하면 회복됨. 환자 미세아교세포에서도 IRF3 활성은 높고 MEF2C 활성과 핵 내 가용성은 낮았음. MEF2C가 없는 iPSC 미세아교세포에서는 STING 억제가 탐식을 보존하지 못함.",
        "why_for_us": "AD, aging, cGAS-STING, 크로마틴 접근성 프로파일링이 모두 겹치는 논문. 노화 신경면역과 인핸서 조절 분석의 참고 사례가 됨.",
        "limitations": "초록에 명시 없음. 주요 근거는 마우스와 iPSC 모델이며 인간 데이터는 해마 미세아교세포 분석에 한정됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Machine learning model based on plasma proteomics for the identification of Parkinson's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42015416/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42015416/",
        "doi": "https://doi.org/10.1093/brain/awag140",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Adewale B",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "698명 혈장을 Olink Explore 3072로 측정함: PD 149, 건강 대조 230, 기타 신경질환 319",
          "Training 560, Test 138으로 나누어 차등 단백질 분석과 경로 분석 후 Boruta로 특징을 선택함",
          "11개 단백질로 stacking ensemble을 학습하고 SHAP과 네트워크 분석으로 해석함"
        ],
        "concepts": [
          "affinity-proteomics",
          "alpha-synuclein-proteostasis"
        ],
        "tldr": "Olink Explore 3072 혈장 단백질체와 머신러닝으로 PD를 진단하는 11개 단백질 패널을 만들고 외부 코호트에서 검증함.",
        "question": "혈장 단백질 패널로 PD를 대조군과 다른 신경질환에서 구분할 수 있는가?",
        "key_result": "AUC는 Test Set 0.939, UK Biobank 0.789(n=43,969), PDBP 0.909, PPMI 0.816임. 염증 매개체, ErbB, T cell receptor 신호, 지질 대사 경로가 관련됨.",
        "why_for_us": "affinity 기반 단백질체와 ML 바이오마커 설계 및 다중 외부 검증 구조의 사례임.",
        "limitations": "UK Biobank 등 외부 코호트에서 AUC가 낮아짐. 대사·약물 교란 처리는 초록에 명시 없음.",
        "reuse": "11개 단백질 패널(APOH, ARG1, CCN1, CXCL1, CXCL8, DDC, GRAP2, IL1RAP, OSM, PRL, SPRY2)을 다른 코호트에서 검증하는 데 쓸 수 있음.",
        "next_step": ""
      },
      {
        "title": "FGF induces reversible oligodendrocyte disease states and myelin damage.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43161485/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43161485/",
        "doi": "https://doi.org/10.1038/s41586-026-11415-5",
        "journal": "Nature",
        "year": "2026",
        "author": "Weigel MK",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "oligodendrocyte 기능 이상이 다발성 경화증과 Alzheimer병 같은 신경염증·퇴행성 질환과 연결된다는 배경을 제시함"
        ],
        "concepts": [
          "brain-cell-type-vocabulary",
          "cytokine-signaling-networks"
        ],
        "tldr": "FGF 신호가 oligodendrocyte를 되돌릴 수 있는 질환 유사 상태로 바꾸고 myelin을 손상시킨다는 논문. 초록이 잘려 있어 세부 내용은 확인되지 않음.",
        "question": "FGF가 oligodendrocyte의 상태와 myelin 건강을 어떻게 바꾸는가?",
        "key_result": "초록에 명시 없음. 제목상 FGF 유도 상태는 가역적이며 myelin 손상을 동반함.",
        "why_for_us": "AD 등 신경 질환에서 glia 세포 상태를 다루는 연구의 참고 자료임.",
        "limitations": "초록이 잘려 있어 사용한 omics 방법이나 규모를 알 수 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Mapping peripheral inflammation to brain structure and function in depression: a systematic review of MRI evidence.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43155136/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43155136/",
        "doi": "https://doi.org/10.1038/s41380-026-03981-x",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Li T",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "PRISMA 지침과 PROSPERO 사전등록 프로토콜을 따름",
          "PubMed, EMBASE, Web of Science에서 1,911건을 검색해 40편을 포함함",
          "방법론 이질성 때문에 정성적으로 종합함"
        ],
        "concepts": [
          "brain-body-immune-circuits",
          "cytokine-signaling-networks"
        ],
        "tldr": "우울증에서 말초 염증 지표(CRP, IL-6, TNF-α, IL-1β)와 MRI 뇌 측정치의 연관을 다룬 40편의 체계적 문헌고찰.",
        "question": "우울증의 말초 저강도 염증은 뇌 구조와 기능의 어떤 변화와 연결되는가?",
        "key_result": "염증이 높을수록 뇌량·변연계 백질 무결성이 낮았고, 전전두엽·해마 회백질 부피와 두께가 낮았음. 피질-선조체-변연계 보상회로와 default mode-ventral attention 네트워크 간 기능적 연결성도 감소함.",
        "why_for_us": "MDD 염증 표현형을 뇌 영상 수준으로 연결하는 배경 지식으로, 염증 기반 환자 층화나 MDD 면역 유전 분석의 해석에 참고할 수 있음.",
        "limitations": "메타분석이 아닌 정성적 종합임. 염증 지표별 기전은 추측 수준이라고 저자도 밝힘.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "LSD1 splicing is regulated by the long non-coding RNA MALAT1 and orchestrates stress resilience in mammals.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41965120/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41965120/",
        "doi": "https://doi.org/10.1093/brain/awag125",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Paplekaj A",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "만성 사회적 패배 스트레스(CSDS) 마우스의 해마에서 LSD1 E8a splicing을 비교함",
          "스트레스 후 RNA-seq를 수행하고 공개된 LSD1 knockdown, ChIP-seq, 스트레스 데이터와 비교함",
          "자살 사망자 해마 시료로 번역적 타당성을 확인함"
        ],
        "concepts": [
          "alternative-splicing",
          "chip-seq",
          "brain-isoform-diversity"
        ],
        "tldr": "스트레스 회복탄력성이 MALAT1-nSR100 경로로 조절되는 LSD1 microexon E8a splicing에 달려 있음을 마우스와 자살 사망자 해마에서 보임.",
        "question": "LSD1 isoform splicing이 만성 스트레스에서 resilience와 susceptibility를 가르는가?",
        "key_result": "resilient 마우스만 반복 스트레스 후에도 E8a skipping을 재현해 활성형 ubLSD1을 올림. susceptible 마우스에서는 MALAT1이 낮고 nSR100 조절이 깨짐. 595개 DEG 중 86개(약 15%)가 LSD1 knockdown과 겹치고 25개는 직접 ChIP-seq 표적임. 자살 사망자 해마에서도 ubLSD1과 MALAT1이 감소함.",
        "why_for_us": "우울·스트레스 관련 alternative splicing 사례이며 ChIP-seq와 RNA-seq를 통합한 분석 구조를 참고할 수 있음.",
        "limitations": "마우스 중심이며 사람 표본 수는 초록에 명시 없음. ESR1의 인과 역할은 확인되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "HDAC6 regulates BACE1 stability and NLRP3 inflammasome activation in Alzheimer's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41789727/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41789727/",
        "doi": "https://doi.org/10.1093/brain/awag089",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Lee J",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "HDAC6가 BACE1 C-말단 K501을 직접 탈아세틸화하는지 확인함",
          "소교세포에서 HDAC6의 NLRP3 활성화와 IL-1β 생성을 촉매 도메인 의존성으로 분석함",
          "5xFAD 마우스에서 HDAC6를 결손시키고 전사체 프로파일링을 수행함"
        ],
        "concepts": [],
        "tldr": "HDAC6가 BACE1 K501 탈아세틸화로 안정성을 높여 Aβ 생성을 늘리고, 소교세포 NLRP3 inflammasome도 활성화함을 보임.",
        "question": "AD에서 상향되는 HDAC6는 Aβ 생성과 신경염증에 어떻게 관여하는가?",
        "key_result": "HDAC6 결손 5xFAD 마우스에서 BACE1 축적, Aβ 침착, ASC speck, IL-1β가 줄고 인지 기능이 개선됨. 질병 연관 소교세포와 신경독성 astrocyte 신호가 감소하고 synapse 경로가 증가함.",
        "why_for_us": "AD 병태생리의 기전 연구로 Aβ와 NLRP3 염증 축의 표적 후보를 제시함.",
        "limitations": "마우스 모델 기반이며 사람 데이터는 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "sTREM2 enhances CD4",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43166713/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43166713/",
        "doi": "https://doi.org/10.1016/j.jhep.2026.11.035",
        "journal": "Journal of hepatology",
        "year": "2026",
        "author": "Zhou A",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "소아·성인 간이식 환자의 혈장 sTREM2를 측정",
          "scRNA-seq와 마우스 간이식·IRI 모델로 세포 기원을 조사",
          "affinity purification-mass spectrometry로 결합 단백질로 RalA를 확인",
          "RalA haploinsufficient T cell 입양 전달과 항TREM2 항체 4D9로 기능을 검증"
        ],
        "concepts": [
          "allorecognition-pathways"
        ],
        "tldr": "간이식 후 T cell-mediated rejection(TCMR)에서 혈장 sTREM2가 상승함. macrophage 유래 sTREM2가 T cell의 RalA에 결합해 ERK-MAPK 신호를 증폭하고 거부반응을 악화시킴.",
        "question": "sTREM2는 TCMR의 지표인가, 그리고 T cell 활성화를 직접 조절하는가?",
        "key_result": "sTREM2는 조직 검증된 TCMR에서 선택적으로 상승했고 조직학적 중증도와 상관됨. IRI에서는 일시적으로만 상승함. 4D9 항체는 sTREM2 생성, T cell 활성화, 이식편 손상을 줄임.",
        "why_for_us": "이식 면역과 T cell 활성화를 다루며, 이식 중성구·B cell 프로젝트와 allorecognition 맥락에서 참고할 수 있음.",
        "limitations": "초록에 명시 없음. sTREM2의 세포 기원은 macrophage로 'implicated'된 수준임.",
        "reuse": "",
        "next_step": "다중 마커 거부반응 감시의 보조 지표로서 sTREM2 평가를 제안함."
      },
      {
        "title": "Ordered Pyrin inflammasome assembly is licensed by regulated condensation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43161473/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43161473/",
        "doi": "https://doi.org/10.1038/s41586-026-11408-4",
        "journal": "Nature",
        "year": "2026",
        "author": "Liu L",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "Pyrin inflammasome 조립 과정에서 condensate 형성이 개시 단계인지 확인함",
          "조립이 순서대로 진행되도록 condensate 형성을 조절하는 기전을 규명함"
        ],
        "concepts": [
          "autoinflammatory-disease-genetics",
          "autoinflammatory-interferonopathies"
        ],
        "tldr": "Pyrin inflammasome 활성화가 조절된 응축체(condensate) 형성으로 시작됨을 보인 Nature 2026 논문. Pyrin은 흑사병 방어와 가족성 지중해열(FAMF) 발병에 연결됨.",
        "question": "다가(multivalent)이고 동적인 단백질 집합체가 어떻게 특정한 세포 반응을 만들어 내는가. 이 논문은 Pyrin inflammasome에서 이를 다룸.",
        "key_result": "Pyrin inflammasome 활성화는 조절된 condensate 형성으로 개시되고, 이 단계가 질서 있는 조립을 허용(license)함. 구체적 수치는 초록에 명시 없음.",
        "why_for_us": "Pyrin은 autoinflammatory 질환 유전학(FMF)의 핵심 유전자임. 변이 해석과 inflammasome 기전을 연결하는 배경 지식이 됨.",
        "limitations": "초록이 잘려 있어 모델 시스템과 변이 효과의 세부 내용은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-12-06",
    "count": 26,
    "papers": [
      {
        "title": "A T2T-CHM13 recombination map and globally diverse haplotype reference panel improve phasing and imputation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43132868/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43132868/",
        "doi": "https://doi.org/10.1038/s41588-026-02860-z",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Lalli JL",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "1000 Genomes Project 3,202명으로 T2T-CHM13 재조합 지도와 phased haplotype panel을 구축함",
          "long-read 기반 assembly를 ground truth로 삼아 GRCh38 1KGP panel과 비교함",
          "Simons Genome Diversity Project 샘플을 downsample해 SNP imputation 정확도를 평가함"
        ],
        "concepts": [
          "cross-ancestry-transferability"
        ],
        "tldr": "T2T-CHM13 기준의 재조합 지도와 1KGP 3,202명 phased haplotype panel을 만들고, GRCh38 panel보다 phasing과 imputation이 좋아짐을 보인 논문.",
        "question": "T2T-CHM13 reference로 만든 haplotype panel이 GRCh38 기반 panel보다 phasing과 imputation 정확도를 높이는가?",
        "key_result": "T2T-CHM13에 정렬하면 genotyping error가 38%, phasing switch error가 16% 줄었음. 개선은 X 염색체와 질환 관련 CNV 인접 locus에서 가장 컸음. SGDP imputation 정확도는 GRCh38 panel보다 6.3% 높았음.",
        "why_for_us": "T2T 기반 reference panel과 CNV·SV imputation을 다루는 랩 아이디어(ref_panels_using_T2T)에 직접 연결됨. GWAS 전처리 단계의 phasing과 imputation 품질에도 관련됨.",
        "limitations": "",
        "reuse": "공개된 T2T-CHM13 재조합 지도와 phased panel을 imputation reference로 쓸 수 있을 것으로 보이나, 배포 방식은 초록에 명시 없음.",
        "next_step": ""
      },
      {
        "title": "Pedigree T2T genomes reveal stability and epigenetic plasticity of human centromeres.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43139034/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43139034/",
        "doi": "https://doi.org/10.1016/j.cell.2026.11.010",
        "journal": "Cell",
        "year": "2026",
        "author": "Dong S",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "3세대 가계의 완전 phasing된 T2T 이배체 조립을 생성함",
          "PBMC, iPSC, 분화 세포에서 long-read 후성유전체를 프로파일링함",
          "대립유전자별 센트로미어 지도를 작성함"
        ],
        "concepts": [
          "de-novo-variants",
          "chromatin-accessibility",
          "bisulfite-sequencing"
        ],
        "tldr": "3세대 가계의 T2T 이배체 조립과 장독 후성유전체로 인간 센트로미어의 위치 안정성과 후성유전적 가소성을 보임.",
        "question": "센트로미어는 유전, 재프로그래밍, 분화 과정에서 구조와 후성유전 상태가 어떻게 유지되거나 바뀌는가?",
        "key_result": "CDR 위치는 안정적이지만 후성유전적으로 크게 재편됨. 재프로그래밍은 CDR 저메틸화를 크게 약화시키고, 분화는 메틸화 구조를 접근성, 뉴클레오솜 구조, CENP-A 점유와 함께 복원함. iPSC의 de novo 변이는 센트로미어 위성 DNA에 풍부하고 기능적 핵심부에는 적음.",
        "why_for_us": "T2T 기반 반복서열 연구와 long-read 메틸화 분석에 직접 연결됨. 반복 영역의 대립유전자 해상도 후성유전체 분석 사례임.",
        "limitations": "초록에 명시 없음. 가계 단일 사례 기반으로 보임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A structure-selective endonuclease drives uniparental mitochondrial DNA inheritance.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43131352/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43131352/",
        "doi": "https://doi.org/10.1126/science.aei0263",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Shimomura M",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "초파리 정자 형성 과정에서 기능이 알려지지 않은 엔도뉴클레이스 Hotaru를 동정함",
          "hotaru 돌연변이체에서 정자의 mtDNA 보유 여부와 배아로의 부계 mtDNA 전달을 확인함",
          "Hotaru가 mtDNA 조절 부위의 cruciform 구조를 절단하는지 확인함"
        ],
        "concepts": [],
        "tldr": "초파리 정자 형성 중 mtDNA를 제거하는 GIY-YIG 엔도뉴클레이스 Hotaru를 찾음. 이 효소는 서열이 아니라 mtDNA 조절 부위의 cruciform 구조를 인식해 절단함.",
        "question": "부계 mtDNA가 자손에 전달되지 않게 막는 분자 기전은 무엇인가?",
        "key_result": "hotaru 돌연변이체의 정자는 mtDNA를 유지하고 부계 mtDNA를 배아에 전달함. Hotaru는 신장 중인 spermatid의 미토콘드리아 기질에 위치하며 mtDNA 조절 부위의 cruciform을 선택적으로 절단함.",
        "why_for_us": "mtDNA의 모계 유전 기전을 설명하는 자료로, 랩의 mitochondrial genetics 아이디어 폴더와 맞닿음. 서열이 아닌 구조를 인식하므로 mtDNA의 높은 돌연변이율에도 견고하다는 해석이 mtDNA 변이 연구의 배경이 됨.",
        "limitations": "초록에는 사람에서의 기능 검증 범위가 명시되지 않음. 인간 orthologue의 역할은 초록만으로 확정할 수 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Expanding the lexicon of composite elements in the gene regulatory code.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43127049/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43127049/",
        "doi": "https://doi.org/10.1038/s41586-026-11356-z",
        "journal": "Nature",
        "year": "2026",
        "author": "Fan J",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "계산 도구 CEseek으로 게놈 규모에서 CE를 발굴함",
          "맞춤형 massively parallel reporter assay(MPRA)로 CE의 활성을 실험으로 측정함",
          "MPRA 데이터로 단일 염기 해상도의 딥러닝 모델 GRACE를 학습시킴",
          "염색질 접근성 등 다른 모달리티로 학습한 sequence-to-function 모델과 비교함"
        ],
        "concepts": [
          "cis-regulatory-element-mapping",
          "chromatin-accessibility",
          "caqtl"
        ],
        "tldr": "전사인자(TF) 모티프 조합인 composite element(CE)를 대규모로 찾고 MPRA로 검증함. 딥러닝 모델 GRACE로 CE 어휘를 학습시켜 비암호화 변이의 효과를 예측함.",
        "question": "단순 TF 모티프를 넘어 stereospecific하게 배열된 CE가 유전자 조절 코드에서 얼마나 흔하고 기능적으로 다양한가?",
        "key_result": "CE는 세포 유형 특이적이며 활성화, 억제, 배치 의존적 요소를 포함하는 광범위한 상위 어휘를 이룸. GRACE는 실험 설계에 없던 변이와 CE 배치의 활성을 예측함. 다른 모델과 CE 어휘에서 수렴하며, 모티프가 전사와 염색질 접근성에 기여하는 방식을 구분함.",
        "why_for_us": "비암호화 GWAS·QTL 변이를 해석할 때 단일 모티프 대신 CE 단위로 기전을 설명할 수 있음. caQTL과 cis-regulatory element 해석에 연결됨.",
        "limitations": "초록에 명시 없음. 세포 유형 특이적 결과라서 다른 세포나 조직으로의 일반화 범위는 확인 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Mitochondrial mutation, drift and selection during human development and aging.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43126900/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43126900/",
        "doi": "https://doi.org/10.1038/s41588-026-02858-7",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Spencer Chapman M",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "12명에서 얻은 단일세포 유래 조혈줄기·전구세포 콜로니 4,049개를 전장 시퀀싱함",
          "대장, 자궁내막, 기관지 상피, 림프구에서 얻은 게놈 3,831개를 함께 분석함",
          "allele frequency 분포로 복제 속도와 heteroplasmy 의존적 선택을 추정함"
        ],
        "concepts": [
          "aging-genetics",
          "clonal-hematopoiesis"
        ],
        "tldr": "조혈줄기세포 콜로니 4,049개와 여러 조직 게놈 3,831개의 전장 시퀀싱으로 미토콘드리아 돌연변이, drift, 선택을 평생에 걸쳐 분석한 연구.",
        "question": "미토콘드리아 기능 저하는 일생 동안 어떻게 누적되며, 어떤 선택 압력을 받는가?",
        "key_result": "점 돌연변이는 나이에 따라 선형으로 쌓였고 속도는 게놈당 연 약 0.008개였으며 대부분 조직에서 비슷함. 성체 혈액줄기세포에서 미토콘드리아 게놈은 4~18주마다 복제됨. coding 변이는 heteroplasmy 약 20% 아래에서 양성 선택, 그 위에서 음성 선택을 받았고 complex I·III 유전자에서 특히 뚜렷함.",
        "why_for_us": "노화 유전학과 미토콘드리아 유전학 아이디어 폴더에 연결되는 자료임. clonal hematopoiesis와도 맥락이 닿음.",
        "limitations": "drift, 낮은 민감도, 독립적 재발생 때문에 계통 마커로 쓰기 어렵다고 저자들이 밝힘. 개체 수는 12명으로 제한적임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multi-omics analysis of human bone marrow across fetal and adult stages informs strategies for in vitro B lymphopoiesis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43126902/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43126902/",
        "doi": "https://doi.org/10.1038/s41588-026-02836-z",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Vilarrasa-Blasi R",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "태아·성인 골수의 면역 및 기질 세포 150만 개 이상에서 유전자 발현과 chromatin accessibility를 단일세포로 측정함",
          "자체 코호트와 공개 데이터셋을 통합해 B 세포 발달의 내재 조절 인자와 외재 조절 인자를 분석함",
          "아틀라스 정보를 바탕으로 feeder-free iPSC 유래 B 세포 전구체 생성 프로토콜을 개발함"
        ],
        "concepts": [
          "b-cell-development-genetics",
          "cell-atlas",
          "atac-seq",
          "chromatin-accessibility",
          "batch-integration",
          "cell-type-annotation"
        ],
        "tldr": "태아부터 성인까지 사람 골수 세포 150만 개 이상의 RNA와 chromatin accessibility 단일세포 아틀라스. 출생 전후 B lymphopoiesis의 조절 차이를 규명하고 iPSC에서 B 전구세포를 만드는 프로토콜까지 제시함.",
        "question": "출생 전 B 세포 전구체와 성인 B 세포 전구체는 분자 수준에서 어떻게 다르며, 이 차이가 혈액암 양상의 차이를 설명하는가?",
        "key_result": "B 세포 발달 궤적은 출생 전후로 비슷했음. 성인 골수에서만 'preProB-like' 집단이 확인됨. 태아 세포에서는 증식 증가, RAG1/RAG2 활성 상승, 외재 IL7 신호, 골수 잔류 감소 같은 백혈병 연관 특징이 나타남.",
        "why_for_us": "B 세포 발달 유전학과 snRNA·snATAC 멀티옴 통합의 사례로 참고할 수 있음. B cell 계열 연구(자가면역 B 세포 포함)의 정상 발달 기준 아틀라스로 쓸 수 있음.",
        "limitations": "초록에 명시 없음. 아틀라스 기반 기술적 서술이어서 인과 검증 범위는 알 수 없음.",
        "reuse": "공개 아틀라스를 B 세포 발달 단계 annotation의 참조로 쓸 수 있음. 구체적 데이터 접근 방식은 초록에 명시 없음.",
        "next_step": ""
      },
      {
        "title": "Mapping whole-tissue spatial multi-omics at single-cell resolution with STEP.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43126901/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43126901/",
        "doi": "https://doi.org/10.1038/s41588-026-02846-x",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Hu Z",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "확률적 추론과 딥러닝을 결합한 계산 프레임워크 STEP을 개발함",
          "Xenium, CITE-seq, imaging mass cytometry를 삼중 통합해 작은 유전자 패널에서 전사체 전체와 단백질 프로파일을 추정함",
          "SRT, 조직학, snRNA-seq, inCITE-seq를 사중 통합해 저해상도 SRT 절편 6장으로 3차원 멀티오믹스 뇌 세포 아틀라스를 재구성함"
        ],
        "concepts": [
          "cell-atlas",
          "batch-integration",
          "brain-cell-atlas",
          "cell-type-deconvolution"
        ],
        "tldr": "STEP은 조직학 이미지, 공간 전사체, 단일세포·멀티오믹스 데이터를 통합하는 프레임워크. 측정되지 않은 영역까지 단일세포 해상도로 whole-slice 지도를 만듦.",
        "question": "공간 전사체가 측정되지 않은 영역과 다른 omics 층을 단일세포 해상도로 한 슬라이드 전체에 걸쳐 복원할 수 있는가?",
        "key_result": "여러 응용에서 STEP의 장점을 검증했다고 보고함. 구체적 성능 수치는 초록에 명시 없음.",
        "why_for_us": "공간 멀티오믹스와 단일세포 데이터 통합에 쓸 수 있는 도구 후보임. 뇌 세포 아틀라스 재구성은 신경질환 공간 분석과도 연결됨.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Youthful systemic factors restore aged liver regeneration through LTβ-driven hepatocyte reprogramming.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42772698/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42772698/",
        "doi": "https://doi.org/10.1016/j.jhep.2026.08.036",
        "journal": "Journal of hepatology",
        "year": "2026",
        "author": "Jiang C",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "split liver transplantation 코호트(36쌍)에서 이식 간의 재생 비율을 비교함",
          "18개월령과 2개월령 마우스를 heterochronic parabiosis로 연결한 뒤 70% 부분 간절제를 시행함",
          "단일세포 전사체 분석과 lineage tracing으로 hepatocyte 동태를 추적함",
          "hepatocyte 특이적 Ltbr knockdown과 B 세포 조작으로 효과 인자를 검증함",
          "agonistic LTBR 항체를 투여해 치료 가능성을 시험함"
        ],
        "concepts": [
          "circulating-factors-brain",
          "aging-genetics",
          "cellular-senescence"
        ],
        "tldr": "어린 개체의 순환 인자 중 어린 B 세포 유래 LTβ가 LTBR 신호로 늙은 간의 periportal hepatocyte를 일시적으로 reprogramming해 재생을 회복시킴.",
        "question": "젊은 전신 인자가 늙은 간의 재생 능력을 되살리는 매개체와 세포 기전은 무엇인가?",
        "key_result": "젊은 수혜자의 이식편이 늙은 수혜자보다 재생 비율이 유의하게 높았음. parabiosis는 늙은 마우스의 재생을 가속했고, 늙은 periportal hepatocyte가 일시적 체세포 reprogramming을 겪음. agonistic LTBR 항체도 같은 reprogramming과 재생 가속을 유도함.",
        "why_for_us": "circulating factor와 aging, 단일세포 분석이 결합된 사례로 aging 및 B 세포 연구와 맞닿음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Removing genetic effects on plasma proteins enhances their utility as predictive disease biomarkers.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43139905/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43139905/",
        "doi": "https://doi.org/10.1038/s41588-026-02822-5",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Fusco D",
        "rating": 5,
        "emoji": "🧪",
        "domain": "단백체",
        "what_they_did": [
          "다양한 경로에 걸친 고유전성 단백질 94개를 유전적으로 보정함",
          "UK Biobank 참가자 39,871명에서 발생 질병 37개와의 연관성을 평가함",
          "환경·생활습관 요인과의 연관성과 다중 단백질 점수의 예측력도 비교함"
        ],
        "concepts": [
          "affinity-proteomics",
          "cross-ancestry-transferability"
        ],
        "tldr": "고유전성 혈장 단백질 94개에서 유전 성분을 제거하면 질병 발생 예측용 바이오마커로서 연관성이 강해짐. UK Biobank 39,871명에서 확인함.",
        "question": "단백질과 질병이 상관되어 있지만 인과 관계가 아닐 때, 단백질의 유전적 결정 요인을 제거하면 질병 예측이 좋아지는가?",
        "key_result": "유의한 단백질-질병 쌍 1,312개 중 88%에서 보정 후 연관성이 더 강해짐. 표본 크기 요구량의 중앙값이 30% 감소하는 효과에 해당함. 효과가 유의하게 달라진 96쌍 중 95쌍이 보정 후 더 강했음. 보정 단백질로 만든 다중 단백질 점수는 10개 질병에서 예측이 개선됨.",
        "why_for_us": "pQTL과 단백질 바이오마커를 결합하는 방식이며, 대부분의 혈장 단백질이 질병에 인과적이지 않다는 점을 보여줌. 우리 pQTL·MR 분석과 단백질 기반 예측 모델 설계에 직접 참고됨.",
        "limitations": "초록에 명시 없음. 대상은 고유전성 단백질 94개로 한정됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Gut microbial enzyme activity reveals MASH-protective metabolites.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43112837/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43112837/",
        "doi": "https://doi.org/10.1016/j.cell.2026.11.008",
        "journal": "Cell",
        "year": "2026",
        "author": "Zhang Z",
        "rating": 4,
        "emoji": "⚗️",
        "domain": "대사체",
        "what_they_did": [
          "호환되는 반응을 통합해 262개 endobiotic 변환의 효소 활성을 평가하는 틀을 개발함",
          "재현성과 교란 실험으로 틀의 견고성을 검증함",
          "MASH 환자 균총을 활성 프로파일링해 AspLCA와 stercobilinogen을 후보로 도출함",
          "lipidomics와 ceramide 대사 효소 활성 분석으로 AspLCA가 장 NEU3-ceramide 축을 억제함을 보임",
          "세균 유전자 조작, 정의된 consortia, 결합 실험으로 stercobilinogen이 sigma factor sig-SBG를 표적으로 Parabacteroides distasonis를 증가시킴을 보임"
        ],
        "concepts": [
          "activity-metabolomics",
          "amplicon-vs-shotgun",
          "compositional-data-analysis"
        ],
        "tldr": "서열 기반 균총 분석으로는 알 수 없는 장내 미생물 효소 활성을 262개 endobiotic 변환 반응으로 측정하는 프레임워크를 만들고, MASH 보호 대사산물을 찾은 연구.",
        "question": "장내 미생물의 효소 활성을 직접 측정해 숙주 질환을 보호하는 대사산물을 찾을 수 있는지.",
        "key_result": "새로 발견한 아미노산 접합 담즙산 AspLCA가 NEU3-ceramide 축 억제로 MASH를 완화함. stercobilinogen은 P. distasonis를 선택적으로 증가시켜 MASH를 개선함.",
        "why_for_us": "활성 기반 대사체 접근(activity-metabolomics)의 구체적 사례로, 서열 풍부도 대신 기능 활성으로 멀티오믹스를 통합하는 방법에 참고가 됨.",
        "limitations": "초록 기준으로 MASH 환자 균총과 동물 모델 중심이며 사람 대상 개입 근거는 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "An engineered probiotic synthesizes stercobilinogen for MASH therapy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43112839/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43112839/",
        "doi": "https://doi.org/10.1016/j.cell.2026.11.007",
        "journal": "Cell",
        "year": "2026",
        "author": "Zhuo Y",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "stercobilinogen 생산균 Fastidiosymbionella stercobilinogena와 효소 I-uroR를 찾아 특성화함",
          "코호트 분석으로 균과 I-uroR 유전자 풍부도를 MASLD 중증도와 연결함",
          "활성 기반 단백질 정제, 단백질 기능 예측, 생화학 분석으로 4개 효소가 관여하는 bilirubin-to-stercobilinogen 경로를 규명함",
          "경로를 바탕으로 probiotic MEc30-SBG를 만들어 두 마우스 모델에서 평가함"
        ],
        "concepts": [
          "activity-metabolomics",
          "amplicon-vs-shotgun"
        ],
        "tldr": "장내세균이 heme 분해산물 stercobilinogen을 만드는 4단계 경로를 규명하고, 이를 이용한 조작 probiotic이 마우스 MASH를 완화함을 보인 연구.",
        "question": "장내 stercobilinogen 생합성 경로는 무엇이며, 이를 MASH 치료에 쓸 수 있는지.",
        "key_result": "F. stercobilinogena와 I-uroR 유전자 풍부도가 낮을수록 MASLD가 더 심했음. MEc30-SBG는 1회 gavage로 두 MASH 마우스 모델을 개선함.",
        "why_for_us": "메타게놈 코호트 분석과 미생물 대사산물 기능 연구를 연결한 사례로, 미생물 유래 대사산물의 질환 연관 분석 설계에 참고가 됨.",
        "limitations": "초록 기준으로 마우스 전임상 단계의 근거임. stercobilinogen이 체외에서 불안정함.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Epidemiology of cardiovascular-kidney-metabolic syndrome.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42098477/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42098477/",
        "doi": "https://doi.org/10.1038/s41581-026-01078-w",
        "journal": "Nature reviews. Nephrology",
        "year": "2026",
        "author": "Mavromatis LA",
        "rating": 3,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "CKM 병기 체계(stage 0 이상적 건강 ~ stage 4 임상 심혈관질환)를 정리함",
          "전 세계 유병률 추세와 인구학적·사회경제적·지역적 격차를 종합함",
          "유전, 식이, 흡연, 신체 활동, 사회·구조적 요인, 기후 관련 환경 요인을 결정 요인으로 검토함",
          "생활습관 중재와 GLP-1 수용체 작용제, SGLT2 억제제, 비스테로이드 MRA의 효과와 접근성 장벽을 논의함"
        ],
        "concepts": [
          "aging-genetics"
        ],
        "tldr": "2023년 AHA가 정의한 cardiovascular-kidney-metabolic(CKM) syndrome의 역학을 정리한 리뷰. 대사 이상, CKD, 심혈관질환을 하나의 위험 연속체로 묶어 병기별 유병률과 격차, 결정 요인, 치료를 다룸.",
        "question": "CKM syndrome의 병기별 유병률과 부담은 인구집단·사회경제·지역에 따라 어떻게 다르며, 어떤 요인이 이를 결정하는가?",
        "key_result": "대부분의 성인이 이미 stage 1 이상에 해당하고 stage 2(대사 위험인자 또는 신장질환 존재)가 가장 흔함. 남성과 고령층에서 부담이 큼. 병기가 올라갈수록 이환율과 사망 위험이 커짐.",
        "why_for_us": "CKD와 대사·심혈관 위험을 함께 다루는 틀을 제공함. CKD 유전학·멀티오믹스 연구에서 표현형 정의, 공변량, 인구집단 배경을 잡는 근거 자료로 쓸 수 있음.",
        "limitations": "역학 리뷰라서 유전학·오믹스 분석은 없음. 기후 등 신흥 환경 요인은 근거가 약하다고 저자들이 밝힘.",
        "reuse": "",
        "next_step": "초록에 명시 없음. 저자들은 예방, 형평성, 향후 연구 우선순위를 제시함."
      },
      {
        "title": "Persistent IFNγ signalling in synovial fibroblasts shapes inflammatory monocytes in synovial niches of rheumatoid arthritis patients.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43139713/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43139713/",
        "doi": "https://doi.org/10.1016/j.ard.2026.10.3182",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Dellinger M",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "면역형광으로 RA 활막의 FLS-면역세포 공존 위치를 평가함",
          "RA-FLS를 사이토카인으로 프라이밍한 뒤 세척하고 자가 PBMC와 공배양함",
          "고함량 현미경, 스펙트럼 세포계수, RNA 시퀀싱으로 상호작용과 활성화 상태를 분석함",
          "야생형 IFNγ와 헤파란 황산 결합이 줄어든 수용체 활성 변이체로 세척 후 FLS 반응을 비교함"
        ],
        "concepts": [
          "cytokine-signaling-networks",
          "cell-cell-communication"
        ],
        "tldr": "RA 활막에서 지속적인 IFNγ 신호가 섬유아세포(FLS)를 활성화하고, 이것이 염증성 단핵구를 형성하는 자기 강화 회로로 제시됨.",
        "question": "FLS의 사이토카인 프라이밍은 FLS와 면역세포의 상호작용 및 염증성 활막 니치를 어떻게 형성하는가?",
        "key_result": "공간적으로 조직된 IFNγ 의존 FLS-단핵구 상호작용이 자기 강화 염증 회로로 제안됨. 국소 IFNγ 보유가 활막 염증 신호를 연장시킬 수 있음. 구체적 수치는 초록에 명시 없음.",
        "why_for_us": "RA 활막의 FLS와 단핵구 상호작용, 사이토카인 신호를 다룸. 세포-세포 소통 분석과 RA 병인 연구에 참고됨.",
        "limitations": "초록에 명시 없음. 공배양 모델 기반임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Roles of γδ T cells at barrier sites in rheumatic disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43127012/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43127012/",
        "doi": "https://doi.org/10.1038/s41584-026-01453-8",
        "journal": "Nature reviews. Rheumatology",
        "year": "2026",
        "author": "Łukasik Z",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "장벽 조직 γδ T 세포의 조직 특이적 발달 프로그램과 기능을 정리함",
          "환경 위험인자와 마이크로바이옴 변화가 γδ T 세포 활성에 미치는 영향을 검토함",
          "γδ T 세포의 빈도·표현형·기능 이상과 류마티스 질환 진행의 연관성을 종합함"
        ],
        "concepts": [
          "barrier-tissue-immunity",
          "adaptive-immune-memory"
        ],
        "tldr": "류마티스 질환에서 상피 장벽 조직의 γδ T 세포 역할을 정리한 리뷰. 이 세포가 장벽 교란과 전신 병리를 잇는 중간 고리일 가능성을 논의함.",
        "question": "장벽 조직의 γδ T 세포는 감염 이후 류마티스 질환의 시작과 진행에 어떻게 관여하는가?",
        "key_result": "γδ T 세포는 미생물·환경·스트레스 신호를 통합해 상피 항상성을 유지하는 빠른 반응 세포로 제시됨. 이 세포의 변화는 장벽 기능 이상, 감염 취약성, 지속적 염증 신호, 질환 진행과 연관됨. 정량적 효과크기는 초록에 명시 없음.",
        "why_for_us": "장벽 면역과 자가면역(RA·lupus), 마이크로바이옴을 연결하는 배경 지식으로 쓸 수 있음. T 세포 상태와 자가면역 연구의 맥락을 보강함.",
        "limitations": "리뷰라서 새로운 데이터는 없음. 인과 근거의 강도는 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Neuropsychiatric lupus: evolving concepts in neuroimmune pathogenesis and therapy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43113807/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43113807/",
        "doi": "https://doi.org/10.1038/s41584-026-01463-6",
        "journal": "Nature reviews. Rheumatology",
        "year": "2026",
        "author": "Talamini L",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "혈뇌장벽, 맥락총, 수막 장벽 등 CNS 장벽의 기능 이상을 정리함.",
          "B cell, T cell, microglia와 autophagy, cGAS-STING, type I interferon, cytokine, gut-brain axis 경로를 종합함.",
          "microglia 조절, 면역세포 이동, 병원성 림프구 표적 등 치료 기회를 논의함."
        ],
        "concepts": [
          "cgas-sting-regulation",
          "autoinflammatory-interferonopathies",
          "brain-body-immune-circuits",
          "b-cell-tolerance-autoreactivity"
        ],
        "tldr": "신경정신 루푸스(NPSLE)의 발병 기전을 말초 면역 이상, CNS 장벽 붕괴, CNS 상주 세포 반응의 결합으로 정리한 리뷰.",
        "question": "NPSLE는 어떤 면역·신경 경로를 거쳐 생기며, 어떤 치료 표적이 가능한가?",
        "key_result": "말초 면역 이상으로 생긴 병원성 매개체가 손상된 CNS 장벽을 통과해 뇌 실질에서 신경 손상을 일으킨다는 통합 모델을 제시함.",
        "why_for_us": "lupus, B/T cell, cGAS-STING, interferon 주제와 neuro-immune 연결이 랩 관심사와 맞음.",
        "limitations": "리뷰이므로 새 데이터가 없음. 진단 바이오마커와 임상시험 설계가 아직 부족하다고 언급함.",
        "reuse": "",
        "next_step": "더 나은 진단 바이오마커와 영상 도구, 명확히 정의된 신경정신 증상 중심의 임상시험이 필요함."
      },
      {
        "title": "Determinants and strategies for enhancing CAR T cell persistence in cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43113804/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43113804/",
        "doi": "https://doi.org/10.1038/s41568-026-00999-9",
        "journal": "Nature reviews. Cancer",
        "year": "2026",
        "author": "Salter AI",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "T cell 분화 궤적, 대사, 전사 프로그램, CAR 구조와 신호가 지속성에 미치는 영향을 검토함.",
          "CAR 설계, 유전자 공학, 제조, 주입 후 개입 전략을 종합함."
        ],
        "concepts": [
          "car-t-solid-tumors",
          "car-t-in-autoimmunity",
          "adaptive-immune-memory"
        ],
        "tldr": "CAR T cell의 지속성을 결정하는 생물학적 요인과 이를 늘리는 전략을 정리한 리뷰.",
        "question": "무엇이 CAR T cell의 장기 지속성을 결정하며, 이를 어떻게 공학적으로 개선할 수 있는가?",
        "key_result": "기능적 지속성을 차세대 CAR T 설계의 핵심 변수로 다뤄야 한다고 주장함.",
        "why_for_us": "T cell 상태와 면역치료, 고형암 CAR-T 주제와 직접 연결됨.",
        "limitations": "리뷰이므로 새 실험 결과가 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Association of germline HLA variation with risk and survival of pancreatic ductal adenocarcinoma and interaction with KRAS: a multi-cohort evaluation and meta-analysis of several cohorts.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43112852/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43112852/",
        "doi": "https://doi.org/10.1016/S1470-2045(26)00345-1",
        "journal": "The Lancet. Oncology",
        "year": "2026",
        "author": "Langtry A",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "PanGenEU 다기관 case-control 연구에서 HLA class I·II 대립유전자를 분석함",
          "UK Biobank, TCGA, Erasmus MC, Caris 임상시험 코호트에서 결과를 검증함",
          "위험은 logistic regression과 메타분석으로, 생존은 임상 공변량을 보정한 Cox 모델과 메타분석으로 평가함",
          "병기별 층화 분석으로 HLA-A*02:01과 KRAS의 상호작용을 검토함"
        ],
        "concepts": [
          "cancer-immune-escape-hla",
          "antigen-processing-presentation",
          "conditional-analysis"
        ],
        "tldr": "췌장관선암(PDAC)에서 HLA class I·II 대립유전자의 위험도·생존 연관성을 처음으로 대규모 allele 수준에서 평가한 연구. HLA-A*02:01이 낮은 위험과 연관되고 KRAS와 상호작용하는 것으로 보고됨.",
        "question": "germline HLA 변이가 PDAC 발병 위험과 생존에 영향을 주는지, 그리고 KRAS 변이와 상호작용하는지.",
        "key_result": "다중검정 보정 전에는 HLA-A*02:01(OR 0.86), HLA-B*49(OR 0.68), HLA-B*39(OR 1.42), HLA-DPB1*04(OR 1.10)가 위험과 연관됨. 보정 후에는 HLA-A*02:01만 유의함(OR 0.86, 95% CI 0.78-0.95, adjusted p=0.025). 1282명 메타분석에서 HLA-A*02:01 보유자의 생존 HR은 0.89(p=0.054)로 경계 수준이었음.",
        "why_for_us": "HLA allele 수준 유전학과 암 면역 회피(KRAS 같은 종양 유전형과의 상호작용)를 다루어 allele-specific HLA와 암 침습 아이디어에 직접 참고가 됨.",
        "limitations": "다중검정 보정 후 살아남은 신호는 HLA-A*02:01 하나뿐임. 생존 효과는 p=0.054로 유의 경계에 있음. 코호트별 추적 기간 차이가 큼(중앙값 6~24개월).",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Functionally Active Lymphoid Aggregates Correlate with Improved Prognosis in Brain Metastases.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42684018/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42684018/",
        "doi": "https://doi.org/10.1158/2159-8290.CD-25-0731",
        "journal": "Cancer discovery",
        "year": "2026",
        "author": "Nader NE",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "흑색종 및 폐선암 뇌전이 환자 200명 이상에서 B 세포 침윤과 LA 형성을 평가함",
          "LA와 intratumoral CD8+ T 세포의 관계를 암종별로 비교함",
          "LA 내부의 증식성 B·T 세포와 effector 잠재력을 확인함"
        ],
        "concepts": [
          "cancer-immunity-cycle"
        ],
        "tldr": "흑색종과 폐선암 뇌전이 200명 이상에서 lymphoid aggregate(LA)를 분석함. 흑색종 뇌전이에서만 LA가 생존 이득과 연관됨.",
        "question": "뇌전이에서 B 세포 침윤과 LA 형성은 예후와 항종양 면역에 어떻게 관련되는가?",
        "key_result": "흑색종 뇌전이에서 LA가 CD8+ T 세포 증가 및 생존 이득과 연관되었고 폐선암 뇌전이에서는 그렇지 않았음. LA는 canonical TLS 특징이 없어도 증식성 B·T 세포를 포함함.",
        "why_for_us": "종양 미세환경의 B 세포와 T 세포 면역 및 뇌전이 연구와 직결됨. 프로젝트 BRCA brain metastasis와도 연결됨.",
        "limitations": "초록에 명시 없음. 관찰 연구라 인과 관계는 확인되지 않음.",
        "reuse": "",
        "next_step": "뇌 내 B 세포와 면역 neighborhood의 기전 연구가 필요하다고 제시함."
      },
      {
        "title": "MSR1 + macrophages passivate antitumor immunity by inducing ITM2A + CD4T exhaustion differentiation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41104544/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41104544/",
        "doi": "https://doi.org/10.1097/HEP.0000000000001578",
        "journal": "Hepatology (Baltimore, Md.)",
        "year": "2026",
        "author": "Wang S",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "TCGA와 ICGC에서 예후와 관련된 막단백질을 선별함",
          "ITM2A의 전신, T 세포 특이적, CD8 T 세포 특이적 knockout 마우스를 만들어 orthotopic 이식 모델과 plasmid 유래 자발 HCC 모델에 적용함",
          "scRNA-seq, TimiGP 분석, 분자동역학 시뮬레이션, 생화학 실험으로 MSR1-ITM2A-TCR 신호 축을 규명함",
          "CD4 T 표적 항체-약물 결합체(ZEA-αCD4)를 설계하고 효과를 검증함"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "cell-cell-communication",
          "cancer-immune-escape-hla"
        ],
        "tldr": "간암(HCC) 종양미세환경에서 MSR1+ macrophage가 ITM2A-ZAP70 축을 교란해 ITM2A+ CD4 T 세포의 exhaustion 분화를 유도함을 보인 연구. CD4 표적 ADC로 항종양 면역을 되살림.",
        "question": "면역관문 외에 어떤 막단백질이 항종양 면역을 조절하며, 이를 표적으로 삼을 수 있는가?",
        "key_result": "HCC에서 ITM2A 발현이 높으면 예후가 좋고 면역세포 침윤이 풍부함. scRNA-seq에서 ITM2A가 종양 침윤 림프구의 TCR 신호에 영향을 줌. MSR1+ macrophage는 TCR 활성화 중 ITM2A-ZAP70 축을 방해해 CD4 T exhaustion을 유도함. ZEA-αCD4는 αPDL1과 독립적으로 종양 성장을 억제하고 αPDL1 효과도 높임.",
        "why_for_us": "T 세포 exhaustion, TME 세포 간 상호작용, scRNA-seq 기반 면역치료 표적 발굴이라는 랩의 cancer immunology 관심사와 직접 맞닿음. CD8 중심이던 exhaustion 연구를 CD4 T 세포로 넓히는 사례임.",
        "limitations": "초록 기준으로 마우스 모델 중심이고 인간 코호트 검증 범위는 불분명함. ADC의 안전성과 임상 적용성은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Did CAR T cell therapies for blood cancer teach the wrong lesson?",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43131376/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43131376/",
        "doi": "https://doi.org/10.1126/science.aem9861",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Brenner MK",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "Science 관점(Perspective)·논평 형식의 글로 보이며 초록은 한 문장뿐임",
          "고형암에서는 세포 공학만으로 부족하고 생태계를 같이 공학적으로 다뤄야 한다고 제안함"
        ],
        "concepts": [
          "car-t-solid-tumors",
          "cancer-immunity-cycle",
          "cancer-associated-fibroblasts"
        ],
        "tldr": "혈액암 CAR T 성공 경험을 고형암에 그대로 적용하기 어렵다는 관점 글. 세포 자체뿐 아니라 종양 생태계(TME)를 함께 설계해야 한다는 주장임.",
        "question": "혈액암에서 얻은 CAR T 교훈이 고형암 치료에서는 왜 맞지 않는가?",
        "key_result": "초록에 명시 없음. 핵심 주장은 고형암 CAR T에서 종양 생태계 공학이 필요하다는 것임.",
        "why_for_us": "랩의 cancer immunology(TME, T cell exhaustion, 면역치료) 관심과 맞닿음. 위키의 car-t-solid-tumors 개념을 보강하는 자료로 쓸 수 있음.",
        "limitations": "초록이 한 문장이라 구체적 근거와 사례는 확인할 수 없음. 본문 확인 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Challenges posed by extrachromosomal DNA in cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43120055/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43120055/",
        "doi": "https://doi.org/10.1038/s41588-026-02814-5",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Eccles RL",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "ecDNA 관련 최근 연구 결과를 리뷰함",
          "ecDNA가 암유전자, 면역조절 유전자, 조절 요소를 지닌다는 점을 정리함",
          "미해결 질문을 짚음"
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "chromatin-accessibility",
          "cancer-immune-escape-hla"
        ],
        "tldr": "ecDNA가 암의 주요 구동 요인으로 자리 잡았음을 정리한 Nature Genetics 리뷰. 종양 유전체 변이를 염색체 밖 DNA까지 넓혀서 보게 함.",
        "question": "염색체 밖에 존재하는 ecDNA는 암의 발병과 진행을 어떻게 이끄는가?",
        "key_result": "ecDNA는 전사 기구에 접근하기 쉬워 암유전자 발현을 높임. 동원체(centromere)가 없어 세포 분열 때 무작위로 분리되고, 종양 적합도를 높이는 복제수를 가진 세포가 선택됨.",
        "why_for_us": "ecDNA에 실린 조절 요소와 면역조절 유전자는 암 면역 회피와 종양 이질성 연구에 연결됨. 복제수 변이를 다루는 암 유전체 분석에도 참고가 됨.",
        "limitations": "리뷰라서 새 데이터는 없음. 초록에는 구체적 수치가 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multi-ancestry genome-wide association study of adolescent-onset depression.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43113770/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43113770/",
        "doi": "https://doi.org/10.1038/s41588-026-02849-8",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Grimes PZ",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "106,684 case와 451,042 control로 다중 ancestry 메타분석을 수행함.",
          "기능 분석으로 유전자를 매핑하고 세포 유형 발현 농축을 평가함.",
          "PRS, 유전적 상관, Mendelian randomization을 적용함."
        ],
        "concepts": [
          "cross-ancestry-transferability",
          "colocalization",
          "credible-set"
        ],
        "tldr": "청소년기 발병 우울증의 다중 ancestry GWAS로 106,684 case와 451,042 control을 분석해 새로운 loci와 생물학적 기전을 보고함.",
        "question": "청소년기 발병 우울증의 유전적 구조는 평생 우울증과 어떻게 다르며, 어떤 세포 유형과 위험 요인이 관여하는가?",
        "key_result": "다중 ancestry에서 19개 loci의 독립 변이 66개를 찾음. 유럽 단독 분석은 27개 loci에서 74개 변이, SNP heritability 11.4%였음. 매핑된 유전자 56개 중 38개는 평생 우울증과 다르고 억제성 interneuron에서 발현이 농축됨. PRS는 여러 ancestry에서 발병과 백질 무결성 저하를 예측함. MR로 이른 사춘기 등과의 인과 연결을 보임.",
        "why_for_us": "MDD GWAS, PRS, MR, 기능 유전자 매핑이 모두 들어 있어 랩 방법론과 질환 주제에 직접 부합함.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Ultra-rare coding variants implicate 41 genes in educational attainment and broaden insight into psychiatric risk and genic constraint.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43118932/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43118932/",
        "doi": "https://doi.org/10.1016/j.cell.2026.11.022",
        "journal": "Cell",
        "year": "2026",
        "author": "Gunn S",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "여러 biobank의 시퀀스 데이터 722,803명을 다중 ancestry로 메타분석함.",
          "URV 부담 검정으로 EA와 연관된 유전자를 찾음.",
          "NPD/NDD 위험 유전자 및 유전적 제약(constraint)과 비교함."
        ],
        "concepts": [
          "de-novo-variants",
          "cross-ancestry-transferability"
        ],
        "tldr": "722,803명의 시퀀스 데이터를 다중 ancestry로 메타분석해 교육 수준(EA)에 영향을 주는 ultra-rare coding variant(URV) 유전자 41개를 찾음.",
        "question": "초희귀 단백질 코딩 변이는 어떤 유전자에서 교육 수준을 바꾸며, 정신질환·발달장애 위험과 어떻게 겹치는가?",
        "key_result": "Bonferroni 유의 유전자 41개, FDR<5% 유전자 144개를 찾음. 41개 중 19개는 알려진 NPD/NDD 위험 유전자와 겹치고, 이들의 URV는 진단 이력이 없는 사람에서도 EA를 낮춤. EA 유전자는 중등도 진화적 제약을 보이며 중증 NDD 유전자보다 내성이 큼.",
        "why_for_us": "정신질환 유전학과 rare variant 연관 분석, 유전자 제약 지표를 다루는 점에서 neuro 유전학 프로젝트의 참고 자료가 됨.",
        "limitations": "초록 기준으로 EA라는 간접 표현형을 사용했고, 개별 유전자의 기능 검증은 언급되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Autism.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43132084/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43132084/",
        "doi": "https://doi.org/10.1016/S0140-6736(26)01545-X",
        "journal": "Lancet (London, England)",
        "year": "2026",
        "author": "Lord C",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "자폐 분야의 최근 10년 발전을 임상 중심으로 개관함",
          "유전적 원인, 예후 인자, 중재 근거를 정리함",
          "neurodiversity-affirming 접근과 profound autism 개념을 소개함"
        ],
        "concepts": [
          "de-novo-variants"
        ],
        "tldr": "자폐의 지난 10년 변화를 정리한 Lancet Seminar. 유전 구조, 진단, 중재, neurodiversity 관점을 다룸.",
        "question": "지난 10년간 자폐의 역학, 원인, 중재, 예후에 대한 이해는 어떻게 바뀌었는가?",
        "key_result": "자폐는 common variant와 rare variant의 가산 효과로 주로 유전적이며, 출생 전후 환경의 기여는 작음. 개인 수준의 신뢰할 만한 biomarker와 핵심 증상에 대한 약물 치료는 없음.",
        "why_for_us": "ASD 유전학과 PRS·rare variant 연구의 임상 배경을 정리하는 참고 리뷰로 쓸 수 있음.",
        "limitations": "임상 리뷰이므로 유전체 분석 방법이나 새로운 데이터는 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "MAPT-derived circTau6 induces tau pathogenesis and neurodegeneration by encoding Tau variants.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42477443/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42477443/",
        "doi": "https://doi.org/10.1038/s41380-026-03764-4",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Jiang G",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "사람 뇌에서 MAPT 유래 circTau6를 발견함",
          "circTau6가 4R tau 변이체 cTau4R로 번역됨을 보임",
          "hMAPT knock-in 마우스에서 cTau4R를 과발현해 병리와 인지 기능을 평가함",
          "circTau6 발현이 tauopathy 연관 MAPT 변이로 조절되는지 확인함"
        ],
        "concepts": [
          "alternative-splicing",
          "alternate-translation-recoding",
          "brain-isoform-diversity"
        ],
        "tldr": "MAPT 유래 circRNA인 circTau6가 rolling translation으로 4R tau 변이체(cTau4R)를 만들어 tau 병리와 신경퇴행을 일으킴.",
        "question": "3R/4R tau 불균형을 만드는 splicing 외의 기전이 있는가?",
        "key_result": "cTau4R는 본래 과인산화 상태이며 선형 MAPT mRNA 유래 tau의 인산화와 응집을 촉진함. 마우스에서 4R 및 인산화 tau 침착, 신경·시냅스 손상, 신경염증, 인지 저하가 나타남.",
        "why_for_us": "MAPT 전사체 다양성과 tau 병리를 잇는 기전으로 alternative splicing 및 AD 연구와 관련됨.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A trove of antiviral TRIM family E3 ligases in reptiles.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43131367/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43131367/",
        "doi": "https://doi.org/10.1126/science.adz8341",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Boys IN",
        "rating": 3,
        "emoji": "💉",
        "domain": "바이러스",
        "what_they_did": [
          "녹색 이구아나 cDNA 라이브러리를 인간 세포에서 스크린함",
          "실험적 진화(experimental evolution)로 바이러스가 restriction을 회피하는 변이를 추적함",
          "harbingerTRIM의 게놈 위치(근처에 endogenized로 시작하는 요소가 있음)를 분석함"
        ],
        "concepts": [
          "cgas-sting-regulation"
        ],
        "tldr": "초록 기준으로, 녹색 이구아나 cDNA 라이브러리 스크린에서 파충류 TRIM 계열 E3 ligase(harbingerTRIM)를 찾았고, 이것이 인간 세포에서 dengue virus 복제를 약 10,000배 낮춤.",
        "question": "파충류 게놈에는 orthoflavivirus 감염을 막는 어떤 항바이러스 방어 유전자가 있는가?",
        "key_result": "harbingerTRIM이 dengue virus 복제를 약 10,000배 감소시킴. orthoflavivirus capsid가 restriction의 주요 결정 인자였고, 여러 TRIM이 바이러스 capsid를 표적으로 수렴하는 양상이 확인됨.",
        "why_for_us": "랩의 virus 도메인과 내인성 바이러스 요소(HERV와 유사한 개념), 선천면역 E3 ligase 주제에 간접적으로 닿음. 직접적인 유전체·오믹스 방법 논문은 아님.",
        "limitations": "초록이 중간에 잘려 있어 endogenized 요소의 정체와 세부 기전을 알 수 없음. 인간 세포 과발현 중심의 결과로 보임.",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-11-29",
    "count": 27,
    "papers": [
      {
        "title": "Single-cell variant-to-enhancer-to-gene map for coronary artery disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43086439/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43086439/",
        "doi": "https://doi.org/10.1038/s41586-026-11275-z",
        "journal": "Nature",
        "year": "2026",
        "author": "Amrute JM",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "44명 관상동맥에서 snRNA와 snATAC multiome을 측정함",
          "주요 혈관 세포 유형별 caQTL을 매핑하고 SMC 상태에 따른 dynamic single-cell caQTL을 모델링함",
          "15개 관상동맥에서 Hi-C를 수행하고 ChIP, CRISPRi, arrayed Perturb-seq로 enhancer와 유전자를 검증함"
        ],
        "concepts": [
          "caqtl",
          "chromatin-accessibility",
          "3d-genome-organization",
          "crispr-enhancer-mapping",
          "cis-regulatory-element-mapping",
          "atac-seq"
        ],
        "tldr": "사람 관상동맥 44명의 single-nucleus multiome으로 CAD GWAS 변이를 enhancer와 유전자, 세포 상태에 연결하는 지도를 만듦.",
        "question": "비암호화 CAD GWAS 변이는 어떤 세포 유형, 크로마틴 상태, 유전자 프로그램을 통해 질환에 작용하는가?",
        "key_result": "caQTL 11,269개를 확인함. rs658956은 AP-1 motif를 교란해 FGGY-DT enhancer를 억제하며, SMC가 fibromyocyte로 전이할수록 효과가 커짐. ADAMTS7 locus의 rs4887091은 CTCF 결합과 loop 강도에 allele 의존적 효과를 보임. AMOTL2를 원거리 SMC 특이 CAD 유전자로 지목함. enhancer Perturb-seq는 세포외기질 리모델링으로 수렴함.",
        "why_for_us": "caQTL, multiome, Hi-C, CRISPR 검증을 결합한 GWAS 변이 해석 워크플로의 모범 사례임. dynamic caQTL 모델링은 cell-state 의존 QTL 연구에 직접 참고됨.",
        "limitations": "초록에 명시 없음. 표본이 44명(Hi-C는 15개)으로 제한됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Genetic risk effects on psychiatric disorders act in sets.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43099072/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43099072/",
        "doi": "https://doi.org/10.1038/s41380-026-03976-8",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Rietkerk J",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "GWAS 기반 유전 위험 점수와 가족 기반 유전 위험 점수로 CE를 검정함",
          "5개 정신질환과 그 공존질환에 적용함"
        ],
        "concepts": [
          "cross-ancestry-transferability"
        ],
        "tldr": "정신질환의 유전 위험이 가산 모형만으로는 설명되지 않고, 서로 다른 변이 집합이 하위유형을 이룬다는 가설을 검정한 연구. 이 집합들 사이의 상호작용을 coordinated epistasis(CE)라 부름",
        "question": "정신질환 안에 서로 다른 위험 변이 집합이 주도하는 미인지 하위유형이 있는가?",
        "key_result": "질환 내부에 미인지 하위유형이 있다는 증거를 찾음. 공존율이 높아도 현행 진단 구분을 유전적으로 뒷받침함. 질환 특이적 병인보다 도움 요청 행동이나 dysphoria 같은 공통 교란 요인을 반영하는 공유 효과도 확인함",
        "why_for_us": "MDD·ASD·SCZ를 다루는 랩에서 PRS의 가산성 가정을 넘어서는 방법으로 참고할 수 있음. 질환 이질성과 pleiotropy 해석에도 연결됨",
        "limitations": "초록에 구체적 수치가 없음. 하위유형을 직접 관찰한 것이 아니라 통계적 상호작용으로 추정한 것임",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Rare-variant genetic architecture of height in over 1.4 million individuals.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43086441/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43086441/",
        "doi": "https://doi.org/10.1038/s41586-026-11345-2",
        "journal": "Nature",
        "year": "2026",
        "author": "Kosmicki JA",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "발견 코호트 826,066 exome에서 희귀 protein-altering variant를 gene 단위로 분석함",
          "추가 624,567명에서 결과를 replication함",
          "singleton putative loss-of-function(LoF) 변이의 효과 크기를 추정함"
        ],
        "concepts": [
          "cross-ancestry-transferability"
        ],
        "tldr": "82만 6,066명의 exome에서 희귀 protein-altering variant를 분석해 키와 연관된 유전자 207개를 찾음. 62만 4,567명의 추가 코호트에서 98%가 replicate됨.",
        "question": "키(height)의 희귀변이 유전 구조는 어떠하며, 일반변이로 설명되지 않는 효과는 얼마나 큰가?",
        "key_result": "키 연관 유전자 207개 중 98%가 replicate됨. singleton LoF가 17개 유전자에서 큰 효과를 보였고 allele당 -17cm(ACAN)에서 +11cm(FBN1)까지 분포함. 이는 일반변이 평균 효과의 52배이고 common variant PRS 1% 꼬리와 비슷한 크기임. TET1, DTL, IGF2BP2는 알려진 Mendelian 키 유전자만큼 크지만 보고된 증후군이 없음.",
        "why_for_us": "희귀변이 gene-burden 분석, 효과 크기 해석, PRS와의 비교 설계에 참고할 수 있는 대규모 사례임.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Examining the impact of genome-wide findings for tobacco use through GWAS-impact analysis: a systematic review.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43086322/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43086322/",
        "doi": "https://doi.org/10.1038/s41380-026-03944-2",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Smadi M",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "PubMed와 Web of Science에서 Liu et al.을 인용한 연구를 체계적으로 검색함",
          "345편이 다룬 1857개 표현형을 분류하고 분석 방법과 summary statistics 버전 보고 여부를 정리함"
        ],
        "concepts": [
          "cross-ancestry-transferability"
        ],
        "tldr": "2019년 Liu 등의 tobacco use GWAS(406 loci)를 인용한 345편을 체계적으로 분석해 연구 활용 현황과 번역 격차를 정리한 리뷰.",
        "question": "Liu 등의 tobacco use GWAS 결과는 이후 연구와 임상 응용에서 실제로 어떻게 쓰였는가?",
        "key_result": "Mendelian randomization이 약 72%로 가장 많았고 그다음이 polygenic score와 genetic correlation이었음. 임상 응용을 다룬 연구는 3편뿐이었음. 38.8%(134편)는 사용한 summary statistics 버전을 분류할 수 없었고, UK Biobank 제외 버전을 쓴 연구는 6.4%(22편)였음.",
        "why_for_us": "GWAS 결과가 MR·PRS·genetic correlation으로 재사용되는 양상과 summary statistics 버전 보고의 문제를 보여 주며, 정신질환 GWAS 데이터 활용 시 참고할 수 있음.",
        "limitations": "인용 기반 분석이라 실제 활용의 질은 평가하지 못함. 초록에 상세 한계 명시 없음.",
        "reuse": "",
        "next_step": "초록에서는 표준화된 phenotyping, triangulated causal inference, 임상적 부가가치 평가가 필요하다고 제안함."
      },
      {
        "title": "Exhaustive rearrangement of an enhancer reveals that dependency-syntax encodes tissue specificity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43078970/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43078970/",
        "doi": "https://doi.org/10.1038/s41588-026-02838-x",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Solvason JJ",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "결합부위 수·종류·친화도를 동일하게 두고 ETS·GATA 배치만 바꾼 460,800개 요소를 Ciona 배아에서 MPRA로 측정함",
          "전배아 단일세포 MPRA인 SEMPRA를 개발해 조직별 활성을 읽음"
        ],
        "concepts": [
          "cis-regulatory-element-mapping",
          "crispr-enhancer-mapping",
          "caqtl"
        ],
        "tldr": "Ciona 배아에서 ETS·GATA 결합부위 460,800가지 배열을 검사해, 결합부위 배치(syntax)가 enhancer 활성과 조직 특이성을 결정함을 보인 연구",
        "question": "TF 결합부위의 구성(syntax)은 enhancer 활성과 조직 특이성을 어떻게 결정하는가?",
        "key_result": "전체 요소 중 18%만 활성을 보였음. 결합부위 방향을 하나만 뒤집어도 비활성 요소 54,000개가 enhancer로 전환됨. 친화도 배치에 의존하는 dependent-syntax는 trans 환경에 민감해 조직 특이성을 유지하고, robust-syntax는 광범위하게 활성을 보임.",
        "why_for_us": "비코딩 변이가 TF 결합부위 배치를 바꿔 enhancer 활성에 미치는 영향을 해석할 때 참고가 됨. caQTL·crispr-enhancer 해석에도 연결됨.",
        "limitations": "Ciona 배아와 ETS·GATA 두 TF에 한정되어 인간 enhancer로의 일반화는 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A draft mouse pangenome graph reference.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43073519/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43073519/",
        "doi": "https://doi.org/10.1038/s41588-026-02842-1",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Macias-Velasco JF",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "mT2T 백본 위에 19개 계통 draft pangenome, Collaborative Cross(CC) founder 8종의 founder pangenome(FP), FP에 40개 CC 재조합 근교계통의 diploid haplotype을 더한 CC pangenome을 구축함.",
          "short-read WGS로 개체별 diploid genome을 복원하고 GRCm38·mT2T와 정렬 품질을 비교함.",
          "graph로 haplotype 특이적 methylation, allele-specific expression, allele-specific chromatin accessibility 분석을 수행함."
        ],
        "concepts": [
          "allele-specific-expression",
          "chromatin-accessibility"
        ],
        "tldr": "C57BL/6J T2T(mT2T) 백본 위에 만든 마우스 pangenome graph 3종. 선형 reference의 편향을 줄이고 haplotype 단위 분석을 가능하게 함.",
        "question": "선형 reference로는 실험실 마우스 계통의 유전적 다양성을 담지 못하는데, graph reference로 read 정렬과 variant calling을 개선할 수 있는가?",
        "key_result": "개체별 diploid genome이 예상 mosaic와 평균 99.2% 일치함. Diversity Outbred 개체에서는 매우 낮은 coverage에서도 상당한 재현성을 보임. FP에 정렬하면 GRCm38이나 mT2T보다 read 배치의 품질과 정확도가 높아지고 reference-allele bias가 줄며 variant calling 민감도가 올라감.",
        "why_for_us": "reference-allele bias를 줄이는 pangenome 접근은 allele-specific expression 분석과 T2T 기반 reference panel 구상에 직접 연결됨.",
        "limitations": "19개 계통의 draft 수준임. 인간이 아닌 마우스 모델이라 인간 cohort에는 바로 적용되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Uncovering directionally and temporally variable genes with STAVAG.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43086391/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43086391/",
        "doi": "https://doi.org/10.1038/s41588-026-02853-y",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Shen Q",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "DVG와 TVG 개념을 새로 정의함",
          "공간 또는 시간 정보를 모델링해 DVG와 TVG를 찾는 통합 프레임워크 STAVAG를 제안함",
          "종양 미세환경, 3차원 뇌 데이터, 플라나리아 재생, 심근경색 진행, 조직 발생, 마우스 태반 형성과 배아 발생에 적용함"
        ],
        "concepts": [
          "cell-cell-communication"
        ],
        "tldr": "공간 전사체에서 공간 변이 유전자(SVG)를 넘어, 생물학적 축을 따라 변하는 방향성 변이 유전자(DVG)와 시간에 따라 변하는 유전자(TVG)를 찾는 STAVAG 프레임워크.",
        "question": "SVG는 기존 생물학적 축과 맞추기 어렵고 기전 해석이 어려운데, 공간 또는 시간 정보를 모델링해 해석 가능한 유전자 집합을 찾을 수 있는가?",
        "key_result": "종양 미세환경의 악성-면역-기질 구조와 맞는 예후 관련 유전자 모듈을 찾았음. 플라나리아 재생을 조절하는 극성 유전자 12개를 검출함. 심근경색 초급성기의 후보 바이오마커 TVG를 제시함.",
        "why_for_us": "공간 전사체 분석과 종양 미세환경(TME) 연구에서 SVG 대안으로 쓸 수 있는 방법임. 시간 축 데이터에도 적용 가능함.",
        "limitations": "초록만으로는 계산 비용, 다른 SVG 방법과의 정량 비교, 입력 데이터 요구조건을 알 수 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A unified framework for scalable differential testing for spatial omics.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43073517/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43073517/",
        "doi": "https://doi.org/10.1038/s41587-026-03284-0",
        "journal": "Nature biotechnology",
        "year": "2026",
        "author": "Mason K",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "spot 안의 세포 유형 혼합을 고려하는 mixture-aware GLM인 spotGLM을 제안함. count 발현, binomial isoform 비율, 연속형 chromatin accessibility 점수를 하나의 통계 틀로 다룸.",
          "검정력을 유지하면서 데이터를 압축하는 SPARROW로 추론을 확장함.",
          "대장암과 마우스 신장의 Visium HD, 마우스 olfactory bulb의 long-read 공간 RNA-seq, 마우스 뇌의 spatial ATAC-seq에 적용함."
        ],
        "concepts": [
          "cell-type-deconvolution",
          "count-based-deg",
          "alternative-splicing",
          "atac-seq",
          "chromatin-accessibility"
        ],
        "tldr": "공간 omics에서 세포 유형과 주변 niche에 따라 달라지는 feature를 찾는 GLM 프레임워크 spotGLM과 확장성 전략 SPARROW.",
        "question": "count 기반이 아닌 modality까지 포함해, 대용량 공간 데이터에서 세포 유형 특이적 niche 효과를 검정할 수 있는가?",
        "key_result": "Visium HD에서 세포 유형 특이적 niche 효과를 찾고 serial-slice 교차 플랫폼으로 검증함. 세포 유형 특이적 isoform switching과 regulatory motif accessibility의 공간 변이도 확인함.",
        "why_for_us": "공간 데이터의 세포 유형 deconvolution과 differential testing을 결합한 방법이라 spatial 분석과 대장암 TME 연구에 쓸 수 있음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Cell-Type-Specific Cell-Free DNA methylation profiling of central nervous system injury and inflammatory cell turnover in schizophrenia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43079002/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43079002/",
        "doi": "https://doi.org/10.1038/s41380-026-03957-x",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Hart S",
        "rating": 4,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "조현병 스펙트럼 환자 165명, 다른 정신질환 52명, 대조군 68명의 혈장 cfDNA를 분석함",
          "세포 유형 특이적 메틸화 패턴으로 cfDNA 조직 기원을 추정함",
          "39명은 입원 시와 3주 후에 추적 측정함"
        ],
        "concepts": [
          "cell-type-deconvolution",
          "differential-methylation"
        ],
        "tldr": "세포 유형 특이적 DNA 메틸화로 cfDNA의 조직 기원을 추정해 조현병에서 뇌·면역 세포 유래 cfDNA 증가를 보인 연구.",
        "question": "cfDNA 메틸화 프로파일이 조현병의 신경·면역 세포 turnover를 반영하는가?",
        "key_result": "환자에서 cfDNA 농도가 높았음(p=0.0006). 뉴런(p<0.0001)과 astrocyte(p=0.015) 유래 cfDNA가 증가했고, 호중구·단핵구·B세포·T세포 유래 cfDNA도 증가했음(p<0.0001). Treg 유래는 변화가 없었음. 조현병 대 대조군 AUC는 0.76, 다른 정신질환과의 구분은 AUC 0.62였음. 추적 시 면역 유래 cfDNA는 대조군 수준으로 감소했지만 뇌 유래 cfDNA는 높게 유지됨. 항정신병약이나 약물 사용으로는 설명되지 않음.",
        "why_for_us": "메틸화 기반 cell-type deconvolution을 cfDNA에 적용한 사례이며 MDD·SCZ 바이오마커 연구에 참고가 됨.",
        "limitations": "다른 정신질환과의 구분력이 낮음(AUC 0.62). 두 병원의 표본이며 추적 하위군은 39명임.",
        "reuse": "",
        "next_step": "초록에서는 기전 연구와 새로운 바이오마커로의 활용 가능성을 언급함."
      },
      {
        "title": "Transcription from megabase-scale heterochromatin generates neural barcodes.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43086444/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43086444/",
        "doi": "https://doi.org/10.1038/s41586-026-11311-y",
        "journal": "Nature",
        "year": "2026",
        "author": "Buckley A",
        "rating": 3,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "RNA 표지, single-molecule chromatin tracing, STORM을 결합함",
          "마우스에서 유전적 교란으로 locus 구조 형성 요인을 시험함"
        ],
        "concepts": [
          "3d-genome-organization",
          "cis-regulatory-element-mapping",
          "chromatin-accessibility"
        ],
        "tldr": "Pcdh 유전자 클러스터가 메가베이스 규모의 응축된 heterochromatin 도메인 안에서 전사되어 신경 barcode를 만드는 기전을 보인 연구.",
        "question": "같은 heterochromatin 환경이 어떻게 유전자를 억제하면서 동시에 확률적 활성화를 허용하는가?",
        "key_result": "Pcdh 유전자가 활성화될 때 compact heterochromatin 도메인이 형성되고 전사는 그 안에서 일어나 하류 유전자까지 read-through함. 원거리 enhancer가 도메인에 접근해야 함. DNA loop extrusion은 enhancer가 heterochromatin을 뚫게 하고, heterochromatin 기반 compartmentalization은 enhancer-promoter 탐색 공간을 넓힘.",
        "why_for_us": "enhancer-promoter 접촉과 3D 게놈 구조가 발현 조절에 미치는 영향을 해석하는 관점을 제공함.",
        "limitations": "마우스 신경 발달 모델의 단일 locus 연구로, 인간 질환 변이와의 연결은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Autoantibody origins in lupus and upon recurrence post CAR-T therapy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43072371/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43072371/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.045",
        "journal": "Cell",
        "year": "2026",
        "author": "Grenov A",
        "rating": 5,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "단일유전자성 소아발병 루푸스 mouse 모델에서 molecular antibody tagging으로 자가항체 생산 세포의 수명을 추적함",
          "비장의 plasma cell 저장소를 조사하고 루푸스 환자 조직에서 혈관 주변 농축을 확인함",
          "anti-CD19와 anti-BCMA CAR-T 치료 후 재발한 자가항체의 기원 clone을 비교함"
        ],
        "concepts": [
          "car-t-in-autoimmunity",
          "b-cell-depletion-therapy",
          "b-cell-tolerance-autoreactivity"
        ],
        "tldr": "루푸스 mouse 모델에서 자가항체를 만드는 plasma cell은 수명이 짧고, 장수하는 B cell 집단에서 T-bet 의존 전구세포를 거쳐 계속 보충됨. CAR-T 후 재발하는 자가항체의 기원이 치료 표적에 따라 달라짐.",
        "question": "anti-CD19 CAR-T로 B cell을 제거하면 루푸스가 관해되는데, 병을 유지하는 것이 장수 plasma cell이라는 기존 관점과 어떻게 맞는가?",
        "key_result": "자가항체 생산 plasma cell은 수명이 짧아 T-bet 의존 전구세포에서 계속 보충되어야 함. anti-CD19 CAR-T 뒤 재발 자가항체는 새로 생긴 B cell에서만 나왔음. anti-BCMA CAR-T 뒤에는 치료 저항성 clone에서도 나왔음. 두 CAR-T 모두 anti-DNA 항체를 제거함.",
        "why_for_us": "CAR-T 자가면역 적용과 B cell 관용·자가반응성 연구 주제에 직접 연결됨. 병인의 핵심이 plasma cell 수명이 아니라 B cell→plasma cell 분화 지속이라는 틀을 제공함.",
        "limitations": "초록 기준으로 mouse 모델 중심이며 환자 근거는 비장 조직의 혈관 주변 농축 관찰에 한정됨. 사람 CAR-T 재발 clone 분석 여부는 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Giant-Cell Arteritis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43084788/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43084788/",
        "doi": "https://doi.org/10.1056/NEJMra2605238",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Buttgereit F",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "병인, 임상 양상, 진단, 관리 전반을 검토함",
          "혈관 영상과 면역병인 연구 진전, IL-6 수용체 및 JAK 억제제 등 표적 치료를 정리함"
        ],
        "concepts": [
          "cytokine-signaling-networks"
        ],
        "tldr": "거대세포동맥염의 병인, 임상상, 진단, 치료를 정리한 NEJM 리뷰.",
        "question": "거대세포동맥염의 최신 면역병인 이해와 표적 치료는 어디까지 왔는가?",
        "key_result": "glucocorticoid가 치료의 기본이지만 장기 투여에 따른 독성과 재발이 문제임. IL-6 수용체 억제제와 JAK 억제제가 표적 치료로 개발됨.",
        "why_for_us": "대혈관 혈관염이라는 자가면역 질환의 면역병인과 치료 표적을 개괄하는 자료임.",
        "limitations": "임상 리뷰이며 오믹스·유전학 내용은 초록에 명시 없음.",
        "reuse": "",
        "next_step": "초록에서는 추가 연구가 필요한 불확실한 영역이 있다고만 언급함."
      },
      {
        "title": "AI-based digital pathology defines spatial border ecosystems in triple-negative breast cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43097611/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43097611/",
        "doi": "https://doi.org/10.1126/science.aei6252",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Zhang H",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "AI 기반 디지털 병리로 종양 경계 유형을 분류함",
          "공간 멀티오믹스로 각 경계의 공간 niche와 분자 기전을 해석함"
        ],
        "concepts": [
          "cell-cell-communication",
          "cancer-immunity-cycle",
          "cancer-associated-fibroblasts"
        ],
        "tldr": "TNBC의 침윤성 종양 경계를 AI 디지털 병리와 공간 멀티오믹스로 분석해 5개의 border ecosystem을 정의한 연구.",
        "question": "TNBC의 침윤 경계는 어떤 공간적 생태계로 구성되며 예후·면역치료 반응과 어떻게 연결되는가?",
        "key_result": "5개 border ecosystem이 확인되었고 그중 3개가 예후와 연관됨. 면역 침윤 경계는 triadic immune niche를 가지며 좋은 예후와 면역치료 민감성과 관련됨. 종양-기질 경계는 MIF 관련 특성을 가짐(초록이 잘려 이후 내용은 확인 불가).",
        "why_for_us": "BRCA 공간 오믹스와 TME 연구에서 경계 영역 정의 방식과 immune niche 해석을 참고할 수 있음.",
        "limitations": "초록이 중간에 잘려 있어 코호트 크기, 검증 방식, MIF 관련 결론은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Heterogeneity co-evolves with architecture to determine colon cancer outcome.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43086445/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43086445/",
        "doi": "https://doi.org/10.1038/s41586-026-11301-0",
        "journal": "Nature",
        "year": "2026",
        "author": "Bertillot F",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "조직 구조와 핵 형태를 subcellular 해상도로 정량하는 딥러닝 프레임워크를 개발함",
          "공간 전사체, multiplex immunofluorescence, 환자 유래 organoid와 통합함"
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "cell-cell-communication",
          "cancer-associated-fibroblasts"
        ],
        "tldr": "대장암에서 조직 구조와 암세포 상태가 함께 진화하며 예후를 결정함을 딥러닝과 공간 전사체로 보인 연구.",
        "question": "종양 내 이질성은 조직 구조와 어떻게 상호작용하며 생겨나고, 이를 예후 예측에 쓸 수 있는가?",
        "key_result": "조직 파편화가 압축력을 만들어 YAP을 활성화하고, 고전적 줄기세포 프로그램을 억제하며 fetal/regenerative 상태와 partial EMT 혼합 상태를 유도함. 이후 TGFβ 기반 종양-기질 소통이 이를 다양한 줄기세포·EMT 상태로 분화시킴. β-catenin 활성이 구조 신호에 대한 반응성을 조절함. 머신러닝 예측은 돌연변이 상태나 병기와 무관하게 예후를 예측함.",
        "why_for_us": "CRC 공간 전사체와 TROP2 프로젝트에서 구조-세포 상태 연계 분석과 예후 모델 구성에 참고됨.",
        "limitations": "코호트 규모와 외부 검증 성능은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Programmable immunity: Logic-gated CAR T cells for precision cancer therapy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43104122/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43104122/",
        "doi": "https://doi.org/10.1038/s41568-026-00994-0",
        "journal": "Nature reviews. Cancer",
        "year": "2026",
        "author": "Foisey MG",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "수용체 수준, 전사 수준, 게놈 삽입형 논리 게이트 구조의 설계 원리를 정리함",
          "안전성과 효능의 균형이 어떻게 달라지는지 검토함",
          "제조, 면역원성, 회로 안정성 같은 번역 장벽을 짚음"
        ],
        "concepts": [
          "car-t-solid-tumors",
          "car-t-in-autoimmunity"
        ],
        "tldr": "논리 게이트(Boolean) 회로를 CAR T 세포에 넣어 독성을 줄이고 고형암 성능을 높이는 설계 원리를 정리한 리뷰.",
        "question": "CAR T 세포의 전신 독성과 고형암에서의 낮은 효능을 논리 게이트 회로로 어떻게 해결할 수 있는가?",
        "key_result": "초록에 구체적 수치 없음. 여러 종양·미세환경 신호를 통합해 세포독성, 지속성, 페이로드 전달을 상황 의존적으로 조절할 수 있다는 개념 틀을 제시함.",
        "why_for_us": "car-t-solid-tumors와 TME 관련 주제에서 CAR T 설계 배경으로 참고할 수 있음.",
        "limitations": "리뷰이므로 자체 데이터가 없음. 초록에 정량 비교 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Immunotherapy response in TLS-positive solid tumors treated with regorafenib plus avelumab: the prospective, multicenter, open-label, phase 2 REGOMUNE trial.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43104111/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43104111/",
        "doi": "https://doi.org/10.1038/s43018-026-01275-3",
        "journal": "Nature cancer",
        "year": "2026",
        "author": "Cousin S",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "다기관 단일군 공개 2상 REGOMUNE의 TLS 양성 코호트를 보고함",
          "132명 스크리닝, 38명 치료, 34명 효능 평가함",
          "종양과 혈액을 탐색적으로 프로파일링함"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "antigen-processing-presentation"
        ],
        "tldr": "TLS 양성 고형암에서 regorafenib+avelumab 2상 시험이 6개월 무진행률 1차 목표를 달성함.",
        "question": "성숙 TLS 양성 진행성 고형암에서 regorafenib과 avelumab 병용이 효과가 있으며, 어떤 면역 특성이 반응과 연관되는가?",
        "key_result": "첫 29명 중 10명이 6개월 무진행으로 성공 기준(8)을 넘김. 전체 34명의 6개월 무진행률 35.3%(95% CI 19.8-53.5%), ORR 26.5%, 중앙 PFS 3.6개월, OS 8.6개월. 3-4등급 이상반응 23/38명. 이익은 항원제시 프로그램, TCF1-7 양성 T 세포 니치, 조기 전신 면역 재편과 연관됨.",
        "why_for_us": "종양면역 TME와 T 세포 상태 연구에서 TLS와 면역치료 반응의 임상 근거로 참고할 수 있음.",
        "limitations": "단일군 소규모이고 바이오마커는 탐색적임. 독립적인 전향 검증이 필요함.",
        "reuse": "",
        "next_step": "기능적 면역 특성에 대한 독립적 전향 검증이 필요하다고 언급함."
      },
      {
        "title": "Mitochondrial profiling links tumor genotype to metabolic and immune vulnerabilities in liver cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43097621/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43097621/",
        "doi": "https://doi.org/10.1126/science.aeb7608",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Unlu G",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "PLC 모델에서 미토콘드리아 대사체와 단백질을 함께 비교하는 mitochondrial profiling 플랫폼을 개발함",
          "PLC 6종을 분석해 oncogene별 미토콘드리아 대사 차이를 확인함"
        ],
        "concepts": [],
        "tldr": "원발성 간암(PLC) 모델 6종에서 미토콘드리아의 대사체와 단백질을 비교해, 미토콘드리아 대사가 종양의 oncogene 종류에 따라 정해짐을 보인 논문.",
        "question": "같은 조직 안에서 종양 유전자형(oncogene)마다 어떻게 서로 다른 대사 프로그램이 만들어지는가?",
        "key_result": "미토콘드리아 대사는 oncogene identity에 의해 결정됨. 제목에 따르면 이 차이가 대사 및 면역 취약성과 연결됨.",
        "why_for_us": "대사체와 단백질을 통합해 종양 유전자형과 대사·면역 표현형을 잇는 접근이라 멀티오믹스 통합과 암 면역 연구에 참고할 수 있음.",
        "limitations": "초록이 짧아 면역 취약성의 구체적 내용과 표본 규모는 확인되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Opportunities and pitfalls of cell-free DNA fragmentomics as a liquid biopsy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43086447/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43086447/",
        "doi": "https://doi.org/10.1038/s41571-026-01231-1",
        "journal": "Nature reviews. Clinical oncology",
        "year": "2026",
        "author": "Safrastyan A",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "cfDNA 단편화의 기전을 정리함",
          "전임상·임상 암 연구에서의 응용을 요약함",
          "흔한 함정과 해결 전략을 기술함",
          "보고 프레임워크 FRAME을 제안함"
        ],
        "concepts": [
          "chromatin-accessibility"
        ],
        "tldr": "cfDNA 단편화 패턴(fragmentomics)을 액체생검에 쓸 때의 기전, 응용, 함정을 정리하고 보고 지침 FRAME을 제안한 리뷰.",
        "question": "cfDNA fragmentomics를 임상에 확대하려면 어떤 교란 요인을 통제하고 어떻게 보고해야 하는가?",
        "key_result": "fragmentomics는 암의 검출, 위치 추정, 특성화에 민감한 접근이나 교란 변수 때문에 확장이 어려움. FRAME 도입으로 재현성이 높아질 것으로 제안됨.",
        "why_for_us": "뉴클레오솜 위치와 크로마틴 상태를 반영하는 cfDNA 분석은 후성유전체와 암 바이오마커 연구에 연결됨.",
        "limitations": "리뷰이므로 새 데이터는 없고 구체적 성능 수치는 초록에 명시 없음.",
        "reuse": "FRAME 보고 체크리스트를 cfDNA 분석 설계에 적용할 수 있음.",
        "next_step": ""
      },
      {
        "title": "Sacituzumab Tirumotecan plus Pembrolizumab in PD-L1-Negative Advanced NSCLC.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42929694/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42929694/",
        "doi": "https://doi.org/10.1056/NEJMoa2611280",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Zhou F",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "무작위 3상 공개라벨 시험에서 455명을 1:1로 배정함(병용 229명, 대조 226명)",
          "일차 평가변수는 blinded independent central review 기반 PFS, 이차는 OS로 둠"
        ],
        "concepts": [
          "cancer-immunity-cycle"
        ],
        "tldr": "PD-L1 음성 진행성 비편평 NSCLC 1차 치료에서 sacituzumab tirumotecan+pembrolizumab이 화학요법+pembrolizumab보다 PFS를 크게 늘림. 3상 중간분석 결과임.",
        "question": "PD-L1 음성 진행성 비편평 NSCLC에서 TROP2 표적 ADC와 pembrolizumab 병용이 표준 화학면역요법보다 나은가?",
        "key_result": "중앙 PFS 15.0개월 대 5.7개월(HR 0.49, 95% CI 0.36–0.65, P<0.001). 반응률 50.2% 대 47.3%, 반응 지속기간 13.6개월 대 6.8개월. OS HR 0.58(미성숙). 3등급 이상 이상반응 47.6% 대 60.6%.",
        "why_for_us": "면역치료 병용과 TROP2 표적 치료 임상 근거로 cancer immunology 및 TROP2 CRC 협업 맥락 참고 가능함.",
        "limitations": "중간분석이며 OS 데이터가 미성숙함. 추적기간 중앙값 9.7개월로 짧음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Genome-wide association analyses of suicidality identify 77 loci and implicate subcortical brain regions and synaptic pathways.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43104081/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43104081/",
        "doi": "https://doi.org/10.1038/s41588-026-02789-3",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Colbert SMC",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "54개 코호트에서 자살 사고(259,747 case), 시도(64,993), 사망(9,197), 행동(75,300)의 GWAS 메타분석을 수행함",
          "SNP heritability와 표현형 간 유전 상관을 추정함",
          "fine-mapping으로 원인 SNP와 유전자를 우선순위화하고 세포 유형·경로 enrichment를 분석함"
        ],
        "concepts": [
          "credible-set",
          "cross-ancestry-transferability",
          "brain-cell-type-vocabulary"
        ],
        "tldr": "자살 관련 표현형의 다중 조상 GWAS 메타분석으로 77개 locus를 찾고 피질하 뇌 영역과 시냅스 경로를 연결함.",
        "question": "자살성(suicidality)의 유전적 기반과 생물학적 경로는 무엇인가?",
        "key_result": "77개 locus(59개 신규). SNP heritability 2.0-6.7%. 표현형 간 유전 상관 0.70-0.88. fine-mapping으로 20개 credible gene을 제시함. 시냅스 경로와 편도체 흥분성 뉴런, medium spiny neuron, 해마 CA1-3 등 피질하 뉴런 집단에서 enrichment됨.",
        "why_for_us": "정신질환 GWAS, fine-mapping, 세포 유형 enrichment 워크플로의 최신 사례로 MDD 연구에 직접 참고됨.",
        "limitations": "",
        "reuse": "",
        "next_step": "자살 생물학 후속 연구의 기반이 된다고 언급함."
      },
      {
        "title": "Genetic analysis of the X chromosome in neurological disorders.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43104057/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43104057/",
        "doi": "https://doi.org/10.1038/s41582-026-01264-1",
        "journal": "Nature reviews. Neurology",
        "year": "2026",
        "author": "Traynor BJ",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "Lewy body dementia, ASD, ALS, AD, MS 등에서 XWAS 결과를 정리함",
          "hemizygosity, 용량 보상, X 불활성화 등 분석상 어려움을 논의함",
          "성 층화 eQTL과의 colocalization 등 기능 유전체 통합을 설명함"
        ],
        "concepts": [
          "colocalization",
          "brain-eqtl-grn"
        ],
        "tldr": "신경질환에서 X 염색체 전장 연관 분석(XWAS) 결과와 성 고려 기능 유전체 통합을 다룬 관점 논문.",
        "question": "X 염색체 유전 요인이 신경질환의 성별 차이에 어떻게 기여하며 어떻게 분석해야 하는가?",
        "key_result": "초록에 수치 없음. XWAS로 성 특이적·공유 X-linked 요인을 찾고, 성 층화 eQTL colocalization으로 원인 유전자·조절 경로·세포 유형을 좁힐 수 있다고 정리함.",
        "why_for_us": "GWAS에서 흔히 빠지는 X 염색체 처리와 성 층화 QTL colocalization 설계에 직접 참고됨.",
        "limitations": "관점 논문이라 새 분석 결과는 없음.",
        "reuse": "",
        "next_step": "성별 특이적 위험 예측과 맞춤 치료 전략으로 이어질 수 있다고 제시함."
      },
      {
        "title": "Neurotransmitter pathway-specific polygenic risk for psychiatric disorders and brain morphology in adolescents.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43086321/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43086321/",
        "doi": "https://doi.org/10.1038/s41380-026-03962-0",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Koc D",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "ABCD와 Generation R의 유럽계 8591명(뇌 영상 13,551건)을 대상으로 함",
          "ADHD·SCZ·MDD의 genome-wide PGS와 4개 경로별 PGS를 계산함",
          "선형 혼합효과 모형으로 vertex-wise mega-analysis를 수행해 피질 표면적과 두께를 분석함"
        ],
        "concepts": [
          "cross-ancestry-transferability"
        ],
        "tldr": "ADHD·SCZ·MDD의 PGS를 glutamate·GABA·dopamine·serotonin 경로별로 나누어 청소년 피질 표면적과의 연관을 본 연구.",
        "question": "신경전달물질 경로 특이적 PGS가 genome-wide PGS보다 청소년 뇌 형태 변이를 더 구체적으로 설명하는가?",
        "key_result": "ADHD는 genome-wide PGS에서 82,508 mm², 경로별 PGS에서 최대 10,237 mm²의 표면적 감소 cluster가 나옴. SCZ는 경로별 PGS의 cluster 합이 4302 mm²로 genome-wide PGS의 1129 mm²보다 컸음. SCZ의 serotonin PGS는 lingual gyrus 감소(1041 mm²), GABA PGS는 측두·대상 영역 증가(2004 mm²)와 연관됨. MDD의 genome-wide PGS는 전두측두엽 표면적 감소(4936 mm²)와 연관됨. 피질 두께와의 연관은 제한적이었음.",
        "why_for_us": "경로 단위로 PRS를 분할해 기능적 해석력을 높이는 접근이며, 정신질환 PRS와 뇌 표현형 연결에 참고가 됨.",
        "limitations": "유럽계에 한정됨. 피질 두께 연관은 약했고 경로 PGS의 SNP 수가 적음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The role of circadian clock dysfunction in Alzheimer disease pathogenesis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43104072/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43104072/",
        "doi": "https://doi.org/10.1038/s41583-026-01104-7",
        "journal": "Nature reviews. Neuroscience",
        "year": "2026",
        "author": "Sharma A",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "노화와 AD 병리가 세포 유형 특이적으로 유전자 발현 리듬을 재프로그램하는 근거를 검토함",
          "astrocyte와 microglia의 시계 유전자 조작 연구를 정리함",
          "수면, 노폐물 청소, 일주기 중재의 마우스 모델 효과를 논의함"
        ],
        "concepts": [
          "alpha-synuclein-proteostasis",
          "aging-genetics"
        ],
        "tldr": "일주기 시계 기능 이상과 알츠하이머병 병리의 양방향 관계를 정리한 리뷰.",
        "question": "일주기 시계 교란은 AD 병리 형성에 어떻게 기여하는가?",
        "key_result": "초록에 수치 없음. glia 시계가 반응성, 신경염증, 리소좀 기능, 지질 처리, Aβ·tau·α-synuclein 응집을 조절한다고 정리함.",
        "why_for_us": "AD 병리의 세포 유형 해상도 이해와 노화 맥락에서 배경으로 참고할 수 있음.",
        "limitations": "리뷰이며 인간 종단 연구 근거가 부족하다고 스스로 밝힘.",
        "reuse": "",
        "next_step": "인간 종단 연구와 세포 유형 해상도 실험이 필요하다고 제시함."
      },
      {
        "title": "Extracellular vesicles facilitate proteolytic fragmentation and maturation of tau fibrils in alzheimer's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43104008/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43104008/",
        "doi": "https://doi.org/10.1038/s41380-026-03967-9",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Sharma P",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "Braak VI AD 환자에서 영역별 tau 병리와 인지 취약성의 상관을 분석함",
          "인지 취약군과 회복군 유래 EV의 tau seeding 활성을 비교함",
          "인간 뇌 조직과 세포 모델로 EV 내 tau 절편화와 조립을 검증함"
        ],
        "concepts": [
          "alpha-synuclein-proteostasis"
        ],
        "tldr": "세포외 소포(EV) 안에서 cathepsin D가 tau fibril을 절편화하고 glypican-4가 조립을 촉진한다는 AD 기전 연구.",
        "question": "EV는 사람 뇌에서 tau를 어떻게 처리, 조립, 전파하는가?",
        "key_result": "전전두엽 tau 병리만 인지 취약성과 강하게 상관함. 취약군 EV의 seeding 활성이 더 높음. EV 안에서 cathepsin D가 core tau fibril을 만들고, glypican-4가 EV 내 조립을 촉진하며 knockdown 시 억제됨.",
        "why_for_us": "AD 단백질 병리 기전의 배경 근거로 참고할 수 있음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Epigenetic enzymes in autism spectrum disorder: a brain imaging study.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43099075/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43099075/",
        "doi": "https://doi.org/10.1038/s41380-026-03978-6",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Tseng CJ",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "HDAC를 표적으로 하는 방사성 추적자를 사용해 PET 영상을 촬영함",
          "ASD 군과 대조군의 뇌 영역별 HDAC 결합을 비교한 것으로 보임(초록이 중간에 잘려 상세 설계는 확인 불가)"
        ],
        "concepts": [
          "brain-region-map"
        ],
        "tldr": "ASD에서 histone deacetylase(HDAC) 수준을 살아 있는 뇌에서 PET으로 측정한 영상 연구. 사후 뇌 연구에서 보고된 후성유전 이상을 생체에서 확인하려는 시도임",
        "question": "ASD 환자의 뇌에서 HDAC 같은 후성유전 효소의 밀도가 대조군과 다른가?",
        "key_result": "초록이 잘려 있어 구체적 수치와 결과는 초록에 명시 없음",
        "why_for_us": "ASD의 후성유전 기전을 다루는 연구로, 랩의 ASD 유전·후성유전 데이터와 연결해 해석할 수 있음. HDAC 변화가 유전적 위험과 어떻게 맞물리는지 가설을 세우는 근거가 됨",
        "limitations": "PET 영상 기반이라 세포 유형 해상도가 없음. 초록이 잘려 표본 크기와 효과 크기는 확인 불가",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Human TRAF6 deficiency causes osteopetrosis, lymphoproliferation and immune deficiency.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43104082/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43104082/",
        "doi": "https://doi.org/10.1038/s41588-026-02833-2",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Hao Y",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "서로 다른 조상의 3개 가계에서 TRAF6 결핍 환자를 기술함",
          "환자의 임상 표현형(재발성 세균·바이러스 감염, 외배엽 이형성증, 골화석증 등)을 정리함"
        ],
        "concepts": [
          "cytokine-signaling-networks",
          "de-novo-variants"
        ],
        "tldr": "3개 가계에서 상염색체 열성 TRAF6 결핍이 골화석증, 림프증식, 면역결핍을 일으킴을 보고함.",
        "question": "사람에서 TRAF6는 면역에서 어떤 비중복적 역할을 하는가?",
        "key_result": "초록이 잘려 있어 상세 결과는 확인되지 않음. 생명을 위협하는 감염, 외배엽 이형성증, 골화석증이 보고됨.",
        "why_for_us": "선천·적응면역 신호의 인간 유전 결핍 사례로 cytokine-signaling 관련 배경 참고가 됨.",
        "limitations": "초록이 중간에 끊겨 CD4 관련 결과 등을 알 수 없음. 환자 수가 적음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Longitudinal mapping reveals stromal-immune mechanisms underlying reversal of bone marrow fibrosis in myelofibrosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43072369/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43072369/",
        "doi": "https://doi.org/10.1016/j.immuni.2026.10.017",
        "journal": "Immunity",
        "year": "2026",
        "author": "Benabid A",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "allo-HSCT 전후 골수 생검 29개의 단일세포 atlas를 구축함",
          "stromal·면역 세포 집단의 변화를 추적함"
        ],
        "concepts": [
          "cell-atlas",
          "cell-cell-communication",
          "cancer-associated-fibroblasts"
        ],
        "tldr": "골수섬유증 환자 29개 골수 생검으로 allo-HSCT 전후 longitudinal 단일세포 atlas를 만들어 섬유증 역전 기전을 분석함. Adipo-CAR 세포가 섬유증 관련 주된 stromal 집단이었음.",
        "question": "allo-HSCT 후 섬유증이 역전될 때 사람 골수 미세환경은 어떻게 재편되는가?",
        "key_result": "Adipogenic CXCL12-abundant reticular(Adipo-CAR) 세포가 섬유증과 연관된 주된 stromal 집단이며 SPP1 관련 염증성 재프로그래밍을 보임. 초록은 이후 내용이 잘림.",
        "why_for_us": "단일세포 atlas와 stromal-immune 상호작용, 섬유증 분석 방식을 참고할 수 있음. 질환 자체는 랩 도메인과 다소 거리가 있음.",
        "limitations": "초록이 중간에 끊겨 세부 결과를 알 수 없음.",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-11-22",
    "count": 31,
    "papers": [
      {
        "title": "Optimizing phenotype scale improves genetic analyses in large-scale biobanks.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43058210/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43058210/",
        "doi": "https://doi.org/10.1038/s41588-026-02826-1",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Huang Z",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "UK Biobank 복합형질 25개에 SIQReg를 적용해 기본 스케일과 비교함",
          "vQTL 같은 비가법 신호와 GWAS, TWAS, PRS 같은 가법 분석을 모두 평가함",
          "여러 ancestry 집단에서 결과가 재현되는지 확인함"
        ],
        "concepts": [
          "cross-ancestry-transferability"
        ],
        "tldr": "SIQReg는 표현형 분위수 간 이질성을 최소화하는 방식으로 데이터 기반 표현형 스케일을 학습하는 방법. 이 스케일 변환으로 가법·비가법 유전 분석이 모두 개선됨.",
        "question": "기본 표현형 스케일이 부적절하면 유전 구조 추론이 얼마나 왜곡되는가, 그리고 최적 스케일을 데이터에서 학습할 수 있는가?",
        "key_result": "25개 형질 중 24개에서 기본 스케일이 기각됨. 학습된 스케일은 대체로 기본과 로그 사이에 위치함. vQTL의 97%가 제거됨. GWAS locus 11%, TWAS 유전자 13% 증가, PRS 정확도 10% 향상, 고위험 개인 50% 추가 식별.",
        "why_for_us": "GWAS, PRS, TWAS를 수행할 때 표현형 변환 단계에 바로 적용할 수 있음. vQTL이나 상호작용 신호를 해석할 때 스케일 유발 가짜 신호를 걸러내는 데 쓸 수 있음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Regularized ensemble polygenic risk prediction with GWAS summary statistics.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43052484/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43052484/",
        "doi": "https://doi.org/10.1038/s41588-026-02844-z",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Zhao Z",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "다수의 후보 PRS 모델을 통합하는 regularized ensemble 프레임워크를 summary statistics만으로 구성함",
          "여러 형질과 인구집단에서 기존 최신 PRS 방법과 비교함"
        ],
        "concepts": [
          "cross-ancestry-transferability"
        ],
        "tldr": "GWAS summary statistics만으로 많은 후보 PRS 모델을 정규화 앙상블로 통합하는 통계 프레임워크임. 개별 수준 유전형 데이터가 필요 없음.",
        "question": "개별 수준 유전형 데이터 없이 GWAS summary statistics만으로 앙상블 PRS를 학습할 수 있는가?",
        "key_result": "여러 형질과 집단에서 ancestry 내·ancestry 간 모두 최신 PRS 방법보다 일관되게 높은 성능을 보임. 구체적 수치는 초록에 명시 없음.",
        "why_for_us": "multi-ancestry PRS의 마지막 단계인 앙상블을 개별 수준 데이터 없이 수행할 수 있어, 비유럽계 집단 PRS와 functional PRS 아이디어에 바로 적용 가능함.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multiancestry genome-wide association and integrative multiomics analyses implicate key pathways in endometriosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43064779/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43064779/",
        "doi": "https://doi.org/10.1038/s41588-026-02810-9",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Guare LA",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "비유럽 계통 32%를 포함한 100만 명 이상에서 GWAS meta-analysis를 수행함",
          "수술로 확인한 사례를 식별하는 새 알고리즘을 적용함",
          "동반질환 유전 연관 탐색과 세포 맥락별 발현 분석, 멀티오믹스 통합을 수행함"
        ],
        "concepts": [
          "cross-ancestry-transferability",
          "colocalization"
        ],
        "tldr": "Global Biobank Meta-analysis Initiative의 100만 명 이상 다계통 GWAS로 자궁내막증 58개 locus를 찾고 멀티오믹스로 314개 유전자를 제시함.",
        "question": "다계통 대규모 GWAS와 멀티오믹스 통합으로 자궁내막증의 유전적 기반과 기전을 얼마나 밝힐 수 있는가?",
        "key_result": "58개 영역 중 27개가 신규이며 아프리카계와 admixed American 특이 locus도 포함됨. 총 314개 유전자를 치료 표적 후보로 제시함.",
        "why_for_us": "다계통 GWAS, 세포 맥락별 발현 분석, 멀티오믹스 기반 유전자 우선순위화의 실제 사례로 참고할 수 있음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Principles and assumptions underlying domain detection in spatial transcriptomics.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43039958/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43039958/",
        "doi": "https://doi.org/10.1038/s41588-026-02812-7",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Panwar P",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "공간 오믹스 clustering 방법 47개를 검토함",
          "26개 그룹, 108개 변수로 방법 특성과 적용 범위를 추출함",
          "데이터 유형과 연구 질문에 따른 분석 decision tree를 만듦"
        ],
        "concepts": [
          "cell-clustering",
          "cell-type-annotation"
        ],
        "tldr": "공간 오믹스 clustering(도메인 검출) 방법 47개를 108개 변수로 비교하고 선택용 decision tree를 제시한 리뷰.",
        "question": "공간 전사체 데이터에서 조직 도메인을 찾을 때 어떤 방법을 어떤 조건에서 골라야 하는가?",
        "key_result": "알고리즘이 매우 다양해서 조직과 기술에 따라 방법의 적합성이 달라짐을 보임.",
        "why_for_us": "spatial 데이터 분석에서 clustering 방법을 고르는 기준으로 쓸 수 있음.",
        "limitations": "방법의 개념적 비교이며 초록 기준 새 벤치마크 성능 수치는 없음.",
        "reuse": "제시된 decision tree를 방법 선택에 사용할 수 있음.",
        "next_step": "방법 개발에서 남은 지식 공백을 지적함."
      },
      {
        "title": "Synovial DNA methylation signatures predict TNF inhibitor response in rheumatoid arthritis: an integrative multiomic and machine-learning analysis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43064605/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43064605/",
        "doi": "https://doi.org/10.1016/j.ard.2026.05.012",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Wang SS",
        "rating": 5,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "STRAP 임상시험의 etanercept 치료 환자에서 활막 methylation(n=54)과 RNA-seq(n=67)를 측정함",
          "병리 유형과 반응에 따른 differential methylation과 전사체 분석, 계층적 클러스터링을 수행함",
          "nested cross-validation으로 머신러닝 예측 모델을 학습함"
        ],
        "concepts": [
          "dna-methylation",
          "differential-methylation"
        ],
        "tldr": "RA 활막의 기저 DNA methylation이 TNF 억제제 반응을 예측하며, 전사체나 멀티오믹스 모델보다 성능이 좋음(median AUC 0.83).",
        "question": "기저 활막 DNA methylation과 전사체 중 어느 쪽이 TNFi 반응을 더 잘 예측하는가?",
        "key_result": "반응 관련 DMR이 44개 확인됨. 반응군에서 IL32, ARID5B, PRKCZ의 promoter가 저메틸화됨. methylation 단독 모델이 가장 높았고 25개 probe 패널이 예측을 주도함.",
        "why_for_us": "RA의 methylation 분석, DMR 탐색, 멀티오믹스 예측 모델 구축 사례로 직접 참고할 수 있음.",
        "limitations": "표본 수가 작고 치료 전후 쌍 표본은 일부임(methylation 14, RNA-seq 20). 외부 검증 여부는 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Epigenetics in inflammatory bowel disease: from mechanistic insights to personalized therapeutic strategies.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43040008/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43040008/",
        "doi": "https://doi.org/10.1038/s41575-026-01275-9",
        "journal": "Nature reviews. Gastroenterology & hepatology",
        "year": "2026",
        "author": "Antunes CSR",
        "rating": 4,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "혈액 및 조직 기반 methylation 연구에서 재현되는 조절 signature를 정리함",
          "exposome이 methylation 양상을 형성하는 방식을 검토함",
          "진단, 예후, 치료 반응 예측 응용을 평가함"
        ],
        "concepts": [
          "dna-methylation",
          "differential-methylation",
          "barrier-tissue-immunity"
        ],
        "tldr": "염증성 장질환(IBD)의 혈액·조직 methylation 연구를 종합하고 exposome, 인과추론, 다중오믹스, 단일세포 기술의 활용을 논한 리뷰.",
        "question": "epigenetic 조절이 IBD의 유전 위험과 환경 노출을 어떻게 연결하며 임상에 어떻게 쓰일 수 있는가?",
        "key_result": "GWAS는 300개 이상 locus를 찾았지만 흔한 변이와 유전 위험 점수는 질환 liability의 일부만 설명하며, epigenetic이 이 간극을 메우는 틀로 제시됨.",
        "why_for_us": "methylation 분석, MR 같은 인과추론, 다중오믹스 통합을 면역매개 질환에 적용하는 설계 참고가 됨.",
        "limitations": "리뷰라서 새 분석 결과가 없음. 수치는 초록에 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "D4Z4 methylation and genetic modifiers influence severity in a facioscapulohumeral muscular dystrophy kindred.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43039018/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43039018/",
        "doi": "https://doi.org/10.1093/brain/awag124",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Butterfield RJ",
        "rating": 4,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "6세대 이상 가계 K1462에서 139명의 5RU founder allele 보유를 확인함",
          "nanopore Cas9-targeted sequencing으로 수축된 D4Z4 array의 CpG 메틸화를 염기 해상도로 측정함",
          "최대 38년 간격의 혈액 DNA로 메틸화의 개인 내 안정성을 종단 분석함",
          "WGS로 FSHD2 관련 유전자의 rare variant를 검사함",
          "D4Z4 메틸화 수준에 대해 pedigree 기반 GWAS를 수행함"
        ],
        "concepts": [
          "dna-methylation",
          "differential-methylation"
        ],
        "tldr": "FSHD 대가계(K1462)에서 D4Z4 CpG 메틸화 수준이 개인 간에 크게 다르고 임상 중증도와 역상관함. 가계 기반 GWAS에서 HDGFL3 locus가 메틸화 수준과 연관됨.",
        "question": "같은 5RU D4Z4 수축 allele를 가진 FSHD 환자들 사이의 중증도 차이를 D4Z4 메틸화와 유전 modifier로 설명할 수 있는가?",
        "key_result": "5RU allele의 penetrance는 완전하지만 중증도는 크게 다름. 메틸화는 개인 내에서 안정적이고 개인 간 차이가 크며 중증도와 강한 역상관을 보임. rare variant로는 설명되지 않았고, 15번 염색체의 HDGFL3 promoter 및 5' 영역 변이가 genome-wide significant하게 메틸화 증가와 연관됨.",
        "why_for_us": "mQTL 성격의 가계 기반 메틸화 GWAS와 long-read 메틸화 측정을 결합한 사례로, 신경근육 질환의 후성유전 modifier 분석 설계에 참고할 수 있음.",
        "limitations": "초록 기준으로 단일 가계라 일반화에 한계가 있고, 발견된 HDGFL3 locus의 기능 검증은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Evolutionary lineage-specific and heterochromatin-independent repression of transposon-derived sequences.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43045848/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43045848/",
        "doi": "https://doi.org/10.1038/s41588-026-02823-4",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Matsushima W",
        "rating": 3,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "양막류에서 SZFP 유전자 repertoire가 계통 특이적으로 확장되고 DNA 인식 특이성이 분화했음을 분석함",
          "인간 SZFP 결합 위치를 포괄적으로 규명함",
          "SZFP 결합 위치의 chromatin 상태와 pioneer factor(SOX2, POU5F1), SWI/SNF에 대한 저항성을 검사함"
        ],
        "concepts": [
          "chip-seq",
          "chromatin-accessibility",
          "cis-regulatory-element-mapping",
          "atac-seq"
        ],
        "tldr": "SCAN domain zinc-finger protein(SZFP)이 전이인자 유래 조절 서열을 H3K9me3·H3K27me3 없이 억제한다는 연구. 계통 특이적으로 확장된 억제 체계를 밝힘.",
        "question": "KZFP 기반 heterochromatin 억제 외에 전이인자 유래 조절 서열은 어떻게 통제되는가?",
        "key_result": "SZFP는 시기가 맞는 TE subfamily 유래 조절 요소에 결합함. 결합 위치는 H3K9me3·H3K27me3 없이 접근 불가능한 nucleosome 연관 chromatin이었고, SOX2·POU5F1과 SWI/SNF에 의한 개방에도 저항함.",
        "why_for_us": "ChIP-seq·chromatin accessibility 분석과 HERV 등 TE 재활성화 주제와 연결됨.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Different, yet similar - shared features and functional crosstalk between H3K9me3 and H3K27me3 heterochromatin.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43045791/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43045791/",
        "doi": "https://doi.org/10.1038/s41580-026-01048-x",
        "journal": "Nature reviews. Molecular cell biology",
        "year": "2026",
        "author": "Barral A",
        "rating": 3,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "두 heterochromatin의 표적 선택, 염색질 압축, 전사 억제 기제를 비교함",
          "발생 중 서로를 대체해 유전자와 repeat 억제를 유지하는 사례를 검토함",
          "두 표지가 같은 서열에 함께 존재하는 경우를 논의함"
        ],
        "concepts": [
          "chip-seq",
          "chromatin-accessibility"
        ],
        "tldr": "H3K9me3와 H3K27me3 heterochromatin이 작용 기제를 공유하고 서로를 대체할 수 있다는 점을 정리한 리뷰.",
        "question": "H3K9me3와 H3K27me3 heterochromatin은 정말 서로 다른 기제로 작동하는가?",
        "key_result": "두 heterochromatin이 공통점이 많고 공통 진화적 기원을 가진다고 제안함.",
        "why_for_us": "histone mark ChIP-seq 해석과 repeat·HERV 억제 맥락의 배경 지식.",
        "limitations": "리뷰라서 새 데이터는 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The musculin-DUSP22 axis drives a mechanically hyperactive cytotoxic program in CD8⁺ T cells to promote SLE progression.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43067572/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43067572/",
        "doi": "https://doi.org/10.1016/j.ard.2026.10.3176",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Wen D",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "사람과 마우스 단일세포 RNA 시퀀싱, traction force microscopy, ATAC-seq, CUT&Tag를 조합함",
          "R848 유도 루푸스 모델에서 Msc knockout 마우스를 새로 만들어 사용함"
        ],
        "concepts": [
          "atac-seq",
          "chromatin-accessibility",
          "b-cell-depletion-therapy",
          "disease-associated-cell-states"
        ],
        "tldr": "SLE의 CD8⁺ T 세포에서 p300 매개 후성유전 변화로 MSC가 올라가고, MSC가 DUSP22를 억제해 세포독성과 기계적 힘이 함께 과활성화됨.",
        "question": "SLE에서 CD8⁺ T 세포의 병원성을 만드는 내재적 분자·물리적 특성은 무엇이며, 치료 저항성과 어떻게 이어지는가?",
        "key_result": "Msc를 제거하면 DUSP22 발현이 회복되고 세포골격 동역학이 정상화되며 루푸스 진행과 CD8⁺ T 세포의 신장 침윤이 크게 줄어듦. 기저 traction force가 높고 MSC-DUSP22 신호가 활성인 환자는 belimumab에 저항성을 보임.",
        "why_for_us": "SLE의 T 세포 상태를 후성유전체와 단일세포 수준에서 연결한 사례이며, 신장 침윤과 치료 반응 예측 바이오마커를 함께 다룸.",
        "limitations": "초록에 환자 수 등 규모가 명시되지 않음. 기계적 힘 측정이 임상에 적용 가능한지는 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Citrullinated antigens induce TLR4-mediated cross-presentation to drive cytotoxic anti-citrullinated antigen CD8⁺ T cell responses in rheumatoid arthritis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43064606/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43064606/",
        "doi": "https://doi.org/10.1016/j.ard.2026.10.3178",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Moon JS",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "RA 혈액과 활막 T 세포에 단일세포 RNA 시퀀싱과 TCR 레퍼토리 분석을 수행함",
          "구강 세균이 유도하는 NET 형성과 citrullinated 항원 생성을 평가함",
          "MoDC와 ACPA⁺ B 세포의 cross-presentation을 공배양으로 평가하고 TLR4·IRAK4 억제제를 사용함"
        ],
        "concepts": [
          "antigen-processing-presentation",
          "b-cell-tolerance-autoreactivity",
          "cell-cell-communication"
        ],
        "tldr": "RA에서 citrullinated 항원이 TLR4 의존적으로 cross-presentation되어 HLA class I 의존적 세포독성 CD8⁺ T 세포 반응을 일으킴.",
        "question": "citrullinated 항원은 어떤 기전으로 RA의 세포독성 CD8⁺ T 세포를 활성화하는가?",
        "key_result": "혈액과 활막에 공유되는 클론 확장 세포독성 CD8⁺ T 세포가 확인되고 활막에는 GZMB⁺IFNG⁺ effector가 많음. TLR4 신호는 반응을 증강하고 IRAK4 억제는 이를 억제함. 자가반응 B 세포가 분비하는 IL-8은 CXCR1/2⁺ CD8⁺ T 세포를 불러 모을 수 있음.",
        "why_for_us": "RA의 B 세포와 T 세포 상호작용, HLA class I 항원 제시, 단일세포 TCR 분석을 함께 다룸.",
        "limitations": "주로 in vitro 공배양에 기반함. 환자 수는 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "CD19 CAR T cell therapy alters disease-associated immune signatures in multiple sclerosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43057228/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43057228/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.044",
        "journal": "Cell",
        "year": "2026",
        "author": "Fischbach F",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "진행형 또는 재발-완화형 MS 환자 5명에게 자가 CD19 CAR T를 투여함",
          "안전성, CNS 생체이용률, 구획별 효과를 평가함",
          "CSF와 말초혈의 B cell·CAR T 세포 프로파일을 비교함"
        ],
        "concepts": [],
        "tldr": "MS 환자 5명에게 자가 CD19 CAR T를 투여해 CSF 내 B cell 구성과 면역 신호가 바뀜을 보인 초기 임상 연구",
        "question": "CD19 CAR T 세포가 CNS에 접근해 구획 특이적으로 면역을 조절하는가?",
        "key_result": "CSF의 B cell pool이 재구성되고 CSF 체액성 바이오마커가 지속적으로 감소함. CSF에 침투한 CAR T 세포는 phosphodiesterase 7B를 선택적으로 올렸고, 재구성된 말초 B cell은 cytokine·homing 프로파일이 달랐음.",
        "why_for_us": "자가면역질환에서 CAR T와 B cell 제거 치료의 조직 구획별 효과를 보여 주는 사례임.",
        "limitations": "환자 5명의 소규모 연구이며 효능과 지속성은 대조 임상시험이 필요함.",
        "reuse": "",
        "next_step": "안전성, 지속성, 효능을 검증할 대조 임상시험을 제안함."
      },
      {
        "title": "Prediction-aided tapering in rheumatoid arthritis patients treated with biOlogicals (PATIO): a randomised controlled trial.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43045565/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43045565/",
        "doi": "https://doi.org/10.1016/j.ard.2026.10.3180",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Fadaei S",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "지속적 저질병활성도 RA 환자 162명(군당 81명)을 1:1로 DGDO 단독군과 DGDO+예측모델군에 배정함",
          "다기관 개방표지 우월성 시험이며 18개월 추적함",
          "일차 평가변수는 환자당 flare 횟수였고 이차로 major flare, DAS28-CRP 경과, bDMARD 용량 비율, 감염, 환자보고 결과를 봄"
        ],
        "concepts": [],
        "tldr": "RA 환자의 bDMARD 감량에 flare 위험 예측 모델을 쓰는 전략이 기존 질병활성도 기반 용량 조절보다 나은지 본 무작위 대조시험. 이득이 확인되지 않음",
        "question": "동적 예측 모델로 3개월마다 flare 위험을 추정해 감량을 보조하면, 질병활성도 기반 용량 최적화(DGDO)보다 flare가 줄어드는가?",
        "key_result": "환자당 평균 flare는 예측군 1.00, DGDO군 0.73(rate ratio 1.32, 95% CI 0.90-1.95). 어떤 flare든 겪은 비율은 57% 대 44%, major flare는 22% 대 15%. DAS28-CRP 경과, 용량 감소, 감염률은 두 군이 비슷했음. 감량 권고를 따르지 않은 방문이 23%였음",
        "why_for_us": "RA 치료 반응·flare 예측 모델을 임상에 옮길 때 전향적 검증이 필요하다는 사례. 예측 모델 기반 환자 층화 아이디어의 한계를 가늠하는 참고 자료",
        "limitations": "개방표지 설계이고 사용한 모델의 정확도가 충분하지 않았을 가능성이 있음. 권고 불이행이 많아 효과 판단이 흐려짐",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Conservation of the tumour microenvironment across organs and species.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43052431/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43052431/",
        "doi": "https://doi.org/10.1038/s41586-026-11270-4",
        "journal": "Nature",
        "year": "2026",
        "author": "Januszyk M",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "공개 단일세포 전사체 데이터셋 수천 개를 알고리즘으로 스크리닝해 기질·면역 시그니처를 찾음",
          "42개 암종, 사람·마우스 종양 샘플 2,000개 이상에서 pan-cancer 비교를 수행함",
          "결과를 인터랙티브 웹 아틀라스와 소프트웨어 패키지 scTME로 공개함"
        ],
        "concepts": [
          "cell-atlas",
          "cancer-associated-fibroblasts",
          "disease-associated-cell-states",
          "cell-type-annotation",
          "cross-species-cell-type-evolution",
          "cancer-immunity-cycle"
        ],
        "tldr": "수천 개의 공개 단일세포 RNA 데이터를 알고리즘으로 선별해 42개 암종, 2,000개 이상의 사람·마우스 종양 샘플에서 보존된 TME 숙주세포(기질·면역) 전사 프로그램을 정리함. 결과는 웹 아틀라스(tmeatlas.stanford.edu)와 scTME 패키지로 공개됨.",
        "question": "서로 다른 암종과 종(사람·마우스)에서 종양에 대한 숙주 기질·면역세포의 전사 반응은 어느 정도 보존되어 있는가?",
        "key_result": "42개 암종과 2,000개 이상의 사람·마우스 종양 샘플에서 악성 종양에 대한 숙주세포 전사 프로그래밍의 보존된 특징을 보임.",
        "why_for_us": "T cell exhaustion, TME, CAF 등 암 면역 관심사와 직결되며, 종양 단일세포 데이터의 참조 아틀라스로 쓸 수 있음.",
        "limitations": "초록만으로는 개별 세포 유형별 효과나 검증 방식을 알 수 없음. 공개 데이터 기반이라 배치·메타데이터 이질성이 있을 수 있음.",
        "reuse": "scTME 패키지와 tmeatlas.stanford.edu 아틀라스를 TME 세포 상태 주석의 참조로 쓸 수 있음.",
        "next_step": ""
      },
      {
        "title": "A comprehensive proteogenomic, immunopeptidomic, and metabolomic atlas decodes immunogenicity in cutaneous melanoma.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43043388/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43043388/",
        "doi": "https://doi.org/10.1158/2159-8290.CD-26-0302",
        "journal": "Cancer discovery",
        "year": "2026",
        "author": "Gong J",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "183개 피부 흑색종에서 immunopeptidomics, metabolomics, ubiquitylomics, glycoproteomics를 포함한 13개 오믹스 층을 프로파일링함",
          "HLA-I 면역펩티돔과 CD8+ T 세포 침윤의 관계를 분석함",
          "원발과 전이 종양의 대사체 프로파일을 비교함"
        ],
        "concepts": [
          "antigen-processing-presentation",
          "cancer-immune-escape-hla",
          "cancer-immunity-cycle"
        ],
        "tldr": "피부 흑색종 183例를 13개 오믹스 층으로 분석해 종양 면역원성의 체계적 지도를 만든 멀티오믹스 아틀라스",
        "question": "돌연변이 부담, 항원, 전사 후·번역 후 조절이 면역 결과와 어떻게 연결되는가?",
        "key_result": "종양 항원과 CD8+ T 세포 침윤이 상관됨. 원발 종양과 전이 종양은 ether-linked lipid와 미토콘드리아 대사 프로파일이 서로 다름. IFN 경로의 ubiquitylation이 높고 AKT1이 활성화된 하위군은 생존이 나쁨. GPNMB glycosylation은 성별 특이적 생존과 연관되며 리소좀 관련 프로그램과 이어짐",
        "why_for_us": "프로테오믹스·대사체·HLA 항원 제시를 통합한 암 면역 사례. 멀티오믹스 통합과 면역치료 환자 층화의 참고 자료",
        "limitations": "관찰적 상관 중심이며 GPNMB의 성별 의존적 면역치료 반응은 가능성으로만 제시됨",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Targeting Neutrophil Extracellular Traps to Inhibit Colon Cancer Tumor Necrosis and Metastasis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43062121/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43062121/",
        "doi": "https://doi.org/10.1158/2159-8290.CD-25-0748",
        "journal": "Cancer discovery",
        "year": "2026",
        "author": "Gazzara ER",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "원발 CRC와 간 전이에 단일세포 RNA 시퀀싱과 spatial transcriptomics를 적용함",
          "환자 순환 neutrophil과 조직 내 NET 위치를 분석함",
          "mismatch repair-proficient 마우스 모델에서 유전적·약리적으로 NET을 억제함"
        ],
        "concepts": [
          "cell-cell-communication",
          "disease-associated-cell-states"
        ],
        "tldr": "CRC에서 neutrophil extracellular trap(NET)이 종양 괴사와 전이를 촉진하며, NET 억제가 전이를 줄이고 항암화학요법 효과를 높임.",
        "question": "CRC의 종양 괴사는 수동적 결과인가, 전이를 촉진하는 치료 표적인가?",
        "key_result": "괴사는 종양 크기와 무관하게 전이와 상관됨. NET-primed 및 CD177-low neutrophil이 증가하고, NET 억제로 괴사와 전이가 줄고 화학요법 효과가 커짐.",
        "why_for_us": "CRC에서 neutrophil과 TME를 단일세포와 공간 수준에서 본 연구로, 랩의 CRC 및 neutrophil 프로젝트와 관련됨.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Ferroptosis in cancer cells triggers PGE",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43052444/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43052444/",
        "doi": "https://doi.org/10.1038/s41586-026-11333-6",
        "journal": "Nature",
        "year": "2026",
        "author": "Ramsauer L",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "페롭토시스 암세포의 PGE2 생산 기전을 규명함",
          "지질 과산화에 의한 막 투과성 증가가 Ca2+ 유입과 p38 MAPK 활성화로 이어지는 경로를 밝힘",
          "PGE2 생산 또는 신호를 차단하고 cDC1과 CD8 T 세포 반응을 평가함"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "cancer-immune-escape-hla",
          "apoptosis-core-machinery"
        ],
        "tldr": "페롭토시스를 겪는 암세포가 PGE2를 비정상적으로 만들어 cDC1 매개 CD8 T 세포 반응을 억제함. 이 경로를 막으면 면역 회피가 풀림.",
        "question": "페롭토시스 유도 치료에서 암세포는 어떻게 항암 면역을 약화시키는가?",
        "key_result": "PGE2 생산 신호축은 세포 사멸과 분리 가능함. 이를 차단하면 페롭토시스에 의한 암세포 제거는 유지되면서 cDC1 매개 CD8 T 세포 반응이 회복되어 종양이 효과적으로 제거됨.",
        "why_for_us": "암 면역 회피와 면역치료 저항 기전을 다루므로 cancer immunology 관심사와 맞음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Systematic Characterization of Clinically Actionable Antibody-Drug Targets Across Solid Tumors to Advance Precision Oncology.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43049344/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43049344/",
        "doi": "https://doi.org/10.1158/2159-8290.CD-26-1021",
        "journal": "Cancer discovery",
        "year": "2026",
        "author": "Hu Z",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [],
        "concepts": [
          "cell-type-deconvolution",
          "cancer-immunity-cycle"
        ],
        "tldr": "고형암에서 임상적으로 쓸 수 있는 항체 약물 표적 87개를 transcriptome, proteome, spatial, 단일세포 데이터(32,000건 이상)로 통합 분석함. 표적 우선순위 점수 ReSort와 RNA-seq 표준화 틀 ANCHOR를 제안함.",
        "question": "항체 치료제 표적 87개의 발현 분포와 이질성을 통합하면 환자 선택을 더 정밀하게 할 수 있는가?",
        "key_result": "ReSort는 virtual basket·umbrella 시험 매칭을 가능하게 하고, 임상 검사와의 일치와 환자 유래 모델의 반응 예측을 보였다고 보고함.",
        "why_for_us": "다중 오믹스 통합과 암 면역·TME 맥락 분석의 사례이며, 종양 내 이질성과 면역 환경 해석에 참고가 됨.",
        "limitations": "초록만으로는 구체적 성능 수치와 검증 코호트 규모를 알 수 없음.",
        "reuse": "ANCHOR 좌표 참조 틀과 ReSort 점수를 환자 RNA-seq 표준화와 표적 우선순위 지정에 쓸 수 있음.",
        "next_step": ""
      },
      {
        "title": "Cancer vaccines in the era of immunotherapy: from antigen delivery to immune ecosystem engineering.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43045793/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43045793/",
        "doi": "https://doi.org/10.1038/s41571-026-01224-0",
        "journal": "Nature reviews. Clinical oncology",
        "year": "2026",
        "author": "Mouren AP",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "항원 선택과 제시, T cell priming, 종양 침윤, 면역 억제 저항으로 이어지는 병목을 검토함",
          "neoantigen 확인, 백신 기술, 면역 프로파일링, 전산생물학의 발전을 논의함",
          "차세대 백신 설계와 바이오마커, 치료 전략을 다룸"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "antigen-processing-presentation",
          "cancer-immune-escape-hla"
        ],
        "tldr": "치료용 암 백신이 면역 반응은 유도하지만 지속적 종양 통제로 이어지지 못하는 병목을 정리한 리뷰.",
        "question": "암 백신의 면역원성이 왜 지속적인 종양 통제로 이어지지 못하는가?",
        "key_result": "neoantigen 표적 백신은 이른 질환 단계에서 쓰거나 다른 면역치료와 병용할 때 임상 결과를 개선하는 근거가 나오고 있음.",
        "why_for_us": "암 면역(TME, 면역치료, 항원 제시) 관심 주제와 관련됨.",
        "limitations": "리뷰라서 새 데이터는 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Neoadjuvant nivolumab plus ipilimumab in surgically resectable hepatocellular carcinoma (PRIME-HCC): a prospective, phase 1b, single-arm trial and translational analyses.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43044626/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43044626/",
        "doi": "https://doi.org/10.1016/S1470-2045(26)00331-1",
        "journal": "The Lancet. Oncology",
        "year": "2026",
        "author": "D'Alessio A",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "초기 절제 가능 HCC 환자 33명에게 nivolumab(3 mg/kg, 2회)과 ipilimumab(1 mg/kg, 1회)을 수술 전에 투여함",
          "짝지은 종양 조직에 imaging mass cytometry와 공간 전사체 분석을 수행함",
          "말초 면역표현형, TCRβ 시퀀싱, 종양 비의존적 ctDNA 추적을 병행함"
        ],
        "concepts": [
          "cancer-immunity-cycle"
        ],
        "tldr": "절제 가능 간세포암에서 nivolumab+ipilimumab 수술 전 투여의 안전성을 본 1b상 단일군 시험. 말초 면역·종양 미세환경·ctDNA 변화를 함께 분석함",
        "question": "수술 전 nivolumab+ipilimumab은 안전한가, 그리고 말초 면역과 종양 미세환경은 어떻게 달라지는가?",
        "key_result": "trAE는 25명(76%)이었고 grade 3은 3명(9%)이며 grade 4-5는 없었음. 30명(91%)이 수술을 받았고 RECIST 객관적 반응률은 25%였음. 수술 후 ctDNA가 없으면 2년 무재발생존율이 82% 대 29%(p=0.049)였음. ctDNA 50% 이상 감소도 예후 개선과 연관됨(HR 0.14, p=0.039). 반응자에서 PD-1+ Ki-67+ CD8 T 세포가 말초에서 늘었음",
        "why_for_us": "T cell exhaustion 상태와 종양 미세환경을 공간 전사체·TCR 시퀀싱으로 묶어 본 면역치료 반응 사례",
        "limitations": "단일군 소규모 1b상이라 대조군이 없음. 초록이 중간에 끊겨 T 세포 하위집단 결과는 확인되지 않음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Integrated QTL mapping and CRISPR screening in pooled iPSC-derived microglia reveals genetic drivers of neurodegenerative risk.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43045849/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43045849/",
        "doi": "https://doi.org/10.1038/s41588-026-02843-0",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Perez-Alcantara M",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "261개 iPSC 주를 pool 상태로 iMGL로 분화시키고 분화, 식세포작용, 이동 표현형과 단일세포 전사체를 측정함",
          "deleterious variant burden 분석과 eQTL 분석을 수행함",
          "4개 신경퇴행 질환 GWAS와 colocalization을 수행함",
          "TREM2 등을 대상으로 CRISPR 스크린을 병행함",
          "염증 상태가 다른 iMGL 조건에서 변이 효과를 비교함"
        ],
        "concepts": [
          "colocalization",
          "crispr-enhancer-mapping",
          "brain-eqtl-grn",
          "disease-associated-cell-states",
          "brain-cell-atlas"
        ],
        "tldr": "261개 iPSC 주를 pooled iMGL(microglia-like)로 분화시켜 eQTL 지도와 CRISPR 스크린을 함께 만든 연구. 신경퇴행 GWAS locus의 표적 유전자와 세포 표현형을 연결함.",
        "question": "신경퇴행 질환 위험 변이는 microglia에서 어떤 유전자와 세포 표현형(식세포작용 등)을 통해 작용하는가?",
        "key_result": "burden 분석에서 microglia 표현형에 영향을 주는 유전자 36개를 찾음. eQTL 연관 유전자는 7,121개였고 4개 신경퇴행 GWAS와 colocalization 79건을 확인함. 이 중 절반은 인과성 근거가 적던 locus였음. LRRK2와 TREM2가 식세포작용을 통해 작용함을 보였고, CRISPR 스크린에서 TREM2의 식세포작용 역할과 세포 유형에 따른 효과 방향 차이를 확인함.",
        "why_for_us": "eQTL, colocalization, 단일세포, 신경질환(AD·PD)이 모두 겹침. 세포 상태 특이적 QTL과 기능 검증을 결합하는 설계 참고용.",
        "limitations": "초록에 명시 없음. iPSC 유래 모델이라는 점에서 in vivo microglia와의 차이는 초록만으로 판단하기 어려움.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Hypothalamic volume and cell-type changes in ageing and Alzheimer's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43052445/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43052445/",
        "doi": "https://doi.org/10.1038/s41586-026-11305-w",
        "journal": "Nature",
        "year": "2026",
        "author": "Yu D",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "458명의 고해상도 MRI로 시상하부 하위 영역 부피를 측정함",
          "젊은 참여자, AD 환자, 연령 일치 대조군에서 614,403개 nuclei의 snRNA-seq을 생성함",
          "머신러닝 모델로 AD를 예측하는 세포 수준 특징을 찾음",
          "ligand-receptor 상호작용과 GPCR 신호 변화를 분석함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-region-map",
          "disease-associated-cell-states",
          "cell-cell-communication",
          "aging-genetics"
        ],
        "tldr": "HypoAD는 사람 시상하부의 노화·알츠하이머병(AD) 변화를 보여주는 아틀라스임. 고해상도 MRI(458명)와 snRNA-seq(614,403 nuclei)로 구성됨.",
        "question": "사람 시상하부의 하위 영역과 세포 유형은 노화와 AD에서 어떻게 변하는가?",
        "key_result": "대사·스트레스·일주기 리듬을 조절하는 하위 영역에서 부피와 유전자 발현이 크게 변함. 미세아교세포는 염증 상태로 전환했고, 수면·일주기 영역의 억제성 뉴런에서 전사 변화가 가장 큼. 염증 반응과 일주기 조절 인자가 AD의 주요 예측 요인으로 확인됨.",
        "why_for_us": "AD snRNA-seq 아틀라스이자 뇌 영역 지도 자료로서 neuro 도메인과 질환 관련 세포 상태 분석에 직접 참고할 수 있음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A cell-type-resolved proteomic atlas reveals intra- and intercellular signaling in Alzheimer's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43044584/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43044584/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.10.019",
        "journal": "Neuron",
        "year": "2026",
        "author": "Zhang X",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "5xFAD와 App 계열 AD 마우스 모델에서 분리(sorted) 또는 근접 표지(proximity-labeled)한 뇌 세포를 심층 프로테옴 분석함",
          "초록이 중간에 끊겨 이후 분석 내용은 확인되지 않음"
        ],
        "concepts": [
          "brain-cell-atlas",
          "cell-cell-communication",
          "disease-associated-cell-states"
        ],
        "tldr": "AD 마우스 모델의 뇌 세포를 분리하거나 근접 표지해 세포 유형별로 깊게 프로테옴을 측정한 아틀라스. 세포 내·세포 간 신호를 다룸",
        "question": "AD의 세포 유형 특이적 단백질체 변화는 어떠하며 세포 간 상호작용은 어떻게 달라지는가?",
        "key_result": "초록이 끊겨 구체적 수치와 발견은 확인되지 않음. 제목상 AD의 세포 내·세포 간 신호를 보여 주는 세포 유형 분해 프로테옴 아틀라스임",
        "why_for_us": "벌크가 아닌 세포 유형별 단백질 수준 변화를 제공하므로 AD 전사체·pQTL 결과를 세포 유형 수준에서 해석하는 데 쓸 수 있음",
        "limitations": "마우스 모델 기반이며 사람 뇌로의 확장은 초록에 명시 없음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A state-dependent glymphatic dimension in major depressive disorder: implications for treatment resistance.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43058178/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43058178/",
        "doi": "https://doi.org/10.1038/s41380-026-03974-w",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Barlattani T",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "스트레스, astrocyte 손상, aquaporin-4 이상에 관한 전임상 근거를 정리함",
          "DTI-ALPS 등 인간 영상 소견을 검토함",
          "ketamine, TMS, 시간생물학적 개입으로 검증할 종단 연구 설계를 제안함"
        ],
        "concepts": [],
        "tldr": "우울증(MDD)과 치료저항성 우울증(TRD)에서 수면·astrocyte·혈관 상태가 조율되는 glymphatic 차원을 제안하는 Perspective 논문.",
        "question": "glymphatic 기능의 상태 의존적 변화가 MDD의 지속과 치료저항성에 기여하는가?",
        "key_result": "TRD 연구에서 DTI-ALPS 비가 높게 나온 것은 분모 확산도 감소에 일부 기인함. 이 간접 지표는 성분 수준에서 해석해야 함.",
        "why_for_us": "MDD 연구에서 수면과 astrocyte 관련 생물학적 가설을 세울 때 참고할 수 있음.",
        "limitations": "실증 데이터가 없는 Perspective이고 영상 지표가 간접적임.",
        "reuse": "",
        "next_step": "수면, 유체 민감 영상, 신경 동역학의 변화가 임상 회복과 맺는 시간적 관계를 종단 연구로 검증하자고 제안함."
      },
      {
        "title": "Genome writing reveals SVA retrotransposon consequences in X-linked dystonia-parkinsonism.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43057230/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43057230/",
        "doi": "https://doi.org/10.1016/j.cell.2026.07.057",
        "journal": "Cell",
        "year": "2026",
        "author": "Zhang W",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "마우스 ESC의 Taf1 일부를 XDP 환자 유래 78-kb TAF1 allele로 교체함",
          "크로마틴·전사체 프로파일링으로 SVA 전사와 전사 신장 장벽 가능성을 확인함",
          "신경계열 특이적 TAF1 humanization 마우스를 제작해 표현형을 관찰함",
          "CRISPRa로 hyTAF1을 활성화해 mESC 생존이 회복되는지 확인함"
        ],
        "concepts": [],
        "tldr": "XDP 환자 유래 78-kb TAF1 allele를 마우스 Taf1에 써넣어(genome writing) 인트론 SVA_F가 hyTAF1 발현을 낮추고 선조체 위축을 일으킴을 보인 연구",
        "question": "XDP에서 TAF1 인트론 32의 SVA 레트로트랜스포존 삽입은 어떤 분자·개체 수준 결과를 낳는가?",
        "key_result": "hybrid 유전자 구조가 아니라 인트론 SVA 자체가 hyTAF1 mRNA를 줄이고, TATA box가 풍부한 프로모터의 유전자 발현을 낮추며 apoptosis를 유발함. 수컷 마우스는 2개월 안에 사망했고 선조체에 심한 위축이 생김. CRISPRa는 mESC 생존을 회복시킴.",
        "why_for_us": "XDP는 파킨슨증을 보이는 질환으로, 레트로트랜스포존 삽입이 전사 조절을 바꾸는 사례임. 랩의 HERV·반복서열 관심과 PD 도메인에 모두 연결됨.",
        "limitations": "초록 기준으로 마우스 ESC와 마우스 모델 중심이며 인간 뇌 조직에서의 검증 여부는 명시 없음.",
        "reuse": "",
        "next_step": "초록에는 hyTAF1 전사 활성화가 치료 전략이 될 수 있다는 제안만 있음."
      },
      {
        "title": "Myelin pathology is a key feature of X-linked dystonia-parkinsonism.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43057229/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43057229/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.046",
        "journal": "Cell",
        "year": "2026",
        "author": "Prakash P",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "병원성 SVA_F를 가진 hybrid mouse-human Taf1/TAF1(hyTAF1) 조건부 마우스를 만듦",
          "Nestin 계열에서 hyTAF1을 활성화함"
        ],
        "concepts": [],
        "tldr": "SVA_F를 포함한 hyTAF1을 가진 조건부 humanized XDP 마우스 모델을 만들어 myelin 병리가 XDP의 주요 특징임을 제시한 연구",
        "question": "XDP 동물 모델에서 어떤 세포·조직 병리가 나타나는가?",
        "key_result": "초록이 잘려 있어 구체적 결과는 확인 불가함. 제목상 myelin 병리가 XDP의 핵심 특징으로 제시됨.",
        "why_for_us": "XDP는 PD 계열 운동질환으로, 신경교세포와 myelin 병리 관점의 새 모델을 제공함.",
        "limitations": "초록이 중간에 끊겨 상세 내용을 판단할 수 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Brain border-associated macrophages rhythmically scavenge amyloid-beta and regulate vascular amyloid pathology.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43044601/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43044601/",
        "doi": "https://doi.org/10.1016/j.immuni.2026.10.014",
        "journal": "Immunity",
        "year": "2026",
        "author": "Barr HJ",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "하루 주기에 걸쳐 뇌 면역 구획의 단일세포 RNA 시퀀싱을 수행해 리듬성이 큰 세포로 BAM을 확인함",
          "휴지기에 BAM의 endocytosis 장치가 올라가고 Aβ를 포함한 체액성 물질 흡수가 늘어남을 보임",
          "Bmal1과 scavenger receptor CD206이 이 리듬을 조절하며 노화로 리듬이 교란됨을 확인함",
          "AD 마우스 모델에서 BAM의 Bmal1을 결실시킴"
        ],
        "concepts": [
          "brain-body-immune-circuits",
          "barrier-tissue-immunity",
          "brain-cell-type-vocabulary"
        ],
        "tldr": "뇌 경계 대식세포(BAM)가 일주기에 따라 amyloid-beta를 흡수하며, 이 리듬이 깨지면 혈관 주변 아밀로이드 병리가 악화됨",
        "question": "일주기 교란이 뇌 면역 기능 이상을 거쳐 AD 위험을 높이는가?",
        "key_result": "BAM의 Bmal1 결실은 혈관 주변과 leptomeninges의 Aβ plaque 부담을 악화시킴",
        "why_for_us": "뇌 면역세포의 시간 의존적 기능과 AD 병리를 연결한 단일세포 기반 사례. 뇌 면역 세포 유형 해석의 참고 자료",
        "limitations": "마우스 연구 결과이며 사람 AD로의 일반화는 초록에 언급 없음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Extracellular vesicles and their role in neurodegenerative diseases.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43040089/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43040089/",
        "doi": "https://doi.org/10.1038/s41583-026-01103-8",
        "journal": "Nature reviews. Neuroscience",
        "year": "2026",
        "author": "Spiers JG",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "세포·동물 모델과 초기 인체 데이터를 종합함",
          "소포 생합성, endolysosomal 수송 이상, 병원성 cargo의 선택적 적재를 연결해 설명함"
        ],
        "concepts": [
          "alpha-synuclein-proteostasis",
          "circulating-factors-brain"
        ],
        "tldr": "신경퇴행질환에서 세포외소포(EV)의 생합성 변화, 병원성 cargo 적재, 질환 전파 역할을 정리한 리뷰.",
        "question": "EV는 신경퇴행질환의 병리 전파와 바이오마커로 어떻게 작용하는가?",
        "key_result": "EV가 amyloid-β, tau, α-synuclein, TDP43, PrP 등 병원성 단백질을 운반하며 여러 상호 연결된 과정에 관여한다는 근거를 제시함.",
        "why_for_us": "AD·PD 같은 neuro 도메인과 α-synuclein 단백질 항상성 주제를 EV 관점에서 보충할 수 있음.",
        "limitations": "초록 기준으로 인체 데이터가 아직 초기 단계임. 정량 수치는 초록에 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Cytokines in brain development.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43040004/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43040004/",
        "doi": "https://doi.org/10.1038/s41577-026-01369-0",
        "journal": "Nature reviews. Immunology",
        "year": "2026",
        "author": "Jin RM",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "동물 모델의 기전 연구를 종합함",
          "생리적 회로 정교화와 말초 면역 신호 전달 역할을 구분해 설명함"
        ],
        "concepts": [
          "cytokine-signaling-networks",
          "brain-body-immune-circuits",
          "dendritic-spine-plasticity"
        ],
        "tldr": "cytokine이 뇌 발달 과정(전구세포 운명, 신경 분화, synapse 형성·제거, 혈관 완전성)을 조절하는 기전을 동물 모델 중심으로 정리한 리뷰.",
        "question": "cytokine은 정상 뇌 발달과 말초 면역 신호에 의한 발달 교란에 어떻게 관여하는가?",
        "key_result": "cytokine 효과가 대체로 강하고 cytokine마다 다르며, 말초 면역 신호가 발달을 교란해 이후 행동·정신질환 감수성을 높일 수 있음을 제시함.",
        "why_for_us": "ASD·MDD 같은 neuro 질환과 면역 신호의 연결을 이해하는 배경이 됨.",
        "limitations": "뇌 발달에서 상세히 연구된 cytokine이 소수에 그침. 동물 모델 위주임.",
        "reuse": "",
        "next_step": "뇌 발달에서 cytokine 기능을 포괄적으로 기전 연구해 신경발달질환과 면역매개 신경정신질환의 치료 표적을 찾을 것을 제안함."
      },
      {
        "title": "Checkpoint Inhibition during primary hepatitis E virus infection alters memory development of virus-specific T-cells in humans.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43057525/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43057525/",
        "doi": "https://doi.org/10.1016/j.jhep.2026.11.009",
        "journal": "Journal of hepatology",
        "year": "2026",
        "author": "Kelsch L",
        "rating": 4,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "reverse phenotyping, 단일세포 전사체, TCR 시퀀싱을 결합함",
          "MHC class I tetramer 기반 multiparameter flow cytometry를 수행함",
          "ICI 치료 환자와 비치료 환자를 급성 바이러스혈증기와 바이러스 제거 후에 비교함"
        ],
        "concepts": [
          "adaptive-immune-memory",
          "cancer-immunity-cycle"
        ],
        "tldr": "급성 HEV 감염 중 PD-1 차단을 받은 환자에서 바이러스 특이 CD8 T 세포가 기억 세포 대신 말단 분화 effector 상태로 향함.",
        "question": "일차 감염 중 PD-1 차단이 바이러스 특이 CD8 T 세포의 확장과 기억 형성에 어떤 영향을 주는가?",
        "key_result": "ICI 하에서 클론 확장, 세포독성, 말단 분화가 증가함. 이 세포들은 고전적 기억 세포로 가지 않고 LLEC 유사 특징과 세포독성 프로그램을 유지함. 2년 넘게 검출되지만 recall 반응성은 감소함.",
        "why_for_us": "T 세포 소진·분화 상태와 면역치료의 영향을 이해하는 데 인간 in vivo 근거가 됨. 단일세포 전사체와 TCR 분석 설계도 참고할 수 있음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Development of treatments for sarcopenia: new challenges, opportunities and perspectives.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43040061/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43040061/",
        "doi": "https://doi.org/10.1038/s41584-026-01457-4",
        "journal": "Nature reviews. Rheumatology",
        "year": "2026",
        "author": "Westbury L",
        "rating": 3,
        "emoji": "📄",
        "domain": "기타",
        "what_they_did": [
          "WHO 협력센터가 소집한 워킹그룹의 논의를 정리함",
          "정의, 규제 환경, 치료 접근의 변화를 검토함",
          "대상 집단, 평가변수, 디지털 건강 지표, PRO, 시험 기간, 바이오마커를 논의함"
        ],
        "concepts": [
          "aging-genetics"
        ],
        "tldr": "근감소증(sarcopenia) 치료제 개발이 정체된 이유를 짚고 임상시험 설계 방향을 제안한 전문가 Perspective.",
        "question": "승인된 치료제가 없는 sarcopenia에서 임상시험을 어떻게 설계해야 하는가?",
        "key_result": "시험 설계의 이질성(선정 기준, 추적 기간, 평가변수)과 규제 조화 부족이 승인 약물이 없는 장벽으로 지목됨.",
        "why_for_us": "sarcopenia·뇌-근육 축 프로젝트에서 임상 평가변수와 바이오마커 선택의 배경으로 참고할 수 있음.",
        "limitations": "유전체·오믹스 분석이 아닌 전문가 의견 중심 문서임.",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-11-15",
    "count": 40,
    "papers": [
      {
        "title": "A multi-tissue atlas of genetic regulatory effects in sheep.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43004001/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43004001/",
        "doi": "https://doi.org/10.1038/s41588-026-02825-2",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Gong M",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "FarmGTEx의 SheepGTEx 파일럿 단계로 51개 1차 조직에서 RNA-seq을 수행함",
          "7종 분자 표현형에 대한 수백만 개의 조절 변이를 동정하고 322,468개의 primary cis 효과를 fine-mapping함",
          "조직·품종·성별·발달 단계에 따른 맥락 특이적 조절 및 포유류 간 진화 제약을 분석함",
          "34개 복잡 형질의 조절 기전을 SheepGTEx를 통해 규명하고, 유럽계·아시아계 품종 집단 분기와 적응 진화를 탐색함"
        ],
        "concepts": [
          "colocalization",
          "cis-regulatory-element-mapping",
          "credible-set",
          "cross-ancestry-transferability",
          "cross-species-cell-type-evolution",
          "alternative-splicing"
        ],
        "tldr": "양(sheep) 51개 조직 6,761개 RNA-seq 샘플로 7가지 분자 표현형 QTL을 대규모 맵핑한 FarmGTEx 파일럿 자원",
        "question": "가축 게놈에서 유전 변이가 복잡 형질에 미치는 조절 효과를 조직·품종·성별·발달 단계별로 어떻게 체계화할 수 있는가?",
        "key_result": "322,468개 primary 및 114,017개 nonprimary cis 효과를 fine-mapping하여 광범위한 조절 대립유전자 이질성을 확인함. 34개 복잡 형질의 조절 기전을 규명하고, 10,000년에 걸친 양의 적응 진화 신호를 포착함",
        "why_for_us": "다조직 QTL fine-mapping 및 맥락 특이적 조절 분석의 방법론이 인간 eQTL/pQTL 연구와 직접적으로 대응됨. 비인간 종에서 대규모 QTL 자원을 구축하는 접근 방식이 랩의 멀티오믹스 QTL 파이프라인 설계에 참고가 됨",
        "limitations": "양 특이적 자원으로 인간 질환에 직접 적용하기 위한 추가적인 교차 종 검증이 필요함. 파일럿 단계이므로 샘플 규모와 조직 커버리지 확장이 향후 과제임",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Efficient count-based models improve power and robustness for large-scale single-cell eQTL mapping.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43009566/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43009566/",
        "doi": "https://doi.org/10.1038/s41588-026-02830-5",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Zhang ZE",
        "rating": 5,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "JAX 기반 pseudobulk sc-eQTL 프레임워크인 jaxQTL을 개발함. 음이항(NB) 분포 모델을 핵심으로 사용함.",
          "시뮬레이션으로 NB 모델과 선형 모델의 추론 정확도를 비교함.",
          "OneK1K 대규모 단일세포 데이터에 적용해 세포 유형별 sc-eQTL을 매핑하고, fine-mapping 및 bulk eQTL과 비교 분석함."
        ],
        "concepts": [
          "caqtl",
          "colocalization",
          "credible-set",
          "allele-specific-expression",
          "count-based-deg"
        ],
        "tldr": "단일세포 RNA-seq 기반 sc-eQTL 매핑을 위해 음이항 모델을 적용한 pseudobulk 프레임워크 jaxQTL을 개발함. 기존 선형 모델 대비 16% 더 많은 eGene을 발견하고 계산 속도도 크게 향상됨.",
        "question": "희소한 단일세포 카운트 데이터에서 sc-eQTL을 대규모로 정확하게 매핑하려면 어떤 통계 모델이 필요한가?",
        "key_result": "NB 모델이 선형 모델 대비 보정된 추론을 제공하면서 16% 더 많은 eGene을 검출함. Single-cell Poisson 혼합효과 모델보다 계산 속도가 실질적으로 빠름. Fine-mapped sc-eQTL은 bulk eQTL보다 전사 시작 위치에서 더 먼 곳에 위치하는 경향이 있음(P = 1×10⁻ⁿ).",
        "why_for_us": "랩의 sc-eQTL 및 세포 유형 특이적 QTL 연구에 직접 적용 가능한 도구임. 카운트 기반 모델을 통한 fine-mapping 결과는 cis-regulatory element 해석과 colocalization 분석에 활용할 수 있음.",
        "limitations": "초록에 샘플 수·세포 유형 수 등 세부 벤치마크 조건이 명시되지 않음. 멀티오믹스 통합이나 non-European 집단에서의 성능은 초록에 명시 없음.",
        "reuse": "jaxQTL 소프트웨어를 자체 단일세포 코호트의 sc-eQTL 매핑에 바로 적용할 수 있음.",
        "next_step": "초록에 명시 없음."
      },
      {
        "title": "Reconstructing developmental and disease progression with sample-level embeddings.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43003088/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43003088/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.018",
        "journal": "Cell",
        "year": "2026",
        "author": "Jiang L",
        "rating": 5,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "각 샘플의 세포 분포를 고차원 공간의 밀도 프로파일로 요약하는 scSLIDE 알고리즘을 개발함",
          "밀도 프로파일 간 비교로 샘플 수준 임베딩을 계산함",
          "Seurat 패키지 버전 6에 scSLIDE를 통합해 공개함",
          "COVID-19 감염 중증도, 알츠하이머병 진행, 제브라피시 배아 발생 데이터셋에 적용해 검증함"
        ],
        "concepts": [
          "cell-clustering",
          "batch-integration",
          "differential-abundance",
          "brain-cell-atlas",
          "disease-associated-cell-states"
        ],
        "tldr": "단일세포 데이터를 샘플 수준 밀도 프로파일로 변환해 임베딩하는 scSLIDE 프레임워크를 개발하고 Seurat v6에 구현함. COVID-19·알츠하이머병·제브라피시 발생 데이터에 적용해 기존 케이스-컨트롤 분석이 놓치는 샘플 간 연속적 변이를 복원함.",
        "question": "단일세포 데이터에서 개별 세포가 아닌 샘플 수준의 변이를 어떻게 체계적으로 포착하고 비교할 수 있는가?",
        "key_result": "COVID-19 데이터에서 감염과 중증도를 분리하는 독립적 축을 발견함. 알츠하이머병 데이터에서 질환 진행 궤적을 복원함. 제브라피시 데이터에서 동일 시점 내에서도 발생 단계가 다양함을 보이는 'pseudostage'를 식별함.",
        "why_for_us": "샘플 수준 임베딩은 랩이 수행하는 단일세포 멀티오믹스 연구에서 환자 계층화, 질환 진행 추적, 케이스-컨트롤을 넘어선 연속적 변이 분석에 직접 활용 가능함. Seurat v6에 통합되어 즉시 사용할 수 있음.",
        "limitations": "밀도 추정 품질이 세포 수 및 차원 축소 방법에 의존함. 샘플 수가 적을 때의 성능은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A unified framework for defining and analyzing spatial niches in spatial omics data analysis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43026304/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43026304/",
        "doi": "https://doi.org/10.1038/s41588-026-02813-6",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Liu P",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "문헌을 조사하여 spatial niche 개념의 세 가지 용법을 분류함: proximity 기반 neighborhood, 계산 기반 spatial domain, 생물학적 생태계(ecosystem)",
          "기존 연구들을 이 분류 체계로 정리하고 두 가지 주요 분석 역할(spot-level covariate vs. spot cluster)을 구분함",
          "생물학적 질문에 맞게 niche 정의와 분석 전략을 선택하는 실용적 의사결정 프레임워크를 제안함"
        ],
        "concepts": [
          "cell-clustering",
          "cell-type-annotation",
          "cell-cell-communication",
          "differential-abundance"
        ],
        "tldr": "공간 오믹스 분석에서 혼재하는 'spatial niche' 개념을 체계적으로 정리하고, 세 가지 개념(proximity 기반 neighborhood, 계산 기반 spatial domain, 생물학적 ecosystem)을 구분하는 분류 체계와 실용적 의사결정 프레임워크를 제시함.",
        "question": "공간 오믹스 연구에서 'spatial niche'는 어떻게 일관성 있게 정의하고 분석 전략과 연결할 수 있는가?",
        "key_result": "spatial niche를 세 개념으로 명확히 구분하면 용어 혼동을 줄이고, 연구 목적에 맞는 분석 방법 선택을 체계화할 수 있음을 보임.",
        "why_for_us": "공간 전사체 분석을 계획하는 랩에서 niche 정의와 분석 전략 선택 시 직접 참고할 수 있는 개념 정리 논문임.",
        "limitations": "실증적 벤치마크 없이 개념 분류와 권고안 중심의 리뷰라 특정 방법의 성능 비교 근거는 부재함.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The small intestine microbiome: composition, host interactions and therapeutic potential.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43009621/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43009621/",
        "doi": "https://doi.org/10.1038/s41579-026-01389-6",
        "journal": "Nature reviews. Microbiology",
        "year": "2026",
        "author": "Nachman EJ",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "소장 마이크로바이옴의 조성과 대장 마이크로바이옴과의 차이를 문헌 기반으로 정리함.",
          "소장 미생물이 숙주 생리(식이, 소장 질환, 전신 건강)에 미치는 상호작용을 체계적으로 검토함.",
          "소장 유래 차세대 미생물 치료제 개발 가능성을 제시함."
        ],
        "concepts": [
          "alpha-diversity",
          "beta-diversity",
          "amplicon-vs-shotgun"
        ],
        "tldr": "소장 마이크로바이옴의 조성·숙주 상호작용·치료 잠재력을 정리한 리뷰. 대변 연구 중심의 현 접근법의 맹점을 지적하고 소장 특이적 연구의 필요성을 주장함.",
        "question": "소장 마이크로바이옴은 대장 마이크로바이옴과 어떻게 다르며, 숙주 생리에 어떤 고유한 영향을 미치는가?",
        "key_result": "기존 인간 장 마이크로바이옴 연구의 대부분이 대변 샘플에 편향되어 소장의 독특한 미생물 환경을 반영하지 못함. 소장 마이크로바이옴은 숙주와의 상호작용 측면에서 치료 표적으로서의 잠재력이 있음.",
        "why_for_us": "메타게노믹스 분석 범위를 소장으로 확장할 때의 개념적 배경으로 활용 가능함. 소장-전신 축 연구 설계 시 참고 가능한 리뷰.",
        "limitations": "리뷰 논문으로 신규 데이터가 없음. 소장 샘플 채취의 기술적 어려움이 연구 한계로 언급됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Genomic and multi-omic insights into the heterogeneity of diabetic kidney disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43003960/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43003960/",
        "doi": "https://doi.org/10.1038/s41581-026-01144-3",
        "journal": "Nature reviews. Nephrology",
        "year": "2026",
        "author": "Bae JH",
        "rating": 5,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "DKD를 단순 고혈당 미세혈관 합병증에서 고혈당·혈역학 스트레스·이상지질혈증·비만·염증·조상 특이적 유전 위험이 복합적으로 작용하는 이질적 질환으로 재개념화함",
          "GFR·알부민뇨 기반 분류의 한계를 지적하고 게놈·에피게놈·프로테옴·메타볼롬 서명으로 위험을 계층화하는 접근을 정리함",
          "다유전자 점수, 데이터 기반 클러스터링, 단일세포 신장 아틀라스를 통합해 disease endotype을 정의하는 연구 현황을 검토함",
          "대규모 공동연구·바이오뱅킹·심층 표현형화가 분자적 이질성을 임상 바이오마커와 치료 표적으로 전환하는 과정을 기술함"
        ],
        "concepts": [
          "dna-methylation",
          "bisulfite-sequencing",
          "cell-type-deconvolution",
          "differential-methylation",
          "colocalization",
          "cell-atlas",
          "disease-associated-cell-states"
        ],
        "tldr": "DKD를 균일한 미세혈관 합병증이 아닌 생물학적·임상적으로 이질적인 질환으로 재정의하고, 멀티오믹스 기반 정밀의학 전략을 종합한 리뷰",
        "question": "DKD의 분자적 이질성을 어떻게 규명하고, 이를 바탕으로 정밀의학을 어떻게 구현할 수 있는가?",
        "key_result": "멀티오믹스 통합이 DKD endotype 정의와 precision medicine 전략에 실질적으로 기여하기 시작함. 검증·공평한 집단 대표성·임상 구현이 여전히 주요 도전 과제임",
        "why_for_us": "GWAS/PRS, 에피지노믹스, 단일세포 아틀라스, 멀티오믹스 통합이 모두 등장하는 랩 핵심 관심 주제의 집약체. 2026_DKD_review 프로젝트와 직접 연관되는 필수 참고 리뷰임",
        "limitations": "결과 검증 필요성, 집단 대표성(비유럽계 과소대표), 임상 현장 구현의 어려움을 한계로 명시함",
        "reuse": "",
        "next_step": "대규모 협력 데이터, 바이오뱅크, 고급 분석을 결합해 분자 이질성을 실용적 바이오마커 및 치료 표적으로 전환하는 연구가 가속되어야 함을 강조함"
      },
      {
        "title": "Pharmaceutical blockade of the neonatal Fc receptor (FcRn) ameliorates autoimmunity, inflammation, and fibrosis in the antitopoisomerase-I antibody-driven mouse model of systemic sclerosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43009401/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43009401/",
        "doi": "https://doi.org/10.1016/j.ard.2026.10.3168",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Tran Manh C",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "TopoI 유도 마우스 SSc 모델에서 mEfgartigimod와 FcRn-blocking IgG1 Fc 단편을 예방적·치료적으로 투여함.",
          "bulk RNA-seq, Olink 단백질 분석, imaging mass cytometry(IMC)로 조직 및 순환 면역 프로파일을 측정함.",
          "Single-nucleus RNA-seq으로 섬유아세포-대식세포 세포 간 커뮤니케이션 변화를 분석함."
        ],
        "concepts": [
          "cell-cell-communication",
          "disease-associated-cell-states",
          "cytokine-signaling-networks",
          "anti-cytokine-autoantibodies"
        ],
        "tldr": "FcRn 차단제 efgartigimod의 마우스화 버전이 항-topoisomerase-I 항체 유도 전신경화증 모델에서 피부·폐 섬유화를 억제함을 단일핵 RNA-seq과 질량 세포 분석으로 기전과 함께 보여줌.",
        "question": "IgG 자가항체를 감소시키는 FcRn 차단이 SSc의 염증·섬유화를 동시에 억제할 수 있는가?",
        "key_result": "mEfgartigimod 투여 시 피부·폐 섬유화가 nintedanib 수준으로 감소함. Bulk RNA-seq에서 Ccl chemokine, TNF superfamily cytokine, type I interferon 경로가 하향 조절됨. snRNA-seq에서 근섬유아세포·염증성 대식세포·T 세포가 감소하고, 항섬유화 인자(Fgf21, soluble Pd-l2)가 상승함.",
        "why_for_us": "snRNA-seq을 활용한 세포 유형 특이적 전사체 분석과 세포 간 커뮤니케이션 해석 방식이 랩의 자가면역 단일세포 연구에 참고 사례로 유용함.",
        "limitations": "마우스 모델 결과로, 임상 2상 시험이 현재 진행 중이나 아직 결과가 없음. 초록에 snRNA-seq 셀 수·해상도 등 세부 정보가 명시 없음.",
        "reuse": "초록에 명시 없음.",
        "next_step": "무작위 배정 위약 대조 efgartigimod 2상 임상시험 결과 확인이 필요함."
      },
      {
        "title": "A cellular atlas of the preinvasive breast cancer microenvironment.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43019391/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43019391/",
        "doi": "https://doi.org/10.1126/science.aef4622",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "He S",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "정상 유방·DCIS·침윤성 유방암 환자 159명의 신선 조직에서 854,911개 세포를 단일세포 RNA 시퀀싱으로 분석함",
          "39개 샘플에 공간 전사체 분석을 추가로 적용하여 세포 유형의 공간적 배치를 파악함",
          "에스트로겐 수용체 양성 DCIS에 초점을 맞춰 9개 세포 유형과 60개 세포 상태를 정의함"
        ],
        "concepts": [
          "cell-atlas",
          "disease-associated-cell-states",
          "cancer-associated-fibroblasts",
          "cell-type-annotation",
          "cell-cell-communication"
        ],
        "tldr": "유방관상피내암(DCIS) 종양 미세환경의 단일세포·공간 전사체 아틀라스를 구축하여, 침윤 이전 단계에서 이미 섬유아세포·혈관·기저세포가 재편되고 면역억제성 duct 환경이 형성됨을 보여줌",
        "question": "침윤성 유방암으로 진행하기 전, DCIS 단계에서 종양 미세환경은 어떻게 재편되는가?",
        "key_result": "DCIS 주변을 둘러싸는 섬유아세포·혈관·기저세포의 재편이 확인됨. 면역억제성 duct 구조가 암세포 성장을 지지함. 이러한 미세환경 변화 중 상당수가 침윤 진행 후에도 지속됨",
        "why_for_us": "단일세포 RNA 시퀀싱과 공간 전사체 통합 분석 방법론이 랩의 단일세포 멀티오믹스 연구와 직접 맞닿아 있음. BRCA 프로젝트(2026_BRCA_hetero 등)에서 TME 세포 상태 분류의 참고 아틀라스로 활용 가능함",
        "limitations": "에스트로겐 수용체 양성 DCIS에 한정되어 있어 ER 음성 DCIS나 HER2 양성 아형에 대한 일반화가 제한됨",
        "reuse": "854,911개 세포의 단일세포 RNA 시퀀싱 데이터셋과 공간 전사체 데이터가 아틀라스 형태로 공개될 경우 세포 유형·상태 주석의 참조 자료로 재활용 가능함",
        "next_step": ""
      },
      {
        "title": "Saturation genome editing of BRCA1 across cell types improves interpretation of variant pathogenicity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43015421/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43015421/",
        "doi": "https://doi.org/10.1038/s41588-026-02832-3",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Dace P",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "HAP1 세포에서 SGE를 수행해 4,113개 미평가 변이의 기능 점수를 산출함",
          "HMEC에서 SGE 분석을 별도로 개발해 세포주 간, 약물 처리 간, 유전적 배경 간 비교를 가능하게 함",
          "HAP1과 HMEC 간 기능 점수가 불일치하는 변이를 선별해 임상 위험과의 연관성을 평가함"
        ],
        "concepts": [
          "allele-specific-expression",
          "cis-regulatory-element-mapping",
          "cancer-evolution-single-cell"
        ],
        "tldr": "BRCA1 전체 단일염기변이 4,113개를 HAP1 세포와 유방상피세포(HMEC)에서 포화 유전체 편집(SGE)으로 기능 점수화하여, 세포 유형별 불일치 변이가 중간 수준의 암 위험을 부여하는 저기능(hypomorphic) 변이임을 밝힘",
        "question": "BRCA1 미분류 변이(VUS)의 병원성을 여러 세포 맥락에서 어떻게 더 정확하게 판정할 수 있는가?",
        "key_result": "HAP1 기능 점수는 기존 병원성·양성 변이를 거의 완벽한 정확도로 구분함. HAP1에서 기능 소실로 분류된 변이의 절반 가까이가 HMEC에서는 중립으로 평가되었으며, 이 불일치 변이들은 중간 수준의 암 위험을 부여하는 저기능 변이로 확인됨. 538개 변이가 별개의 메커니즘으로 유전자 기능에 영향을 미침",
        "why_for_us": "세포 유형 특이적 변이 효과 개념은 allele-specific expression 및 cis-regulatory element 기능 해석과 맞닿아 있음. BRCA1 변이의 세포 맥락 의존성은 암 유전체 프로젝트에서 기능적 변이 주석에 직접 활용 가능함",
        "limitations": "HAP1은 반수체 세포주로 정상 이배체 조직과 다른 선택 압력이 작용할 수 있음. HMEC SGE는 HAP1 대비 커버리지나 검증 범위가 제한될 수 있음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The deep learning framework Hist2Prot infers single-cell spatial proteomics from histology to predict biomarkers and clinical outcomes.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43026320/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43026320/",
        "doi": "https://doi.org/10.1038/s43018-026-01270-8",
        "journal": "Nature cancer",
        "year": "2026",
        "author": "Fan J",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "동일 절편 G4X 공간 단백질체 데이터셋에서 약 5,100만 쌍의 세포를 사용해 Hist2Prot를 훈련시킴",
          "내부 테스트 코호트, 독립 동일 플랫폼 코호트, 외부 크로스 플랫폼 데이터셋(약 7,200만 개 추가 세포)에서 성능을 평가함",
          "예측된 가상 단백질로 면역·기질·종양 세포 표현형 보존 여부를 검증하고 TME 구조를 재현함",
          "7개 독립 환자 코호트(1,774명)에서 바이오마커·예후·면역치료 반응 예측에 가상 단백질체를 적용함"
        ],
        "concepts": [
          "cell-type-deconvolution",
          "disease-associated-cell-states",
          "cancer-immunity-cycle"
        ],
        "tldr": "H&E 조직 이미지만으로 단일세포 수준의 공간 단백질체 프로파일을 예측하는 딥러닝 프레임워크 Hist2Prot를 개발함. 7개 독립 코호트(1,774명)에서 바이오마커·예후·면역치료 반응 예측력을 개선함.",
        "question": "일상적인 H&E 조직 슬라이드에서 고비용 공간 단백질체 측정 없이 TME 단백질 발현을 단일세포 해상도로 복원할 수 있는가?",
        "key_result": "Hist2Prot 예측 단백질 프로파일이 실측값과 유의하게 일치하며 기존 베이스라인을 능가함. H&E 단독보다 분자 바이오마커·예후·면역치료 반응 예측 성능이 7개 코호트 전반에서 향상됨.",
        "why_for_us": "TME 내 세포 유형별 단백질 발현을 공간적으로 추론하는 방법론으로, 랩의 cancer immunology(T cell exhaustion·TME) 및 멀티오믹스 통합 연구에 참고할 만한 계산 프레임워크임.",
        "limitations": "훈련 데이터가 G4X 플랫폼에 편향되어 있어 크로스 플랫폼 일반화 성능의 한계가 존재함. 단백질 패널 범위가 측정된 마커에 국한됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Deploying liquid intelligence in cancer: Finding answers in our blood.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020014/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020014/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.024",
        "journal": "Cell",
        "year": "2026",
        "author": "George JM",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "액체 생검 기술(ctDNA·단백질·RNA·대사체) 현황을 정리함",
          "멀티모달 파운데이션 모델 등 AI 발전이 액체 생검 신호 추출에 어떻게 기여하는지 검토함",
          "대규모 코호트 사전학습과 모달리티 통합 전략의 가능성과 한계를 논의함"
        ],
        "concepts": [
          "affinity-proteomics",
          "dda-vs-dia",
          "activity-metabolomics"
        ],
        "tldr": "액체 생검 기술과 AI(멀티모달 파운데이션 모델)의 융합이 암 조기 검출과 모니터링을 어떻게 향상시킬 수 있는지를 종합한 리뷰.",
        "question": "혈중 순환 바이오마커(단백질·DNA·RNA·대사체)에서 종양 신호를 민감하게 뽑아내려면 어떤 AI 접근법이 필요한가?",
        "key_result": "유전체·인구통계·동반질환에 의해 형성된 희소하고 이질적인 혈중 종양 신호를 AI로 보완하는 접근이 유망하나, 임상·인프라 장벽이 여전히 큼.",
        "why_for_us": "멀티오믹스 통합 및 AI 기반 바이오마커 발굴에 관심 있는 랩 입장에서, 프로테오믹스·대사체·cfDNA를 아우르는 액체 생검 멀티오믹스 파이프라인 설계 시 참고할 리뷰.",
        "limitations": "리뷰 논문이므로 독자적인 실험 데이터 없음. 임상 적용의 구체적 경로는 제시되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Differentiation of stem-like CD4",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43019438/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43019438/",
        "doi": "https://doi.org/10.1126/science.ady7788",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Zhang Y",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "대장암(CRC) 환자 조직에 이미징 매스 사이토메트리를 적용해 T세포 분화 상태를 공간적으로 분석함",
          "줄기 유사 CD4 T세포에서 Th1으로의 분화 경로를 확인함"
        ],
        "concepts": [
          "disease-associated-cell-states",
          "cancer-immunity-cycle",
          "cell-cell-communication"
        ],
        "tldr": "대장암 환자에서 줄기 유사 CD4 T세포가 Th1으로 분화하는 과정을 이미징 매스 사이토메트리로 규명하고, 말초 T세포 증폭을 통한 면역치료 전략을 제안함.",
        "question": "종양 내 면역억제 환경 외에, 말초에서 줄기 유사 CD4 T세포가 Th1으로 분화하여 종양에 유입되는 경로를 어떻게 강화할 수 있는가?",
        "key_result": "말초 T세포 증폭과 종양 내 유입 촉진이 면역치료 전략으로 활용될 수 있음을 시사함.",
        "why_for_us": "T세포 상태 전환과 TME 내 세포 조성 분석에 관심 있는 랩에서 CRC TME 내 CD4 T세포 역할 연구 시 참고할 수 있음.",
        "limitations": "초록이 불완전하게 제공되어 상세한 방법론과 수치 결과를 확인하기 어려움.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Epigenetic heterogeneity in breast tumours informs diagnosis and prognosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43015472/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43015472/",
        "doi": "https://doi.org/10.1038/s41586-026-11230-y",
        "journal": "Nature",
        "year": "2026",
        "author": "Furth N",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "치료 전 luminal 유방암 수술 조직에서 CyTOF 기반 단일세포 epigenetic 프로파일링을 수행함",
          "전체 게놈 DNA methylation 패턴의 deconvolution으로 basal-like 아집단을 확인함",
          "단일세포 수준에서 H3K4me1과 H3K4me3의 단백질체 및 게놈 프로파일을 직접 비교함",
          "혈중 cell-free nucleosome의 히스톤 변형을 단일분자 수준에서 프로파일링하는 liquid biopsy 접근법을 적용함"
        ],
        "concepts": [
          "dna-methylation",
          "cell-type-deconvolution",
          "cancer-evolution-single-cell",
          "differential-methylation",
          "chip-seq"
        ],
        "tldr": "유방암 luminal 종양 내 epigenetic 이질성을 단일세포 수준에서 프로파일링하여 basal-like 아집단을 발견하고, 혈중 cell-free nucleosome의 히스톤 변형 패턴이 조기 진단 및 재발 예측에 활용될 수 있음을 보임",
        "question": "Luminal 유방암 종양 내부에 epigenetic 이질성이 존재하며, 이것이 예후 및 진단에 활용될 수 있는가?",
        "key_result": "Luminal 종양 안에서 환자 전반에 걸쳐 보존된 epigenetic 서명을 가진 basal-like 세포 아집단이 반복적으로 발견됨. 이 세포들은 공격적 종양 형질을 높게 발현하고 호르몬 수용체 신호를 하향 조절함. H3K4me1과 H3K4me3가 luminal 정체성 소실과 연관된 주요 히스톤 표지임. 혈중 epigenetic basal 서명이 조기 진단 및 재발 위험 환자 식별에 연결됨",
        "why_for_us": "단일세포 epigenomics와 DNA methylation deconvolution, histone modification 기반 liquid biopsy를 결합한 연구로서, 랩의 단일세포 에피지놈·멀티오믹스·종양 이질성 분석 관심 영역과 직접 겹침",
        "limitations": "Luminal 아형에만 집중되어 있어 basal-like 종양 자체와의 직접 비교가 없음. 혈중 액체 생검 결과는 소규모 코호트에서 도출된 것으로 추정됨",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Mitochondrial protein import defects enhance tumour immunogenicity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43015469/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43015469/",
        "doi": "https://doi.org/10.1038/s41586-026-11249-1",
        "journal": "Nature",
        "year": "2026",
        "author": "Jackson TD",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "흑색종 모델에서 TIM23 복합체 구성 요소 TIMM50을 고갈시켜 미토콘드리아 단백질 수입을 저해함",
          "미토콘드리아 DNA 누출 경로로 미토콘드리아 유래 소포(mitochondrial-derived vesicle)를 조사하고, SNX9·RAB9 의존성을 확인함",
          "cGAS-STING 활성화 → JAK-STAT → MHC class I 항원 제시 증가 경로를 세포 및 마우스 모델에서 검증함",
          "TIMM50 고갈 세포에서 면역 체크포인트 차단 병용 효과를 평가함"
        ],
        "concepts": [
          "cgas-sting-regulation",
          "antigen-processing-presentation",
          "cancer-immunity-cycle"
        ],
        "tldr": "미토콘드리아 단백질 수입 복합체 TIM23의 구성 요소 TIMM50을 고갈시키면 미토콘드리아 DNA가 세포질로 누출되어 cGAS-STING 경로가 활성화되고, IFNβ 분비를 통해 MHC class I 항원 제시가 증가해 종양이 면역 체크포인트 차단 치료에 감수성을 보임.",
        "question": "미토콘드리아 단백질 수입 결함이 종양 면역원성을 높이고 면역 체크포인트 차단과 시너지를 낼 수 있는가?",
        "key_result": "TIMM50 고갈 시 미토콘드리아 DNA가 미토콘드리아 유래 소포를 통해 세포질로 누출되어 cGAS-STING가 활성화되고 IFNβ가 분비됨. IFNβ는 JAK-STAT를 거쳐 MHC class I 발현을 높여 CD8+ T 세포 인식을 증강시킴. SNX9·RAB9 억제 시 이 경로가 차단됨. 흑색종 모델에서 면역 체크포인트 차단 치료와 시너지를 보임.",
        "why_for_us": "cGAS-STING 경로 조절 및 종양 면역원성 메커니즘은 랩의 cancer immunology(T cell exhaustion·TME) 관심 영역과 연결됨. TIMM50 고갈이라는 새로운 면역 활성화 전략의 분자 경로를 이해하는 데 참고할 수 있음.",
        "limitations": "흑색종 모델에 집중되어 다른 암종에서의 일반화 가능성은 미검증. 미토콘드리아 단백질 수입 억제의 정상 세포 독성 평가가 초록에 명시되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Evolutionary dynamics in the years preceding acute myeloid leukaemia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43015468/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43015468/",
        "doi": "https://doi.org/10.1038/s41586-026-11269-x",
        "journal": "Nature",
        "year": "2026",
        "author": "Watson CJ",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "AML 진단 전 최대 10년간 연 1회 채취된 연속 혈액 샘플을 deep duplex sequencing으로 분석함",
          "진화 이론을 적용하여 주요 driver 사건의 획득 연령과 적합도 효과를 정량화함",
          "다중 driver 변이 클론의 somatic sweep 발생 여부와 AML 연관성을 조사함"
        ],
        "concepts": [
          "clonal-hematopoiesis",
          "aging-genetics",
          "de-novo-variants"
        ],
        "tldr": "AML 진단 최대 15년 전부터 채취된 연속 혈액 샘플의 deep duplex sequencing으로, 초기 driver 변이 획득 시기와 적합도 효과를 정량화하고 다중 driver 변이를 가진 클론이 AML 발생 수십 년 전 혈액 전체를 소인(somatic sweep)할 수 있음을 보여줌.",
        "question": "AML 발생 이전 수십 년에 걸친 클론 진화의 정량적 규칙은 무엇인가?",
        "key_result": "초기 driver 변이는 대개 생후 수십 년 이내에 획득되며, 혈액이 여전히 고도 다클론성(polyclonal)인 시기에 발생함. 이후 획득되는 추가 driver 변이들은 초기 driver보다 최대 100배 큰 선택적 이점을 부여함. 다중 driver 변이를 가진 클론은 진단 수십 년 전 혈액 전체의 somatic sweep을 일으킬 수 있으며, 이는 AML 발생과 강하게 연관됨.",
        "why_for_us": "clonal hematopoiesis의 시간적 진화 동역학 및 somatic mutation 축적 규칙은 랩의 aging genetics, GWAS/QTL 맥락에서 somatic variation이 질환에 미치는 영향을 이해하는 배경 지식으로 활용 가능함.",
        "limitations": "단일 AML 코호트 기반으로, 다른 혈액암 또는 고형암으로의 일반화는 제한됨. 샘플 수와 연속 채혈 기간에 편향이 있을 수 있음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Decoding neutrophil spatial heterogeneity and clinical implications in breast cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43003078/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43003078/",
        "doi": "https://doi.org/10.1016/j.ccell.2026.10.005",
        "journal": "Cancer cell",
        "year": "2026",
        "author": "Xu YZ",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "AI 기반 계산 병리로 n=1,113 유방암 코호트를 분석해 호중구의 공간 패턴을 정량화함",
          "단일세포 공간 오믹스(n=104)로 호중구 아형별 유전자 발현과 세포 간 소통을 분석함",
          "TNBC 하위군에서 호중구-종양 세포 근접성과 호중구-면역 세포 근접성의 임상적 의미를 평가함",
          "폴리아민 대사 억제를 통한 항원제시 호중구 표현형 증강 가능성을 실험적으로 검증함"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "disease-associated-cell-states",
          "cell-cell-communication",
          "cancer-immune-escape-hla"
        ],
        "tldr": "유방암 대규모 코호트에서 AI 계산 병리(n=1,113)와 단일세포 공간 오믹스(n=104)를 통합해 호중구의 공간적 위치가 임상 예후 및 면역치료 반응과 연관됨을 규명함.",
        "question": "종양 미세환경 내 호중구의 공간적 이질성이 유방암 예후와 면역치료 반응을 어떻게 결정하는가?",
        "key_result": "TNBC에서 호중구-종양 세포 근접성은 양호한 예후와 연관되고, 호중구-면역 세포 근접성은 면역치료 반응 예측과 연관됨. 종양 근접 호중구는 염증성 크로스토크를 통해 종양 세포의 MHC I 발현을 높여 면역 매개 종양 제거를 촉진함. 면역 세포 근접 호중구는 항원제시 표현형을 나타내며 폴리아민 대사 타겟팅으로 증강 가능함.",
        "why_for_us": "랩의 BRCA 관련 프로젝트 및 암 면역학(TME, 면역치료 반응) 연구와 직접 연관됨. 단일세포 공간 오믹스 분석 방법론과 계산 병리 통합 접근법이 참고 자료로 활용 가능함.",
        "limitations": "TNBC 외 유방암 아형에서의 호중구 공간 패턴의 임상적 의미는 상대적으로 약함. 폴리아민 대사 억제 실험이 전임상 수준임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "An integrative single-cell epigenomic atlas annotates the regulatory genome of the adult mouse brain.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020033/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020033/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.022",
        "journal": "Cell",
        "year": "2026",
        "author": "Wang Z",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "성체 마우스 뇌 100개 이상 세포 아형에서 250만 핵을 대상으로 4종 히스톤 변형(활성·억제 마크 포함)과 전사체를 동시 프로파일링함",
          "크로마틴 접근성·DNA 메틸화·3D 게놈 구조와 통합하여 게놈의 81%에 걸쳐 활성·준비·억제 크로마틴 상태를 부여함",
          "DNA 서열에서 세포 유형별 후성유전체 특징과 유전자 발현을 예측하는 딥러닝 모델을 개발함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-eqtl-grn",
          "chromatin-accessibility",
          "dna-methylation",
          "chip-seq",
          "atac-seq",
          "3d-genome-organization",
          "cis-regulatory-element-mapping",
          "caqtl",
          "brain-cell-type-vocabulary",
          "brain-isoform-diversity"
        ],
        "tldr": "성체 마우스 뇌 250만 핵에서 4종 히스톤 변형과 전사체를 동시 프로파일링하여 100개 이상 뇌 세포 아형에 걸친 통합 후성유전체 아틀라스를 구축함",
        "question": "히스톤 변형·크로마틴 접근성·DNA 메틸화·3D 게놈 구조를 통합하면 뇌 세포 유형별 유전자 조절 프로그램과 비코딩 질환 위험 변이를 더 잘 해석할 수 있는가?",
        "key_result": "조합 히스톤 변형으로 표시된 활성 크로마틴 상태가 크로마틴 접근성 단독 대비 기능적 증거가 뒷받침되는 인핸서 후보를 더 잘 선별함. H3K27me3·H3K9me3 크로마틴 상태가 각각 다른 양식의 세포 유형 특이적 유전자 억제를 구분함",
        "why_for_us": "랩이 수행하는 뇌 eQTL·caQTL·멀티오믹스 통합 분석과 비코딩 변이 해석에 직접 사용할 수 있는 세포 유형별 후성유전체 참조 아틀라스를 제공함. 딥러닝 기반 비코딩 변이 해석 방법론도 참조 가능함",
        "limitations": "마우스 뇌 성체에 한정되어 발달 단계 및 인간 뇌로의 직접 적용은 별도 검증 필요함",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single-cell, multi-region profiling of the macaque brain across the lifespan.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020032/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020032/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.014",
        "journal": "Cell",
        "year": "2026",
        "author": "Yang W",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "생후 0.5~21세 붉은털 원숭이 55마리의 11개 뇌 영역, 582개 샘플에서 530만 세포를 단일세포 전사체로 프로파일링함",
          "노화에 따라 감소하거나 취약한 신경세포 집단을 동정하고, 단일세포 해상도에서만 감지 가능한 미세한 신경교세포 조성 변화를 분석함",
          "뇌 영역 및 세포 유형별 수렴·분기적 노화 분자 서명을 도출하고, 성별 특이적 서명을 확인함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "aging-genetics",
          "brain-eqtl-grn",
          "disease-associated-cell-states",
          "cellular-senescence"
        ],
        "tldr": "55마리 붉은털 원숭이의 11개 뇌 영역, 582개 샘플에서 530만 세포를 전사체로 분석한 평생에 걸친 영장류 뇌 노화 아틀라스 구축. 알츠하이머병과 노화가 분자적 뿌리를 공유함을 제시함",
        "question": "영장류 뇌 노화는 세포 유형·뇌 영역·성별에 따라 어떻게 다른 분자 경로를 거치며, 알츠하이머병 분자 변화와 얼마나 겹치는가?",
        "key_result": "노화 분자 서명이 알츠하이머병 서명과 중첩됨. 중첩은 연령 및 뇌 영역·성별 특이적 취약 창(window)에서 등장함. 성별 특이적 서명이 신경질환의 성별 편향과 관련될 수 있음",
        "why_for_us": "랩의 뇌 노화·AD 단일세포 멀티오믹스 연구 및 성별 층화 분석에 직접 참조 가능한 대규모 영장류 전사체 아틀라스. 뇌 eQTL·GRN과 AD 병인 연구의 비교 기반으로 활용 가능함",
        "limitations": "전사체 데이터만 포함되어 후성유전체·단백체 수준 변화는 미포함. 인간 뇌 직접 샘플링이 아닌 영장류 모델에 의존함",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single-cell multimodal atlas reveals regulatory programs in the human brain.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020026/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020026/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.012",
        "journal": "Cell",
        "year": "2026",
        "author": "Xie Y",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "18개 뇌 영역, 160개 세포 유형에서 H3K27ac 및 H3K27me3 히스톤 변형과 전사체를 단일세포 수준에서 동시 측정함.",
          "크로마틴 접근성·DNA 메틸화·3D 게놈 구조·공간전사체 데이터와 통합해 50만 개 이상의 후보 cis-조절 요소를 해상함.",
          "서열-기능 예측 딥러닝 모델을 개발해 신경질환 후보 변이의 세포 유형 특이적 효과를 예측함.",
          "종간 비교로 활성 조절 프로그램의 보존 대 억제 프로그램의 분기를 분석함."
        ],
        "concepts": [
          "3d-genome-organization",
          "dna-methylation",
          "chip-seq",
          "atac-seq",
          "chromatin-accessibility",
          "brain-cell-atlas",
          "brain-eqtl-grn",
          "caqtl",
          "cis-regulatory-element-mapping",
          "brain-region-map",
          "colocalization",
          "brain-cell-type-vocabulary"
        ],
        "tldr": "성인 인간 뇌 18개 영역에서 75만 개 이상 핵에 대해 전사체와 히스톤 변형(H3K27ac·H3K27me3)을 동시 측정하고, 크로마틴 접근성·DNA 메틸화·3D 게놈·공간전사체와 통합한 대규모 멀티모달 에피게놈 아틀라스를 구축함.",
        "question": "성인 인간 뇌에서 세포 유형별 활성·억제 크로마틴 상태와 전사 프로그램은 어떻게 조직되며, 신경·정신질환 위험 변이를 어떻게 해석할 수 있는가?",
        "key_result": "50만 개 이상 후보 조절 요소의 크로마틴 상태를 세포 유형·뇌 영역별로 해상함. 인핸서-유전자 연결과 Polycomb 연관 초장거리 접촉이 규명됨. 뇌 전반에 걸친 에피게놈 이질성이 확인됨. 활성 조절 프로그램은 종간 보존되지만 억제 프로그램은 분기함.",
        "why_for_us": "랩의 멀티오믹스 통합·eQTL/caQTL·히스톤 변형·DNA 메틸화·3D 게놈·신경질환 GWAS 해석 관심 모두와 직결됨. GWAS 위험 변이의 세포 유형 특이적 조절 효과 예측 방법론이 fine-mapping·colocalization 연구에 직접 활용 가능함.",
        "limitations": "성인 사후 조직 기반이어서 발달 단계의 동적 변화를 추적하기 어려움. 딥러닝 모델의 예측 정확도는 훈련 데이터 범위 내로 제한됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multimodal single-cell epigenomic and 3D genome atlas of the human basal ganglia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020023/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020023/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.019",
        "journal": "Cell",
        "year": "2026",
        "author": "Ding W",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "261,331개 핵에서 단일세포 DNA 메틸화(snmC-seq), 229,286개 핵에서 단일세포 Hi-C(snHi-C) 프로파일링을 수행함",
          "기저핵 합의 세포 분류 체계(BG consensus taxonomy)로 데이터를 통합하고 전사체·개방 크로마틴 등 다층 조절 정보와 연계함",
          "세포 유형별로 수백만 개의 차별 메틸화 영역(DMR)을 발굴하고, 각 DMR에 농축된 전사인자 모티프를 분석함",
          "GWAS 유전 위험 신호와 DMR를 연결하여 질환 관련 세포 유형을 추론함"
        ],
        "concepts": [
          "dna-methylation",
          "3d-genome-organization",
          "bisulfite-sequencing",
          "chromatin-accessibility",
          "caqtl",
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "differential-methylation",
          "brain-eqtl-grn"
        ],
        "tldr": "인간 기저핵 8개 소구역에서 단일세포 DNA 메틸화(26만 핵)와 3D 크로마틴 형태(22만 핵)를 동시에 측정한 멀티모달 에피게놈 아틀라스",
        "question": "인간 기저핵 세포 유형별 DNA 메틸화 패턴과 3D 게놈 구조는 어떻게 다르며, 이것이 신경·정신 질환 유전 위험과 어떻게 연결되는가?",
        "key_result": "세포 유형별 DMR이 서로 다른 전사인자 모티프와 연관되며, 질환 연관 유전 위험이 특정 기저핵 세포 유형의 조절 영역에 집중됨. POU6F2 등 전사인자의 세포 유형 특이적 조절 역할도 확인됨",
        "why_for_us": "단일세포 DNA 메틸화·3D 게놈 데이터와 GWAS 위험 신호 연계(heritability enrichment)는 우리 랩의 epigenomics, fine-mapping, caQTL/mQTL 분석에 직접 활용 가능한 참조 자원임",
        "limitations": "사후(postmortem) 조직 사용으로 인한 세포 상태 변화 가능성. 초록에서 추가 한계 명시 없음",
        "reuse": "공개된 단일세포 메틸화·Hi-C 데이터를 mQTL, caQTL, heritability enrichment 분석의 참조로 활용 가능함",
        "next_step": ""
      },
      {
        "title": "Common variation of cell abundances and gene expression in the human striatum.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020022/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020022/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.026",
        "journal": "Cell",
        "year": "2026",
        "author": "Burger SC",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "178명 성인 뇌 기증자로부터 선조체·전전두엽 피질의 390만 핵을 snRNA-seq으로 프로파일링함",
          "세포 유형 비율의 개인 간 변이 패턴 및 뇌 영역 간 상관관계를 분석함",
          "나이에 따른 세포 구성 변화와 세포 유형별 연령 연관 유전자 발현 변화를 정량화함",
          "약 1만 개 유전자에 대한 세포 유형별 cis-eQTL을 발굴하고, 선조체 뉴런과 피질 뉴런 간 차이를 비교함"
        ],
        "concepts": [
          "brain-eqtl-grn",
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "cell-type-deconvolution",
          "cell-clustering",
          "differential-abundance",
          "aging-genetics",
          "colocalization"
        ],
        "tldr": "178명 뇌 기증자에서 선조체·전전두엽 피질의 390만 핵 snRNA-seq을 분석하여 세포 구성 및 유전자 발현의 개인 간 변이와 세포 유형별 eQTL을 체계적으로 기술함",
        "question": "인간 선조체의 세포 구성 및 유전자 발현 개인 간 변이는 어떤 유전·노화 요인에 의해 결정되는가?",
        "key_result": "OPC 비율이 나이 30~80세 사이에 40% 감소함. 연령 연관 유전자 발현 변화가 세포 유형별로 크게 다름. RNA 발현 패턴으로 기증자 연령을 중앙절대오차 6.6년으로 예측 가능함. 약 1만 개 유전자의 eQTL이 세포 유형 특이적이며 선조체와 피질 뉴런 간에 구별됨",
        "why_for_us": "세포 유형별 eQTL(뇌 영역 특이적)과 세포 구성 변이 데이터는 우리 랩의 eQTL, fine-mapping, colocalization, single-cell 분석에 직접 활용 가능한 대규모 공개 자원임",
        "limitations": "사후 뇌 조직 기반으로 생전 표현형 정보가 제한적일 수 있음. 초록에 추가 한계 명시 없음",
        "reuse": "공개 접근 데이터로서 eQTL 참조, 세포 유형 구성 분석, 노화 연관 발현 변화 연구에 재활용 가능함",
        "next_step": ""
      },
      {
        "title": "Cross-species multiomic atlas of the primate basal ganglia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020019/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020019/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.012",
        "journal": "Cell",
        "year": "2026",
        "author": "Johansen NJ",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "인간·마카크·마모셋 기저핵 8개 구조에서 180만 핵의 유전자 발현·개방 크로마틴·공간 프로파일을 통합함",
          "마우스·인간 전뇌 아틀라스와 정렬하여 61개 종 간 보존 세포 유형을 정의함",
          "cis-조절 서열 문법(sequence grammar) 분석으로 세포 정체성을 인코딩하는 보존 모티프를 탐색함",
          "정신·신경퇴행 질환 GWAS 위험 신호를 세포 유형별로 귀속함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "cross-species-cell-type-evolution",
          "chromatin-accessibility",
          "caqtl",
          "atac-seq",
          "cell-type-annotation",
          "basal-ganglia-motor-circuit"
        ],
        "tldr": "인간·마카크·마모셋 기저핵 8개 구조에서 180만 핵을 멀티오믹(전사체·개방 크로마틴·공간)으로 프로파일링하여 7,600만 년에 걸쳐 보존된 61개 상동 세포 유형을 정의하고 질환 위험을 세포 유형에 귀속함",
        "question": "영장류 기저핵의 세포 유형 분류 체계를 멀티오믹으로 구축하면, 신경·정신 질환 유전 위험이 어떤 세포 유형에 집중되는가?",
        "key_result": "61개 상동 세포 유형이 7,600만 년에 걸쳐 보존됨. 등쪽-배쪽 공간 정체성이 D1/D2 수용체 또는 striosome/matrix 정체성보다 더 보존됨. STR D2 SMYD2-HTR7 SPN이 독자적인 분자·전기생리·형태 특성을 가짐. 질환 위험이 특정 세포 유형에 집중됨",
        "why_for_us": "GWAS 위험 신호를 세포 유형별로 귀속하는 분석 체계와 cis-조절 서열 분석은 우리 랩의 heritability enrichment, caQTL, fine-mapping 연구에 직접 적용 가능함",
        "limitations": "",
        "reuse": "세포 유형 조절 아틀라스를 GWAS 유전 위험 enrichment 분석의 참조로 활용 가능함",
        "next_step": ""
      },
      {
        "title": "Gene discovery and pleiotropic architecture of multidimensional pain in a genome-wide association study of >1.2 million individuals.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020908/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020908/",
        "doi": "https://doi.org/10.1038/s41593-026-02455-1",
        "journal": "Nature neuroscience",
        "year": "2026",
        "author": "Toikumo S",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "세 바이오뱅크에서 1,235,695명의 유럽계 개인 데이터를 모아 다차원 통증(MP) 메타분석 GWAS를 수행함",
          "성별 특이적 메타분석을 별도로 진행함(남성 583,066명, 여성 241,266명)",
          "뇌·혈액 특이적 조절 효과를 이용한 멀티오믹스 유전자 우선순위화로 490개 유전자를 연결함",
          "정신질환·물질사용장애·CRP 수치와의 인과관계를 멘델 무작위화로 추정함",
          "뇌 영상 유래 표현형과의 다면발현 연관성을 분석함"
        ],
        "concepts": [
          "colocalization",
          "credible-set",
          "brain-eqtl-grn",
          "cross-ancestry-transferability"
        ],
        "tldr": "120만 명 이상의 유럽계 개인을 대상으로 한 다차원 통증 GWAS에서 343개 독립 유전자좌를 발굴하고, 멘델 무작위화와 멀티오믹스 유전자 우선순위화로 통증의 다면발현 구조를 규명함.",
        "question": "만성 통증의 유전적 구조와 정신질환·뇌 표현형과의 인과적 연관성은 어떻게 생겼는가?",
        "key_result": "343개 독립 유전자좌 확인(이 중 92개 신규). 남성 115개 유전자좌(12개 신규), 여성 12개 유전자좌(2개 신규). 490개 유전자가 뇌 또는 혈액 특이적 규제 메커니즘을 통해 MP와 연결됨. MR에서 통증과 정신질환·물질사용장애·CRP 수준 간 인과적 연관 확인. 여러 뇌 영상 표현형과의 다면발현 연관성 확인.",
        "why_for_us": "대규모 GWAS·MR·멀티오믹스 유전자 우선순위화 파이프라인의 실제 적용 사례로 직접 참고 가능함. 뇌 특이적 eQTL 활용과 다면발현 분석 방식은 랩의 신경질환 GWAS 프로젝트에 방법론적으로 활용할 수 있음.",
        "limitations": "유럽계 단일 조상 분석이어서 비유럽계로의 전이 가능성은 검증되지 않음. 성별 특이적 분석에서 여성 샘플이 남성보다 훨씬 적어 검정력 불균형이 존재함.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A consensus spinal cord cell-type atlas across mouse, macaque, and human.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020050/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020050/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.10.006",
        "journal": "Neuron",
        "year": "2026",
        "author": "Schmitz MT",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "마우스·마카크·인간의 경추~천추 구간에서 100만 개 이상 핵을 단일핵 유전자 발현·크로마틴 접근성·공간 전사체로 프로파일링함",
          "컨센서스 클러스터링으로 세 종 모두에서 재현 가능한 111개 세포 유형 그룹을 도출하고 척수 판층 및 핵에 공간 배치를 매핑함",
          "서열 모델로 인핸서-AAV 접근성을 예측하는 전사인자 문법을 발굴함"
        ],
        "concepts": [
          "cell-atlas",
          "atac-seq",
          "brain-cell-type-vocabulary",
          "cross-species-cell-type-evolution",
          "brain-region-map",
          "chromatin-accessibility",
          "cis-regulatory-element-mapping"
        ],
        "tldr": "마우스·마카크·인간 척수 세포를 단일핵 RNA·ATAC·공간 전사체로 통합해 세 종 모두에서 재현되는 111개 세포 유형 그룹을 정의한 범종 컨센서스 아틀라스",
        "question": "척수 세포 유형의 분자적 정체성과 공간 배치가 마우스·마카크·인간에서 얼마나 보존되어 있으며, 어떤 부위에서 종 간 차이가 집중되는가?",
        "key_result": "세포 정체성과 판층 조직은 종 간에 높은 보존성을 보임. 풍부도와 발현량은 allometric하게 조정됨. 등각(dorsal horn)이 주된 종 간 차이 부위로, 신경전달물질 수용체 유전자에 집중되며 영장류 특이적 glycine 수용체 서브유닛 전환이 확인됨",
        "why_for_us": "snRNA·snATAC·공간 전사체를 통합한 범종 세포 아틀라스 구축 방법론이 랩의 뇌 단일세포 멀티오믹스 분석 및 non-coding 변이 해석 파이프라인에 직접 참조 가능함",
        "limitations": "척수에 특화된 아틀라스로 뇌 다른 부위와의 직접 연계는 별도 작업 필요함. 질환 조직 샘플은 포함되지 않음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A single-cell and spatial 3D multi-omic atlas of developing human basal ganglia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020031/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020031/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.008",
        "journal": "Cell",
        "year": "2026",
        "author": "Heffel MG",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "snm3C-seq로 갱글리온 융기(ganglionic eminence, GE) 및 GE 유래 뉴런의 DNA 메틸화·3D 게놈 구조를 동시 측정함.",
          "공간전사체와 단분자 크로마틴+RNA 이미징으로 세포 유형의 공간적 분포를 확인함.",
          "가시 돌기 투사 뉴런(SPN), 올리고덴드로사이트, 다양한 억제성 인터뉴런의 성숙 궤적을 비교함."
        ],
        "concepts": [
          "3d-genome-organization",
          "dna-methylation",
          "brain-cell-atlas",
          "brain-eqtl-grn",
          "caqtl",
          "atac-seq",
          "brain-cell-type-vocabulary",
          "brain-region-map"
        ],
        "tldr": "단일핵 메틸-3C 시퀀싱(snm3C-seq)·공간전사체·단분자 크로마틴+RNA 이미징으로 발달 중인 인간 기저핵의 세포 유형 특이적 3D 에피게놈 아틀라스를 구축함.",
        "question": "인간 태아 기저핵에서 세포 유형별 3D 에피게놈 재편성이 어떤 순서와 패턴으로 일어나는가?",
        "key_result": "SPN은 동기화된 3D 에피게놈 재편성으로 아형을 획득하는 반면, 다른 뉴런 유형은 비동기적으로 성숙함. 올리고덴드로사이트 분화 중 영아기에 단거리 크로마틴 상태가 일시적으로 나타남(최종 운명에 고정된 것이 아님). 측두 피질이 다른 피질 영역보다 에피게놈적으로 더 빠르게 성숙함. SPN은 신경정신질환 유전적 위험과 유의하게 농축됨.",
        "why_for_us": "snm3C-seq를 이용한 단일세포 멀티오믹스(메틸화+3D 게놈) 방법론이 랩의 단일세포 에피게노믹스 관심과 직결됨. SPN에서 신경정신질환 GWAS 위험 변이 농축 분석은 caQTL·eQTL 통합 연구에 참고 가능함.",
        "limitations": "태아~영아 기간에 초점이 맞춰져 있어 성인 기저핵 에피게놈과의 직접 비교가 제한적임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Disruption of cell-type-specific molecular programs of striatal spiny projection neurons in autism.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020030/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020030/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.027",
        "journal": "Cell",
        "year": "2026",
        "author": "Yuan G",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "16p11.2 결실 마우스 모델에서 5개 뇌 영역에 걸쳐 계통 추적(lineage tracing)을 수행함.",
          "ASD 및 정상 발달 공여자의 인간 미상핵에서 단일핵 멀티오믹스(전사체+크로마틴 접근성)를 적용함.",
          "유전자 조절 네트워크 분석으로 EGR1·EGR3를 D1 striosome SPN의 핵심 조절인자로 도출하고, 인간 선조체 오가노이드에서 EGR1·EGR3 결실 실험으로 검증함."
        ],
        "concepts": [
          "brain-eqtl-grn",
          "atac-seq",
          "caqtl",
          "allele-specific-expression",
          "brain-cell-type-vocabulary",
          "brain-cell-atlas",
          "disease-associated-cell-states",
          "co-expression-network-analysis"
        ],
        "tldr": "ASD 인간 미상핵 단일핵 멀티오믹스로 D1 striosome SPN에서 EGR1·EGR3 조절 프로그램 이상을 발견하고, 선조체를 ASD 분자 수렴 부위로 규명함.",
        "question": "ASD에서 선조체 SPN의 세포 유형 특이적 전사·에피게놈 이상은 무엇이며, 이를 조절하는 핵심 전사인자는 무엇인가?",
        "key_result": "전사 이상이 D1 striosome SPN에 집중되며 시냅스·에너지 대사 유전자에 영향을 미침. 성상교세포의 시냅스 지지 프로그램도 변화함. EGR1·EGR3 활성이 D1 striosome SPN에서 감소됨. 오가노이드에서 EGR1·EGR3 결실 시 부분적으로 겹치는 전사 변화가 재현됨.",
        "why_for_us": "ASD 관련 단일핵 멀티오믹스(snRNA+snATAC)와 유전자 조절 네트워크 분석 방법론이 랩 관심 분야와 일치함. GWAS 위험 변이와 세포 유형 특이적 조절 프로그램 연결 전략은 caQTL·eQTL 통합 연구에 직접 적용 가능함.",
        "limitations": "인간 사후 조직 기반 분석이어서 인과관계 확립에 한계가 있음. 오가노이드 모델이 생체 내 선조체 환경을 완전히 재현하지 못함.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single-cell analysis of chromatin state and transcriptome in the human basal ganglia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020024/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020024/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.008",
        "journal": "Cell",
        "year": "2026",
        "author": "Chang L",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "기저핵 8개 영역에서 활성·억제 히스톤 변형과 전사체를 단일세포 수준에서 동시 측정함.",
          "MERFISH 공간전사체와 통합해 에피게놈·전사 프로그램의 영역별 이질성을 분석함.",
          "Homeobox 전사인자 조합 발현이 뉴런 세포 정체성을 결정하는지 분석함.",
          "딥러닝 모델로 유전자 조절 활성과 변이 효과를 예측함."
        ],
        "concepts": [
          "chip-seq",
          "atac-seq",
          "chromatin-accessibility",
          "brain-eqtl-grn",
          "caqtl",
          "cis-regulatory-element-mapping",
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "colocalization"
        ],
        "tldr": "정상 인간 공여자의 기저핵 8개 영역에서 단일세포 히스톤 변형·전사체 멀티오믹스 아틀라스를 구축하고, MERFISH 공간전사체와 통합해 신경정신질환 비코딩 위험 변이를 세포 유형 수준에서 해석함.",
        "question": "인간 기저핵에서 세포 유형별 활성·억제 후성유전 조절 요소는 어떻게 조직되며, 신경정신질환 GWAS 변이를 어떻게 기능적으로 해석할 수 있는가?",
        "key_result": "Homeobox 전사인자 조합이 기저핵 뉴런 세포 정체성의 분자적 기술자로 기능함. 세포 유형 및 영역 특이적 활성·억제 후보 cis-조절 요소 지형이 해상됨. 신경정신질환 비코딩 위험 변이가 특정 세포 유형의 조절 요소에 농축됨.",
        "why_for_us": "히스톤 변형 단일세포 멀티오믹스, GWAS 위험 변이의 세포 유형 특이적 해석, caQTL·eQTL 통합 전략이 모두 랩 핵심 관심사와 일치함. 딥러닝 기반 변이 효과 예측 방법론도 fine-mapping 연구에 참고 가능함.",
        "limitations": "정상 공여자에 한정되어 질환 상태의 에피게놈 변화를 직접 비교하지 못함.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Mesoscale molecular architecture of the striatum across cell types and adult aging.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020021/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020021/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.029",
        "journal": "Cell",
        "year": "2026",
        "author": "Kraft AW",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "Slide-tags 단일핵 공간 전사체로 19명 사후 기증자에서 110만 세포를 프로파일링함",
          "선조체를 6개 분자적으로 구별되는 구역으로 구분하고, 각 구역의 spiny projection neuron(SPN) 집단 및 뉴런-성상교세포 상호작용 네트워크를 분석함",
          "마우스 공간 아틀라스와 비교하여 구역과 뇌 전반 구심 투사 영역의 대응 관계를 확인함",
          "131명 snRNA-seq 코호트에서 구역 정체성을 추론하여 노화 연관 전사체 변화를 구역별로 분석함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "cell-cell-communication",
          "aging-genetics",
          "cell-type-annotation"
        ],
        "tldr": "Slide-tags 단일핵 공간 전사체로 19명 사후 기증자의 인간 선조체 110만 세포를 프로파일링하여 6개 구역(zone)의 공간 분자 구조와 노화 연관 변화를 규명함",
        "question": "인간 선조체의 공간적 분자 구조는 어떻게 정의되며, 노화에 따라 어떻게 변화하는가?",
        "key_result": "선조체가 6개 분자 구역으로 나뉨. 등쪽 구역이 노화 연관 전사체 변화가 가장 큰 것으로 확인됨. 구역을 정의하는 발현 차이가 나이에 따라 약화됨. 마우스와 4개 상동 구역이 대응됨",
        "why_for_us": "공간 전사체 방법론과 노화 연관 세포 유형별 발현 변화 분석은 우리 랩의 single-cell 및 aging 연구에 참고할 만한 프레임워크를 제공함",
        "limitations": "사후 뇌 조직 사용. 초록에 추가 한계 명시 없음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatial transcriptomics reveals molecular organization of human and nonhuman primate basal ganglia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020020/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020020/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.023",
        "journal": "Cell",
        "year": "2026",
        "author": "Hewitt MN",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "인간·붉은털원숭이·마모셋 세 종에서 각각 100만 개 이상의 세포를 단일세포 공간 전사체로 프로파일링함",
          "snRNA-seq 기반 교차 종 세포 유형 분류 체계와 공간 데이터를 통합함",
          "선조체 내 다축 유전자 발현 기울기와 내측 담창구(internal globus pallidus)의 core-shell 구조를 규명함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "cross-species-cell-type-evolution",
          "cell-type-annotation"
        ],
        "tldr": "인간·붉은털원숭이·마모셋 기저핵에서 종당 100만 개 이상 세포를 단일세포 공간 전사체로 측정하여 구조별 분자 조직화 원리와 종 간 보존성을 규명함",
        "question": "영장류 기저핵의 세포 유형 분자 조직화는 종 간에 얼마나 보존되어 있으며, 구조 내 공간 패턴은 어떻게 형성되는가?",
        "key_result": "선조체 안에 복잡하지만 고도로 고정된 다축 유전자 발현 기울기가 존재함. 내측 담창구에서 core-shell 조직화가 확인됨. 종 간에 세포 유형 분자 조직화가 보존됨",
        "why_for_us": "교차 종 단일세포 공간 아틀라스는 뇌 질환 GWAS 위험 세포 유형 매핑과 비교 단일세포 연구에 활용 가능한 참조 자원임",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Translating Parkinson disease genetics into clinical benefit.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43003993/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43003993/",
        "doi": "https://doi.org/10.1038/s41582-026-01283-y",
        "journal": "Nature reviews. Neurology",
        "year": "2026",
        "author": "Avenali M",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "PD 유전학의 역사적 발전 과정(희귀 단일유전자형, 강력한 위험 변이, 다양한 common/rare 변이)을 체계적으로 정리함",
          "단백질 오처리, 리소좀·미토콘드리아 손상, 면역 반응 이상 등 신경퇴행 핵심 경로를 유전 발견과 연결함",
          "유전 정보가 임상 의사결정, 환자 상담, 생물학적으로 구별되는 PD 아형 식별에 어떻게 활용되는지 기술함",
          "유전자 계층화 임상시험과 표적 치료 전략 등 치료 혁신을 추동하는 사례들을 검토함"
        ],
        "concepts": [
          "aging-genetics",
          "cross-ancestry-transferability",
          "de-novo-variants",
          "alpha-synuclein-proteostasis"
        ],
        "tldr": "PD 유전학 30년의 발전을 임상 번역 관점에서 정리한 리뷰. 단일유전자형부터 다유전자 위험까지 포괄하고 정밀의학으로의 전환을 조망함",
        "question": "PD 유전 발견이 진단·예후·치료 개발에 어떻게 실질적으로 기여하고 있는가?",
        "key_result": "PD 유전학이 정밀의학 전환의 핵심 프레임워크를 제공함. 불완전 침투도, 표현형 가변성, 다민족에서의 missing heritability가 여전히 주요 과제로 남음",
        "why_for_us": "PD의 GWAS/희귀 변이 발견에서 임상 번역까지의 전 과정이 랩의 통계유전학·PRS·MR 연구와 직접 연관됨. Missing heritability와 다민족 유전학 문제는 랩의 cross-ancestry 관심사와 맞닿아 있음",
        "limitations": "불완전 침투도와 표현형 이질성으로 인해 유전 정보의 임상적 해석이 복잡함. 비유럽계 집단에서의 유전 데이터가 부족함",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Expanding the genetic landscape of moyamoya angiopathy: insights from 74 trios.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43021435/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43021435/",
        "doi": "https://doi.org/10.1093/brain/awag393",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Aloui C",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "유럽계 위주 산발성 MMA 74 trio에 전장 엑솜 시퀀싱을 수행함",
          "de novo 변이 및 희귀 유전 변이를 엄격하게 필터링하고 구조 모델링·발현 데이터·생물학적 타당성으로 유전자를 우선순위화함",
          "추가 200명 비연관 MMA 프로반드 코호트에서 반복 변이를 스크리닝함",
          "gnomAD를 대조군으로 유전자 기반 부담 검정을 실시함"
        ],
        "concepts": [
          "de-novo-variants",
          "credible-set"
        ],
        "tldr": "소아기 발병 모야모야 혈관병(MMA) 74 trio 전장 엑솜 시퀀싱으로 신규 원인 유전자 후보를 발굴하고, 비동아시아 MMA의 강한 유전적 이질성을 확인함.",
        "question": "비동아시아(주로 유럽계) MMA 환자에서 RNF213 너머의 유전적 구조는 어떻게 생겼는가?",
        "key_result": "74명 중 20명(27%)에서 원인 변이 확인. RNF213 E3 리가제 도메인 de novo 변이 6명, CNV 3명 포함 기존 MMA 유전자(CBL, NF1, PTPN11 등) 14명. 11개 신규 후보 유전자 발굴. SMAD4 p.Arg496Cys 이득기능 변이가 발견 및 복제 코호트에서 반복 확인되어 TGF-β 신호와의 연결을 제시함. 부담 검정에서 엑솜 전체 유의 수준을 넘은 유전자는 RNF213 하나뿐(P = 2.11×10⁻¹¹).",
        "why_for_us": "trio 기반 de novo 변이 발굴 전략과 유전자 우선순위화 파이프라인은 랩의 희귀 신경질환 유전적 구조 분석에 방법론적으로 참고할 수 있음. 엑솜 부담 검정과 fine-mapping 접근의 한계도 직접 비교 가능함.",
        "limitations": "주로 유럽계 소규모 코호트여서 동아시아 MMA와 직접 비교 어려움. 신규 후보 유전자 11개는 대부분 단일 가족 수준에서만 확인되어 복제가 필요함.",
        "reuse": "",
        "next_step": "MMA 경로 수렴 여부를 추가 분석할 계획임을 저자들이 언급함."
      },
      {
        "title": "Harmonized brain ontology and 3D atlases for human, macaque, and marmoset basal ganglia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020034/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020034/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.033",
        "journal": "Cell",
        "year": "2026",
        "author": "Ding SL",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "인간·마카크·마모셋 기저핵을 대상으로 구조 온톨로지와 세포 분류 온톨로지를 반복적으로 공동 개발함",
          "신경영상 기반 공통좌표계(common coordinate framework)에 구조 분할을 매핑하고 정제함",
          "BICAN 전체 실험 샘플링을 문서화·매핑하기 위한 참조 프레임워크로 HOMBA를 제안함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-region-map",
          "brain-cell-type-vocabulary",
          "cross-species-cell-type-evolution",
          "basal-ganglia-motor-circuit"
        ],
        "tldr": "BICAN 프레임워크 안에서 인간·마카크·마모셋 기저핵을 대상으로 세포 분류체계와 구조 분할을 통합한 범종 뇌 온톨로지(HOMBA)를 구축함",
        "question": "신경영상·세포·조직학적 해상도를 연결하는 범종 뇌 구조·세포 온톨로지를 어떻게 공동 설계할 수 있는가?",
        "key_result": "인간·마카크·마모셋 기저핵에 걸쳐 신경영상·세포·분자 수준을 연결하는 조화된 온톨로지와 3D 아틀라스 프레임워크가 완성됨. 세포 및 분자 변이를 위상적 위치의 함수로 분석할 수 있는 기반이 마련됨",
        "why_for_us": "뇌 세포 아틀라스 구축 및 범종 비교 단일세포 분석을 수행하는 랩에 참조 온톨로지와 좌표 프레임워크로 활용 가능함",
        "limitations": "기저핵에 집중된 초기 연구로 전뇌 적용 여부는 추후 검증 필요함",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Circuit-aligned specialization of human basal ganglia astrocytes.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020029/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020029/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.041",
        "journal": "Cell",
        "year": "2026",
        "author": "Fu Y",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "단일핵 전사체 및 에피게놈 프로파일링과 공간전사체를 통합해 기저핵 성상교세포 아집단을 분류함.",
          "LHX2를 텔렌세팔릭 성상교세포 정체성의 마커로 확인하고 종간 보존을 검증함.",
          "딥러닝 서열 모델로 아집단 특이적 인핸서 코드를 예측하고, 공개된 인핸서-AAV 데이터셋과 비교 검증함."
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "atac-seq",
          "cis-regulatory-element-mapping",
          "brain-eqtl-grn",
          "chromatin-accessibility"
        ],
        "tldr": "단일핵 전사체·에피게놈 프로파일링과 공간전사체를 통합해 인간 기저핵 성상교세포의 해부학적 아집단과 세포 유형 특이적 인핸서 코드를 규명함.",
        "question": "인간 기저핵에서 성상교세포의 아집단 다양성은 어떤 분자적·공간적 원리로 조직되는가?",
        "key_result": "선조체 회백질, 선조체외 회백질, 백질의 세 성상교세포 아집단이 각기 다른 신경전달물질 수송체 발현 및 시냅스 연관 프로그램을 가짐. 복측 집단이 측좌핵 내측등쪽 껍질(nucleus accumbens mediodorsal shell)에 대응됨. 이 패턴이 비인간 영장류에서도 보존됨.",
        "why_for_us": "단일핵 멀티오믹스(전사체+에피게놈)와 공간전사체 통합 접근법이 랩 방법론과 직결됨. 딥러닝 기반 인핸서 코드 예측은 cis-regulatory element 매핑 연구에 참고 가능함.",
        "limitations": "인간 사후 조직 기반이어서 기능적 검증이 제한적임. 비인간 영장류 비교가 단일 종(마모셋 등)에 그침.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatial and regulatory organization of cell identity across the primate subcortex.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020027/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020027/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.007",
        "journal": "Cell",
        "year": "2026",
        "author": "Dan S",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "마모셋의 모든 피질하 영역에서 공간 분해 전사체와 크로마틴 접근성 프로파일링을 수행하고 종간(인간·마우스) 통합 분석함.",
          "해마 하위영역 내 공간 기울기를 단계적 전사인자와 인핸서의 연관성으로 설명함.",
          "영장류에서 확장된 시상 GABAergic 집단과 중뇌 집단 간 전사·조절 공통성을 비교함."
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "cis-regulatory-element-mapping",
          "chromatin-accessibility",
          "atac-seq",
          "brain-eqtl-grn",
          "cross-species-cell-type-evolution"
        ],
        "tldr": "일반 마모셋의 모든 피질하 영역을 포괄하는 공간 분해 전사체·유전자 조절 아틀라스를 구축하고, 세포 유형 정체성이 공간 맥락에 따라 조절되는 원리를 규명함.",
        "question": "영장류 피질하 뇌 영역에서 세포 정체성은 어떤 전사적·후성유전적 메커니즘으로 공간적으로 조율되는가?",
        "key_result": "피질하 구조 내 공간 기울기가 단계적 전사인자를 통해 단계적 인핸서로 조율됨. 비슷한 지역 발현 패턴이 서로 다른 조절 구조에서 비롯될 수 있음. 선조체 GABAergic SPN과 텔렌세팔릭 글루타마테르직 뉴런이 계통·영역·신경전달물질이 다름에도 시냅스후 조절 프로그램을 공유함.",
        "why_for_us": "공간 분해 전사체와 크로마틴 접근성 멀티오믹스 통합 방법론이 랩 단일세포·공간 오믹스 관심과 일치함. 조절 아키텍처 분석은 cis-regulatory element 매핑 연구와 직결됨.",
        "limitations": "단일 종(마모셋) 중심이어서 인간 직접 적용에 한계가 있음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multiscale spatial atlas of human basal ganglia cell types and communities.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020025/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020025/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.027",
        "journal": "Cell",
        "year": "2026",
        "author": "Berackey BT",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "MERFISH+와 Stereo-seq를 4명의 정상 공여자에게 적용해 미상핵·피각·측좌핵·담창구에 걸친 공간전사체 데이터셋을 구축함.",
          "세포체 RNA 국재화 분석으로 직접·간접 경로 위상을 추론함.",
          "세포 군집 분석으로 striosome-matrix 경계에서 성상교세포·올리고덴드로사이트 아집단 농축을 확인하고 종간 비교를 수행함."
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "cell-clustering",
          "cell-type-annotation",
          "cross-species-cell-type-evolution"
        ],
        "tldr": "MERFISH+와 Stereo-seq를 결합해 790만 개 세포를 단일세포 해상도로 프로파일링한 인간 기저핵 공간전사체 아틀라스를 구축하고, 60개 세포 유형의 공간적 조직을 규명함.",
        "question": "인간 기저핵에서 세포 유형은 공간적으로 어떻게 조직되며, 종간 보존 패턴은 무엇인가?",
        "key_result": "790만 개 세포에서 60개 전사적으로 구별되는 세포 유형을 해상함. SPN의 영역 선택적 분자 다양화가 확인됨. 영장류 확장 인터뉴런이 matrix 영역에 한정됨. Striosome-matrix 구조와 배외측-복내측 전사 기울기가 종간 보존됨.",
        "why_for_us": "대규모 공간전사체 방법론(MERFISH·Stereo-seq)이 랩의 spatial 오믹스 관심과 일치하며, 세포 유형 분류와 군집 분석 방법론을 직접 참고할 수 있음.",
        "limitations": "단백질 수준 검증 없이 전사체 데이터만으로 세포 유형 기능을 추론함. 4명의 공여자 샘플로 개인 간 변이 평가가 제한적임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Toward an integrated framework for a human and mammalian brain cell atlas.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020018/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020018/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.031",
        "journal": "Cell",
        "year": "2026",
        "author": "",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "BICAN 컨소시엄이 인간·마카크·마모셋·마우스 기저핵에서 대규모 단일세포 전사체 분류를 수행하고 에피게놈·공간 데이터를 통합함",
          "조직 획득·처리·해부학적 등록·시퀀싱 파이프라인·데이터 인프라의 표준을 조율하고 메타데이터를 상호 운용 가능하게 정비함",
          "세포 유형을 종별 해부학적 참조 프레임에 매핑하고 구조 온톨로지로 종 간 연결함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "cell-type-annotation",
          "batch-integration"
        ],
        "tldr": "NIH BRAIN Initiative Cell Atlas Network(BICAN)이 인간·영장류·마우스 기저핵을 대상으로 단일세포 전사체·에피게놈·공간 데이터를 통합한 표준화 뇌 세포 아틀라스 프레임워크를 구축함",
        "question": "다종·다모달 단일세포 뇌 데이터를 어떻게 표준화하고 통합하여 범용 뇌 세포 유형 참조 체계를 만들 수 있는가?",
        "key_result": "표준화된 파이프라인과 메타데이터 체계를 적용하여 기저핵 전뇌 세포 유형 참조를 완성함. 전뇌 단위 인간·포유류 세포 유형 참조로 확장 가능한 모델을 제시함",
        "why_for_us": "표준화된 뇌 세포 아틀라스와 데이터 인프라는 우리 랩의 뇌 단일세포 분석 및 GWAS 위험 세포 유형 귀속 연구의 참조 기반으로 활용 가능함",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Stepping (hi)stones: Charting a single-cell multiomic path toward understanding the human brain.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43020016/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43020016/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.020",
        "journal": "Cell",
        "year": "2026",
        "author": "Zaghi M",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "Cell 같은 호에 게재된 두 단일세포 멀티오믹 뇌 아틀라스 연구를 요약하고 의의를 평가함",
          "세포 유형별 조절 경관, 발달 에피게놈 기억, 신경 질환 변이 해석 측면에서 두 연구의 기여를 정리함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-eqtl-grn",
          "chromatin-accessibility",
          "dna-methylation"
        ],
        "tldr": "성인 인간 뇌 여러 영역에서 전사체와 히스톤 변형을 동시에 프로파일링한 두 단일세포 멀티오믹 아틀라스를 소개하는 Cell 논평으로, 세포 유형별 조절 경관과 신경 질환 변이 해석 프레임워크를 정리함",
        "question": "단일세포 멀티오믹(전사체 + 히스톤 변형) 아틀라스가 뇌 세포 정체성·진화·병리 이해에 어떤 새로운 프레임워크를 제공하는가?",
        "key_result": "세포 유형 특이적 조절 경관 규명, 발달 에피게놈 기억 확인, 신경 질환 변이 해석 개선이 주요 성과로 제시됨",
        "why_for_us": "뇌 단일세포 멀티오믹 방법론 동향과 신경 GWAS 변이 해석 프레임워크를 파악하는 데 유용한 논평임",
        "limitations": "논평 논문으로 독자적인 실험 데이터 없음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "UNC13A splice correction rescues synaptic dysfunction induced by TDP-43 loss.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43015463/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43015463/",
        "doi": "https://doi.org/10.1038/s41586-026-11256-2",
        "journal": "Nature",
        "year": "2026",
        "author": "Keuss MJ",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "TDP-43 소실이 뉴런의 구조는 유지한 채 시냅스 전달을 저해함을 확인함",
          "UNC13A cryptic splicing을 교정하는 splice-switching ASO를 개발하여 인간 피질 뉴런, 척수 운동 뉴런, humanized 마우스 모델에 적용함",
          "자발적·유발 시냅스 소포 방출, 개별 시냅스 방출 확률, 네트워크 동기화를 측정하여 기능 회복을 평가함"
        ],
        "concepts": [
          "alternative-splicing",
          "brain-isoform-diversity"
        ],
        "tldr": "TDP-43 소실로 UNC13A에 발생하는 cryptic splicing을 antisense oligonucleotide(ASO)로 교정하면, ALS·FTD 모델에서 시냅스 기능 장애가 회복됨.",
        "question": "TDP-43 소실 시 발생하는 UNC13A cryptic splicing이 시냅스 기능 장애의 핵심 원인인가? ASO로 이를 교정하면 치료 효과가 있는가?",
        "key_result": "TDP-43 소실은 뉴런 구조 손상 없이 시냅스 전달 붕괴를 유발하는 전변성 상태를 만들어 냄. UNC13A cryptic splicing 단일 사건의 교정만으로 자발적·유발 시냅스 소포 방출, 방출 확률, 네트워크 동기화가 회복됨. 이 전략은 ALS 환자의 약 97%와 TDP-43 병리를 가진 FTD 환자의 약 50%에 적용 가능함.",
        "why_for_us": "랩의 neuro(ASD, MDD, ALS 인접 질환) 관심 영역 중 alternative splicing과 뇌 질환 메커니즘 연결 사례로 참고 가능함. cryptic splicing의 치료적 교정은 sQTL·alternative splicing 연구의 임상적 함의를 이해하는 데 유용함.",
        "limitations": "humanized 마우스 모델 사용으로 실제 ALS·FTD 환자에서의 효능은 미검증. UNC13A 외 수백 개 cryptic splicing 사건의 기여도는 별도로 평가되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Antisense oligonucleotide silencing rescues neurodevelopmental deficits in AMPA receptor gain-of-function mice.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43014310/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43014310/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.10.013",
        "journal": "Neuron",
        "year": "2026",
        "author": "Chen CM",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "Gria1-A636T knock-in 마우스 모델을 구축하여 ASD/ID 유사 행동 및 해마 병리를 표현형화함.",
          "변이 대립유전자를 선택적으로 억제하는 allele-specific antisense oligonucleotide(ASO)를 설계하여 신생 마우스에 단회 투여함.",
          "칼슘 투과성 AMPAR에서 불투과성 AMPAR로의 발달 전환 실패를 전기생리학적으로 확인함."
        ],
        "concepts": [
          "de-novo-variants",
          "dendritic-spine-plasticity",
          "alternative-splicing"
        ],
        "tldr": "ASD/지적장애 연관 GRIA1 gain-of-function 변이가 발달성 흥분독성을 유발하며, allele-specific ASO 단일 투여로 행동 및 해마 병리를 예방함.",
        "question": "GRIA1 p.A636T 변이는 어떤 기전으로 ASD/ID 표현형을 일으키고, 이를 RNA 표적 치료로 되돌릴 수 있는가?",
        "key_result": "ASO 단회 신생아 투여로 해마 수상돌기 위축·신경세포 소실이 예방되고 행동 결손이 회복됨. 발달 전환 실패에 의한 지속적 흥분독성이 핵심 기전으로 규명됨.",
        "why_for_us": "de novo 변이(GRIA1)가 단일 세포 유형 취약성 및 발달 궤적에 미치는 영향을 보여주는 사례로, ASD 유전체 연구에서 기능적 검증 모델로 참고 가능함.",
        "limitations": "마우스 단일 모델 연구이며, 인간 뇌 발달 맥락과의 차이가 있음. ASO의 임상 적용 가능성은 아직 미검증.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The blood-brain barrier imports diverse neuroprotective proteins through pathways impaired early in Alzheimer's disease models.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43014307/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/43014307/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.039",
        "journal": "Cell",
        "year": "2026",
        "author": "Zhou H",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "Bioorthogonal proteomics를 이용해 건강한 BBB가 수송하는 혈장 단백질 목록을 체계적으로 작성함.",
          "APOA1의 BBB 수송 경로(SR-B1 → ABCA1)와 성상교세포 콜레스테롤 유출 기능을 규명함.",
          "5xFAD 마우스의 초기 단계에서 선택적 수송 재편(APOA1 감소, SERPINA1 증가)을 확인함.",
          "간 APOA1 과발현으로 5xFAD 뇌의 성상교세포·시냅스·행동 결손이 회복됨을 보임."
        ],
        "concepts": [
          "circulating-factors-brain",
          "brain-cell-atlas",
          "cell-type-annotation"
        ],
        "tldr": "건강한 혈뇌장벽은 191개 혈장 단백질을 샘플링하고 92개를 뇌 실질로 통과시키는데, Alzheimer 모델에서 이 선택적 수송이 초기에 재편됨.",
        "question": "혈뇌장벽은 어떤 단백질을 선택적으로 뇌로 수송하며, Alzheimer 병리 초기에 이 수송 체계는 어떻게 변하는가?",
        "key_result": "BBB는 92개 단백질을 선택적으로 뇌 실질에 공급함. 5xFAD 초기에 APOA1 수송이 선택적으로 감소하여 성상교세포 기능 저하로 이어짐. APOA1 보충으로 시냅스 결손이 회복됨.",
        "why_for_us": "ABCA1이 AD 위험 유전자임을 감안할 때, BBB 단백질 수송과 AD 유전적 위험 간의 연결고리로 활용 가능함. 뇌-체액 순환 단백질 접점에 대한 proteomics 분석 사례.",
        "limitations": "5xFAD 모델은 과발현 기반 AD 모델로 인간 산발성 AD와 차이가 있음. 인간에서의 APOA1 수송 감소 여부는 미확인.",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-11-08",
    "count": 30,
    "papers": [
      {
        "title": "Robust fine-mapping in the presence of linkage disequilibrium mismatch.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42995229/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42995229/",
        "doi": "https://doi.org/10.1038/s41588-026-02780-y",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Zhang W",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "확률적 그래프 모델 기반 variational inference 알고리즘을 설계해 RSparsePro를 구현함",
          "다양한 LD mismatch 조건에서 시뮬레이션으로 기존 방법과 성능을 비교함",
          "cis-pQTL과 복합형질 위험 위치에 적용해 credible set의 기능적 변이 농축도와 교차 연구 재현율을 평가함"
        ],
        "concepts": [
          "credible-set",
          "colocalization",
          "cis-regulatory-element-mapping",
          "cross-ancestry-transferability"
        ],
        "tldr": "LD mismatch에 강건한 fine-mapping 방법론 RSparsePro를 개발함. 기존 방법보다 높은 power·coverage를 보이고 cis-pQTL 및 복합형질 위험 위치에서 기능적 변이 농축도도 더 높음.",
        "question": "외부 LD reference panel과 GWAS 집단 간 LD mismatch가 있을 때 fine-mapping 정확도를 어떻게 유지할 수 있는가?",
        "key_result": "RSparsePro는 LD mismatch 조건에서 기존 방법보다 일관되게 높은 power와 coverage를 보임. cis-pQTL·복합형질 적용에서 기능적 변이 농축도와 교차 LD 패널 재현율이 더 높음. LDL cholesterol 관련 조절 메커니즘도 발굴함.",
        "why_for_us": "GWAS fine-mapping과 pQTL이 랩 핵심 관심사임. LD mismatch는 한국인 등 비유럽 집단 적용 시 실질적 문제이므로 직접적 활용 가치가 있음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Efficient and accurate mixed model association tool for single-cell eQTL analysis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42995228/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42995228/",
        "doi": "https://doi.org/10.1038/s41588-026-02798-2",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Zhou W",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "Poisson mixed model을 이용해 단일세포 read count를 직접 모델링하는 SAIGE-QTL을 개발함",
          "donor 수준·세포 수준 공변량과 세포 수 불균형을 모두 보정함",
          "시뮬레이션과 3개 단일세포 데이터셋에서 pseudobulk 및 기존 단일세포 모델과 비교함",
          "120만 면역세포에 적용해 genome-wide trans-eQTL 매핑과 희귀 변이 집합 검정을 수행함"
        ],
        "concepts": [
          "caqtl",
          "allele-specific-expression",
          "cell-type-annotation",
          "batch-integration",
          "disease-associated-cell-states"
        ],
        "tldr": "단일세포 read count를 직접 모델링하는 Poisson mixed model SAIGE-QTL로 단일세포 eQTL 매핑을 수행함. pseudobulk 대비 48.8% 더 많은 eGene을 발굴하고 trans-eQTL 및 희귀 변이 검정도 가능함.",
        "question": "단일세포 RNA 시퀀싱 데이터에서 세포 유형별 eQTL을 통계적으로 효율적이고 확장 가능하게 매핑하려면 어떤 모델이 적합한가?",
        "key_result": "120만 면역세포에서 pseudobulk 대비 48.8% 더 많은 eGene을 발굴함. trans-eQTL 매핑과 common eQTL 신호와 독립적인 희귀 변이 연관을 추가로 확인함.",
        "why_for_us": "단일세포 eQTL은 랩 핵심 방법론임. 세포 유형 특이적 QTL 발굴, 희귀 변이 검정, trans-eQTL까지 확장되어 advanced QTL 프로젝트에 직접 활용 가능함.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A catalog of transcriptome genetic regulation in a consanguineous Middle Eastern biobank.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42972099/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42972099/",
        "doi": "https://doi.org/10.1038/s41588-026-02785-7",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Naeem H",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "카타르 바이오뱅크 참가자 1,882명의 WGS와 혈액 RNA-seq, 45개 임상 형질 데이터를 통합함",
          "eQTL, isoform QTL, sQTL, 대립유전자 특이적 발현 QTL을 단거리·구조 변이 모두 포함해 매핑함",
          "fine-mapping으로 29,953개의 고신뢰 독립 인과 loci를 결정함",
          "autozygosity(runs of homozygosity)와 인과 변이의 관계를 분석함",
          "colocalization 분석으로 임상 표현형과 QTL을 연결함"
        ],
        "concepts": [
          "allele-specific-expression",
          "alternative-splicing",
          "colocalization",
          "credible-set",
          "cross-ancestry-transferability"
        ],
        "tldr": "카타르 바이오뱅크 1,882명의 전장유전체·혈액 RNA-seq 통합으로 중동 근친혼 집단 특이 QTL 카탈로그를 구축함. 약 700만 개의 유의미한 QTL과 1,379개의 신규 eGene을 발굴하고, 근친혼 집단의 조절 변이 특성을 규명함.",
        "question": "근친혼 중동 집단에서 전사체 조절 유전 변이의 경관은 어떠하며, 글로벌 집단과 어떻게 다른가?",
        "key_result": "~700만 개의 유의 QTL 발굴. Fine-mapping 결과의 24%는 기존 미보고 loci. 인과 변이는 runs of homozygosity에서 고갈되어 정화 선택과 일치함. 열성 유해 효과를 가진 QTL이 10개 멘델 질환 유전자에서 확인됨. Colocalization으로 20개 임상 표현형에서 ATP6V0B, RQCD1 등 신규 유전자가 대사 및 혈액 질환에 관여함을 시사함.",
        "why_for_us": "eQTL/sQTL/caQTL 매핑, fine-mapping, colocalization, 집단 다양성 모두 랩의 핵심 관심사. 특히 근친혼 집단의 열성 조절 변이 분석은 cross-ancestry transferability 연구에 직접 활용 가능함.",
        "limitations": "혈액 조직에 국한된 QTL 카탈로그. 근친혼 집단 특성상 다른 집단으로의 일반화에 주의가 필요함.",
        "reuse": "QTL 카탈로그가 공개 자원으로 제공될 예정이나 접근 세부 사항은 초록에 명시 없음.",
        "next_step": ""
      },
      {
        "title": "A framework for genome-wide characterization of DNA methylation and variant effect prediction.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42977821/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42977821/",
        "doi": "https://doi.org/10.1038/s41588-026-02807-4",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Mao W",
        "rating": 5,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "90개 이상 조직·세포 유형의 이질적 메틸화 프로파일을 단일 컴펜디엄으로 조화 통합",
          "데이터 기반으로 메틸화 클래스를 발견하여 조직·유전체 영역별 맥락 의존적 역할 규명",
          "딥러닝 서열 모델 Wreath를 개발하여 임의 유전 변이의 조직 특이적 메틸화 효과 예측",
          "비코딩 병원성 변이에 대한 조직 특이적 메틸화 영향을 체계적으로 분석"
        ],
        "concepts": [
          "dna-methylation",
          "differential-methylation",
          "bisulfite-sequencing",
          "cis-regulatory-element-mapping",
          "colocalization"
        ],
        "tldr": "90개 이상 조직·세포 유형의 DNA 메틸화 프로파일을 통합한 컴펜디엄과, 임의 유전 변이의 조직 특이적 메틸화 효과를 예측하는 딥러닝 모델 Wreath를 제시함.",
        "question": "전장 유전체 규모에서 조직·세포 유형 맥락 의존적 메틸화 패턴을 체계적으로 특성화하고, 비코딩 변이가 메틸화에 미치는 영향을 서열만으로 예측할 수 있는가?",
        "key_result": "Wreath가 임의 변이의 맥락 의존적 메틸화 효과를 정확하게 예측함. 비코딩 병원성 변이에 대한 조직 특이적 메커니즘 가설이 생성됨. 메틸화 클래스가 조직·세포 유형·유전체 영역에 따라 맥락 의존적 역할을 보임.",
        "why_for_us": "mQTL·colocalization·fine-mapping 분석에서 비코딩 변이의 메틸화 효과 예측 모델이 직접 활용 가능함. 90개 이상 조직 통합 컴펜디엄은 멀티오믹스 통합·eQTL 연구의 참조 자원으로 쓰일 수 있음.",
        "limitations": "Wreath의 예측 정확도 한계가 초록에 구체적으로 제시되지 않음. 훈련 데이터의 조직 편향 가능성.",
        "reuse": "컴펜디엄, 메틸화 클래스, Wreath 모델을 커뮤니티에 공개함.",
        "next_step": ""
      },
      {
        "title": "Microbiome-wide PheWAS links gut microbial SNVs to health and exposures.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42983083/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42983083/",
        "doi": "https://doi.org/10.1038/s41586-026-11220-0",
        "journal": "Nature",
        "year": "2026",
        "author": "Wang D",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "장내 미생물 메타게놈에서 미생물 SNV를 대규모로 추출함",
          "다양한 건강 표현형 및 노출 변수와의 연관성을 PheWAS 프레임워크로 검정함"
        ],
        "concepts": [
          "amplicon-vs-shotgun",
          "beta-diversity",
          "alpha-diversity"
        ],
        "tldr": "장내 미생물 단일뉴클레오타이드 변이(SNV)를 표현형 전반과 연결하는 미생물체 규모의 PheWAS 수행.",
        "question": "장내 미생물의 유전적 변이(SNV)가 숙주 건강 및 환경 노출과 어떻게 연관되는가?",
        "key_result": "미생물 SNV가 여러 만성 질환 및 환경 노출과 연관됨을 미생물체 전반에 걸쳐 체계적으로 보여줌.",
        "why_for_us": "미생물 유전변이와 표현형 연결은 mQTL·GWAS 방법론과 유사한 구조여서, 메타게놈 연구에 QTL 관점을 적용할 때 참고 가능함.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Industrialization drives convergent microbiome and host physiological shifts in the human metaorganism.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42971202/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42971202/",
        "doi": "https://doi.org/10.1016/j.cell.2026.10.016",
        "journal": "Cell",
        "year": "2026",
        "author": "Poyet M",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "Global Microbiome Conservancy 코호트에서 장내 미생물, IgA 시퀀싱, 숙주 유전형, 식이, 생활 방식, 분변 바이오마커를 다변량으로 수집함.",
          "산업화 수준과 지리적 기울기를 따라 숙주-미생물 상호작용을 분석함.",
          "산업화 집단으로 훈련한 미생물 기반 질환 예측 모델의 비산업화 집단 적용 가능성을 평가함."
        ],
        "concepts": [
          "alpha-diversity",
          "beta-diversity",
          "compositional-data-analysis",
          "cross-ancestry-transferability"
        ],
        "tldr": "산업화가 장내 미생물 다양성 감소, 군집 안정성 저하, 장 스트레스 마커 상승과 함께 IgA-세균 상호작용 패턴을 변화시킴을 전 세계 코호트로 보여줌.",
        "question": "산업화는 숙주 면역반응과 장내 미생물 생태계를 어떻게 동시에 재구성하는가?",
        "key_result": "산업화는 숙주 교란 변수와 무관하게 미생물 조성 균질화, 다양성 감소, 군집 안정성 저하와 연관됨. 장 스트레스 마커 상승 및 IgA 분비 증가가 함께 관찰됨. 산업화 집단에서 훈련된 질환 예측 모델은 비산업화 집단에서 예측력이 없음.",
        "why_for_us": "다집단 메타게노믹스 데이터 통합, 미생물 다양성 지수 활용, 교차-집단 전이 가능성 평가 방법론이 메타게노믹스 및 멀티오믹스 통합 연구에 참고됨.",
        "limitations": "횡단면 디자인으로 인과 방향 불확실. 산업화 수준의 정량화 기준이 명시적으로 제시되지 않을 수 있음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Human serum albumin abundance, function and removal in chronic kidney disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42988847/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42988847/",
        "doi": "https://doi.org/10.1038/s41581-026-01143-4",
        "journal": "Nature reviews. Nephrology",
        "year": "2026",
        "author": "Klinkmann G",
        "rating": 3,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "알부민의 산화환원 조절, 독소 제거, 면역 조절, 약동학적 역할을 종합적으로 검토함",
          "'알부민 역설' 개념을 제안함: 투석 중 알부민 제거가 치료적 기전일 수 있음",
          "'염증 완화 가설' 개념을 제안함: 알부민 기능성을 체외 면역 조절의 표적으로 위치시킴",
          "번역 후 변형 및 산화 아이소폼이 알부민 기능에 미치는 영향을 기술함"
        ],
        "concepts": [
          "complement-system"
        ],
        "tldr": "CKD·투석·이식 환자에서 혈청 알부민의 구조-기능 관계, 산화환원 아이소폼, 번역 후 변형을 재조명하고 알부민 '질(quality)'을 치료 표적으로 제안하는 리뷰.",
        "question": "CKD에서 알부민의 양적 감소가 아닌 질적 변화가 임상적으로 더 중요한 표적이 될 수 있는가?",
        "key_result": "알부민 기능 저하가 CKD 환자의 전신 염증·약물 결합 이상과 연관되며, 질적 복원이 양적 보충보다 임상적으로 유익할 수 있음.",
        "why_for_us": "CKD 병태생리 연구에서 단백질 기능적 변화(단백체·번역 후 변형) 측면을 고려할 때 배경 지식으로 활용 가능함.",
        "limitations": "리뷰 논문으로 신규 임상 데이터나 오믹스 분석을 직접 제시하지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Preparing for responsive management versus renal dialysis in older people living with kidney failure and frailty or multimorbidity in the UK (Prepare for Kidney Care): a two-arm, superiority, parallel-group, open-label, pragmatic, phase 3, individually randomised controlled trial.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42982076/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42982076/",
        "doi": "https://doi.org/10.1016/S0140-6736(26)01818-0",
        "journal": "Lancet (London, England)",
        "year": "2026",
        "author": "Caskey FJ",
        "rating": 3,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "영국 31개 신장센터에서 eGFR <15 mL/min/1.73m² 고령 환자 445명을 무작위 배정함",
          "보존적 관리군 228명, 투석 준비군 217명으로 나눠 평균 4.5년 추적함",
          "1차 종점으로 QALYs를 비교하고, 투석 접근 합병증을 부수 평가 항목으로 분석함"
        ],
        "concepts": [],
        "tldr": "고령(≥80세 또는 65~79세+허약/다중이환) 신부전 환자 445명을 대상으로 보존적 신장 관리(responsive management)와 투석 준비를 무작위 배정해 평균 4.5년 추적한 3상 임상시험. QALYs 차이 없음을 확인함",
        "question": "허약하거나 다중이환을 가진 고령 신부전 환자에서 보존적 신장 관리가 투석에 비해 삶의 질(QALYs) 측면에서 우월한가?",
        "key_result": "QALYs: 보존적 관리군 1.354 대 투석군 1.472, 조정 평균 차이 −0.147 (95% CI −0.350~0.056, p=0.16)로 유의한 차이 없음. 투석 접근 합병증은 보존적 관리군에서 유의하게 낮음(조정 IRR 0.41, 95% CI 0.19~0.88). 사망률은 보존적 관리군 69%, 투석군 63%",
        "why_for_us": "CKD 말기 임상 의사결정 근거를 제공함. 랩의 신장 도메인 연구에서 임상적 맥락으로 참조할 수 있음",
        "limitations": "환자 모집 비율이 낮음(적격자 대비 7%). 오픈라벨 설계로 맹검 불가. 특정 해악 결과가 사전에 명시되지 않음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Immune checkpoint inhibitor-associated inflammatory arthritis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42995205/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42995205/",
        "doi": "https://doi.org/10.1038/s41584-026-01452-9",
        "journal": "Nature reviews. Rheumatology",
        "year": "2026",
        "author": "Ye C",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "ICI-IA의 임상 표현형을 RA 유사형, SpA 유사형, 반응성 관절염 유사형으로 분류함",
          "CD8+ T 세포의 클론 증식을 중심으로 ICI-IA의 면역학적 기전을 기술함",
          "기존 DMARDs 및 생물학적 제제를 활용한 치료 전략을 검토함"
        ],
        "concepts": [
          "disease-associated-cell-states",
          "cancer-immunity-cycle",
          "antigen-processing-presentation"
        ],
        "tldr": "면역관문억제제(ICI) 사용 후 발생하는 염증성 관절염(ICI-IA)의 병태생리, 임상 특징, 치료 접근을 종합적으로 정리한 리뷰.",
        "question": "ICI 치료 후 나타나는 관절염은 기존 RA·SpA와 어떻게 다르며, 어떤 면역 기전으로 발생하는가?",
        "key_result": "ICI-IA는 CD8+ T 세포 클론 증식이 특징적이며, 기존 자가면역 관절염과 구별되는 별개의 면역 표현형을 보임.",
        "why_for_us": "cancer immunology(T cell exhaustion·TME)와 autoimmune 관절염을 연결하는 모델로, T 세포 상태 연구와 연관됨.",
        "limitations": "초록에 샘플 수, 구체적 통계 수치 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Nicotinamide N-methyltransferase drives fibroblast activation and skin fibrosis in systemic sclerosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42971883/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42971883/",
        "doi": "https://doi.org/10.1016/j.ard.2026.10.3163",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Tosevska A",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "SSc 피부 bulk RNA-seq·단일세포 RNA-seq·공간 전사체 데이터를 분석하여 NNMT 발현 패턴을 확인함",
          "1차 인간 피부 섬유모세포에서 siRNA 녹다운 및 약물 억제 후 전사체·대사체·후성유전 프로파일링을 수행함",
          "ATF4·SOX9·SRF 녹다운 후 QuantSeq 3' RNA-seq으로 하위 전사인자 경로를 규명함",
          "블레오마이신 유도 마우스 피부 섬유화 모델에서 약리적 NNMT 억제 효과를 평가함"
        ],
        "concepts": [
          "dna-methylation",
          "disease-associated-cell-states",
          "cytokine-signaling-networks"
        ],
        "tldr": "전신경화증(SSc) 피부에서 NNMT가 섬유모세포 활성화를 유도하는 대사-후성유전 축을 규명하고, NNMT 억제가 섬유화를 완화함을 보인 연구",
        "question": "NNMT가 TGFβ 신호를 통해 섬유모세포를 활성화하는 기전은 무엇이며, 치료 표적이 될 수 있는가?",
        "key_result": "NNMT는 SSc 피부에서 과발현되며 근섬유모세포 상태에 농축됨. NNMT 억제 시 SAM/SAH 비율과 히스톤 메틸화가 변화하고 TGFβ 유도 ECM 프로그램이 약화됨. TGFβ-NNMT-ATF4/SOX9/SRF 조절 네트워크가 콜라겐 분비를 조절하며, NNMT 억제는 마우스 섬유화 모델에서도 효과적임",
        "why_for_us": "자가면역 도메인에서 대사-후성유전 연계 기전 연구에 참고 가능함. 단일세포·공간 전사체 분석과 대사체 프로파일링의 통합 접근 방식이 멀티오믹스 연구와 연관됨",
        "limitations": "인간 피부 섬유모세포 중심 연구로 다른 세포 유형과의 상호작용 규명이 미흡함. 마우스 모델이 SSc의 모든 측면을 반영하지 않을 수 있음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "An information-theoretic framework for inferring T cell dynamics from single-cell RNA and T cell receptor sequencing.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42988899/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42988899/",
        "doi": "https://doi.org/10.1038/s41588-026-02781-x",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Ceglia N",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "변분 오토인코더로 단일세포 발현 데이터를 구조화된 잠재 공간에 임베딩함",
          "계층 베이지안 모델로 클론형별 표현형 분포를 추론하고, 환자·공변량 간 정보를 공유함",
          "클론형 엔트로피, 표현형 엔트로피, 표현형 flux, 클론형-표현형 간 상호 정보(mutual information)를 계산함",
          "anti-PD-(L)1 치료를 받은 암 환자의 CD8+ T 세포 167,118개를 포함한 4개 실제 데이터셋에 TCRi를 적용함"
        ],
        "concepts": [
          "disease-associated-cell-states",
          "cancer-immunity-cycle",
          "cell-cell-communication",
          "allele-specific-expression"
        ],
        "tldr": "단일세포 TCR 시퀀싱 데이터에서 클론형과 전사체 표현형의 결합 분포를 정보이론적으로 추론하는 계층 베이지안 프레임워크 TCRi를 개발함.",
        "question": "클론형과 전사 표현형을 동시에 모델링해 항암 면역치료 반응을 예측할 수 있는가?",
        "key_result": "클론형-표현형 간 mutual information이 anti-PD-(L)1 치료 반응을 구별하는 강건한 지표로 나타남.",
        "why_for_us": "single-cell RNA + TCR 멀티모달 데이터의 통계적 통합 방법론으로, T 세포 상태 및 암 면역치료 반응 연구에 직접 활용 가능함.",
        "limitations": "항암 치료 반응 예측에 초점이 맞춰져 있어 자가면역 등 비암 맥락에서의 검증은 제시되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multiscale multimodal integration of spatial omics through a deep generative model with CORAL.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42988898/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42988898/",
        "doi": "https://doi.org/10.1038/s41588-026-02821-6",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "He S",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "그래프 어텐션 네트워크를 활용해 공간적으로 인접한 측정값 간 관계를 모델링함",
          "고해상도·저분자 커버리지 데이터와 저해상도·전장 유전체 데이터를 동시에 모델링해 통합 표현을 생성함",
          "합성 및 실험 데이터셋에서 공간 도메인 식별, 고해상도 분자 프로파일 예측, 공간적 가변 유전자 탐지, 세포-세포 상호작용 추론을 평가함",
          "간세포암 환자의 면역치료 전후 공간 전사체·단백체 데이터에 CORAL을 적용함"
        ],
        "concepts": [
          "cell-cell-communication",
          "disease-associated-cell-states",
          "cancer-immunity-cycle",
          "cell-type-annotation"
        ],
        "tldr": "다양한 공간 오믹스 플랫폼의 해상도·모달리티 차이를 극복하기 위해 그래프 어텐션 기반 확률적 심층 생성 모델 CORAL을 개발하고, 간세포암 면역치료 데이터에 적용함.",
        "question": "서로 다른 해상도와 분자 커버리지를 가진 공간 전사체·단백체·대사체·에피게놈 데이터를 어떻게 통합적으로 표현할 수 있는가?",
        "key_result": "CORAL이 면역치료 내성과 연관된 면역세포 서브셋과 신호 경로를 식별함.",
        "why_for_us": "공간 멀티오믹스 통합 방법론으로, 랩의 공간 단일세포·멀티오믹스 통합 연구에 직접 적용 가능함.",
        "limitations": "간세포암 적용 사례는 치료 반응 예측에 초점을 맞추어 다른 질환 맥락에서의 검증은 제한적임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A spatiotemporal cancer cell trajectory underlies glioblastoma heterogeneity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42983086/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42983086/",
        "doi": "https://doi.org/10.1038/s41586-026-11234-8",
        "journal": "Nature",
        "year": "2026",
        "author": "de Jong G",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "12개 교모세포종 종양에서 전사체·후성유전체·게놈을 동시에 측정하는 단일세포 및 공간 멀티오믹스 데이터를 생성함.",
          "딥러닝 프레임워크를 새로 개발하여 in situ에서 암세포 상태와 클론을 동시에 매핑함.",
          "환자 유래 오가노이드 모델과 체세포 돌연변이 기반 계통수로 궤적을 검증함."
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "disease-associated-cell-states",
          "cell-cell-communication",
          "chromatin-accessibility",
          "cell-type-annotation"
        ],
        "tldr": "교모세포종(glioblastoma) 12개 종양의 단일세포·공간 멀티오믹스 아틀라스로 암세포의 고정된 궤적을 발견하고, 이 궤적이 종양 내 불균질성과 종양미세환경을 통합적으로 설명함.",
        "question": "교모세포종 암세포의 다양한 상태가 무작위로 나타나는지, 아니면 정해진 세포 궤적을 따르는지?",
        "key_result": "교모세포종 암세포는 발달 유사 상태에서 신경교 손상 반응 및 저산소 상태로 이동하는 고정된 궤적을 따름. 이 궤적은 유전적으로 다른 서브클론 사이에서도 분자적으로 보존되며, 서브클론들은 종양미세환경 전체에 미세하게 뒤섞여 분포함. 이 궤적은 골수계 세포 불균질성과도 긴밀하게 연계됨.",
        "why_for_us": "단일세포 멀티오믹스(전사체+후성유전체+게놈)를 공간 데이터와 통합하는 방법론과 암 세포 상태 분석 프레임워크가 랩의 멀티오믹스 통합·single-cell 분석에 직접 참조 가능함. 종양미세환경·암 불균질성 주제도 cancer immunology 관심사와 일치함.",
        "limitations": "12개 종양만 분석하여 샘플 수가 제한적임. 교모세포종 특이적 발견이 다른 뇌종양에 일반화 가능한지 불분명함.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Longitudinal single-cell profiling of breast tumors highlights immune and epigenetic mechanisms associated with sensitivity to aromatase inhibitors.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42982889/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42982889/",
        "doi": "https://doi.org/10.1038/s41588-026-02811-8",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Altinönder I",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "25명 환자의 치료 전·중 종양 생검을 단일세포 RNA-seq으로 종단 프로파일링함",
          "면역수용체 시퀀싱으로 T세포 클론 확장 추적함",
          "인핸서 활성 매핑으로 ER 결합 인핸서 활성도를 세포 수준에서 측정함"
        ],
        "concepts": [
          "atac-seq",
          "caqtl",
          "cell-cell-communication",
          "disease-associated-cell-states",
          "cancer-immunity-cycle",
          "chromatin-accessibility"
        ],
        "tldr": "ER 양성 유방암 환자 25명의 신보조 아로마타제 억제제 치료 중 종양 생검을 단일세포 RNA-seq, 면역수용체 시퀀싱, 인핸서 활성 매핑으로 종단 프로파일링하여 치료 감수성 및 저항 기전을 규명함",
        "question": "ER 양성 유방암에서 아로마타제 억제제 감수성과 저항성을 결정하는 세포 수준·후성유전체 수준 기전은 무엇인가?",
        "key_result": "ER 신호 활성 및 ER 결합 인핸서 활성이 높은 악성 세포는 치료에 감수적이었음. 저항성은 안드로겐 수용체 신호, 탈분화, 상피-간엽 전환과 연관됨. 저반응군은 미성숙 림프구 및 미분화 골수세포가 풍부한 '뜨겁지만 비효율적인' 면역환경을 보였고, 고반응군은 T세포 클론 확장이 지속되는 활성 면역 미세환경을 나타냄",
        "why_for_us": "단일세포 RNA-seq, 후성유전체(인핸서 활성 매핑, caQTL 연관), 면역수용체 시퀀싱의 멀티오믹스 통합 접근이 랩의 단일세포·에피지노믹스·암 면역 연구와 직접 연결됨",
        "limitations": "환자 수가 25명으로 소규모이며, 치료 반응 예측 모델의 외부 검증이 초록에 명시 없음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Decoding the regulatory programs governing glioblastoma plasticity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42983099/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42983099/",
        "doi": "https://doi.org/10.1038/s41586-026-11177-0",
        "journal": "Nature",
        "year": "2026",
        "author": "Saraswat M",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "100만 개 이상의 세포로부터 획득한 단일핵 멀티오믹(RNA+ATAC) 프로파일에 scDORI 프레임워크를 적용하여 인핸서 기반 유전자 조절 네트워크를 단일세포 해상도로 추론함",
          "환자 유래 모델에서 체계적인 perturbation 스크린을 수행하여 계산 추론 결과를 검증함",
          "MYT1L의 기능을 in vivo 종양 성장·침습 모델에서 검증함"
        ],
        "concepts": [
          "disease-associated-cell-states",
          "cancer-evolution-single-cell",
          "cis-regulatory-element-mapping",
          "chromatin-accessibility",
          "atac-seq"
        ],
        "tldr": "단일세포 멀티오믹스 기반 딥러닝 프레임워크(scDORI)로 교모세포종의 세포 상태 가소성을 지배하는 인핸서 조절 네트워크를 해독함. MYT1L이 핵심 보호 억제자(safeguard repressor)임을 밝힘.",
        "question": "교모세포종의 비유전적 세포 가소성은 무작위적 상태 전환인가, 아니면 예측 가능한 유전자 조절 프로그램에 의해 지배되는가?",
        "key_result": "활성화인자와 억제인자의 비대칭적 상호작용이 교모세포종 가소성을 지배함. 신경세포 유사 상태는 안정적 분화 종착점이 아니라 MYT1L을 포함한 보호 억제자 네트워크에 의해 능동적으로 유지되는 구성임. MYT1L 소실 시 가소성이 재활성화되고 악성 표현형이 가속됨.",
        "why_for_us": "snMultiome 데이터 분석과 단일세포 조절 네트워크 추론에 직접 활용 가능한 방법론(scDORI). 세포 상태 전환과 disease-associated cell state 개념을 암에 적용한 사례로 참고 가능함.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "In vivo CAR-T double knockout screen maps synergistic antitumour gene pairs.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42983097/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42983097/",
        "doi": "https://doi.org/10.1038/s41586-026-10956-z",
        "journal": "Nature",
        "year": "2026",
        "author": "Zhou L",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "in vivo 환경에서 이중 유전자 녹아웃 CRISPR 스크린을 CAR-T 세포에 적용하여 조합 녹아웃의 항종양 효과를 체계적으로 평가함"
        ],
        "concepts": [
          "car-t-solid-tumors",
          "cancer-immunity-cycle",
          "cancer-immune-escape-hla"
        ],
        "tldr": "in vivo CAR-T 이중 녹아웃 스크린으로 항종양 효능을 시너지적으로 향상시키는 유전자 쌍을 체계적으로 발굴함.",
        "question": "CAR-T 세포 내 어떤 유전자 쌍을 동시에 녹아웃하면 항종양 효능이 시너지적으로 증가하는가?",
        "key_result": "초록에 구체적 수치 명시 없음. T세포 내재 음성 조절 메커니즘을 복수로 차단할 때 시너지적 항종양 효과가 나타나는 유전자 쌍을 동정함.",
        "why_for_us": "T세포 소진(exhaustion) 및 TME 내 CAR-T 기능 향상 관련 유전자 조합을 발굴한 연구로, 암 면역치료 최적화 아이디어에 활용 가능함.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "AI-based precision prognostics and therapy personalization for childhood brain tumors.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42977823/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42977823/",
        "doi": "https://doi.org/10.1038/s41588-026-02815-4",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Stefan S",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "수모세포종·뇌실막종 2,786명의 전장 DNA 메틸화 어레이 데이터로 딥러닝 기반 생존 예측 모델 MANTIS 개발",
          "개인별 치료 효과 추정으로 두개척수 방사선 조사 강도 최적화 가능성 평가"
        ],
        "concepts": [
          "dna-methylation",
          "bisulfite-sequencing"
        ],
        "tldr": "소아 뇌종양(수모세포종·뇌실막종) 2,786명의 전장 DNA 메틸화 어레이 데이터로 훈련한 AI 도구 MANTIS가 10년 개인별 생존 확률을 예측함.",
        "question": "DNA 메틸화 프로파일 기반 AI 모델이 소아 뇌종양 환자의 개인별 생존 예측과 치료 강도 개인화에 활용될 수 있는가?",
        "key_result": "concordance index 최대 0.80 ± 0.07로 현행 임상 지표 대비 예측 정확도 유의하게 초과함. 평균 위험군 수모세포종 환자의 약 60%가 저강도 방사선 조사군과 생존 차이 없음(P = 0.683).",
        "why_for_us": "DNA 메틸화 어레이를 대규모 임상 코호트에 적용한 예측 모델 구축 방법론이 랩의 메틸레이션·PRS·질환 예측 연구에 참고됨.",
        "limitations": "단일 암종 계열에 국한. 외부 독립 코호트 전향적 검증 미실시.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Myeloid-derived TGFβ1 and oncostatin M establish two distinct stromal niches controlling late and hybrid EMT states.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42972117/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42972117/",
        "doi": "https://doi.org/10.1038/s43018-026-01259-3",
        "journal": "Nature cancer",
        "year": "2026",
        "author": "Dong A",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "마우스 피부 종양에서 단일세포 RNA 시퀀싱과 공간 전사체학을 수행함",
          "EMT 상태(hybrid vs. late)에 따라 연관된 세포 니치를 각각 동정함",
          "oncostatin M과 TGFβ1의 기능을 실험적으로 검증함"
        ],
        "concepts": [
          "cancer-associated-fibroblasts",
          "cancer-evolution-single-cell",
          "cell-cell-communication",
          "disease-associated-cell-states"
        ],
        "tldr": "단일세포·공간 전사체학으로 마우스 피부암의 EMT 상태별 종양 미세환경 니치를 규명함. 호중구-oncostatin M 축은 hybrid EMT를, 대식세포-TGFβ1 축은 late EMT를 각각 유지함.",
        "question": "종양 미세환경의 어떤 세포와 신호가 서로 다른 EMT 상태를 만들어 내는가?",
        "key_result": "호중구에서 분비되는 oncostatin M은 상피 프로그램을 유지하면서 EMT를 부분 활성화해 hybrid EMT 상태와 전이를 촉진함. 대식세포 주도의 TGFβ1은 late EMT 상태를 유도함. 두 경로는 피드포워드 방식으로 각자의 니치 정체성을 강화함.",
        "why_for_us": "단일세포·공간 전사체학으로 TME 내 세포-세포 상호작용을 분석하는 접근법이 랩의 암 면역 및 싱글셀 통합 연구와 맞닿음.",
        "limitations": "마우스 피부암 모델에 국한되어 있어 인간 CRC 등 다른 암종에 직접 적용하기 어려움.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Clonal hematopoiesis and cytopenias following CAR19 therapy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42972098/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42972098/",
        "doi": "https://doi.org/10.1038/s41588-026-02795-5",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Hamilton MP",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "재발/불응 거대 B세포 림프종 환자에서 CAR19 치료군과 autoHCT 대조군을 성향점수 매칭으로 비교함",
          "골수 분석으로 클론 조혈 변이를 추적하고 단일세포 DNA 시퀀싱을 수행함",
          "CAR 벡터의 CH 돌연변이 T세포 내 통합 여부를 조사함"
        ],
        "concepts": [
          "clonal-hematopoiesis",
          "cancer-evolution-single-cell"
        ],
        "tldr": "CAR19 T세포 치료 후 발생하는 지속성 혈구감소증과 치료 관련 골수 악성종양이 클론 조혈(CH)의 확장 및 인터페론 매개 골수 염증과 연관됨을 단일세포 DNA 분석으로 밝힘.",
        "question": "CAR19 치료 후 나타나는 혈구감소증과 이차 혈액암의 분자적 기전은 무엇인가?",
        "key_result": "CAR19 치료 후 CH가 흔하게 확장됨. 지속성 혈구감소증은 불명확한 클론 혈구감소증(CCUS) 및 인터페론 매개 염증과 연관됨. CAR 삽입이 CH 돌연변이 T세포에서 빈번하게 일어나 클론 확장을 촉진할 가능성이 있음. 치료 관련 골수 악성종양은 autoHCT 후 발생하는 것과 분자·임상적으로 유사함.",
        "why_for_us": "클론 조혈 분석, 단일세포 DNA 시퀀싱, 면역 재구성 등이 랩의 싱글셀·유전체 분야와 접점이 있음. CAR-T 독성의 유전체 기반을 이해하는 데 활용 가능함.",
        "limitations": "관찰 연구로 인과 관계 확립에 한계가 있음. 성향점수 매칭의 잔류 혼란 가능성이 존재함.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The genomic and epigenomic evolution of colorectal cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42972057/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42972057/",
        "doi": "https://doi.org/10.1038/s41575-026-01265-x",
        "journal": "Nature reviews. Gastroenterology & hepatology",
        "year": "2026",
        "author": "Sng CCT",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "CRC의 다단계 발암 과정에서 체세포 유전 변이와 후성유전체 변화를 단계별로 정리함",
          "후성유전체와 세포 가소성이 치료 내성에 기여하는 기전을 검토함",
          "유전·후성유전 변화와 면역 변화의 상호작용을 논의함",
          "진화 원리에 기반한 임상 전략과 중개 연구 프론티어를 제시함"
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "dna-methylation",
          "cancer-immune-escape-hla",
          "differential-methylation"
        ],
        "tldr": "대장암의 초기 형질전환부터 전이·치료 내성까지 체세포 유전체·후성유전체 변화의 축적 과정과 분자적 드라이버를 종합적으로 정리한 리뷰.",
        "question": "대장암 진화의 각 단계에서 유전체·후성유전체 변화는 어떻게 작동하며, 이를 임상에 어떻게 적용할 수 있는가?",
        "key_result": "CRC는 명확한 형태학적 단계를 거치며 진화해 체세포 변이와 후성유전체 리모델링이 단계적으로 축적됨. 세포 가소성과 후성유전체 변화는 유전 변이와 상호작용하여 치료 내성을 강화함.",
        "why_for_us": "랩의 CRC 프로젝트(CRC_TROP2)와 직접 연관됨. DNA 메틸화·후성유전체·단일세포 분석이 모두 포함되어 랩 관심 오믹스 방법론과도 맞닿음.",
        "limitations": "리뷰 논문으로 신규 데이터를 생산하지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single-cell and spatial transcriptomics of cellular heterogeneity in Alzheimer disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42995230/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42995230/",
        "doi": "https://doi.org/10.1038/s41583-026-01096-4",
        "journal": "Nature reviews. Neuroscience",
        "year": "2026",
        "author": "Emerson N",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "scRNA-seq·snRNA-seq로 AD 뇌 세포 집단의 전사 서명을 정리함",
          "공간 전사체학과 다중화 이미징으로 분자 변화를 조직 맥락에 위치시킴",
          "상염색체 우성 AD, 다운증후군 연관 AD, 고령 코호트를 비교해 인과 변화와 이차 변화를 구분함",
          "성별·조상 집단에 따른 AD 이질성과 단일세포 기반 약물 재목적화 전략을 논의함"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-eqtl-grn",
          "cell-type-annotation",
          "disease-associated-cell-states",
          "cell-cell-communication",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "co-expression-network-analysis"
        ],
        "tldr": "AD 뇌의 세포 이질성을 단일세포·공간 전사체학으로 체계적으로 정리한 리뷰. 뉴런 선택적 취약성, 단계별 신경교세포 재편, 세포간 소통 네트워크 붕괴를 다룸.",
        "question": "단일세포·공간 전사체학이 AD의 세포 유형별·공간별 이질성을 어떻게 설명하는가?",
        "key_result": "뉴런 선택적 취약성, 병기 의존적 신경교세포 재편, 세포간 소통 광범위 붕괴가 단일세포 수준에서 확인됨. 공간 전사체학이 이를 해부학적 미세환경과 연결함.",
        "why_for_us": "랩의 neuro(AD) 관심 영역과 직결됨. 단일세포 RNA/ATAC, 공간 전사체학, 멀티오믹스 통합 방법론 모두 활용 가능한 리뷰 자료임.",
        "limitations": "리뷰 논문이므로 새 데이터 없음. 성별·조상 집단 대표성 부족 문제를 지적하지만 해결책은 제시하지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Transcriptomic convergence and the female protective effect in autism.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42983080/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42983080/",
        "doi": "https://doi.org/10.1038/s41586-026-11236-6",
        "journal": "Nature",
        "year": "2026",
        "author": "Andersen RE",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "인간 신경 전구세포에서 18개 ASD 유전자를 개별적으로 perturbation하고 RNA-seq으로 전사체 변화를 측정함",
          "유전자 조절 네트워크를 de novo로 재구성하여 수렴을 주도하는 핵심 전사 조절자를 탐색함",
          "X 연관 전사인자 ZFX의 성별 특이적 발현 수준과 ASD 유전자 활성화 역할을 분석함"
        ],
        "concepts": [
          "brain-eqtl-grn",
          "allele-specific-expression",
          "co-expression-network-analysis",
          "de-novo-variants",
          "brain-cell-type-vocabulary"
        ],
        "tldr": "18개 ASD 위험 유전자 각각을 인간 신경 전구세포에서 교란했을 때 전사체 수준의 수렴 패턴이 나타남을 확인하고, X 연관 전사인자 ZFX가 ASD의 여성 보호 효과를 설명하는 후보임을 제안함.",
        "question": "서로 기능이 다른 수백 개의 ASD 유전자가 어떻게 공통된 핵심 표현형으로 수렴하는가? 그리고 여성에서 ASD 발생률이 낮은 생물학적 기반은 무엇인가?",
        "key_result": "18개 ASD 유전자 교란 모두에서 다른 ASD 유전자들의 광범위한 하향 조절이 공통으로 나타남. CHD8, REST가 수렴의 핵심 조절자로 확인됨. ZFX는 여성 뇌에서 더 높게 발현되며(활성 및 비활성 X 염색체 모두에서 발현됨) 다양한 ASD 유전자를 활성화해 여성 보호 효과(FPE)에 기여할 수 있음.",
        "why_for_us": "ASD GWAS 위험 유전자의 전사 수렴 네트워크와 성별 차이 기전을 규명한 연구로, 뇌 eQTL 및 유전자 조절 네트워크 연구에 직접 연결됨. ZFX의 X 연관 발현 탈출(escape)은 allele-specific expression 관점에서도 흥미로운 사례임.",
        "limitations": "in vitro 신경 전구세포 모델 사용으로 실제 발달 중 뇌 조직과의 차이가 있을 수 있음. ASD 유전자를 18개로 한정하여 전체 ASD 유전 구조를 포괄하지 못함.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Dynamic epigenetic changes during antidepressant pharmacotherapy in major depressive disorder.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42972007/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42972007/",
        "doi": "https://doi.org/10.1038/s41380-026-03945-1",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Müller S",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "MDD 환자 162명(반응군 81명, 비반응군 81명)과 건강 대조군 48명에서 4개 시점(0·28·56일 등)에 DNA 메틸화 데이터를 생성함",
          "종단 EWAS 모델과 comb-p 알고리즘으로 DMP 및 DMR을 식별함",
          "기저 메틸화 수준이 28일·56일 증상 중증도와 연관되는지 분석함"
        ],
        "concepts": [
          "dna-methylation",
          "differential-methylation",
          "bisulfite-sequencing"
        ],
        "tldr": "MDD 환자 162명을 대상으로 항우울제 치료 8주간 혈액 DNA 메틸화를 종단 추적하여 치료 반응과 연관된 DMR을 발굴한 연구",
        "question": "항우울제 치료 경과에 따라 DNA 메틸화가 어떻게 변화하며, 치료 반응 예측에 활용할 수 있는가?",
        "key_result": "기저 메틸화가 28일 증상과 연관된 DMR 2개, 56일 증상과 연관된 DMR 6개(예: TNRC6C, CAT) 확인됨. 종단 분석에서 증상 호전과 연관된 DMP 1개(YLMP1)와 시간에 따라 변화하는 DMR 3개(예: GPR126, PM20D1) 발굴됨. 신경가소성 및 염증 관련 유전자의 메틸화 변화가 임상 반응과 연관됨",
        "why_for_us": "MDD 도메인에서 종단 EWAS 설계와 DNA 메틸화 바이오마커 발굴에 직접 참고할 수 있는 방법론과 결과를 제공함. 정신질환 epigenomics 연구와 연계됨",
        "limitations": "단일 코호트로 복제 미실시. 혈액 메틸화가 뇌 메틸화를 얼마나 반영하는지 불명확함. 기능적 검증 미시행",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Medial temporal lobe tau-neurodegeneration mismatch from structural imaging and plasma biomarkers.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42046390/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42046390/",
        "doi": "https://doi.org/10.1093/brain/awag105",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Lyu X",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "MTL을 100개 공간적 연속 구획으로 분할하고, 혈장 ptau217을 T 마커로, 피질 두께를 N 마커로 사용해 T-N mismatch를 계산함.",
          "ADNI 코호트의 아밀로이드 양성 447명을 데이터 기반 군집화로 세 T-N 표현형으로 분류함.",
          "횡단면 및 종단면 위축 패턴, 인지 궤적, 독립 코호트 복제, 항아밀로이드 치료 중인 50명 임상 샘플에 모델 적용까지 수행함."
        ],
        "concepts": [
          "brain-cell-atlas",
          "disease-associated-cell-states",
          "dna-methylation"
        ],
        "tldr": "혈장 ptau217(타우 마커)과 MTL 두께(신경퇴행 마커)의 불일치 패턴으로 AD 환자를 canonical·vulnerable·resilient 세 표현형으로 분류하고, 각각이 다른 위축 양상 및 인지 궤적을 보임을 확인함.",
        "question": "AD에서 타우 병리와 신경퇴행의 불일치(T-N mismatch)가 임상적으로 의미 있는 아형을 구별해 주는가?",
        "key_result": "Canonical 군은 AD 전형적 신경퇴행 패턴. Vulnerable 군(N>T)은 전방 MTL에서 시작해 측두-변연 영역으로 위축이 확장되며, 타우 발생 추정 시점보다 신경퇴행이 먼저 나타나고 인지 저하가 빠름(LATE-NC 혼합 가능성에 부합). Resilient 군(N<T)은 위축이 최소이고 인지 기능이 보존됨. 세 표현형은 독립 코호트에서 재현됨.",
        "why_for_us": "혈장 바이오마커(ptau217)와 영상 표현형을 결합한 비지도 군집화 접근법. AD 아형 분류에서 멀티오믹스 통합 전략의 실용적 사례로 참고됨. 항아밀로이드 치료 반응 평가에도 적용 가능성이 있음.",
        "limitations": "초록에 명시된 범위에서 항아밀로이드 치료 코호트는 n=50으로 소규모 타당성 검증에 그침. 혈장 ptau217이 타우 병리 전체를 충분히 반영하는지 불확실.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Dysregulated CSF T-cell responses and their evolution after intravenous immunoglobulin in Guillain-Barré syndrome.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42984132/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42984132/",
        "doi": "https://doi.org/10.1093/brain/awag379",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Morrison AH",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "GBS 환자 9명의 치료 전 말초혈액, 8명의 CSF에서 단일세포 RNA 시퀀싱 및 paired TCR 시퀀싱을 수행함.",
          "IVIg 치료 후 혈액(6명)·CSF(3명) 샘플을 추가 수집해 치료 전후 변화를 비교함.",
          "건강 대조군(HC) 공개 데이터셋과 면역세포 조성·전사 상태·TCR 클론성을 비교함."
        ],
        "concepts": [
          "cell-cell-communication",
          "disease-associated-cell-states",
          "adaptive-immune-memory",
          "cell-type-annotation"
        ],
        "tldr": "Guillain-Barré syndrome(GBS) 환자의 CSF에서 단일세포 RNA+TCR 시퀀싱으로 Th1-편향 CD4+ T세포와 활성화 CD8+ T세포가 농축됨을 확인하고, IVIg 치료 후 CSF에서만 T세포 조성이 변화함을 보임.",
        "question": "GBS의 CSF 내 T세포 반응은 말초혈액과 어떻게 다르며, IVIg 치료는 각 구획의 면역 조성을 어떻게 바꾸는가?",
        "key_result": "GBS CSF에서 Th1-편향 CD4+ T세포, 활성화 resident-memory CD8+ T세포, 염증성 대식세포가 혈액 대비 HC보다 더 강하게 농축됨. IVIg 치료 후 혈액 변화는 미미하지만 CSF에서는 Th1·활성화 effector-memory 세포가 감소하고 Th2·Treg가 증가함. GBS 연관 병원체(예: Campylobacter) 특이적 클론타입이 6명에서 확인됨.",
        "why_for_us": "단일세포 RNA+TCR 시퀀싱으로 면역 구획별 T세포 상태를 분해하는 접근법은 랩의 single-cell 멀티오믹스 및 autoimmune/neuro 질환 분석과 방법론적으로 겹침. T세포 클론성과 전사 상태를 연결하는 분석 프레임워크 참고 가능.",
        "limitations": "CSF 치료 후 샘플 수가 3명으로 매우 적어 통계적 힘이 부족함. 단일 코호트 관찰 연구로 인과관계를 확립하기 어려움.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "P2RX7 drives inflammatory microglia and pathogenic extracellular vesicle secretion in tauopathy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42982039/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42982039/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.10.007",
        "journal": "Neuron",
        "year": "2026",
        "author": "Bodart-Santos V",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "PS19 타우병증 마우스에서 P2rx7 전체 결손 및 미세아교세포 특이적 결손 실험 수행",
          "단일세포 RNA 시퀀싱으로 P2rx7 고발현 신규 미세아교세포 상태(FRM) 동정",
          "EV 내 타우 및 미토콘드리아 단백질·DNA 적재 분석"
        ],
        "concepts": [
          "cgas-sting-regulation",
          "disease-associated-cell-states",
          "brain-cell-type-vocabulary"
        ],
        "tldr": "P2RX7가 미세아교세포에서 최초반응 미세아교세포 상태(FRM)의 분기점을 조절하여 염증성 미세아교세포 전환과 세포외소포(EV)를 통한 타우 전파를 촉진함.",
        "question": "P2RX7는 AD에서 타우 전파에 어떤 세포 메커니즘으로 기여하는가?",
        "key_result": "미세아교세포 특이적 P2rx7 결손이 타우 전파를 억제함. FRM → 염증성 미세아교세포 전환이 P2RX7에 의존함. EV에 적재된 타우와 미토콘드리아 DNA가 수용 미세아교세포에서 cGAS-STING 및 인터페론 신호를 활성화함. EV 내 타우는 뉴런의 엔도라이소좀 무결성을 손상시켜 타우 탈출과 인산화를 촉진함.",
        "why_for_us": "cGAS-STING 신호, 미세아교세포 단일세포 상태, EV 매개 분자 전파가 모두 랩 관심 영역(neuro, single_cell, autoimmune interferonopathy)과 연결됨.",
        "limitations": "인간 뇌 조직 검증 없음. FRM 상태가 마우스 타우병증 모델에만 확인됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Cell-specific transcription dysregulation in human Huntington's disease-positive developing striatum.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42978039/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42978039/",
        "doi": "https://doi.org/10.1093/brain/awag374",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Precious SV",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "HD 양성 인간 태아 선조체 조직(CAG 49)과 나이·성별 매칭 대조군(CAG 17)을 단일세포 RNA 시퀀싱으로 비교",
          "성인 HD 뇌 사후 조직 공개 데이터셋과 태아 전사체 변화를 대조"
        ],
        "concepts": [
          "brain-cell-type-vocabulary",
          "disease-associated-cell-states",
          "brain-eqtl-grn"
        ],
        "tldr": "HD 양성 인간 태아 선조체 단일세포 RNA 시퀀싱으로 발달 초기부터 HD 분자 특징이 존재함을 처음으로 확인함.",
        "question": "HTT CAG 반복 확장이 임상 증상 발현 수십 년 전 태아 선조체 발달 단계에서 전사체에 어떤 변화를 일으키는가?",
        "key_result": "2,032개 차별 발현 유전자 확인. 9개 세포 클러스터에서 클러스터별로 경로 수준 조절장애가 다르게 나타남. 태아와 성인 HD 선조체 간 발현 변화의 상당 부분이 중첩되나, 일부는 역전됨.",
        "why_for_us": "단일세포 RNA 시퀀싱을 활용한 뇌 발달 단계 질환 전사체 분석이 랩의 neuro·single_cell 연구와 직접 연관됨.",
        "limitations": "HD 양성 태아 조직이 단일 샘플(n=1)이어서 개체 간 변이 평가 불가.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "HML-2 env knockdown by AAV9-mediated miRNAs attenuates amyotrophic lateral sclerosis-like manifestations in mice.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41830063/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41830063/",
        "doi": "https://doi.org/10.1093/brain/awag102",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Lee MH",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "HML-2 env를 표적으로 하는 amiRNA 세 가지를 선별하여 AAV9 벡터에 직렬 삽입하고 in vitro 검증을 수행함",
          "thy1 프로모터 하에 HML-2 env를 뉴런 특이적으로 발현하는 ALS 트랜스제닉 마우스의 생후 1일째 뇌실내 주사로 단회 투여함",
          "주사 후 84일 시점에 뇌·척수 HML-2 Env 발현, 운동신경세포 수, 근육 섬유 조직학, 운동 기능을 평가함"
        ],
        "concepts": [
          "autoinflammatory-interferonopathies"
        ],
        "tldr": "ALS와 연관된 HERV-K HML-2 env 유전자를 AAV9 기반 tandem amiRNA로 침묵시켜 ALS 마우스 모델에서 운동신경세포 소실과 근육 변성을 완화함.",
        "question": "HERV-K HML-2 Env 단백질이 매개하는 ALS 표현형을 gene silencing으로 억제할 수 있는가?",
        "key_result": "tandem amiRNA가 뇌·척수에서 HML-2 env 유전자 및 단백질 발현을 강력히 억제함. 피질·척수 운동신경세포 소실과 근섬유 변성이 감소하고 운동 기능이 개선됨.",
        "why_for_us": "HERV-K HML-2 env 독성 단백질이 직접 신경병리를 유발한다는 증거를 제공하며, HERV reactivation과 신경계 질환의 인과 연결 고리를 뒷받침함. 랩의 HERV-면역/신경질환 관심사와 직결됨.",
        "limitations": "생후 1일 뇌실내 주사는 임상 적용이 어려움. 관찰 기간이 84일로 한정되어 장기 효능과 안전성은 확인되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Transcriptomic signature of frontotemporal lobar degeneration with TDP-43 type C pathology.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41789476/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41789476/",
        "doi": "https://doi.org/10.1093/brain/awag085",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Rajicic A",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "FTLD-TDP C 사후 뇌 18례와 성·연령 대조군 23례의 측두엽 bulk RNA-seq을 수행함",
          "DEG 분석(FDR < 0.05)과 WGCNA를 실시하고, 세포 조성 차이를 cell deconvolution으로 보정함",
          "TARDBP 단백질 상호작용체 및 RNA 표적의 DEG 내 농축을 검증하고, 타우병증 및 다른 FTLD-TDP 아형 RNA-seq 데이터와 비교함",
          "SynGO를 활용해 시냅스 관련 DEG를 기능 주석하고, 동일 코호트 프로테오믹스 데이터와 교차 검증함"
        ],
        "concepts": [
          "co-expression-network-analysis",
          "cell-type-deconvolution",
          "alternative-splicing",
          "brain-eqtl-grn",
          "count-based-deg"
        ],
        "tldr": "FTLD-TDP C(의미치매) 측두엽의 bulk RNA-seq으로 6,322개의 DEG을 발굴하고, 세포유형 보정 후에도 시냅스후 과정이 특이적으로 억제됨을 확인함.",
        "question": "FTLD-TDP C 환자 측두엽의 전사체적 특성과 질환 특이적 경로는 무엇인가?",
        "key_result": "손상 반응·세포 구조·RNA splicing 과정이 상향조절되고 시냅스 과정이 하향조절됨. 세포 보정 후에도 시냅스후 과정(신경전달물질 수용체 위치화 등)이 특이적으로 억제됨. RNA·단백질 양쪽에서 확인된 FTLD-TDP C 특이 시냅스 유전자 11개 발굴(CADM1, NCAN, COMT 등). WGCNA로 질환 관련 모듈 5개 도출됨.",
        "why_for_us": "bulk RNA-seq, WGCNA, cell deconvolution, 멀티오믹스 교차 검증을 통합한 신경퇴행 전사체 분석의 모범 사례임. co-expression network과 cell type deconvolution 방법론 측면에서 참고 가치가 있음.",
        "limitations": "bulk 조직 RNA-seq이므로 세포 유형별 해상도가 낮음. 사후 조직이라 인과관계 추론에 한계가 있음. 표본 수(n=18)가 적음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Sequencing and analysis of the human adaptive immune receptor repertoire.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42972027/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42972027/",
        "doi": "https://doi.org/10.1038/s41576-026-01026-1",
        "journal": "Nature reviews. Genetics",
        "year": "2026",
        "author": "ElAbd H",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "V(D)J 재조합 메커니즘과 레퍼토리 다양성 형성 과정을 정리함",
          "고처리량 레퍼토리 시퀀싱 기술의 발전 현황을 검토함",
          "유전적 변이가 레퍼토리 구조에 미치는 영향을 논의함",
          "암·감염·염증질환에서 레퍼토리 데이터의 임상 활용 사례를 정리함"
        ],
        "concepts": [
          "adaptive-immune-memory",
          "b-cell-development-genetics",
          "b-cell-tolerance-autoreactivity",
          "antigen-processing-presentation"
        ],
        "tldr": "T세포·B세포 수용체 레퍼토리를 대규모 고처리량 시퀀싱으로 프로파일링하는 방법과 임상 응용을 정리한 리뷰",
        "question": "적응면역 수용체 레퍼토리 시퀀싱이 질환 모니터링과 치료 전략 개발에 어떻게 활용될 수 있는가?",
        "key_result": "레퍼토리 시퀀싱이 암 치료 반응 모니터링, 감염·백신 면역반응 정량화, 염증질환의 면역학적 기전 규명에 활용 가능함을 제시함",
        "why_for_us": "자가면역(RA·루푸스) 및 암 면역 연구에서 B/T세포 레퍼토리 분석이 관련되며, 단일세포 오믹스와 연계한 레퍼토리 연구에 참고 가능함",
        "limitations": "리뷰 논문으로 신규 실험 데이터 없음",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-11-02",
    "count": 34,
    "papers": [
      {
        "title": "A haplotype reference panel constructed from 490,319 UK Biobank genomes improves genotype imputation for global populations.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42963394/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42963394/",
        "doi": "https://doi.org/10.1038/s41588-026-02819-0",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Wienbrandt L",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "490,319명 UKB 참여자 WGS 데이터로 하플로타입 레퍼런스 패널 구축",
          "EagleImp 및 클라우드 기반 EagleImp-RAP 도구 개발 및 UKB Research Analysis Platform 내 배포",
          "TOPMed r3(133,597명) 패널과 위상 오류율·imputation 정확도(MAE, r²) 비교; COVID-19 GWAS 데이터셋 재임퓨테이션으로 실용성 검증"
        ],
        "concepts": [
          "cross-ancestry-transferability",
          "credible-set",
          "ancestral-recombination-graph"
        ],
        "tldr": "490,319명 UKB WGS 기반 하플로타입 레퍼런스 패널(EagleImp)을 구축해 TOPMed r3보다 전반적으로 우수한 위상 결정 및 imputation 정확도를 달성.",
        "question": "대규모 UKB WGS 기반 레퍼런스 패널이 기존 TOPMed 패널 대비 다양한 조상 집단의 유전자형 imputation 정확도를 얼마나 개선하는가?",
        "key_result": "AMR을 제외한 모든 광역 조상 집단 및 26개 1000GP 하위집단 중 25개에서 TOPMed 대비 위상 스위치 오류율 낮음. MAE는 5개 중 4개 광역집단·12개 하위집단에서 개선. 추정 r²는 모든 5개 광역집단·22개 하위집단에서 향상(동아시아·남아시아 최대 이득). COVID-19 GWAS 재임퓨테이션에서 새 유의 locus 발견 및 fine-mapping 해상도 향상.",
        "why_for_us": "GWAS·QTL·fine-mapping 연구의 핵심 전처리 단계인 imputation 정확도 향상에 직결. 다조상 연구 지원으로 cross-ancestry transferability 개선에 중요.",
        "limitations": "AMR 집단에서 TOPMed 대비 위상 오류율 개선 안 됨; UKB 참여자 편향(영국 거주 기반) 존재 가능.",
        "reuse": "UKB 레퍼런스 패널 및 EagleImp(-RAP) 도구를 본 랩 GWAS/QTL 데이터 imputation에 직접 적용 가능.",
        "next_step": ""
      },
      {
        "title": "Population-scale single-nucleus multi-omic profiling of skeletal muscle reveals extensive context-specific genetic regulation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42951906/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42951906/",
        "doi": "https://doi.org/10.1038/s41588-026-02786-6",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Varshney A",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "287명의 인간 동결 골격근 생검에서 유전적 멀티플렉싱 기반 population-scale snATAC-seq + snRNA-seq 생성",
          "13개 세포 유형 동정",
          "세포 유형별 eQTL(>7,000 eGene) 및 caQTL(>100,000) 발굴, G×C 상호작용 포함",
          "caQTL-eQTL 인과 방향성 지도 구축(~2,000 eGene과 caQTL colocalization)",
          "38개 대사 관련 형질 GWAS 신호(~3,500개)와 sn-eQTL/caQTL colocalization 분석"
        ],
        "concepts": [
          "caqtl",
          "colocalization",
          "atac-seq",
          "chromatin-accessibility",
          "cis-regulatory-element-mapping",
          "cell-type-annotation",
          "batch-integration",
          "credible-set"
        ],
        "tldr": "287명 인간 골격근 생검 조직에서 snRNA-seq + snATAC-seq를 인구 규모로 수행하여 세포 유형별 eQTL(>7,000) 및 caQTL(>100,000)을 발굴하고 38개 형질의 GWAS 신호와 colocalization을 수행한 대규모 멀티오믹스 QTL 연구.",
        "question": "골격근의 세포 유형별 유전적 조절 구조는 어떻게 생겼으며, 이를 통해 대사 형질 GWAS 신호의 기능적 해석이 가능한가?",
        "key_result": "GWAS 신호의 대부분이 세포 유형 특이적으로 caQTL에 colocalize되며, eQTL보다 caQTL 쪽 연결이 더 많아 크로마틴 접근성 QTL의 중요성을 부각. G×C 상호작용을 보이는 context-specific QTL도 발견.",
        "why_for_us": "caQTL, eQTL, GWAS colocalization, single-cell 멀티오믹스, 세포 유형별 fine-mapping이 모두 포함된 핵심 방법론 논문. 우리 랩의 QTL-finemap-colocalization 파이프라인 및 sc-epigenomics 방법론에 직접 활용 가능.",
        "limitations": "골격근 단일 조직에 한정; 동결 생검 기반이라 신선 조직 대비 품질 차이 가능; G×C 상호작용 해석의 교란 변수 통제 문제.",
        "reuse": "발굴된 eQTL/caQTL 카탈로그 및 GWAS colocalization 결과가 공개될 경우 재활용 가능(초록에 데이터 공개 여부 명시 없음).",
        "next_step": ""
      },
      {
        "title": "Quantification method affects replicability of eQTL analysis, colocalization and TWAS.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42934278/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42934278/",
        "doi": "https://doi.org/10.1038/s41588-026-02827-0",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Head ST",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "GTEx 48개 조직에서 서로 다른 전사체 참조 주석과 정량화 파이프라인 조합 비교",
          "7개 표현형에 대해 eQTL, colocalization, TWAS 분석을 파이프라인별로 수행",
          "파이프라인 간 일치도가 높은 결과의 유전자 특성(길이, 이소형 수, 발현 유전력) 분석"
        ],
        "concepts": [
          "colocalization",
          "alternative-splicing",
          "allele-specific-expression",
          "brain-eqtl-grn"
        ],
        "tldr": "RNA-seq 정량화 방법(참조 주석·정량화 도구)이 eQTL 탐지, colocalization, TWAS 결과에 실질적으로 영향을 미침을 GTEx 48개 조직 및 7개 표현형에서 체계적으로 규명.",
        "question": "RNA-seq 업스트림 처리 선택(참조 주석, 정량화 방법)이 eQTL 매핑·colocalization·TWAS의 재현성과 결과에 얼마나 영향을 주는가?",
        "key_result": "정량화 방법 선택이 eQTL 탐지 수, colocalization 및 TWAS 결론에 유의미한 차이를 야기함; 파이프라인 간 일치 결과는 더 긴 유전자, 이소형 수가 많은 유전자, 발현 유전력이 높은 유전자에서 농축.",
        "why_for_us": "eQTL·colocalization·TWAS가 랩 핵심 분석 도구이므로 방법론적 선택이 결과에 미치는 영향을 정확히 파악하는 데 필수적; 재현 가능한 표준화 파이프라인 수립에 직접 활용 가능.",
        "limitations": "GTEx 단기조직 중심으로 단일세포·세포 유형별 eQTL에는 직접 적용 불가; 파이프라인 선택 기준에 대한 명확한 권고안 부족.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Liver transcriptome sequencing contributes to the molecular diagnosis of genetic liver diseases.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41854374/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41854374/",
        "doi": "https://doi.org/10.1097/HEP.0000000000001747",
        "journal": "Hepatology (Baltimore, Md.)",
        "year": "2026",
        "author": "Cheng Y",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "DNA 시퀀싱 선행 시행 147명 환자의 간 조직 RNA-seq 수행",
          "이상 유전자 발현, 이상 스플라이싱, 대립유전자 특이적 발현(ASE), 전사체 수준 유사성, 모자이크 변이 분석",
          "RNA-seq 기여도를 기존 진단 환자(56명) 및 미진단 환자(91명)로 분리하여 평가"
        ],
        "concepts": [
          "allele-specific-expression",
          "alternative-splicing",
          "count-based-deg"
        ],
        "tldr": "유전성 간질환 147명 환자에서 DNA 시퀀싱만으로 진단이 불충분한 경우에 간 조직 RNA-seq을 추가하여 분자 진단률을 향상시킨 임상 연구; 주요 기여는 이상 스플라이싱과 대립유전자 특이적 발현 탐지.",
        "question": "간 조직 RNA-seq은 DNA 시퀀싱으로 미해결된 유전성 간질환 진단에 얼마나 기여하는가?",
        "key_result": "미진단 91명 중 17명(18.68%)에서 RNA-seq으로 진단 확립. 임상적으로 의심 표현형 또는 우선 변이가 있는 33명 중 15명(45.45%) 진단. 기여의 주된 원인은 이상 스플라이싱 및 대립유전자 특이적 발현(16/17); cryptic splicing site hotspot은 ±50 bp 영역.",
        "why_for_us": "대립유전자 특이적 발현(ASE) 및 이상 스플라이싱 탐지 방법론은 우리 랩의 eQTL/sQTL, allele-specific expression 분석과 직결됨. RNA-seq의 진단적 활용 사례로서 방법론적 참고가 됨.",
        "limitations": "간 조직 획득의 침습성으로 적용 범위가 제한됨; 모자이크 변이 탐지 등 일부 RNA-seq 응용의 기여는 제한적.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Deep sequencing of 3,367 maize genomes uncovers substantial contribution of rare variants to agronomic traits.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42945956/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42945956/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.063",
        "journal": "Cell",
        "year": "2026",
        "author": "Huang L",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "옥수수 엘리트 근교계 3,367개 WGS 딥시퀀싱으로 7,530만 변이 발굴",
          "10개 농업 형질에 대한 GWAS 수행 (빈도별 계층화 포함)",
          "GREML(frequency-stratified)로 희귀/공통변이 각각의 유전력 기여 추정",
          "유전자 기반 검정으로 94개 추가 후보 유전자-형질 연관 발굴"
        ],
        "concepts": [
          "credible-set",
          "cross-ancestry-transferability"
        ],
        "tldr": "옥수수 3,367개 품종 전장유전체 딥시퀀싱으로 희귀변이가 농업 형질 유전력에 실질적으로 기여함을 규명.",
        "question": "식물 복합 형질에서 희귀변이가 전체 표현형 분산에 얼마나 기여하며, 공통변이와 효과 크기는 어떻게 다른가?",
        "key_result": "411개 독립 연관 신호 중 359개가 희귀변이 기인; 희귀변이 효과 크기가 공통변이 대비 약 2.4배 큼; 강한 적응 선택 형질에서 희귀변이가 유전력의 상당 부분 설명.",
        "why_for_us": "희귀변이 GWAS 방법론, GREML 기반 유전력 분해, 유전자 기반 검정 등이 랩의 통계유전학 관심사와 직결; 식물 대상이지만 방법론 참조 가치 있음.",
        "limitations": "식물(옥수수) 특화 연구로 인간 유전체 직접 적용에 한계; 기능적 검증 부족.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatial coordination in the codevelopment of the human urogenital system during organogenesis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42956151/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42956151/",
        "doi": "https://doi.org/10.1126/science.aee5093",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Guo Y",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "Carnegie stage 15~23 인간 배아에 고해상도 공간전사체학 + 단일세포 멀티오믹스 적용",
          "중신(mesonephros) 및 부신 시원체 유래 신호가 생식선 명세(specification)를 촉진함을 규명",
          "생식선 지지세포의 중신 기원 가능성 및 rete testis/ovarii 경유 연결 경로 제시",
          "콜레스테롤 조달·코르티솔 합성·성호르몬 생산 방식이 다른 3가지 전사적으로 구별되는 스테로이드 생성 계통 확인"
        ],
        "concepts": [
          "cell-atlas",
          "cell-type-annotation",
          "cis-regulatory-element-mapping"
        ],
        "tldr": "고해상도 공간전사체학과 단일세포 멀티오믹스를 결합하여 인간 배아의 비뇨생식계 공동발생 과정을 Carnegie stage 15~23에 걸쳐 지도화하였다.",
        "question": "인간 배아 발생 중 비뇨생식계의 공간적·시간적 조율 메커니즘은 무엇인가?",
        "key_result": "중신 유래 신호로 시험관 내 초기 생식선 계통 세포를 효율적으로 생성할 수 있었으며, 성 분화를 조율하는 3개의 스테로이드 생성 계통이 전사체 수준에서 구별됨을 입증",
        "why_for_us": "공간전사체학+단일세포 멀티오믹스 통합 분석 파이프라인과 발달 중 세포 유형 계통 추적 방법론이 랩의 sc-multiome·spatial 분석 역량 개발에 참고 가능",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Whole-body single-cell atlas of an adult vertebrate,",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42956121/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42956121/",
        "doi": "https://doi.org/10.1126/science.aeg1125",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Atabay KD",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "성체 Danionella cerebrum의 부위별 층화 단일세포 RNA-seq 수행",
          "공간전사체(spatial transcriptomics)로 세포 유형의 신체 내 위치 매핑",
          "신경 세포 유형을 뇌 영역별 유전자 발현 시그니처로 구분",
          "텔렌세팔론 재생 과정의 유전자 발현 동역학 분석",
          "성체 분자적 위치 기억(positional memory)을 보유한 세포 유형 발굴 및 다른 척추동물과 비교"
        ],
        "concepts": [
          "cell-atlas",
          "cell-type-annotation",
          "brain-cell-atlas",
          "cross-species-cell-type-evolution",
          "brain-cell-type-vocabulary"
        ],
        "tldr": "성체 척추동물(Danionella cerebrum) 전신 단일세포 RNA-seq + 공간전사체 아틀라스를 구축하여 세포 유형, 공간 유전자 발현, 재생 동역학을 망라한 포괄적 참조 자원을 제공했다.",
        "question": "소형 투명 어류 전신에서 단일세포 해상도로 모든 세포 유형과 그 공간적 위치를 동시에 파악할 수 있는가?",
        "key_result": "전신 수준에서 성체 척추동물의 세포 유형 구성·조직·진화를 단일세포 해상도로 기술; 보존된 신경 세포 유형 동정 및 재생 시 유전자 발현 동역학 규명",
        "why_for_us": "단일세포 RNA-seq + 공간전사체 통합 아틀라스 구축 방법론(cell-type annotation, spatial mapping, cross-species comparison)은 랩의 뇌·단일세포 프로젝트에 직접 참고 가능한 레퍼런스 파이프라인이다.",
        "limitations": "Danionella cerebrum 특이적 결과로 포유류로의 직접 전환에는 한계; 초록에 세부 세포 수·품질 지표 명시 없음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Medicalising the Human Cell Atlas for musculoskeletal disease: towards a translational roadmap.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42934004/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42934004/",
        "doi": "https://doi.org/10.1016/j.ard.2026.09.023",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Hourston GJM",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "단일세포·단핵·공간·멀티오믹스 기술로 MSK 조직(골격발생, 골수, 근육노화, 골관절염, RA, 건 질환, 염증성 섬유증)을 매핑한 기존 연구들을 종합",
          "HCA를 '수동 참조 카탈로그'가 아닌 임상 표현형·영상·유전적 위험·바이오마커·중재 시험과 연결하는 '의료화(medicalisation)' 개념 제안",
          "아틀라스 → 질환-농축 세포 상태 규명 → 바이오마커·치료표적 도출 → 임상시험 피드백 학습의 번역 로드맵 제시"
        ],
        "concepts": [
          "cell-atlas",
          "disease-associated-cell-states",
          "cell-type-annotation",
          "cell-cell-communication",
          "cis-regulatory-element-mapping",
          "colocalization"
        ],
        "tldr": "근골격계(MSK) 질환에 특화된 Human Cell Atlas(HCA)의 임상 번역 로드맵을 제안한 리뷰. 단일세포·공간전사체·멀티오믹스 데이터를 임상 표현형·유전적 위험과 연결해 정밀 류마티올로지에 활용하자는 내용.",
        "question": "단일세포/공간 전사체 기반 MSK 조직 아틀라스를 어떻게 임상적으로 번역 가능한 지식(진단·바이오마커·치료표적)으로 전환할 수 있는가?",
        "key_result": "RA와 건병증처럼 진단명이 다른 질환이 수렴적 기질·면역·혈관·신경 프로그램을 공유함을 단일세포 데이터로 확인; 세포 상태 기반 질환 재분류가 기존 장기 수준 진단보다 병리기전을 더 잘 반영한다는 틀 제시.",
        "why_for_us": "랩의 단일세포 멀티오믹스, 공간전사체, 질환-세포 상태 매핑, 그리고 유전적 위험(GWAS/QTL)을 세포 아틀라스와 연결하는 방법론 개발에 직접 관련된 개념 로드맵 제공.",
        "limitations": "리뷰 논문으로 신규 실험 데이터 없음; MSK에 특화된 공간 데이터는 아직 초기 단계임을 인정.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "SWI/SNF complexes shape 3D chromatin architecture through CTCF and cohesin.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42951962/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42951962/",
        "doi": "https://doi.org/10.1038/s41586-026-11197-w",
        "journal": "Nature",
        "year": "2026",
        "author": "Debek S",
        "rating": 3,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "다양한 포유류 세포·조직에서 약리학적 BAF 억제 및 ARID1A 결실을 유발",
          "CTCF 결합 부위 접근성 변화를 ATAC-seq으로 프로파일링; ChIP-seq으로 CTCF·SMC3 점유 증가 확인",
          "Hi-C 등으로 3D 게놈 구조 변화(TAD 경계 강화, 도메인 세분화, 원거리 인핸서-프로모터 루프 감소) 분석",
          "CTCF 결합 조인자(PBAF)의 역할 규명; Arid1a 조건적 결실 마우스 모델에서 표현형 확인 및 Ctcf/Pbrm1 결실로 역전"
        ],
        "concepts": [
          "3d-genome-organization",
          "chromatin-accessibility",
          "atac-seq",
          "chip-seq",
          "cis-regulatory-element-mapping",
          "caqtl"
        ],
        "tldr": "BAF(SWI/SNF) 복합체 손실이 CTCF-코헤신 결합을 증가시키고 3D 게놈 구조를 재편함을 여러 세포 유형에서 체계적으로 규명.",
        "question": "BAF 복합체 기능 상실(약리학적 억제 또는 ARID1A 결실)이 CTCF 및 코헤신을 통해 3D 크로마틴 구조를 어떻게 변화시키는가?",
        "key_result": "cBAF 손실은 CTCF 결합 부위 접근성 및 CTCF·SMC3 점유를 증가시키고, TAD 경계 강화와 대형 도메인의 소형 절연 구조로의 세분화를 유발하며, PBAF가 새로 증가된 CTCF 부위로 재모집됨. 이 표현형은 Ctcf 또는 Pbrm1 결실로 완전 역전.",
        "why_for_us": "ATAC-seq·ChIP-seq·3D 게놈 분석 방법론 및 크로마틴 접근성과 유전자 조절 연구에 직접 참고 가능. caQTL 및 cis-regulatory element 맵핑 관련 방법론 맥락에서도 유용.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Kidney spatial multiomics mapping decodes scleroderma renal crisis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42934003/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42934003/",
        "doi": "https://doi.org/10.1016/j.ard.2026.09.011",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Li Z",
        "rating": 4,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "SRC(n=12 TMA), LN(n=6), 정상(n=3) 신장 생검에 공간전사체(discovery) 적용",
          "확장 코호트에서 멀티플렉스 이미징으로 검증",
          "조직병리학적으로 정의된 영역(경미한 병변, 사구체 TMA, 동맥 손상, 만성 병변)에 걸쳐 공간적 세포 표현형 및 분자 시그니처 분석"
        ],
        "concepts": [
          "complement-system",
          "complement-c4",
          "autoinflammatory-interferonopathies",
          "cell-type-deconvolution",
          "disease-associated-cell-states",
          "cis-regulatory-element-mapping"
        ],
        "tldr": "경피증 신장 위기(SRC) 신장 생검에 공간전사체와 멀티플렉스 이미징을 적용해 혈전성 미세혈관병증(TMA)·면역침윤·섬유화 삼중 병리와 질환 특이적 혈관-저산소 축을 규명.",
        "question": "SRC 신장의 분자·세포 미세환경은 루푸스 신염(LN) 등 다른 신장 질환과 어떻게 다르며, 치료표적이 될 수 있는 병리경로는 무엇인가?",
        "key_result": "SRC와 LN은 보체 활성화, I형 인터페론 신호, 섬유화 리모델링을 공유하나, SRC는 독자적인 혈관-저산소 축을 보임; 글로메룰러 TMA와 동맥 손상 병변의 경계부에 사구체 실질세포-골수계 면역세포 니치 확인; 경미한 병변에서도 다중 병리경로가 이미 활성화되어 있음.",
        "why_for_us": "랩의 신장(CKD·보체·HLA) 관심 및 공간전사체+멀티오믹스 통합 방법론과 직결; 보체 활성화(complement-system)와 I형 인터페론 경로의 공간 해상도 매핑이 nephro GWAS 해석에 활용 가능.",
        "limitations": "소규모 코호트(SRC n=12); SRC가 희귀 질환이라 샘플 수 확대 어려움; 인과관계 증명을 위한 기능 실험 부재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatial transcriptomics in immune-mediated necrotising myopathy uncovers a specific necrotic signature related to immune-driven fibrosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42963274/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42963274/",
        "doi": "https://doi.org/10.1016/j.ard.2026.08.018",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Dal Cin J",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "근염 근육 생검에 spatial transcriptomics 적용 후 기존 snRNA-seq 데이터와 통합 분석",
          "IMNM 대 다른 근염 간 공간적 유전자 발현 패턴 비교(염증·섬유화·재생·지질대사 서명)",
          "괴사 및 주변 괴사 부위에서 세포 유형별 특이 서명 동정"
        ],
        "concepts": [
          "complement-system",
          "cell-cell-communication",
          "cancer-associated-fibroblasts",
          "disease-associated-cell-states"
        ],
        "tldr": "Spatial transcriptomics + snRNA-seq 통합으로 IMNM 근육 괴사 부위 특이적 SFRP4+ 면역 유도 섬유아세포와 보체 연계 염증 서명을 발굴.",
        "question": "면역매개 괴사근병증(IMNM)에서 근육 괴사 및 섬유지방 대체를 주도하는 세포·분자 기전은 무엇인가?",
        "key_result": "IMNM 괴사 부위에서 SFRP4 발현 면역 유도 섬유아세포 아형 풍부. 해당 세포는 보체 연계 '종양 유사' 염증 서명 + 메탈로티오닌 특징적 인터페론 반응 보유. 주변 괴사 부위는 인터페론 반응 + FABP4+ 대사 기능이상 근육 서명 특징. 대식세포와 SFRP4+ 섬유아세포 간 상호작용이 병리적 표현형 주도 시사.",
        "why_for_us": "Spatial transcriptomics와 single-cell 통합 분석 방법론, 보체 시스템·autoimmune 도메인 관심사와 연관. cell-cell communication 분석 응용 사례.",
        "limitations": "소수 생검 샘플 기반; 인과 기전 검증 실험 부재; 외부 검증 코호트 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "T and B cells recognize splicing-derived neutrophil neoantigens in lupus.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42951964/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42951964/",
        "doi": "https://doi.org/10.1038/s41586-026-11219-7",
        "journal": "Nature",
        "year": "2026",
        "author": "Najjar R",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "SLE 환자, 건강 대조군, RA 환자 호중구에서 전사체 분석을 통해 이상 스플라이싱 전사체 탐색",
          "이상 스플라이싱 유래 신생 아미노산 서열을 예측하고, MHC class I 분자 위에서 21개 펩타이드를 질량분석으로 검출",
          "SLE 환자 T세포를 신생 펩타이드 풀과 공배양하여 CD4+/CD8+ T세포 활성화 및 IFN-γ 분비 확인",
          "TCR 시퀀싱 및 재발현으로 신생항원 반응성 전달 확인; SLE 혈청에서 IgG 자가항체(신생 아미노산 서열 에피토프 인식) 검출"
        ],
        "concepts": [
          "alternative-splicing",
          "antigen-processing-presentation",
          "class-switch-recombination",
          "b-cell-tolerance-autoreactivity"
        ],
        "tldr": "SLE 환자 호중구에서 비정상적 mRNA 스플라이싱이 광범위하게 발생하고, 이로부터 생성된 신생항원(neoantigens)이 T세포 및 B세포 자가면역 반응을 유발함을 규명.",
        "question": "SLE 환자 호중구의 이상 스플라이싱이 실제로 면역원성 신생항원을 만들고 T/B세포 자가면역 활성화를 일으키는가?",
        "key_result": "SLE 호중구 고유의 이상 스플라이싱 전사체에서 21개 신생항원 펩타이드가 MHC class I에 제시됨이 확인되었고, 해당 펩타이드는 T세포 클론 확장 및 IgG 클래스 스위치를 유발하는 자가면역 반응의 원천으로 작용함.",
        "why_for_us": "랩의 autoimmune(SLE) 도메인 및 alternative-splicing, antigen-processing-presentation, class-switch-recombination 개념과 직결. 스플라이싱 이상→신생항원→자가면역 경로는 HERV 및 이상 발현 관련 랩 아이디어와도 연결됨.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Towards rheumatoid arthritis prevention: integrating mechanistic and omics insights.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42946809/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42946809/",
        "doi": "https://doi.org/10.1038/s41584-026-01449-4",
        "journal": "Nature reviews. Rheumatology",
        "year": "2026",
        "author": "Holers VM",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "pre-RA 단계에서 항시트룰린화 단백질 항체(ACPA)·류마티드인자(RF)의 점막 기원 가설 관련 문헌 종합",
          "횡단면·종단면 멀티오믹스(전사체, 단백체, 대사체, 마이크로바이옴 등) 연구 결과 리뷰",
          "환경 노출, 에피토프 확산, 말초혈액 면역세포 이상 등 RA 전환 위험 바이오마커 정리",
          "데이터 사이언스·AI를 활용한 예방 전략 가능성 논의"
        ],
        "concepts": [
          "b-cell-tolerance-autoreactivity",
          "b-cell-development-genetics",
          "alternative-splicing",
          "cytokine-signaling-networks",
          "autoinflammatory-disease-genetics"
        ],
        "tldr": "RA 발병 전 단계(pre-RA)의 면역 메커니즘을 규명하고, 멀티오믹스·AI를 통한 RA 예방 전략 수립 가능성을 제시한 종합 리뷰.",
        "question": "RA가 임상적으로 발현되기 전 자가항체 양성 단계에서 어떤 면역·분자적 기전이 작동하며, 이를 멀티오믹스로 어떻게 규명할 수 있는가?",
        "key_result": "점막(폐·구강·장) 기원 자가면역 가설을 지지하는 증거 축적; ACPA 이소형·에피토프 패턴이 pre-RA에서 이미 다양하게 관찰됨; 멀티오믹스 통합이 병인 경로 식별 및 예방 개입 표적 발굴에 유망함.",
        "why_for_us": "RA 관련 멀티오믹스·자가면역 병인 연구를 수행하는 랩에 직접 관련; GWAS/QTL-멀티오믹스 통합, B세포 자가면역, 환경-유전 상호작용 분석의 배경 지식으로 활용 가능.",
        "limitations": "리뷰 논문으로 원저 데이터 없음; pre-RA에서 RA로의 전환 예측 바이오마커의 임상적 검증은 미완성.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A CCL20",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42934005/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42934005/",
        "doi": "https://doi.org/10.1016/j.ard.2026.09.019",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Zhao J",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "AxSpA 환자 5명의 활막 조직 scRNA-seq 수행",
          "면역형광, 활막액 scRNA-seq, 유세포 분석으로 검증",
          "건강 대조군 및 AxSpA 환자 유래 단핵구 유래 대식세포와 CD4+ T세포 공배양 실험",
          "RA 데이터셋과 비교 분석"
        ],
        "concepts": [
          "cell-cell-communication",
          "disease-associated-cell-states",
          "cytokine-signaling-networks",
          "barrier-tissue-immunity"
        ],
        "tldr": "척추관절염(AxSpA) 활막에서 단핵구 유래 대식세포가 TNF의 주요 공급원이며, CCL20을 매개로 Th17 세포를 활성화하는 피드포워드 회로를 scRNA-seq으로 규명.",
        "question": "AxSpA 활막에서 TNF를 분비하는 세포는 무엇이며, CCL20을 통해 Th17 세포와 어떻게 상호작용하는가?",
        "key_result": "단핵구 유래 대식세포가 AxSpA 활막 내 TNF의 주요 공급원으로 확인; CCL20을 통한 Th17 세포 유인 및 활성화 피드포워드 루프 규명.",
        "why_for_us": "RA·자가면역 질환 병인에서 단일세포 전사체 분석을 통한 세포 유형별 사이토카인 회로 규명 방법론이 랩 연구와 직결; B/T 세포 자가면역 및 세포-세포 상호작용 분석 참조.",
        "limitations": "활막 조직 n=5으로 소규모; AxSpA 특이적 결과의 다른 척추관절염 아형 일반화 여부 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Tumour assembloids recapitulate tumour-CAF-T cell crosstalk in renal cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42951965/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42951965/",
        "doi": "https://doi.org/10.1038/s41586-026-11208-w",
        "journal": "Nature",
        "year": "2026",
        "author": "Kim E",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "인간 신장세포암(RCC) 구성요소(암세포, CAF, 침윤 면역세포)를 조합해 mix-and-match 종양 어셈블로이드를 제작",
          "유전공학적으로 조작된 RCC 어셈블로이드와 인간화 마우스 모델을 병용하여 CAF의 역할 분석",
          "WNT→CAF→activin A 신호축이 CD8+ T세포 줄기성 유지 및 항PD-1 감수성에 미치는 영향 규명",
          "WNT 비반응성 CAF 하위집단이 activin A를 생산하지 않아 치료 저항성을 유발함을 확인"
        ],
        "concepts": [
          "cancer-associated-fibroblasts",
          "cell-cell-communication",
          "cancer-immunity-cycle",
          "disease-associated-cell-states"
        ],
        "tldr": "신장세포암 어셈블로이드를 이용해 종양-CAF-T세포 삼자 신호축을 규명하고, WNT→CAF→activin A 경로가 CD8+ T세포 줄기성 및 항PD-1 반응성을 결정함을 밝힘.",
        "question": "신장세포암에서 암세포·암관련섬유아세포(CAF)·침윤 면역세포의 상호작용이 면역관문억제제 반응성을 어떻게 결정하는가?",
        "key_result": "종양 유래 WNT가 CAF에서 activin A 발현을 유도하여 CD8+ T세포 줄기성을 유지하고 항PD-1 반응성을 높이는 반면, WNT 비반응성 CAF는 activin A를 생산하지 않아 T세포 줄기성 저하 및 치료 저항성을 초래함.",
        "why_for_us": "TME 내 세포-세포 통신(CAF-T cell axis) 및 면역치료 반응성 이질성 기전 연구에 직접 활용 가능. 랩의 cancer immunology(T cell exhaustion·TME) 관심사와 부합하며, 세포유형별 신호전달 분석 틀로 참고할 수 있음.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "hnRNPA2B1 sustains antitumor T cell immunity and enhances cancer immunotherapy through IDR-dependent stabilization of chromatin-regulatory transcripts.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42929145/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42929145/",
        "doi": "https://doi.org/10.1158/2159-8290.CD-26-0255",
        "journal": "Cancer discovery",
        "year": "2026",
        "author": "Liu S",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "in vivo CRISPR 스크린으로 CD8+ T세포 기능 유지에 관여하는 유전자 탐색",
          "암 환자 코호트 전사체 분석으로 hnRNPA2B1의 T세포 서브셋별 발현 패턴 확인",
          "CD8+ T세포에서 hnRNPA2B1 유전적 제거(ablation) 후 T세포 소진, 항종양 면역, 면역관문억제제 반응성 평가",
          "hnRNPA2B1의 핵 내 puncta 형성 및 크로마틴 조절 관련 RNA 안정화, 크로마틴 접근성 유지 메커니즘 분석"
        ],
        "concepts": [
          "chromatin-accessibility",
          "atac-seq",
          "disease-associated-cell-states",
          "cancer-immunity-cycle"
        ],
        "tldr": "in vivo CRISPR 스크린으로 hnRNPA2B1이 CD8+ T세포의 항종양 기능을 유지하는 RNA 매개 후성유전 조절자임을 규명; hnRNPA2B1 결핍 시 말단 소진(terminal exhaustion)이 가속화됨.",
        "question": "종양미세환경 내 CD8+ T세포 소진을 억제하는 후성유전적 조절 인자는 무엇이며, 그 메커니즘은?",
        "key_result": "hnRNPA2B1은 증식성 중간 소진(intermediate exhausted) T세포에 농축되며, 결핍 시 말단 소진 가속화·항종양 면역 손상·면역관문억제제 효과 감소가 나타남. 기전적으로 크로마틴 조절 관련 전사체를 안정화하여 소진 관련 크로마틴 재편을 억제함.",
        "why_for_us": "T세포 소진의 후성유전적 조절 및 크로마틴 접근성 기반 메커니즘은 우리 랩의 cancer immunology(T cell exhaustion·TME) 및 ATAC-seq/epigenomics 관심과 직접 연관됨.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Uncovering the genetic landscape of cholangiocarcinoma and its subtypes via GWAS and integrative analyses.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41627892/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41627892/",
        "doi": "https://doi.org/10.1097/HEP.0000000000001699",
        "journal": "Hepatology (Baltimore, Md.)",
        "year": "2026",
        "author": "Han Y",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "유럽 조상 2,366명 CCA cases, 11,750 controls 대상 GWAS 수행",
          "Genome-wide significant loci에 대해 fine-mapping 및 HLA 임퓨테이션(아미노산 수준) 분석",
          "Cross-trait LD score regression으로 공유 유전 구조 파악",
          "Mendelian randomization으로 12개 형질과 CCA 간 인과 관계 추정",
          "PSC 동반/비동반, 아형별 층화 분석"
        ],
        "concepts": [
          "colocalization",
          "credible-set",
          "cross-ancestry-transferability"
        ],
        "tldr": "담관암(CCA) 및 아형별 GWAS(2,366 cases / 11,750 controls)를 수행하여 신규 HLA 연관 위험 변이를 발굴하고, fine-mapping·MR·cross-trait LD score regression으로 유전적 구조와 인과 관계를 규명함.",
        "question": "담관암의 생식세포 변이 기반 유전적 위험 인자는 무엇이며, 서브타입(intrahepatic vs extrahepatic, PSC 동반 여부)별로 어떻게 다른가?",
        "key_result": "신규 locus rs535777(OR=1.44, HLA-DRB1/DQA1) CCA 전체 연관; 담외 CCA에서 rs116224263(OR=0.17, LINC02506) 및 rs6914950(OR=1.63, HLA-DRB1/DQB1) 발굴; PSC 관련 CCA에서 rs2395184(OR=3.51, HLA-DRA/DRB5), 비PSC CCA에서 rs142674434(OR=2.98, THSD7A) 확인; MR을 통해 12개 형질과의 인과 관계 지지.",
        "why_for_us": "GWAS→fine-mapping→HLA imputation→colocalization→MR로 이어지는 통합 post-GWAS 파이프라인의 실증 사례로, 랩의 GWAS/QTL/MR/colocalization 방법론 개발 및 암·희귀 질환 적용 연구에 직접 참고 가능.",
        "limitations": "유럽 조상만 포함(교차 조상 검증 미비); CCA는 희귀 암이라 샘플 수 제한; 기능적 검증 부재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Macrophage lipid signaling drives glioblastoma invasion and represents a therapeutic vulnerability.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42945959/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42945959/",
        "doi": "https://doi.org/10.1016/j.ccell.2026.10.006",
        "journal": "Cancer cell",
        "year": "2026",
        "author": "Pallarés-Moratalla C",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "마우스 GBM 모델과 인간 GBM 샘플에서 단일세포 전사체(scRNA-seq) 분석 수행",
          "공간 지질체학(spatial lipidomics)으로 침윤 경계부 지질 분포 매핑",
          "CSF1R-PI3K 신호 억제 및 LPAR/YAP·TAZ 하위 경로 기능적 교란 실험 수행"
        ],
        "concepts": [
          "cell-cell-communication",
          "disease-associated-cell-states",
          "cancer-immunity-cycle"
        ],
        "tldr": "종양 관련 대식세포/미세아교세포가 지질 대사 재프로그래밍을 통해 LPC·LPA 등 생리활성 지질을 분비하여 교모세포종(GBM) 침윤을 촉진하는 파라크린 신호축을 규명.",
        "question": "GBM에서 종양미세환경의 골수계 세포가 어떤 분자 기전으로 종양 침윤을 촉진하는가?",
        "key_result": "침윤 GBM 세포가 CSF1R-PI3K 경로를 통해 골수세포를 재프로그래밍하여 LPC·LPA 분비를 유도; LPA-LPAR 및 YAP/TAZ 신호 차단이 침윤을 억제함.",
        "why_for_us": "단일세포 전사체+공간 지질체학 멀티오믹스 통합 접근법이 랩의 단일세포·멀티오믹스 방법론과 부합; TME-면역세포 상호작용 연구 참조 가능.",
        "limitations": "인간 GBM 샘플 수 미기재; 공간 지질체학과 전사체 통합의 세포 해상도 한계.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single-cell tumour phylogenetics.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42934396/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42934396/",
        "doi": "https://doi.org/10.1038/s41568-026-00992-2",
        "journal": "Nature reviews. Cancer",
        "year": "2026",
        "author": "Gawron J",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "단일세포 시퀀싱 기반 종양 계통 재구성 통계·계산 방법론 체계적 리뷰",
          "종양 내 유전체 이질성 모델링 방법 비교",
          "기초 및 임상 종양학에서의 적용 사례와 향후 과제 논의"
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "cell-clustering",
          "ambient-rna-and-doublets"
        ],
        "tldr": "단일세포 시퀀싱 데이터에서 종양 계통수를 재구성하는 계산 방법론과 종양 내 이질성 연구 현황을 종합한 리뷰.",
        "question": "단일세포 유전체 데이터로 종양 진화 계통수를 어떻게 재구성하며, 기존 계통유전학 방법 대비 어떤 새로운 도전이 존재하는가?",
        "key_result": "단일세포 종양 계통학 분야의 방법론적 다양성과 각 모델의 가정·한계 정리; 임상 코호트 적용 사례를 통해 예후 예측 및 치료 내성 이해에 기여 가능성 제시.",
        "why_for_us": "단일세포 전사체 분석 및 암 진화 연구에 관심 있는 랩에 유용; cancer-evolution-single-cell 개념과 직결.",
        "limitations": "리뷰 논문으로 원저 데이터 없음; 방법론 비교의 정량적 벤치마킹 부재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Finding MES: A hidden cell state in neuroblastoma.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42933392/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42933392/",
        "doi": "https://doi.org/10.1016/j.ccell.2026.09.015",
        "journal": "Cancer cell",
        "year": "2026",
        "author": "Hayes MN",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "환자 유래 이종이식(PDX) 모델과 주석 처리된 종양 조직에서 bulk RNA-seq + scRNA-seq/snRNA-seq 통합 분석 수행",
          "공간 전사체학(spatial transcriptomics) 및 공간 단백질체학(spatial proteomics)을 병합하여 종양 내 세포 집단의 공간적 배치 규명",
          "adrenergic/mesenchymal 신호 시그니처 기반으로 고유 종양 세포 집단 정의 및 환자 예후 연관성 분석"
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "disease-associated-cell-states",
          "cell-type-annotation",
          "cell-cell-communication"
        ],
        "tldr": "신경모세포종(neuroblastoma)에서 bulk RNA-seq, scRNA-seq, snRNA-seq, 공간 전사체학, 공간 단백질체학을 통합하여 adrenergic/mesenchymal 세포 상태와 환자 예후의 연관성을 규명한 논평.",
        "question": "신경모세포종 종양 내 세포 상태 이질성(adrenergic vs. mesenchymal)은 in vivo에서 어떻게 분포하며 임상 예후와 어떤 관계가 있는가?",
        "key_result": "신경모세포종에서 숨겨진 mesenchymal(MES) 세포 상태를 in vivo에서 식별하였고, 이 세포 집단의 존재가 환자 임상 결과와 유의미하게 연관됨을 확인.",
        "why_for_us": "멀티오믹스 통합(bulk + sc/sn RNA-seq + spatial) 방법론과 종양 내 세포 상태 이질성 분석이 우리 랩의 single-cell 및 cancer 분야 연구와 직접 관련됨.",
        "limitations": "초록에 명시 없음(논평 형식이라 방법론적 세부 한계가 언급되지 않음).",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Alzheimer's disease genetics converges on microglial and neuronal dysregulation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42951976/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42951976/",
        "doi": "https://doi.org/10.1038/s41586-026-11206-y",
        "journal": "Nature",
        "year": "2026",
        "author": "Uffelmann E",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "109,479 케이스 + 74,141 proxy 케이스, 2,131,799 대조군 + 499,708 proxy 대조군을 포함한 다민족 메가-GWAS 수행",
          "단일 민족 및 다민족 메타분석으로 118개(다민족) + 9개(민족 특이) 유전좌위 발굴, 이 중 48개 신규",
          "케이스-대조군 단일세포 전사체 데이터와 통합해 미세교세포 과발현·뉴런 저발현 유전자 집합의 GWAS 신호 부화 분석",
          "PRS 예측력 향상 및 SNP 기반 유전율 재추정"
        ],
        "concepts": [
          "colocalization",
          "credible-set",
          "cell-type-annotation",
          "brain-eqtl-grn",
          "brain-cell-type-vocabulary"
        ],
        "tldr": "역대 최대 규모 AD GWAS(~110만 케이스/proxy 포함)를 통해 127개 이상의 유전좌위를 발굴하고, SNP 기반 유전율을 ~16%로 재추정하며 미세교세포·뉴런 유전자 프로그램이 AD 위험에 핵심임을 제시.",
        "question": "공통변이가 AD 유전율에 얼마나 기여하며, 어떤 세포 유형 및 분자 경로가 유전적 위험을 매개하는가?",
        "key_result": "다민족 분석에서 127개 유전좌위 확인(48개 신규); SNP 기반 유전율 h²_SNP ≈ 16%(기존 추정치의 약 3배); 미세교세포 과발현 유전자 및 뉴런 저발현 유전자 집합에 AD 위험 변이가 유의하게 부화됨; 잠재적 신규 약물 타겟 제시.",
        "why_for_us": "랩의 GWAS/fine-mapping/PRS/MR/colocalization 방법론 및 AD 도메인 연구에 직접 활용 가능한 핵심 레퍼런스; 단일세포 전사체와 GWAS의 통합 방법론(세포유형 부화)도 관련.",
        "limitations": "proxy 케이스 포함으로 인한 표현형 이질성 가능; 기능적 검증은 제한적; 대부분의 신규 좌위는 효과 크기가 작아 임상 적용 어려움.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Longitudinal prediction of adolescent depression from environmental and polygenic risk scores.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42967952/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42967952/",
        "doi": "https://doi.org/10.1038/s41380-026-03934-4",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Xu EY",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "ABCD 연구(N=9,797)에서 유럽·아프리카·미국혼혈·동아시아 조상별 MDD trans-ancestry GWAS 기반 PRS를 생성",
          "Elastic Net 회귀 + 10-fold CV로 12개 환경 변수로 구성된 depRS 훈련(2년 추적 부모 보고 우울증 예측)",
          "depRS 단독, PRS 단독, 둘의 결합 모델로 2년 후 MDD(부모·청소년 자기보고) 분류 AUC 비교"
        ],
        "concepts": [
          "dna-methylation"
        ],
        "tldr": "청소년 우울증에 대한 환경 위험 점수(depRS)와 다조상 PRS를 결합하면 단독 PRS보다 MDD 예측 정확도가 향상된다.",
        "question": "환경적 위험 요인을 통합한 점수(depRS)와 다조상 PRS를 결합했을 때 청소년 MDD를 얼마나 잘 예측할 수 있는가?",
        "key_result": "depRS 단독: 부모보고 AUC=0.69, 자기보고 AUC=0.67; PRS 단독: 0.64; depRS+PRS 결합: 부모보고 0.71, 자기보고 0.70. depRS는 전체 분산의 12.3% 설명. 주요 예측 변수: 부모 우울증, 가정폭력 목격, 수면 시간, 다이어트.",
        "why_for_us": "랩의 PRS 개발·다조상 PRS 연구 및 neuro/MDD 도메인과 직접 관련. 환경+유전 복합 예측 모델 설계 방식은 랩의 Functional PRS 아이디어와 맞닿아 있음.",
        "limitations": "외부 집단(지리적·성별 다양성)에 대한 depRS 외적 검증 미수행; PRS 설명력은 여전히 낮음.",
        "reuse": "ABCD 연구 데이터, trans-ancestry MDD GWAS 기반 PRS, depRS 12개 변수 목록 재활용 가능.",
        "next_step": ""
      },
      {
        "title": "The neurobiology of menopause: Implications for brain aging and Alzheimer's risk.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42962664/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42962664/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.09.015",
        "journal": "Neuron",
        "year": "2026",
        "author": "Mosconi L",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "폐경의 신경내분비 기전(호르몬 신호, 생에너지학, 시냅스 가소성, 신경혈관, 염증, AD 병리)을 문헌 검토",
          "폐경 시점과 AD 위험의 연관성 증거 및 에스트로겐 요법 효과 검토",
          "폐경을 위험 계층화·예방 창문으로 보는 개념적 프레임 제시"
        ],
        "concepts": [
          "aging-genetics",
          "cellular-senescence"
        ],
        "tldr": "폐경 전환을 여성 뇌 노화와 알츠하이머병(AD) 취약성의 신경내분비 변곡점으로 규정하고, 에스트로겐 신호·생에너지학·신경염증·혈관 기능 등 관련 기전을 평생 프레임으로 정리한 리뷰.",
        "question": "폐경 전환이 여성의 뇌 노화 및 AD 위험에 어떤 신경생물학적 기전을 통해 기여하는가?",
        "key_result": "폐경 전환은 뇌 생에너지 대사 저하, 신경염증 증가, AD 관련 병리(아밀로이드·타우) 취약성 증가와 관련. 에스트로겐 요법의 신경보호 효과는 투여 시점에 의존(임계기 가설). 폐경 시기(조기 vs 정상)가 AD 위험 차별화 인자.",
        "why_for_us": "랩의 neuro/AD 도메인, 노화·유전학 관심사와 접점. AD 위험 계층화 및 성별 특이 생물학적 기전 이해에 참고 가능.",
        "limitations": "리뷰 논문으로 일차 데이터 없음; 인과 관계 확립 어려움; 에스트로겐 요법 임상시험 이질성 존재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Tryptophan metabolism within the gut-brain axis in depression: mechanisms, association with heterogeneity, and therapeutic opportunities.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42957828/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42957828/",
        "doi": "https://doi.org/10.1038/s41380-026-03948-y",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Qin Z",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "키누레닌, 세로토닌, 미생물 인돌 세 가지 트립토판 대사경로의 신경면역 기전을 문헌 정리",
          "임상·인구·면역대사·외상·유전자 정의 우울증 표현형별로 마이크로바이옴 의존적 트립토판 대사 프로파일 차이를 합성",
          "약물·영양·미생물·한의학 기반 개입 전략을 비판적으로 평가"
        ],
        "concepts": [
          "microbiome",
          "activity-metabolomics"
        ],
        "tldr": "트립토판 대사(키누레닌·세로토닌·인돌 경로)와 장내 미생물이 장-뇌 축을 통해 우울증의 병태생리 및 임상적 이질성에 기여한다는 증거를 종합하고, 마이크로바이옴 기반 치료 전략을 리뷰.",
        "question": "트립토판 대사경로와 장내 미생물 조성의 변화가 우울증의 생물학적 이질성을 어떻게 설명할 수 있는가?",
        "key_result": "장내 미생물 유래 트립토판 대사산물이 신경염증, 신경전달물질 기능, 장-뇌 소통을 조절하며 우울증 아형별로 구별되는 프로파일을 보임. 멀티오믹스·종단 설계·AI 통합이 인과관계 규명에 필요하다고 강조.",
        "why_for_us": "랩이 관심 갖는 MDD 도메인과 메타게노믹스·멀티오믹스 통합, 그리고 microbiome-metabolomics 연결고리와 직접 관련. 장-뇌 축 메타볼로믹스 연구 설계 시 참고 가능.",
        "limitations": "리뷰 논문으로 인과관계 입증 부재; 대부분 연구가 단일 오믹스·횡단 설계; 한의학 개입은 증거 수준 불균일.",
        "reuse": "",
        "next_step": "멀티오믹스(장내 미생물+메타볼로믹스+전사체) 종단 코호트 및 AI 기반 인과 추론으로 마이크로바이옴-트립토판-우울증 경로 검증 제안."
      },
      {
        "title": "Intrinsic gestational timing governs human cerebellar development after preterm birth.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42956149/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42956149/",
        "doi": "https://doi.org/10.1126/science.aeb9095",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Sanidas G",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "생체내 신경영상 및 발달 예후 데이터와 사후 공간전사체학·병리조직학 프로파일링을 결합한 다중모달 데이터셋 구축",
          "Carnegie stage별 소뇌 공간 전사 프로그램 분석으로 과립세포 성숙 지연과 Purkinje 세포 구조적 정제 손상 확인",
          "주산기 노출 요인을 보정해도 소뇌 성장·기능 결과가 재태연령에 비례함을 입증"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-region-map",
          "brain-cell-type-vocabulary"
        ],
        "tldr": "조산이 소뇌 발달 궤적을 어떻게 변화시키는지 공간전사체학·신경영상·병리조직학을 통합한 다중모달 분석으로 규명하였다.",
        "question": "조산(preterm birth)은 소뇌 발달 프로그램을 어떻게 교란하며, 그 분자적 메커니즘은 무엇인가?",
        "key_result": "조산아는 동일 교정 재태연령의 정상아와 소뇌 발달 상태가 다른 '생물학적 전위 성숙(biologically displaced maturation)' 상태에 있으며, 계통 특이적 발달 비동시성이 관찰됨",
        "why_for_us": "공간전사체학 기반 발달 프로그램 분석이 랩의 신경 관련 sc/spatial 연구에 활용 가능한 방법론 제공; brain cell atlas·brain region map 개념과 연결",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The amygdaloid complex: from morphology to neurodegeneration.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42953982/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42953982/",
        "doi": "https://doi.org/10.1093/brain/awag382",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Rodrigo H",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "편도체 각 핵(subnuclei)의 세포구축·신경화학·해부학적 경계 문헌 종합",
          "발달 기원(pallial/subpallial/시상하부 전구세포)과 성숙 과정 정리",
          "snRNA-seq 및 공간전사체 연구 결과를 통해 단일 마커로 구분 불가한 세포 집단 기술",
          "설치류→영장류→인간으로의 종간 비교 수행",
          "신경퇴행질환(LATE, 아르지로필 그레인병 등)에서 편도체 초기 병리 발생 검토"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "dna-methylation",
          "disease-associated-cell-states"
        ],
        "tldr": "편도체 복합체(amygdaloid complex)의 형태·발달·분자·기능·신경퇴행 측면을 통합적으로 개관한 리뷰로, 단핵 RNA-seq·공간전사체가 기존 해부학적 구분의 한계를 어떻게 극복하는지를 강조한다.",
        "question": "편도체의 구조적 이질성은 어떻게 발달·분자·기능적 수준에서 통합적으로 이해될 수 있으며, 신경퇴행질환에서 편도체는 어떤 역할을 하는가?",
        "key_result": "snRNA-seq·공간전사체가 인간 편도체 세포 집단을 설치류 기반 하위구분보다 더 정밀하게 해상; 영장류에서 기저외측핵 복합체 확장, 인간에서 측핵 쪽 뉴런 재분포 확인; LATE·아르지로필 그레인병에서 편도체가 첫 번째 병리 부위 중 하나",
        "why_for_us": "랩의 신경 도메인(AD, MDD, ASD 등) 및 단일세포 아틀라스 프로젝트에서 편도체 세포 유형 분류·공간전사체 매핑의 참조 프레임워크로 활용 가능; brain-cell-atlas, brain-region-map 개념과 직결",
        "limitations": "리뷰 논문으로 신규 데이터 생산 없음; 특정 질환에 대한 편도체 특이적 치료 전략은 다루지 않음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multimodal spatial transcriptomics redefines cortical pathology in Huntington's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42950818/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42950818/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.064",
        "journal": "Cell",
        "year": "2026",
        "author": "Vazquez-Sanchez S",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "정상 대조군 및 HD 피질 조직의 428,173개 세포를 이미징 기반 공간 전사체로 프로파일링",
          "각 세포에서 전사 프로그램, 체세포 CAG 반복 길이, HTT inclusion 포함 8개 병리 마커를 동시 측정하는 멀티모달 공간 전사체 파이프라인 개발",
          "선택적 취약 뉴런(L5-6 NP 뉴런, L6b 심층 흥분성 뉴런) 동정 및 손실 정도 정량화",
          "CAG 반복 크기 구간별 inclusion 빈도와 전사체 변화 연계 분석"
        ],
        "concepts": [
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "disease-associated-cell-states",
          "cell-type-annotation"
        ],
        "tldr": "헌팅턴병 피질 조직 428,173개 세포에서 공간 전사체 + 체세포 CAG 반복 길이 + HTT inclusion 등 8개 병리 마커를 단일세포 해상도로 동시 측정하여 선택적 취약 뉴런 유형을 규명한 공간 멀티모달 연구.",
        "question": "헌팅턴병에서 체세포 CAG 반복 확장과 HTT inclusion이 어떤 피질 세포 유형의 선택적 손실을 일으키는가?",
        "key_result": "L5-6 near-projecting 뉴런과 L6b 뉴런에서 >50% 세포 손실 확인; 체세포 반복 >450 CAG에서 세포 사멸과 강한 연관; intranuclear inclusion은 250-350 CAG 구간에서 가장 빈번하며 반복 확장 단독보다 더 광범위한 전사 변화와 연관.",
        "why_for_us": "공간 전사체와 단일세포 멀티모달 분석 파이프라인의 방법론적 레퍼런스로 활용 가능. 뇌 세포 유형 특이적 취약성 연구에 참고.",
        "limitations": "HD라는 단일 유전자 질환에 특화; 피질에만 집중; 공간 해상도와 전사체 민감도의 트레이드오프.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Human brain cellular xenografts in neuroimmunology and beyond.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42933394/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42933394/",
        "doi": "https://doi.org/10.1016/j.immuni.2026.09.024",
        "journal": "Immunity",
        "year": "2026",
        "author": "Fattorelli N",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "HBCX 플랫폼의 기술적 구성(iPSC 분화, 이식 방법, 면역결핍 마우스 조합) 기술",
          "인간 특이적 세포 표현형, 발달 궤적, 질환 메커니즘 연구에서 HBCX 적용 사례 정리",
          "미세아교세포 등 뇌 조직 상주 대식세포의 종간 차이와 신경퇴행질환에서의 역할을 HBCX로 탐구한 연구 소개",
          "기능유전체학, 약물 테스트, 바이오마커 발굴, 세포 치료 전략으로서의 활용 가능성 논의"
        ],
        "concepts": [
          "brain-body-immune-circuits",
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "disease-associated-cell-states",
          "cell-type-annotation"
        ],
        "tldr": "인간 뇌 세포 이종이식(HBCX) 모델—인간 iPSC 유래 뉴런·글리아·오가노이드를 면역결핍 마우스에 이식—의 현황과 신경면역학·번역연구에서의 활용을 종합한 리뷰.",
        "question": "HBCX 모델이 in vitro 시스템·동물모델로는 접근 불가능한 인간 특이적 신경·면역 표현형을 어떻게 규명할 수 있는가?",
        "key_result": "HBCX는 인간 미세아교세포의 in vivo 기능·종 특이성·신경퇴행 관련 표현형을 재현 가능; 유전자 편집과 결합 시 기능유전체학 플랫폼으로 활용 가능; 현재 기술적 한계(면역억제, 키메라 환경, 재현성)도 명시.",
        "why_for_us": "랩의 신경 도메인(AD·PD·ASD 등) 관심 및 뇌 단일세포 아틀라스, 신경면역 회로 연구와 연결; 인간 미세아교세포 기능을 in vivo에서 연구하는 플랫폼으로 scRNA-seq·ATAC-seq 연동 가능성 존재.",
        "limitations": "리뷰 논문으로 신규 데이터 없음; HBCX의 면역결핍 환경이 정상 신경면역 상호작용을 제한함; 종간 키메라 환경의 생리적 적합성 문제.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Host-viral interaction of HBV infection revealed by single-cell transcriptome jointly profiling the viral replication state.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41875300/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41875300/",
        "doi": "https://doi.org/10.1097/HEP.0000000000001750",
        "journal": "Hepatology (Baltimore, Md.)",
        "year": "2026",
        "author": "Huang Y",
        "rating": 4,
        "emoji": "💉",
        "domain": "바이러스",
        "what_they_did": [
          "HBV 특이 프로브 결합 커스텀 비드를 이용한 B-BEST sc/snRNA-seq 플랫폼 개발 및 HepAD38 세포주에서 검증",
          "5개 바이러스 유전체 영역(S, X, pgRNA, rcDNA, cccDNA) 동시 정량",
          "치료 미경험 환자 및 항바이러스 치료 인간화 간-키메라(Hu-URG) 마우스 간 조직에서 장독해 시퀀싱·공간 전사체학·in situ hybridization 통합 적용",
          "HBeAg 양성/음성 환자에서 HBV 양성 세포 서브집단의 전사 특성 및 면역 반응 분석",
          "엔테카비르·페그인터페론 알파-2b 처리 마우스에서 대사 및 항바이러스 경로 변화 추적"
        ],
        "concepts": [
          "allele-specific-expression",
          "cell-type-annotation",
          "disease-associated-cell-states"
        ],
        "tldr": "HBV 감염 세포 이질성을 단일세포 수준에서 해상하기 위해 HBV 특이 프로브 비드를 활용한 B-BEST(sc/snRNA-seq) 플랫폼을 개발하고, 장독해 시퀀싱·공간 전사체학과 통합하여 HBV 복제 상태와 숙주 반응의 이질성을 규명.",
        "question": "HBV 감염 간세포 내 바이러스 복제 상태 및 숙주 전사체 이질성을 단일세포 수준에서 어떻게 동시에 포착할 수 있는가?",
        "key_result": "HBV 양성 간세포 내 현저한 이질성 확인; HBeAg 양성 환자에서 활성 복제·전사 서브집단은 간 합성/대사 및 미토콘드리아 기능 농축, 1형 인터페론 반응은 경미함. HBeAg 음성 환자에서 통합 HBV 전사체는 숙주 프로모터 이용. 바이러스 복제 억제 시 간세포 클론 확장이 세포 내 바이러스 저장소를 희석하는 증식 희석 기전 시사.",
        "why_for_us": "HBV 관련 랩 프로젝트(2026_HBV_lysosome)와 직결되며, scRNA-seq + 공간 전사체학 통합 방법론, 바이러스-숙주 상호작용의 단일세포 분석 프레임워크가 우리 연구에 직접 활용 가능.",
        "limitations": "초록에 명시 없음(B-BEST의 탐지 민감도 한계, 인간화 마우스 모델의 대표성 등은 본문에서 논의될 것으로 예상).",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Tandem repeat variation shapes immune cell type-specific gene expression.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42951975/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42951975/",
        "doi": "https://doi.org/10.1038/s41586-026-10438-2",
        "journal": "Nature",
        "year": "2026",
        "author": "Tanudisastro HA",
        "rating": 5,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "1,925명의 혈액 유래 세포에서 540만 개 이상의 세포 단일세포 RNA 시퀀싱 및 170만 개 TR 좌위 유전자형 결정",
          "28개 면역세포 유형에 대해 sc-eQTL 매핑 수행(69,000개 이상 확인)",
          "922명의 340만 핵에서 scATAC 데이터로 caQTL 매핑 및 TR 연관 접근성 변화 분석",
          "Fine-mapping으로 1,490개 TR을 발현의 인과적 후보로 지목; 200개 이상의 유전자에서 TR이 면역·혈액 형질 GWAS 신호를 매개한다는 colocalization 분석"
        ],
        "concepts": [
          "caqtl",
          "colocalization",
          "credible-set",
          "chromatin-accessibility",
          "allele-specific-expression",
          "atac-seq",
          "cell-type-annotation"
        ],
        "tldr": "190만 면역세포 단일세포 RNA+ATAC 데이터(1,925명)를 이용해 tandem repeat(TR) 변이가 면역세포 유형별 유전자 발현 및 크로마틴 접근성을 조절하고, 면역·혈액 형질 GWAS 신호를 매개함을 genome-wide 규모로 규명.",
        "question": "Tandem repeat 변이가 면역세포 유형 특이적 유전자 발현 조절 및 복합 형질 위험에 얼마나 기여하는가?",
        "key_result": "69,000개 이상 sc-eQTL 발굴, 그 중 30.7%가 28개 면역세포 유형 중 하나에만 특이적; Fine-mapping에서 테스트된 유전자의 6.1%에서 TR이 발현의 인과 드라이버로 지목; 200개 이상 유전자에서 TR이 GWAS 신호와 colocalize; caQTL은 발현 연관 TR의 약 1/3에서 확인.",
        "why_for_us": "랩의 eQTL/caQTL/fine-mapping/colocalization 방법론 및 단일세포 QTL 연구에 직접 연관; tandem repeat라는 비표준 변이 유형의 QTL 분석 파이프라인은 advanced_QTL 아이디어에도 유용.",
        "limitations": "TR 유전자형 결정의 기술적 어려움으로 일부 반복 유형 제외 가능; 기능적 검증 미비; 구조적 복잡 TR 지역에서의 정확도 한계.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Rare and common genetic variants shape single-cell immune gene expression.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42951973/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42951973/",
        "doi": "https://doi.org/10.1038/s41586-026-10721-2",
        "journal": "Nature",
        "year": "2026",
        "author": "Cuomo ASE",
        "rating": 5,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "1,925명 개인의 500만+ 단일세포 RNA-seq + 전장유전체 시퀀싱 데이터 구축(TenK10K phase 1)",
          "단일세포를 직접 모델링하는 방법(pseudobulk 대신)으로 28개 면역세포 유형별 공통·희귀변이 sc-eQTL 매핑",
          "eQTL 세포유형 특이성 정량화 프레임워크 개발",
          "기능적 어노테이션 및 질환 GWAS 정보와 통합해 분자 작용 기전 탐색",
          "연속적 세포 상태에 걸친 유전자 발현 변화 및 세포 상태 빈도에 영향을 주는 변이 분석"
        ],
        "concepts": [
          "allele-specific-expression",
          "cell-type-annotation",
          "colocalization",
          "credible-set",
          "differential-abundance",
          "batch-integration"
        ],
        "tldr": "TenK10K 1단계로 1,925명의 단일세포 RNA(500만+ 세포)와 전장유전체 시퀀싱을 연계해 28개 면역세포 유형에서 공통·희귀변이의 유전자 발현 조절을 genome-wide로 매핑.",
        "question": "공통변이와 희귀변이가 면역세포 유형 특이적 유전자 발현에 어떻게 기여하며, 이를 질환 메커니즘 해석에 활용할 수 있는가?",
        "key_result": "테스트한 21,404개 유전자의 83%에서 공통 조절 변이 확인; 47%에서 희귀변이 누적 신호 탐지; 약 절반의 효과가 1~소수 세포유형에서만 관찰되는 유형 특이적 eQTL; 연속 세포 상태에 따른 유전자 발현 유전적 효과 변동 입증.",
        "why_for_us": "랩의 eQTL/sc-eQTL/fine-mapping/희귀변이 분석 및 단일세포 방법론 모두에 핵심 참고; 세포유형 특이성 정량화 프레임워크는 advanced_QTL 아이디어와 직결.",
        "limitations": "혈액 유래 면역세포에 한정(조직 특이 효과 불포함); 희귀변이 분석은 대부분 누적 신호로 개별 변이 해석 어려움; 기능적 검증 미비.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Genetic variants shape single-cell chromatin accessibility and disease risk.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42951970/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42951970/",
        "doi": "https://doi.org/10.1038/s41586-026-11173-4",
        "journal": "Nature",
        "year": "2026",
        "author": "Xue A",
        "rating": 5,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "1,042명의 PBMC에서 350만 단일세포 ATAC-seq 수행; 전장유전체 시퀀싱과 매칭",
          "28개 면역세포 유형에서 440,996개 크로마틴 접근성 피크에 대해 caQTL 매핑 → 243,225개 caQTL 확인",
          "희귀변이 분석으로 38,161개 연관 피크 발굴; TF 결합 파괴 예측",
          "단일세포 RNA-seq eQTL(540만 세포)과 colocalization으로 28,834개 cis-조절 요소 후보 정의",
          "16개 질환 + 44개 혈액 형질 GWAS와 caQTL colocalization; 세포 상태 상호작용 분석",
          "eQTL+caQTL 레이어로 훈련한 그래프 신경망으로 피크-유전자 연결 추론"
        ],
        "concepts": [
          "caqtl",
          "chromatin-accessibility",
          "atac-seq",
          "colocalization",
          "credible-set",
          "allele-specific-expression",
          "cis-regulatory-element-mapping",
          "cell-type-annotation"
        ],
        "tldr": "1,042명 말초혈액 단핵구 세포의 350만 단일세포 ATAC-seq과 전장유전체 시퀀싱을 연계해 28개 면역세포 유형별 caQTL을 genome-wide 규모로 매핑하고, eQTL과 통합해 질환 GWAS 신호 해석력을 크게 향상.",
        "question": "유전 변이가 면역세포 유형 특이적·세포 상태 의존적 크로마틴 접근성을 어떻게 조절하며, 이를 통해 질환 위험을 설명할 수 있는가?",
        "key_result": "243,225개 caQTL(100,483개 피크); 60%가 세포유형 특이적; caQTL은 eQTL 단독 대비 GWAS 신호 colocalization 4.5~22.6% 추가 증가; 다중 모델 통합 시 GWAS-eQTL 일치율 ~16% → ~65%; 20만 개 이상의 caQTL-세포상태 상호작용 중 27%는 주효과 없음; GNN이 독립 데이터에서 피크-유전자 연결 17.2% 더 정확히 예측, 128개 추가 TF-타겟 쌍 발굴.",
        "why_for_us": "랩의 caQTL/eQTL/colocalization/fine-mapping/sc-epigenomics 방법론에 직접 연관; 세포유형 및 세포 상태별 조절 변이 분석, GWAS 해석 통합 프레임워크로 핵심 참고 문헌.",
        "limitations": "혈액 면역세포에 국한(조직 맥락 부재); 희귀변이 caQTL은 개별 해석 어려움; GNN 검증은 제한적 데이터로 수행; 세포 상태 상호작용의 인과 방향 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Diet at disease onset determines tissue inflammatory memory.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42957863/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42957863/",
        "doi": "https://doi.org/10.1038/s41586-026-11181-4",
        "journal": "Nature",
        "year": "2026",
        "author": "Jiang Z",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "마우스 급성 제17형 피부 염증 모델에서 HFD 노출 시기별(발병 전후 4일 창, 기타 시점) 염증 정도 비교",
          "호중구 고갈·Nlrp3 유전자 결손·NLRP3 약리적 억제로 HFD 증폭 기전 규명",
          "회복 후 LFD 유지 마우스에서 재발 시 면역 반응 및 조직 상주 기억 T세포 크로마틴 상태 분석",
          "폐 TH17 염증 모델로 기전 일반화 검증"
        ],
        "concepts": [
          "chromatin-accessibility",
          "adaptive-immune-memory",
          "barrier-tissue-immunity"
        ],
        "tldr": "급성 염증 발병 시점의 단기 고지방식(HFD) 노출이 호중구-NLRP3-IL-1β 축을 통해 TH17 염증을 증폭시키고, 이후 조직 상주 기억 T세포를 통해 재발 시 과도 염증을 유발하는 '식이 면역 각인' 현상 발견.",
        "question": "발병 시점의 일시적 고지방식 노출이 급성 염증 반응과 장기 조직 면역 기억에 영향을 미치는가?",
        "key_result": "발병 시점 4일 HFD 노출만으로 만성 비만과 유사한 수준의 염증 증폭. 호중구 피부 동원 증가 + NLRP3/IL-1β 발현 상승이 핵심 기전. NLRP3 억제 또는 호중구 제거로 증폭 완전 차단. 회복 후 크로마틴 준비 상태(poised)의 조직 기억 T세포 지속 → 재발 시 과장된 염증 반응. LFD 전환이 발병 창 내에서만 보호 효과.",
        "why_for_us": "랩의 면역학 및 autoimmune 관심 도메인과 접점. 조직 상주 기억·표관유전체 각인 개념은 chromatin-accessibility·DNA 메틸화 연구와 연결 가능.",
        "limitations": "마우스 모델 한정; 인간 임상 적용성 미검증; 조직 기억 T세포의 정확한 에피게놈 기전 상세 불명.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Granzyme K-expressing CD8",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42957771/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42957771/",
        "doi": "https://doi.org/10.1038/s41577-026-01364-5",
        "journal": "Nature reviews. Immunology",
        "year": "2026",
        "author": "Liu X",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "GZMK가 세포 내 기질 절단 대신 보체 활성화를 유도함을 최근 데이터로 정리",
          "GZMK+ CD8+ T세포의 조직 친화적 친염증 특성 및 다양한 만성·염증 질환에서의 관여 증거 제시",
          "'조직 히스토독성(tissue histotoxicity)' 개념 제안: 단일 세포가 아닌 조직 이웃 전체를 표적으로 하는 면역 방어 전략",
          "GZMK 발현이 기억 T세포 서브셋에서 유전 가능한 특성일 수 있음을 논의"
        ],
        "concepts": [
          "complement-system",
          "apoptosis-core-machinery",
          "adaptive-immune-memory",
          "disease-associated-cell-states"
        ],
        "tldr": "GZMK를 발현하는 CD8+ T세포가 직접 세포독성 대신 보체 캐스케이드를 활성화하는 새로운 림프구 매개 보체 활성화 경로를 제안하고, 만성 염증 질환에서의 역할과 '조직 히스토독성' 개념을 소개.",
        "question": "GZMK 발현 CD8+ T세포는 어떤 기전으로 조직 염증을 유발하며, 이들의 기능적 특성이 자가면역·만성염증 질환과 어떻게 연결되는가?",
        "key_result": "GZMK+ CD8+ T세포는 apoptosis 유도 대신 보체 경로를 통해 조직 손상을 유발하는 독립적 경로를 형성하며, 자가면역 및 만성 염증 질환의 병리 기전에 기여할 수 있음.",
        "why_for_us": "랩이 관심을 갖는 complement system, autoimmune, cancer immunity 및 T cell 이질성 연구와 연결. GZMK+ T세포의 GWAS/eQTL 교차 분석이나 complement-T cell 상호작용 연구에 배경 지식 제공.",
        "limitations": "Perspective 논문으로 기전적 증거가 일부 추론적; 임상적 인과관계 및 치료 표적 가능성은 아직 검증 단계.",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-10-25",
    "count": 28,
    "papers": [
      {
        "title": "High false sign rates in transcriptome-wide association studies.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42918898/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42918898/",
        "doi": "https://doi.org/10.1038/s41588-026-02796-4",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Gerlach PA",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "혈장 단백질을 대상으로, 유전자 발현 증가 → 단백질 증가라는 기대 방향을 기준으로 TWAS false sign rate를 추정",
          "복잡 형질에 대해서는 기능 손실(LoF) burden test의 효과 방향을 정답 레이블로 삼아 TWAS 부호 일치 여부를 검증",
          "부호 불일치의 메커니즘으로 '비-형질 관련 조직에서 eQTL이 GWAS 연관 변이와 연결된 다른 조절 변이를 태그할 때 발생하는 가성 연관'을 제안"
        ],
        "concepts": [
          "colocalization",
          "cis-regulatory-element-mapping",
          "allele-specific-expression"
        ],
        "tldr": "TWAS는 형질에 영향을 주는 유전자를 올바르게 찾더라도 효과 방향(부호)을 약 23~33% 확률로 반대로 예측하며, 이는 QTL 조직 불일치에서 비롯된 구조적 문제임을 보임.",
        "question": "TWAS가 유전자-형질 연관의 효과 방향을 얼마나 정확하게 추정하는가, 그리고 오류의 원인은 무엇인가?",
        "key_result": "혈장 단백질 대상 TWAS의 false sign rate 23%, 복잡 형질 대상 33%. 유전자를 올바르게 찾더라도 효과 방향은 신뢰하기 어려움.",
        "why_for_us": "우리 랩은 TWAS·eQTL·colocalization을 핵심 도구로 사용하므로, TWAS 효과 방향 추정의 구조적 한계를 인식하는 것은 분석 해석 및 MR/colocalization 후속 작업에 필수적.",
        "limitations": "혈장 단백질과 LoF burden이라는 두 가지 간접 검증 지표만 사용. 형질별·조직별 false sign rate의 변동성은 충분히 특성화되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multiancestry conditional and joint analysis applied to GWAS summary statistics.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42901984/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42901984/",
        "doi": "https://doi.org/10.1038/s41588-026-02799-1",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Wang X",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "다조상 조건부-결합(COJO) 분석 방법론인 Manc-COJO 개발",
          "시뮬레이션 및 실제 데이터에서 기존 GCTA-COJO 및 임시방편 다조상 적응 방법들과 성능 비교",
          "조상별 독립 연관 신호를 식별하는 후속 알고리즘 Manc-COJO:FIX 개발",
          "개인 수준 유전자형 데이터 또는 사전 계산 LD 행렬 모두 지원하는 C++ 구현"
        ],
        "concepts": [
          "colocalization",
          "credible-set",
          "cross-ancestry-transferability"
        ],
        "tldr": "다조상 GWAS 메타분석에서 독립 연관 신호를 정확히 식별하는 Manc-COJO 방법 개발. 기존 GCTA-COJO 대비 위양성 감소, 검출력 향상, 120배 이상 속도 향상",
        "question": "다조상 GWAS 요약 통계에서 독립적 연관 신호를 올바르게 식별하는 최적 COJO 전략은 무엇인가?",
        "key_result": "Manc-COJO는 단일조상 COJO 및 임시방편 다조상 적응 대비 독립 신호 검출 향상 및 위양성 감소; GCTA-COJO 대비 120배 이상 빠른 속도",
        "why_for_us": "랩의 핵심 분석인 다조상 GWAS 메타분석 및 fine-mapping의 선행 단계인 독립 신호 식별에 직접 적용 가능. cross-ancestry QTL/colocalization 연구에 필수 도구",
        "limitations": "시뮬레이션 조건의 현실 반영 수준 불명확; 특정 형질에만 실제 데이터 검증",
        "reuse": "C++ 구현체 공개 (초록 기반); LD 참조 행렬 또는 개인 수준 데이터 입력 지원",
        "next_step": ""
      },
      {
        "title": "Genome-wide detection of genotype-environment interactions at biobank scale with fastGxE.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42907526/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42907526/",
        "doi": "https://doi.org/10.1038/s41588-026-02809-2",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Ning C",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "다유전자 효과·다유전자 상호작용·노이즈 이질성을 통제하고 다중 환경 인자에 견고한 GxE 통계 방법 fastGxE 개발",
          "시뮬레이션 및 UK Biobank 실데이터(신체형질 32개, 혈액 바이오마커 67개)에 적용",
          "기존 방법 대비 속도 32.98~126.49배 향상 확인"
        ],
        "concepts": [
          "epistasis",
          "cross-ancestry-transferability"
        ],
        "tldr": "바이오뱅크 규모에서 유전자-환경 상호작용(GxE)을 효율적으로 탐지하는 fastGxE를 개발; UK Biobank 32개 신체형질 및 67개 혈액 바이오마커에 적용해 12개를 포함한 18개 신규 유전체 위치를 발굴.",
        "question": "다유전자적 효과·이질적 분산을 보정하면서 바이오뱅크 규모 GxE 분석을 현실적인 시간 내에 수행할 수 있는가?",
        "key_result": "신체 형질 관련 7개 유전체 위치(4개 신규), 혈액 바이오마커 관련 18개 위치(12개 신규) 발굴; 유전자-환경 동적 상호작용 경로 규명.",
        "why_for_us": "GWAS 방법론(비표준 GxE 분석) 확장; 대규모 QTL/GWAS 연구에서 환경 상호작용 고려 시 직접 활용 가능한 도구.",
        "limitations": "연속형 환경 변수 위주; 희귀 변이 GxE는 다루지 않음; 인과성 해석에는 별도 MR 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Leveraging genomic deep learning models for the prediction of noncoding variant effects.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42907525/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42907525/",
        "doi": "https://doi.org/10.1038/s41588-026-02769-7",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Kathail P",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "sequence-to-activity 지도 학습 모델(크로마틴 상태·유전자 발현 예측) 및 자기지도 genomic language 모델의 비코딩 변이 효과 예측 활용 사례 체계적 리뷰",
          "예측 평가에 사용되는 ground-truth 데이터 유형 분류 및 실무 적용 시 고려사항 정리"
        ],
        "concepts": [
          "cis-regulatory-element-mapping",
          "chromatin-accessibility",
          "caqtl",
          "atac-seq",
          "credible-set",
          "colocalization"
        ],
        "tldr": "비코딩 변이 효과 예측을 위한 게놈 딥러닝 모델(sequence-to-activity 지도 학습 + 자기지도 genomic language model)의 현황과 실용적 고려사항을 체계적으로 리뷰.",
        "question": "게놈 딥러닝 모델이 비코딩 변이의 기능적 효과를 얼마나 잘 예측하며, 어떤 조건에서 가장 유용한가?",
        "key_result": "현재 모델이 가장 유용한 상황(크로마틴 접근성·발현 변화 예측)과 한계(복잡한 조절 문맥, 희귀 변이) 규명; 모델 개발·평가 개선 기회 제시.",
        "why_for_us": "비코딩 변이 기능 해석은 fine-mapping·QTL·cis-regulatory element 연구의 핵심; 딥러닝 기반 in silico 변이 효과 예측이 caQTL·eQTL 우선순위화에 활용 가능.",
        "limitations": "리뷰 논문으로 독자적 실험 데이터 없음; 모델 성능 비교 기준의 이질성.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The landscape of gene loss and missense variation across the mammalian tree informs on gene essentiality.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42901987/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42901987/",
        "doi": "https://doi.org/10.1038/s41588-026-02783-9",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Liao C",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "462개 포유류 종 게놈에서 유전자 소실 빈도를 인간까지의 진화 거리로 가중한 GISMO 지표 개발",
          "포유류 전체에서 미스센스 대 동의 변이 비율로 미스센스 제약을 측정하는 GISMO-mis 개발",
          "두 지표를 인간 대규모 시퀀싱 기반 LoF·미스센스·용량 제약 지표와 비교 검증",
          "조현병·자폐·신경발달장애 희귀변이 연관 및 공통변이 유전율 분석에 활용"
        ],
        "concepts": [
          "de-novo-variants",
          "epistasis",
          "cross-ancestry-transferability"
        ],
        "tldr": "462종 포유류 계통에서 유전자 소실·미스센스 변이 패턴을 정량화한 두 진화적 제약 지표(GISMO, GISMO-mis)를 개발하여, 인간 필수 유전자 식별 및 질환 유전자 우선순위화 성능을 향상",
        "question": "포유류 진화 계통에서 유전자 보전 패턴을 활용해 인간 필수 유전자 및 질환 유전자를 더 잘 식별할 수 있는가?",
        "key_result": "GISMO/GISMO-mis는 코딩서열 길이에 독립적이며, 가장 제약된 상위 10분위 유전자는 희귀변이 질환 연관 및 공통변이 유전율에서 강한 농축을 보임; 열성 질환 유전자 우선순위화와 동형접합 선택 신호 포착에서도 기존 지표 대비 향상",
        "why_for_us": "GWAS 유전율 분석, 희귀변이 우선순위화, ASD·SCZ 등 신경 질환 유전자 발굴에 직접 활용 가능한 진화적 제약 지표. 랩의 de novo variant 및 heritability 분석과 연계 가능",
        "limitations": "포유류 계통 데이터 품질 및 어노테이션 완성도에 의존; 비코딩 변이는 다루지 않음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Genome-wide analyses identify 60 loci associated with liver triglyceride content.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42907524/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42907524/",
        "doi": "https://doi.org/10.1038/s41588-026-02794-6",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Jamialahmadi O",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "UK Biobank 유럽계 71,488명을 대상으로 MRI 기반 간 중성지방 함량에 대한 GWAS 메타분석 수행",
          "기존 GWAS 대비 약 2배 표본 규모로 분석"
        ],
        "concepts": [
          "cross-ancestry-transferability",
          "colocalization"
        ],
        "tldr": "MRI 기반 간 중성지방 함량에 대한 대규모 GWAS 메타분석으로 60개 유전좌위를 새로 규명한 연구.",
        "question": "간 중성지방 함량(MRI 유래)과 연관된 유전변이를 대규모 GWAS로 얼마나 더 발굴할 수 있는가?",
        "key_result": "간 중성지방 함량과 연관된 60개 유전좌위를 새롭게 동정하였으며, 이전 GWAS 대비 발굴 좌위 수 크게 증가.",
        "why_for_us": "GWAS/QTL 방법론 및 metabolomics·복합형질 유전체학 맥락에서 참고 가능. 간 지질 대사 관련 유전변이 발굴 전략이 랩의 GWAS 방법론 확장에 활용될 수 있음.",
        "limitations": "초록에 명시 없음(유럽계 단일 ancestry 편향 가능성 존재).",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Small variant calling in the era of long-read sequencing.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42902030/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42902030/",
        "doi": "https://doi.org/10.1038/s41576-026-01020-7",
        "journal": "Nature reviews. Genetics",
        "year": "2026",
        "author": "Zheng Z",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "장독형 시퀀싱의 오류 프로파일과 단독형 시퀀싱의 차이를 분석",
          "딥러닝 기반 변이 호출 도구들의 발전 과정 및 현황 리뷰",
          "정렬 기반, 어셈블리 기반, 판게놈 기반 소변이 탐지 전략 비교",
          "T2T 수준 프로파일링을 위한 계산 혁신 과제 제시"
        ],
        "concepts": [
          "ancestral-recombination-graph",
          "allele-specific-expression"
        ],
        "tldr": "장독형(long-read) 시퀀싱 시대의 소변이(small variant) 호출 방법론을 종합 리뷰. 딥러닝 기반 파이프라인, 정렬·어셈블리·판게놈 전략, T2T 프로파일링 방향을 체계적으로 정리",
        "question": "장독형 시퀀싱에서 생식계열·체세포·모자이크 소변이를 정확히 호출하기 위해 어떤 계산 전략이 필요한가?",
        "key_result": "딥러닝 프레임워크가 반복서열·복잡 영역에서의 변이 호출 정확도를 크게 향상시켰으며, 새롭게 접근 가능해진 반복 영역의 벤치마킹 필요성이 강조됨",
        "why_for_us": "WGS 기반 GWAS/QTL 분석의 기초인 변이 호출 파이프라인 업데이트에 참고 가능. 특히 T2T 참조패널 및 pangenome 기반 변이 호출 전략은 랩의 ref_panels_using_T2T 아이디어와 직결됨",
        "limitations": "특정 도구에 대한 벤치마크 수치 없이 리뷰 위주로 서술; 실험적 검증 부재",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Deep dynamical models of single-cell multiomic velocities predict loss-of-function and rescue perturbations in B cells.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42907533/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42907533/",
        "doi": "https://doi.org/10.1038/s41587-026-03348-1",
        "journal": "Nature biotechnology",
        "year": "2026",
        "author": "Karbalayghareh A",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "신경 상미분방정식(neural ODE) 기반 생성 모델 DynaVelo 개발: 단세포 멀티오믹 데이터에서 RNA 발현과 TF 모티프 활성의 벡터장 학습",
          "야생형 생쥐 배아중심(GC) B세포 및 Arid1a·Ctcf 이형접합 손실 모델에 적용",
          "In silico 교란으로 예측된 구제 타깃(Ctcf, Stat3, Bcl6)을 이중 이형접합 마우스 in vivo 실험으로 검증"
        ],
        "concepts": [
          "atac-seq",
          "chromatin-accessibility",
          "co-expression-network-analysis",
          "b-cell-development-genetics",
          "caqtl"
        ],
        "tldr": "단세포 멀티오믹(RNA+ATAC) 데이터에서 유전자 발현과 TF 모티프 활성의 공동 역학을 학습하는 신경 ODE 모델 DynaVelo를 개발, B세포 분화 역학과 유전자 조절 네트워크를 in silico 교란으로 예측·검증.",
        "question": "단세포 멀티오믹 속도(velocity) 모델로 세포 상태별 GRN을 추론하고, 후성유전 조절인자 손실의 구제 타깃을 in silico에서 예측할 수 있는가?",
        "key_result": "야생형 GC B세포의 이분화 역학 복원; Arid1aHet 모델에서 GRN 교란 예측; Ctcf·Stat3·Bcl6 구제 시 Arid1aHet dark-zone 표현형이 실제로 회복됨 확인.",
        "why_for_us": "단세포 멀티오믹(RNA+ATAC) 통합 + 궤적/역학 모델링 + GRN 추론 방법론 레퍼런스; B세포 분화·후성유전 조절 연구에 직접 연관.",
        "limitations": "생쥐 GC B세포 모델에 한정; 인간 데이터 적용 검증 미흡; 계산 비용 및 하이퍼파라미터 민감도 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Ravulizumab in IgA Nephropathy - Interim Analysis of a Phase 3 Trial.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42912700/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42912700/",
        "doi": "https://doi.org/10.1056/NEJMoa2607544",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Barratt J",
        "rating": 4,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "eGFR ≥30 ml/min/1.73m² 성인 IgA 신증 환자 485명을 ravulizumab(n=240) 또는 위약(n=245)으로 무작위 배정한 3상 이중맹검 RCT 수행",
          "34주 시점 24시간 소변 단백/크레아티닌 비(uPCR) 변화를 1차 평가지표로 분석(중간분석: 352명)"
        ],
        "concepts": [
          "complement-system",
          "complement-c4",
          "egfr-and-albuminuria"
        ],
        "tldr": "IgA 신증 환자에서 말단 보체 억제제 ravulizumab이 위약 대비 34주 시점 단백뇨를 43.4% 유의하게 추가 감소시킴을 3상 임상 중간분석에서 확인.",
        "question": "말단 보체 경로(C5) 억제가 IgA 신증에서 단백뇨 및 신기능 저하를 유의미하게 개선할 수 있는가?",
        "key_result": "Ravulizumab군 uPCR -46.6% vs 위약군 -5.6%; 조정된 군간 차이 -43.4%(99% CI 30.1–54.2, P<0.001). 중증 이상반응 ravulizumab 4.6% vs 위약 9.0%; 수막구균 감염·사망 없음.",
        "why_for_us": "IgA 신증에서 보체 경로(특히 C5/C5b-9) 억제 임상 근거; 랩의 complement·nephro 관심과 직결. complement-system 및 CKD 관련 연구에 핵심 참고문헌.",
        "limitations": "중간분석이므로 장기 신기능 보호 효과(eGFR slope) 미확정; 오픈라벨 연장 진행 중.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Interim Analysis of a Phase 3 Trial of Povetacicept in IgA Nephropathy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42912669/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42912669/",
        "doi": "https://doi.org/10.1056/NEJMoa2608682",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Barratt J",
        "rating": 4,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "생검 확인 IgA 신증 환자 557명을 povetacicept 80 mg SC q4w(n=372) 또는 위약(n=185)으로 2:1 무작위 배정, 3상 이중맹검 RCT 수행",
          "사전지정 중간분석(첫 199명): 36주 uPCR 변화, gd-IgA1 수치 변화, 혈뇨 해소율 평가"
        ],
        "concepts": [
          "b-cell-depletion-therapy",
          "b-cell-development-genetics",
          "complement-system",
          "egfr-and-albuminuria"
        ],
        "tldr": "BAFF/APRIL 이중 차단제 povetacicept가 IgA 신증 3상 임상 중간분석에서 위약 대비 36주 uPCR을 49.8%p 추가 감소시키고, gd-IgA1을 77.4% 감소, 혈뇨 해소율 85%로 탁월한 효과를 보임.",
        "question": "BAFF와 APRIL을 동시에 차단하는 TACI-Fc 융합 단백질이 IgA 생성 B세포를 억제하여 IgA 신증의 단백뇨·혈뇨를 개선할 수 있는가?",
        "key_result": "uPCR: povetacicept -52.0% vs 위약 -4.3%(조정 차이 -49.8%p, 95% CI -58.6~-39.2, P<0.001). gd-IgA1: -77.4% vs +9.1%(조정 차이 -79.3%p, P<0.001). 혈뇨 해소: 85% vs 23%(조정 차이 62%p, P<0.001). 이상반응 발생률 두 군 유사(75% vs 78%).",
        "why_for_us": "BAFF/APRIL-B세포 축의 IgA 신증 병인 규명; 랩의 B세포 생물학(b-cell-development-genetics, b-cell-depletion-therapy) 및 nephro·autoimmune 관심과 직결. complement-driven IgA nephropathy 연구와 병행 비교 가능.",
        "limitations": "중간분석이므로 장기 eGFR 보호 효과 미확정; 배경치료 이질성 가능성.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Sibeprenlimab in IgA Nephropathy - Final Phase 3 Trial Analysis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42911185/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42911185/",
        "doi": "https://doi.org/10.1056/NEJMoa2609127",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Rizk DV",
        "rating": 3,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "IgA 신병증 성인 510명을 sibeprenlimab 400mg 피하주사(4주 간격) 또는 위약에 1:1 무작위 배정",
          "24개월 연간 eGFR 기울기를 핵심 2차 종료점으로, 복합 신기능 감소/신부전을 추가 종료점으로 분석"
        ],
        "concepts": [
          "complement-system",
          "egfr-and-albuminuria"
        ],
        "tldr": "IgA 신병증 환자에서 APRIL 억제제 sibeprenlimab이 24개월에 걸쳐 eGFR 감소를 유의미하게 억제함을 Phase 3 최종 분석에서 확인.",
        "question": "APRIL 선택적 억제가 IgA 신병증 환자의 장기적 신기능(eGFR 기울기)을 보호하는가?",
        "key_result": "연간 eGFR 기울기: sibeprenlimab군 0.3 ml/min/1.73m² vs 위약군 유의미한 감소; 신기능 안정화 확인. 구체적 수치는 본문 참조.",
        "why_for_us": "신장 도메인(CKD·IgA 신병증) 관련 임상 데이터로, 보체·면역 축(APRIL-BAFF 경로) 개입이 eGFR에 미치는 효과를 이해하는 데 참고 가능.",
        "limitations": "단일 용량(400mg)만 시험; 장기 안전성 및 다른 IgA 신병증 표현형에 대한 일반화 제한.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Atacicept in IgA Nephropathy - Phase 3 Trial Final Efficacy Analysis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42911181/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42911181/",
        "doi": "https://doi.org/10.1056/NEJMoa2610103",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Barratt J",
        "rating": 3,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "생검 확인된 IgA 신병증 성인 428명을 atacicept 150mg 주 1회 피하주사 또는 위약으로 무작위 배정(214명/군)",
          "52주 eGFR 변화 및 104주 연간 eGFR 기울기를 계층적 2차 종료점으로 분석"
        ],
        "concepts": [
          "complement-system",
          "egfr-and-albuminuria",
          "b-cell-depletion-therapy"
        ],
        "tldr": "APRIL·BAFF 이중 억제제 atacicept가 IgA 신병증 Phase 3 최종 분석에서 52주·104주 eGFR 감소를 위약 대비 유의하게 억제함.",
        "question": "Atacicept가 IgA 신병증 환자의 1~2년 eGFR 기울기를 개선하는가?",
        "key_result": "52주 평균 eGFR 변화: atacicept군 -0.11 ml/min/1.73m²(위약 대비 유의 차이); 104주 eGFR 기울기 안정화 확인.",
        "why_for_us": "IgA 신병증의 면역(BAFF/APRIL) 경로 개입과 eGFR 보호 효과를 보여주는 핵심 임상 데이터; 신장 면역유전체 연구에 배경지식으로 유용.",
        "limitations": "오픈라벨 연장 없이 104주 종료; atacicept 단일 용량만 평가; 동반 면역억제 치료 혼재 가능.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Type I interferon activation in classical monocytes and GZMK+ CD8+ T cells characterises the ultrasound-negative phase of imminent rheumatoid arthritis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42918701/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42918701/",
        "doi": "https://doi.org/10.1016/j.ard.2026.09.004",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Tariq F",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "ACPA+ 임박 진행자(n=22)와 비진행자(n=18)의 전향적 혈액 샘플에 scRNA-seq 수행",
          "초음파 음성(USneg, n=11)과 초음파 양성(USpos, n=11) 그룹으로 층화 비교",
          "혈장 단백체(plasma proteomics) 분석으로 innate vs. effector 경로 전환 확인",
          "TCR 클론형 분석으로 GZMK+와 GZMB+ CD8+ T세포의 클론 독립성 확인"
        ],
        "concepts": [
          "cell-type-annotation",
          "cell-clustering",
          "affinity-proteomics",
          "cytokine-signaling-networks",
          "autoinflammatory-interferonopathies"
        ],
        "tldr": "RA로 진행하기 직전인 ACPA+ 고위험군에서, 초음파 음성 단계에는 IFN-I 경로 활성화(CD14+ 단핵구·GZMK+ CD8+ T세포)가 나타나고, 초음파 양성 단계로 넘어가면 IL-1β+ 단핵구 및 GZMB+ 세포독성 T세포 클론 확장으로 전환됨을 단일세포 RNA-seq + 혈장 단백체로 규명.",
        "question": "ACPA 양성 RA 임박 진행자에서 활막염 발생 이전과 이후의 말초 면역 시그니처는 어떻게 다른가?",
        "key_result": "USneg 진행자: CD14+ 단핵구·GZMK+ CD8+ T세포에서 IFN-I 상향; USpos 진행자: IL-1β+ 단핵구로 표현형 전환 + GZMB+ CD8+ T세포 클론 확장; GZMB+와 GZMK+ 세포는 클론형 상 대부분 독립적; 단백체에서 TLR-innate 경로→effector·조직 리모델링 경로로 전환 확인.",
        "why_for_us": "RA 발병 전 면역 전환 단계를 scRNA-seq + 단백체로 규명한 사례로, 자가면역 연구에서 단일세포 다중오믹스(scRNA + 혈장 단백체) 통합 분석 설계에 직접 참고 가능.",
        "limitations": "샘플 수가 각 그룹 11명 내외로 작고, 혈액 기반 분석이라 활막 조직 내 변화는 직접 측정하지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Ianalumab for the Treatment of Patients with Sjögren's Disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42906087/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42906087/",
        "doi": "https://doi.org/10.1056/NEJMoa2601088",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Mariette X",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "활성 쇼그렌병 환자 대상 52주 이중맹검 무작위대조시험 2건(NEPTUNUS-1: n=275, NEPTUNUS-2: n=504) 수행",
          "ianalumab 300 mg 월1회 또는 3개월1회 피하주사 vs 위약 비교",
          "1차 종점: 48주 ESSDAI 변화량; 주요 2차 종점: ESSDAI 반응률, SSSD/ESSPRI 변화"
        ],
        "concepts": [
          "b-cell-depletion-therapy",
          "b-cell-tolerance-autoreactivity"
        ],
        "tldr": "쇼그렌병 환자 대상 2개 무작위대조시험(NEPTUNUS-1·2)에서 B세포 고갈 및 BAFF 수용체 차단 이중 기전의 ianalumab 300 mg 월 1회 투여가 48주째 ESSDAI 점수를 유의하게 감소시켰다.",
        "question": "B세포 고갈(ADCC) + BAFF 수용체 차단 이중 기전 항체 ianalumab이 쇼그렌병 활성도와 증상을 개선하는가?",
        "key_result": "ianalumab 월1회군에서 ESSDAI 점수가 위약 대비 유의하게 더 많이 감소(NEPTUNUS-1: -1.3점, 95% CI -2.6~0.0, P=0.0496; NEPTUNUS-2: -1.0점, 95% CI -2.0~0.0, P=0.04); ESSDAI 반응률 및 환자보고 증상(SSSD/ESSPRI)에서는 유의한 차이 없음; 중증 이상반응 발생률 위약과 유사",
        "why_for_us": "랩의 autoimmune(B세포 고갈·BAFF 차단) 관심 분야와 부합; B세포 고갈 치료 임상 데이터로서 B세포 관련 자가면역 프로젝트에서 임상적 맥락 제공",
        "limitations": "효과크기가 통계적으로 유의하나 임상적 의미는 제한적(-1~-1.3점); 환자보고 결과에서 유의한 개선 없음; 3개월 투여 용량군 결과 불충분",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Proteomic atlas of T cell exhaustion defines proteostatic collapse.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42906538/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42906538/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.051",
        "journal": "Cell",
        "year": "2026",
        "author": "Shuttleworth SL",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "전사체·정량 단백체·회전율 단백체·유비퀴틴 단백체를 통합하여 T세포 소진 멀티오믹스 아틀라스 구성",
          "전사적 조절과 번역 후 조절(분해성·비분해성 유비퀴틴 변형)을 구분하여 pathway 분석",
          "E3 유비퀴틴 리가아제 발현 패턴과 면역치료 임상 결과의 상관 분석",
          "RNF166 과발현 T세포를 in vitro 및 in vivo에서 기능 평가"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "dda-vs-dia",
          "affinity-proteomics"
        ],
        "tldr": "T세포 소진 상태의 다층 오믹스(전사체·단백체·회전율·유비퀴틴) 아틀라스를 구축하여, 단백질 항상성(proteostasis) 붕괴가 소진의 핵심 특징임을 밝히고 E3 리가아제 RNF166 과발현으로 T세포 지속성을 향상시켰다.",
        "question": "T세포 소진 과정에서 전사 이후 단계(번역 후 변형·단백질 회전율)는 어떻게 재편되며, 이를 조작해 면역치료 반응을 개선할 수 있는가?",
        "key_result": "유비퀴틴-프로테아솜 시스템이 광범위하게 변화하며, E3 리가아제 차등 발현이 면역치료 아웃컴과 상관됨; RNF166 과발현 시 T세포 지속성이 in vitro·in vivo 모두에서 향상됨",
        "why_for_us": "랩의 T세포 소진·TME·암 면역치료 관심 영역과 직결되며, 멀티오믹스 통합 방법론(전사체+단백체+유비퀴틴체) 적용 사례로서 프로테오믹스-트랜스크립토믹스 통합 분석 프레임워크 참고 가능",
        "limitations": "소진 모델이 특정 암종 또는 실험계에 국한될 수 있어 범용성 검증 필요; 임상 데이터와의 연계는 상관 수준에 그침",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Perforin triggers iron-induced mitochondrial damage to drive ferroptosis and anti-tumor immunity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42914978/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42914978/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.062",
        "journal": "Cell",
        "year": "2026",
        "author": "Bell HN",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "마우스 종양 모델에서 Prf1-의존적 페롭토시스 기전 규명",
          "Prf1 매개 트랜스페린 수용체 내포→세포 내 철 증가→엔도솜-미토콘드리아 접촉 형성→미토콘드리아 철 축적 및 기능 장애 경로 분석",
          "식이 철 보충이 Prf1-의존 방식으로 종양 진행 억제 여부 확인",
          "암환자 데이터에서 Prf1 발현과 생존율·면역관문억제제 반응 상관 분석"
        ],
        "concepts": [
          "ferroptosis",
          "cancer-immunity-cycle",
          "apoptosis-core-machinery"
        ],
        "tldr": "세포독성 CD8+ T세포와 NK세포의 perforin(Prf1)이 그란자임 독립적으로 트랜스페린 수용체 내포를 유도해 미토콘드리아 철 축적→페롭토시스를 촉발함으로써 종양세포를 살상하는 새로운 기전 발견.",
        "question": "Perforin이 그란자임 독립적으로 종양세포 사멸(페롭토시스)을 유도할 수 있는가?",
        "key_result": "Prf1은 그란자임 없이도 페롭토시스를 직접 실행; 식이 철 보충이 마우스 종양 진행을 Prf1-의존적으로 억제; 암환자에서 높은 Prf1 발현이 향상된 생존율 및 면역관문억제제 반응과 연관.",
        "why_for_us": "암 면역(T세포 기능·TME) 및 페롭토시스와 항종양 면역의 교차점에 관한 기전 논문으로, 암면역 연구 맥락(T cell exhaustion·TME)에서 참고 가능.",
        "limitations": "주로 마우스 모델 기반이며, 인체 임상 적용성 추가 검증 필요; Prf1 발현-생존율 상관은 관찰적.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Lifestyle-induced regulatory T cell fragility primes adverse events after immune checkpoint blockade.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42913630/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42913630/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.055",
        "journal": "Cell",
        "year": "2026",
        "author": "Patra D",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "고지방식이 기반으로 대사 변화와 미생물 불균형을 유도한 irAE 감수성 마우스 모델(LISA) 구축",
          "항PD-1 투여 후 다장기 면역침윤·사이토카인 프로파일링으로 irAE 재현 확인",
          "Akkermansia muciniphila 증식과 Treg 기능 변화 간의 연관성 분석",
          "성별, 연령, 치료 방식에 따른 irAE 중증도 비교"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "cancer-immune-escape-hla",
          "b-cell-tolerance-autoreactivity"
        ],
        "tldr": "항PD-1 면역관문억제제(ICI) 부작용(irAE)을 재현하는 생활습관 기반 마우스 모델(LISA)을 개발하고, 장내 미생물 불균형(Akkermansia muciniphila 과증식)이 조절T세포(Treg) 취약성을 유발해 irAE를 일으킴을 규명.",
        "question": "ICI 부작용(irAE)은 왜 일부 환자에서만 발생하며, 생활습관·대사·마이크로바이옴이 이 취약성에 어떻게 기여하는가?",
        "key_result": "Akkermansia muciniphila 과증식을 동반한 장내 미생물 불균형이 Treg 취약성을 야기하고, CD8+ T세포 활성화를 증폭시켜 항PD-1 irAE를 유발함. irAE 중증도는 성별·연령·치료 양식에 따라 달라짐.",
        "why_for_us": "암 면역치료 연구(T세포 소진·TME) 및 자가면역 맥락에서 Treg 기능이상·마이크로바이옴과 irAE 메커니즘을 이해하는 데 관련성 있음. cancer immunology 및 autoimmune 도메인 양쪽에 걸침.",
        "limitations": "마우스 모델이므로 인체 irAE와의 정량적 대응 관계 불명확; 초록에서 구체적 통계수치 미제공.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Intron retention regulates STAT2 function and associates with immunotherapy response in lung cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42912151/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42912151/",
        "doi": "https://doi.org/10.1126/science.aea7156",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Englander RP",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "인간 폐 선암 원발 조직에서 long-read RNA 시퀀싱으로 전장 mRNA isoform 지형도 작성",
          "149,000개 이상의 전장 isoform 확인(절반 이상 미주석)",
          "면역 관련 유전자, 특히 type I 인터페론 반응 경로에서 intron retention 사례 집중 분석",
          "STAT2 intron retention의 기능적 특성 및 면역치료 반응과의 연관성 규명"
        ],
        "concepts": [
          "brain-isoform-diversity",
          "cgas-sting-regulation"
        ],
        "tldr": "폐 선암에서 장독형 long-read RNA-seq으로 intron retention을 포함한 대규모 isoform 지형도를 작성하고, STAT2 intron retention이 면역치료 반응과 연관됨을 기능적으로 규명.",
        "question": "폐 선암 환자에서 면역관문억제제 반응의 분자적 결정인자는 무엇인가? 특히 RNA 이어맞추기(alternative splicing) 변이가 이에 기여하는가?",
        "key_result": "149,000개 이상의 전장 mRNA isoform 식별(반 이상 미주석); 면역 관련 유전자에서 intron retention 다수 발생; STAT2 intron retention이 type I IFN 경로 기능에 영향을 미치며 면역치료 반응과 연관됨.",
        "why_for_us": "sQTL·이소형 다양성·면역치료 반응 예측과 연결되는 RNA splicing 변이 연구와 접점이 있으며, 암 면역 도메인(cancer immunology) 및 long-read 기반 전사체 방법론 측면에서 참고 가능.",
        "limitations": "장독형 시퀀싱의 오류율 및 코호트 규모, 면역치료 반응 데이터와의 연계 범위가 초록에 충분히 기술되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Early lineage divergence segregates sensory and motor-associative identities in the thalamus.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42901979/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42901979/",
        "doi": "https://doi.org/10.1038/s41593-026-02485-9",
        "journal": "Nature neuroscience",
        "year": "2026",
        "author": "Puche-Aroca L",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "배아 마우스 시상의 시공간 단세포 멀티오믹(RNA+ATAC) 아틀라스 생성",
          "공간 전사체(spatial transcriptomics) 데이터와 통합",
          "바코드 기반 계통 추적으로 두 주요 글루타마테르직 계통 동정",
          "In silico 예측 및 in vivo 교란 실험으로 Sp9의 시각 시상 운명 조절 기능 검증"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-eqtl-grn",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "atac-seq"
        ],
        "tldr": "마우스 배아 시상의 시공간 단세포 멀티오믹·공간 전사체 아틀라스와 바코드 계통 추적을 결합하여, 감각 및 운동-연합 정체성이 이른 시기에 분기하는 발생학적 원리 규명. Sp9를 시각 시상 운명 조절자로 동정",
        "question": "시상의 감각·운동·연합 기능별 핵이 발생 과정에서 어떻게 분화되는가?",
        "key_result": "감각 계열과 운동-연합 계열의 두 주요 글루타마테르직 계통이 공간·분자적으로 구분된 전구 도메인에서 이른 시기에 분기; 시각 및 체성감각 뉴런은 공통 고차-유사 상태에서 분지; Sp9가 시각 시상 운명의 핵심 조절자로 확인",
        "why_for_us": "랩의 뇌 단세포 멀티오믹 및 공간 전사체 분석 방법론과 직접 연관. 뇌 세포 아틀라스·계통 추적·유전자 조절 네트워크(GRN) 연구의 레퍼런스로 활용 가능",
        "limitations": "마우스 배아 데이터 기반으로 인간 시상 발생에의 직접 적용에 한계; 계통 추적의 해상도 제약",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Mitochondrial dysfunction in neurology: biomarkers and clinical implications.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42919989/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42919989/",
        "doi": "https://doi.org/10.1038/s41582-026-01274-z",
        "journal": "Nature reviews. Neurology",
        "year": "2026",
        "author": "Rossini E",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "원발성 미토콘드리아 질환을 proof-of-concept 모델로 삼아, 산화적 인산화 손상 관련 바이오마커 발굴·검증 프레임워크를 제시",
          "체액 바이오마커(대사 변화·스트레스 신호), 유전 바이오마커(mtDNA 완전성·동태), 멀티오믹스(전사체·단백체·대사체 통합), 영상 바이오마커 네 범주로 분류·검토",
          "신경질환 전반에 걸쳐 생체에너지, 산화환원 항상성, 미토콘드리아 게놈 유지, 염증 신호의 공통 교란 패턴을 기술"
        ],
        "concepts": [
          "alpha-synuclein-proteostasis"
        ],
        "tldr": "신경질환 전반에서 공유되는 병인 메커니즘인 미토콘드리아 기능이상의 바이오마커(체액·유전·멀티오믹스·영상)를 체계적으로 정리하고, 정밀의학 적용을 위한 통합 전략을 제안한 리뷰.",
        "question": "다양한 신경질환(ALS, AD, PD, MS 등)에서 미토콘드리아 기능이상을 반영하는 바이오마커는 무엇이며, 임상 활용의 장벽은 무엇인가?",
        "key_result": "TWAS·멀티오믹스 통합이 바이오마커 발굴에 잠재력을 보이지만, 방법론적 이질성·생물학적 변동성·질환 특이성 부족으로 임상 구현이 제한됨. 종단 검증을 포함한 통합 멀티모달 전략 필요.",
        "why_for_us": "우리 랩이 관심 갖는 neuro(AD, PD, MDD) 도메인과 멀티오믹스 통합(전사체·단백체·대사체) 접근이 직접 겹치며, 미토콘드리아 유전체 및 대사체 바이오마커는 향후 관련 프로젝트의 배경 지식으로 활용 가능.",
        "limitations": "리뷰 논문으로 독자적 실험 데이터 없음. 방법론적 이질성과 낮은 질환 특이성 문제가 해결되지 않은 채 제시됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The clinical relevance of multiple sclerosis genetics: from susceptibility to disease severity and progression.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42915008/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42915008/",
        "doi": "https://doi.org/10.1016/S1474-4422(26)00356-X",
        "journal": "The Lancet. Neurology",
        "year": "2026",
        "author": "Jensen LT",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "대규모 GWAS로 발굴된 수백 개 MS 위험 유전자좌 및 면역 경로 해석 정리",
          "희귀변이 연구, 중증도·장애 진행 유전학, 후성유전 분석, 유전자-환경 연구, EBV 연구 동향 검토",
          "현재 임상 적용 가능성과 한계(개인 예측력, 집단 일반화 등) 비판적 고찰"
        ],
        "concepts": [
          "drug-target-genetics",
          "colocalization",
          "epistasis",
          "cross-ancestry-transferability",
          "family-history-gwas"
        ],
        "tldr": "다발성경화증(MS) 유전학의 현재(GWAS→희귀변이·중증도·후성유전·EBV)와 한계를 정리하고, 임상적 유용성이 기전 해석·치료 타겟 우선순위·인과추론에 집중됨을 논한 리뷰.",
        "question": "MS GWAS 결과가 감수성을 넘어 질환 중증도·진행·치료반응 예측에 얼마나 기여하는가?",
        "key_result": "MS는 고도로 다유전자적·면역매개 질환임이 확립됨; 감수성 유전학은 면역치료 기전 설명에 유효하나 장애 축적·질환 경과 예측력은 미흡; 향후 가치는 유전적 구조 + 종단 임상·영상·바이오마커·멀티오믹스 통합에 달려 있음.",
        "why_for_us": "GWAS→기전 해석·drug target genetics·PRS 한계에 관한 비판적 시각을 제공하며, 멀티오믹스 통합 전략의 필요성을 뒷받침하는 리뷰로 활용 가능.",
        "limitations": "개별 연구 결과가 아닌 리뷰로, 새로운 데이터 생산 없음; MS에 한정되어 다른 자가면역·신경 질환으로의 직접 일반화 불가.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Progenitor transcriptional alterations link fetal and adult pathology in Huntington's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42910642/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42910642/",
        "doi": "https://doi.org/10.1093/brain/awag364",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Battistella M",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "희귀한 해부학적으로 온전한 인간 HD 태아 뇌(LGE·피질)와 대조군을 단세포 전사체로 프로파일링",
          "HD 마우스 배아 알릭 계열과 비교 분석 및 기존 성인 사후 뇌·뇌 오가노이드 공개 데이터셋과 교차 비교"
        ],
        "concepts": [
          "brain-cell-type-vocabulary",
          "brain-eqtl-grn",
          "cell-type-annotation",
          "allele-specific-expression"
        ],
        "tldr": "헌팅턴병(HD) 태아 뇌의 단세포 전사체 분석을 통해, 신경 전구세포에서 나타나는 초기 전사 변화가 성인 HD 병리와 연속성을 보임을 확인.",
        "question": "HD의 CAG 반복 확장이 태아 발달 중 세포 유형 특이적 전사 변화를 야기하며, 이 변화가 성인 병리까지 지속되는가?",
        "key_result": "신경 전구세포에서 차등 발현 유전자 수가 가장 많음; 시냅스 경로 상향 + 세포 유지 유전자 하향 발현; 이 전사 서명의 일부가 성인 HD 데이터셋에서도 보존됨.",
        "why_for_us": "단세포 전사체 + 신경 질환(HD) 발달 기원 연구 접근법; 세포 유형 특이적 전사 서명 분석 방법론이 신경 도메인 scRNA-seq 프로젝트에 참고 가능.",
        "limitations": "단일 HD 태아 뇌 샘플이므로 개체 간 변이 파악 불가; 마우스 모델과의 전사 서명 일치도가 부분적.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Serum β-synuclein predicts dementia conversion and mortality beyond amyloid-β and phospho-tau.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42904923/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42904923/",
        "doi": "https://doi.org/10.1093/brain/awag361",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Oberstein TJ",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "단일기관 메모리클리닉 비치매 환자 259명을 CSF 바이오마커 기반으로 A-T1- 대조군, PASSED, A+T1+ AD 군으로 분류",
          "혈청 β-시뉴클레인을 측정하고 치매 전환(중앙 추적 4.1년), 전체 사망(7.0년), MMSE 궤적, 뇌 용적과의 연관성 분석",
          "CSF pTau181·Aβ42/40 조정 후 효과 감쇠 분석으로 독립성 정량화"
        ],
        "concepts": [
          "alpha-synuclein-proteostasis",
          "affinity-proteomics"
        ],
        "tldr": "비치매 경도인지장애 코호트(n=259)에서 혈청 β-시뉴클레인이 CSF 아밀로이드·타우 독립적으로 치매 전환, 인지 저하, 사망률을 예측하며, 측두엽·해마 위축과 연관됨을 보였다.",
        "question": "혈청 β-시뉴클레인이 기존 CSF 아밀로이드β·pTau181 바이오마커를 넘어 독립적인 예후 정보를 제공하는가?",
        "key_result": "β-시뉴클레인 1 SD 증가 시 치매 전환 HR=1.40(95% CI 1.11-1.77, P=0.005), 사망 HR=1.33(95% CI 1.07-1.65, P=0.010), 인지 저하 -0.11 SD/년(P=0.002); CSF pTau181·Aβ42/40 동시 조정 후 치매·사망 효과 감쇠 ≤13%로 독립성 확인; 양측 측두엽 용적 감소와 유의하게 연관",
        "why_for_us": "랩의 AD 및 신경 바이오마커 관심 분야와 연결; 혈청 단백체 기반 예후 마커 발굴 방법론(효과 감쇠 분석, 생존분석)이 향후 pQTL·단백체 통합 연구에 참고 가능",
        "limitations": "단일기관 코호트로 외부 검증 부재; 혈청 β-시뉴클레인 측정의 표준화 미확립; pTau181/Aβ40 기반 연속 조정 시 효과 감쇠 커짐",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multi-organ imaging genetics: towards an integrated view of brain, body and brain diseases.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42897328/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42897328/",
        "doi": "https://doi.org/10.1038/s41582-026-01276-x",
        "journal": "Nature reviews. Neurology",
        "year": "2026",
        "author": "Fan Z",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "뇌·심장·골격 등 다장기 다중모달 영상과 유전 데이터를 결합한 코호트 자원 및 분석 프레임워크 정리",
          "뇌-신체 상호작용 및 다중이환(multimorbidity) 맥락에서 다장기 영상 유전 연관성 리뷰",
          "다장기 통합 이해를 위한 agentic AI co-scientist 로드맵 제시"
        ],
        "concepts": [
          "brain-body-immune-circuits",
          "brain-cell-atlas",
          "brain-region-map"
        ],
        "tldr": "뇌·신체 다기관 영상유전체학(multi-organ imaging genetics) 분야를 개관하며, 뇌 중심의 다장기 유전적 구조 발견과 뇌-신체 연결고리를 통합적으로 이해하는 로드맵을 제시한 리뷰.",
        "question": "뇌 질환과 전신 질환의 유전적 구조를 다장기 영상과 유전체 데이터를 통합함으로써 어떻게 더 잘 이해할 수 있는가?",
        "key_result": "뇌 중심의 다장기 영상유전체학이 뇌-신체 유전적 연관성을 밝히는 새로운 패러다임으로 부상하며, 단일 장기 중심의 기존 영상유전학 연구를 통합적 시각으로 확장할 필요성이 강조됨.",
        "why_for_us": "GWAS/QTL 및 멀티오믹스 통합, 뇌 질환(AD·PD·MDD 등) 도메인과 겹치며, 다장기 유전적 구조 분석 및 이미징 표현형을 이용한 통합 접근 방법론이 랩 관심사와 부합.",
        "limitations": "리뷰 논문으로 실증 분석 없음; AI co-scientist 로드맵은 아직 구체적 검증 부재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatiotemporal remodeling in habenula marks the onset of depression-related phenotypes.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42897302/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42897302/",
        "doi": "https://doi.org/10.1038/s41593-026-02488-6",
        "journal": "Nature neuroscience",
        "year": "2026",
        "author": "Molina P",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "수컷 마우스 LHb의 공간전사체 아틀라스 생성(만성 스트레스 모델)",
          "종단 in vivo 이광자 칼슘이미징으로 LHb 뉴런의 혐오 자극 반응 추적",
          "케타민 투여 및 화학유전학적 LHb 억제 실험으로 인과관계 검증"
        ],
        "concepts": [
          "brain-eqtl-grn",
          "brain-region-map"
        ],
        "tldr": "공간전사체학과 in vivo 칼슘이미징으로 만성 스트레스 후 외측 고삐핵(LHb)에서 우울증 발현 시점과 연관된 시공간적 유전자 발현 리모델링 및 신경 활성 변화를 규명.",
        "question": "만성 스트레스 이후 우울증 관련 표현형이 시작되는 시점에 외측 고삐핵에서 어떤 분자적·신경적 변화가 일어나는가?",
        "key_result": "만성 스트레스 후 LHb에서 위상학적으로 조직된 유전자 발현 리모델링이 관찰되었고, 뉴런의 흥분성 반응 강화가 우울증 행동 표현형 출현과 시간적으로 일치하며 케타민에 의해 역전됨.",
        "why_for_us": "MDD 발병 메커니즘 연구 관심, 공간전사체학 방법론과 뇌 특이적 유전자 발현 분석이 랩의 single-cell/spatial 및 뇌 eQTL/GRN 관심사와 연결됨.",
        "limitations": "수컷 마우스만 사용하여 성별 일반화 제한; 인간 데이터 미검증.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A single-cell atlas of human neutrophils reveals neutrophil heterogeneity across health and disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42907583/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42907583/",
        "doi": "https://doi.org/10.1038/s41590-026-02671-8",
        "journal": "Nature immunology",
        "year": "2026",
        "author": "Zheng H",
        "rating": 4,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "43개 독립 데이터셋, 781 샘플, 100만 호중구 전사체 데이터를 통합해 SCAHN 구축",
          "마우스·비인간영장류 호중구를 SCAHN에 크로스-스피시즈 레퍼런스 매핑",
          "40개 데이터셋 17,023개 bulk 혈액 전사체로 SCAHN 유래 서명의 임상 연관성 검증"
        ],
        "concepts": [
          "cell-atlas",
          "batch-integration",
          "cell-type-annotation",
          "differential-abundance",
          "cell-clustering"
        ],
        "tldr": "43개 독립 데이터셋, 78만여 호중구를 통합한 인간 호중구 단세포 아틀라스(SCAHN)를 구축하고, 감염·암·면역억제 등 질환별 서브셋 변화 및 임상 예후 연관 서명을 발굴.",
        "question": "대규모 단세포 통합 아틀라스로 인간 호중구의 조직·질환 특이적 이질성과 임상적 의미를 체계적으로 규명할 수 있는가?",
        "key_result": "복수의 기능적으로 구분되는 호중구 서브셋 확인; 호중구 특이 서명이 급성기 환자 사망률 예측, 암 진단·생존율, 대사 기능장애 및 장기 사망률과 유의하게 연관.",
        "why_for_us": "대규모 단세포 통합(배치 보정, 크로스-종 매핑, 세포 유형 어노테이션) 방법론 및 면역세포 아틀라스 구축의 참고 사례; 신장 AKI-호중구 프로젝트에 직접 활용 가능.",
        "limitations": "공개 데이터셋 통합으로 인한 배치 효과·프로토콜 이질성; 공간적 맥락 정보 부재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A systems perspective on monoallelic inborn errors of immunity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42901985/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42901985/",
        "doi": "https://doi.org/10.1038/s41588-026-02784-8",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Werner M",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "단일대립 IEI 유전 구조의 복잡성(불완전 침투율, 가변 발현도, 다면발현)을 문헌 기반으로 정리",
          "고전적 유전적 우성 및 다면발현 개념을 분자·세포·면역 시스템 수준에서 재정의·확장",
          "변이가 신호 전달을 제거가 아닌 교란할 때 표현형 발현이 시스템 버퍼링에 의해 결정됨을 논증"
        ],
        "concepts": [
          "autoinflammatory-disease-genetics",
          "epistasis",
          "cytokine-signaling-networks"
        ],
        "tldr": "단일대립 선천면역결핍증(monoallelic IEI)의 유전 구조를 시스템 관점으로 재조명. 변이 중심 이분법적 인과론의 한계를 지적하고, 다면발현·가변 발현도·불완전 침투율을 분자·세포·면역 회로 수준에서 설명하는 프레임 제안",
        "question": "단일대립 선천면역결핍 변이가 어떻게 다양한 표현형을 유발하는가—유전적 우성과 다면발현을 시스템 관점에서 어떻게 재정의해야 하는가?",
        "key_result": "단일대립 변이의 병원성은 allele 단독 속성이 아니라 분자-세포-면역 회로 시스템의 동적 상태에 의해 결정된다는 개념적 프레임 제시",
        "why_for_us": "자가면역·면역결핍 유전 구조 이해에 필요한 이론적 틀. 랩의 autoinflammatory disease genetics 및 epistasis 연구와 개념적으로 연결됨",
        "limitations": "실험적 데이터 없이 개념 리뷰 위주; 구체적 유전자·경로 수준의 정량적 검증 부재",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Taurine lowers inflammaging by regulating the NLRP3 inflammasome in macrophages.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42914977/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42914977/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.061",
        "journal": "Cell",
        "year": "2026",
        "author": "Guan C",
        "rating": 3,
        "emoji": "📄",
        "domain": "기타",
        "what_they_did": [
          "인간·마우스 혈중 타우린 농도와 연령 상관 분석",
          "고령 마우스에 타우린 추가 투여 후 건강 수명·패혈증 사망률·인플라마솜 활성 변화 측정",
          "대식세포에서 NLRP3 danger signal→타우린 유출→trans-Golgi 해체→NLRP3 활성화 경로 기전 규명",
          "타우린 생합성 저하 모델에서 인플라마솜 악화 확인",
          "인간 칼로리 제한 코호트에서 지방 조직 타우린 및 염증 마커 측정"
        ],
        "concepts": [
          "cellular-senescence",
          "activity-metabolomics"
        ],
        "tldr": "타우린이 대식세포에서 NLRP3 인플라마솜 활성화의 근위 단계인 trans-Golgi 네트워크 해체를 억제함으로써 inflammaging을 완화하며, 노화 시 타우린 농도가 오히려 상승하는 enantiostatic 반응임을 규명.",
        "question": "타우린이 노화 관련 만성 염증(inflammaging)을 조절하는 기전은 무엇인가?",
        "key_result": "노화 시 혈중 타우린 상승(enantiostatic); 타우린 보충이 고령 마우스 건강 수명 향상 및 패혈증 사망률 감소; 타우린이 trans-Golgi 해체 억제로 NLRP3 인플라마솜 억제; 칼로리 제한 인간에서 지방 타우린 상승+염증 감소 확인.",
        "why_for_us": "inflammaging 메커니즘(NLRP3·면역대사)과 노화 연구 관점에서 직접 관련; 대사체-면역 교차 분야 통합 연구의 참고 사례.",
        "limitations": "인간 데이터는 칼로리 제한 코호트에 한정되며 인과성 확립 부족; 타우린의 다른 조직·세포 효과는 미탐색.",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-10-18",
    "count": 18,
    "papers": [
      {
        "title": "A phenome-wide structural variant map from 467,152 UK Biobank genomes.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42880286/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42880286/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.035",
        "journal": "Cell",
        "year": "2026",
        "author": "Atanur SS",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "UK Biobank WGS 467,152명에서 160만 개 SV를 동정",
          "13,322 이진·2,018 정량·2,923 혈장단백 형질에 대한 PheWAS 수행",
          "3,467 SV를 1,690개 단백질에 연결하는 pQTL 분석 실시",
          "기존 GWAS 로커스에서 SV와 기능적 유전체 영역의 중첩 분석"
        ],
        "concepts": [
          "cis-regulatory-element-mapping",
          "colocalization",
          "affinity-proteomics"
        ],
        "tldr": "UK Biobank 전장유전체서열 467,152명에서 160만 개 구조변이(SV)를 발굴해 PheWAS·pQTL 분석을 수행하고, SV가 인간 표현형과 단백질에 미치는 광범위한 영향을 규명한 대규모 SV 지도.",
        "question": "기존 CNV 연구에서 탐지되지 않던 구조변이가 인간 표현형·단백질 발현에 얼마나 기여하는가?",
        "key_result": "28,184개 SV-표현형 연관성 검출; 분석 SV의 82.25%는 기존 CNV 연구에서 탐지 불가 범위; 알려진 GWAS 로커스의 32.21% SV가 기능적 유전체 영역과 중첩; SV 유형·위치에 따라 단백질 발현 효과가 차별화됨.",
        "why_for_us": "pQTL·PheWAS·fine-mapping 파이프라인에 SV를 통합하는 방법론적 참고문헌으로 직접 활용 가능. 신장·자가면역 GWAS 로커스에서 SV 기여도 검토 시 핵심 자료.",
        "limitations": "WGS 기반 SV 동정 정확도는 플랫폼·깊이에 따라 다를 수 있으며, 기능적 검증이 제한적. 희귀 SV의 통계적 검정력 한계.",
        "reuse": "UK Biobank SV 목록 및 pQTL 결과 공개 예정(초록에 명시 없음).",
        "next_step": "초록에 명시 없음."
      },
      {
        "title": "Structural variant detection across sequencing technologies.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42881276/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42881276/",
        "doi": "https://doi.org/10.1038/s41587-026-03332-9",
        "journal": "Nature biotechnology",
        "year": "2026",
        "author": "Li G",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "반복서열 인식 및 시그니처 밀도 기반 중단점 인식과 정밀 반배체 해상 로컬 어셈블리를 결합한 HitSV 알고리즘 개발",
          "HG002 벤치마크에서 장리드, 단리드, 하이브리드 시퀀싱 각각에 대해 기존 SV caller들과 genotype F1 비교",
          "1KGP phase 4 코호트에 적용해 SV callset 31.5% 확장",
          "중국인 장리드 코호트에서 tandem-repeat–mobile-element 복합 배열이라는 새로운 복잡 SV 클래스 발견"
        ],
        "concepts": [
          "ancestral-recombination-graph",
          "cross-ancestry-transferability"
        ],
        "tldr": "다양한 시퀀싱 기술에서 구조변이(SV)를 고정밀도로 탐지·유전형분류하는 새로운 도구 HitSV를 개발하여, 기존 최신 도구 대비 최대 72% 높은 genotype F1 점수를 달성.",
        "question": "장·단·하이브리드 리드 시퀀싱 기술에서 구조변이를 정확하게 탐지하고 유전형을 분류하는 방법은?",
        "key_result": "HG002 벤치마크에서 장리드 15–72%, 단리드 10–36%, 하이브리드 12% 더 높은 genotype F1; 1KGP SV callset 31.5% 확장; tandem-repeat-mobile-element composite array라는 새 SV 클래스 확인.",
        "why_for_us": "GWAS·QTL 분석에서 SV는 중요한 미탐지 변이원이며, HitSV로 WGS 기반 SV 유전형 정확도 향상 시 fine-mapping·reference panel 보강에 활용 가능. T2T 기반 ref panel 및 CNV/SV 관련 랩 아이디어와 직결.",
        "limitations": "벤치마크가 HG002(단일 개체) 중심; 반복서열 비율이 높은 지역에서의 성능은 추가 검증 필요; 계산 비용 정보 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Rare k-mers reveal centromere haplogroups underlying human diversity and cancer translocations.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42869020/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42869020/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.053",
        "journal": "Cell",
        "year": "2026",
        "author": "Shiraishi Y",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "희귀 k-mer를 활용해 중심체 lineage-specific 변이를 정의하고 이산적 하플로그룹을 구성",
          "ascairn 도구를 개발해 단거리 WGS로부터 중심체 하플로그룹 추론",
          ">3,300개 게놈에 적용해 전 세계적 하플로그룹 다양성 및 집단사적 시그니처 확인",
          "142개 oligodendroglioma(1p/19q co-deletion) 샘플에서 중심체 하플로그룹과 염색체 재배열 취약성 관계 분석"
        ],
        "concepts": [
          "ancestral-recombination-graph"
        ],
        "tldr": "희귀 k-mer를 이용해 인간 중심체(centromere) 하플로그룹을 단거리 WGS 데이터에서 추론하는 ascairn 프레임워크를 개발하고, 희귀 중심체 구조가 암 전위와 연관됨을 보임.",
        "question": "반복 서열로 이루어진 중심체 영역의 집단 다양성과 질환 연관성을 단거리 WGS에서 어떻게 포착할 수 있는가?",
        "key_result": "중심체 하플로그룹은 전 세계적으로 광범위한 다양성을 보이며, oligodendroglioma의 1p/19q 절단점이 kinetochore 부착 부위와 명확한 위치 관계를 가지고, 중심체 하플로그룹 구조가 재배열 취약성과 연관됨.",
        "why_for_us": "GWAS/QTL 분석에서 반복 서열·구조변이(SV)가 누락되는 문제와 직결됨. T2T 참조패널 및 SV imputation 관심사와 연관되며, 중심체 변이가 heritability에 기여하는지 추가 탐구 가능.",
        "limitations": "단거리 WGS에서 희귀 k-mer 기반 추론의 정확도가 장거리 시퀀싱 대비 제한적일 수 있음. 중심체 반복 서열의 완전한 해상도는 장거리 시퀀싱 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Somatic epimutations cap genetic determinism in the human diploid chromatin epigenome.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42880232/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42880232/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.034",
        "journal": "Cell",
        "year": "2026",
        "author": "Vollger MR",
        "rating": 4,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "Fiber-seq으로 6 Gbp 이배체 게놈 전반의 크로마틴 접근성을 정량화하는 FIRE 파이프라인 개발",
          "반수체형 선택적 크로마틴 접근성(HSCA) 전장 검출 및 각인(imprinting) 요소, X 염색체 불활성화 탈출 유전자 규명",
          "HLA 유전자좌의 HSCA 분석 및 질환 연관 변이에 의한 TF 결합 교란 동정",
          "체세포 상염색체 크로마틴 epimutation의 클론 증식 양상 분석"
        ],
        "concepts": [
          "chromatin-accessibility",
          "caqtl",
          "allele-specific-expression",
          "cis-regulatory-element-mapping",
          "atac-seq",
          "chip-seq"
        ],
        "tldr": "Fiber-seq 기반 FIRE(Fiber-seq inferred regulatory elements)로 이배체 전체 게놈(6 Gbp)의 크로마틴 접근성을 반수체형 분해 수준에서 포괄적으로 측정하고, HLA 유전자좌에서 면역 세포 내 반수체형 선택적 크로마틴 접근성(HSCA)이 가장 풍부함을 밝힘.",
        "question": "이배체 게놈 전체에서 반수체형별 크로마틴 접근성 차이를 어떻게 포괄적으로 측정하고, 질환 변이가 전사인자 결합에 미치는 영향을 어떻게 해석할 수 있는가?",
        "key_result": "FIRE는 기존 카탈로그 대비 편향 감소·포괄적 조절 요소 검출; HLA 유전자좌가 면역 세포에서 HSCA 최다 부위; 질환 연관 변이가 특정 TF 결합 이벤트 교란; 체세포 epimutation이 클론 확장을 통해 유사분열 안정적으로 전파됨.",
        "why_for_us": "HLA 유전자좌의 allele-specific 크로마틴 접근성은 랩의 caQTL/allele-specific-expression/HLA 관심사와 직결; HSCA는 eQTL·fine-mapping과 통합 가능한 기능 주석으로 활용 가치 높음.",
        "limitations": "Fiber-seq의 비용 및 처리량; 일부 반복 서열·복잡 구조 변이 해석 한계 가능성.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Infection-associated acute kidney injury in resource-limited settings.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42881239/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42881239/",
        "doi": "https://doi.org/10.1038/s41581-026-01138-1",
        "journal": "Nature reviews. Nephrology",
        "year": "2026",
        "author": "Hawkes MT",
        "rating": 3,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "장관·인수공통·매개체 감염에 의한 AKI 원인 및 기전(저혈량, 염증, 내피 기능장애, 용혈, 직접 신장 침범) 정리",
          "기후 변화·열 노출 등 환경적 스트레스가 AKI 취약성을 높이는 메커니즘 분석",
          "신원 예비력(nephron endowment) 감소와 반복 AKI의 장기 신장 건강 영향 논의",
          "진단 지연·치료 접근 제한 문제와 저비용 확장 가능 신대체 치료법 개발 필요성 제언"
        ],
        "concepts": [
          "complement-system",
          "egfr-and-albuminuria"
        ],
        "tldr": "자원 빈곤 환경에서 감염 관련 급성 신손상(AKI)의 역학·기전·위험인자·관리 전략을 종합 리뷰. 반복 감염과 불완전 회복이 장기 신장 건강에 미치는 영향을 강조.",
        "question": "자원 제한 환경에서 감염 관련 AKI의 주요 기전·위험요인과 개선 전략은 무엇인가?",
        "key_result": "근거 기반 정량적 신규 데이터보다 개념 종합에 초점; 반복 감염·불완전 AKI 회복이 CKD 진행과 생존에 영향을 줄 수 있으나 그 궤적은 불충분하게 규명되어 있음을 지적.",
        "why_for_us": "랩의 nephro 도메인(CKD·AKI) 관련 리뷰로, AKI→CKD 전환 기전 및 감염 관련 신손상 연구 배경지식으로 활용 가능.",
        "limitations": "리뷰 논문으로 신규 실험 데이터 없음; 자원 빈곤 환경에 특화되어 고소득 국가 AKI와 직접 비교 어려움.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Trained immunity in chronic, relapsing and low-grade joint inflammation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42864497/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42864497/",
        "doi": "https://doi.org/10.1038/s41584-026-01439-6",
        "journal": "Nature reviews. Rheumatology",
        "year": "2026",
        "author": "Kischkel B",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "RA, 통풍, 칼슘 피로인산 침착병, 골관절염에서 trained immunity의 역할 문헌 정리",
          "단핵구/대식세포 및 연골세포·활막 섬유아세포 등 비면역세포에서의 장기 염증 프로그램 유도 기전 설명",
          "trained immunity와 심혈관 위험 등 전신 합병증과의 연결고리 제시",
          "대사·후성유전학적 경로를 표적으로 하는 치료 전략 논의"
        ],
        "concepts": [
          "autoinflammatory-disease-genetics",
          "cytokine-signaling-networks",
          "dna-methylation",
          "cellular-senescence"
        ],
        "tldr": "훈련된 면역(trained immunity)이 류마티스관절염·통풍·골관절염 등 만성 관절 염증에서 어떻게 지속적인 염증을 유지하고 질환 진행을 촉진하는지 검토한 리뷰.",
        "question": "대사적·후성유전적 재프로그래밍에 의한 선천면역 기억이 관절 염증의 만성화와 관련 전신 합병증에 어떻게 기여하는가?",
        "key_result": "염증성 사이토카인, DAMP, 대사 신호가 면역·비면역 세포 모두에서 long-lasting 염증 프로그램을 유도하며, trained immunity가 관절 염증 만성화의 기전적 연결고리로 기능함.",
        "why_for_us": "자가면역(RA) 병리기전 관심사와 직결; epigenetic reprogramming과 면역 기억 교차점이 epigenomics/autoimmune 연구 방향과 일치.",
        "limitations": "리뷰 논문으로 새로운 실험 데이터는 없음. 관절 질환 특이성과 trained immunity 일반 개념 간 경계가 불명확할 수 있음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A telomere-to-telomere map of somatic mutation burden and functional impact in a cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42880233/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42880233/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.033",
        "journal": "Cell",
        "year": "2026",
        "author": "Sohn MH",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "공여자 특이적 근-T2T 이배체 어셈블리 생성 후 흑색종 단·장 리드 심층 시퀀싱 수행",
          "체세포 변이의 게놈 분포 분석(위성 반복서열, 센트로미어, 텔로미어 포함)",
          "단일 분자 텔로미어 분석으로 종양 진화 중 텔로미어 침식-텔로머라제 연장 주기 재구성",
          "반수체형 분해 크로마틴 지도로 조절 요소의 체세포 후성유전 돌연변이(epimutation) 확인"
        ],
        "concepts": [
          "chromatin-accessibility",
          "atac-seq",
          "cancer-evolution-single-cell"
        ],
        "tldr": "근-텔로미어-텔로미어(near-T2T) 이배체 어셈블리와 심층 시퀀싱을 결합해 흑색종의 체세포 변이 16%가 GRCh38에 없는 영역에 존재함을 밝히고, 센트로미어·텔로미어 영역의 후성유전적 리모델링이 발암에 특이적임을 보임.",
        "question": "기존 참조 게놈 기반 분석으로 놓치는 체세포 변이 영역은 무엇이며, 반복서열·센트로미어·텔로미어 영역의 변이가 암 진화에서 어떤 역할을 하는가?",
        "key_result": "체세포 변이의 16%가 GRCh38 부재 영역에 존재; 위성 반복서열은 UV 관련 돌연변이 핫스팟; 센트로미어 키네토코어 결합 도메인은 비암 조직에서도 염색체 팔 이수성 절단점 및 변이 집중 부위이나, 후성유전적 리모델링은 암에 특이적.",
        "why_for_us": "T2T 참조 패널 및 반복 서열 영역의 변이 분석은 랩의 ref_panels_using_T2T 및 repeats_using_T2T 관심사와 직결되며, 후성유전 epimutation과 조절 요소 분석은 epigenomics/chromatin-accessibility 방법론과 연관됨.",
        "limitations": "단일 공여자-암 쌍 분석으로 일반화 어려움; 흑색종에 특화되어 다른 암종 적용성 미지수.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Clonal heterogeneity in human pancreatic ductal adenocarcinoma and its impact on tumor progression.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42869988/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42869988/",
        "doi": "https://doi.org/10.1038/s41588-026-02779-5",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Kalfakakou D",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "62개 원발 PDAC 종양에서 단일세포 RNA-seq (443,451개 세포) 수행",
          "11개 종양에서 공간전사체 (53,236 spots) 및 다중 면역형광 매칭",
          "화학요법 전후 6개 종양의 짝지어진 샘플 포함 분석",
          "계통발생 통합으로 8q24(MYC) 증폭과 classical-to-basal 전환 연관성 확인",
          "마우스·인간 일차 모델에서 MYC 녹다운 기능 실험 수행"
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "cell-cell-communication",
          "cancer-immune-escape-hla"
        ],
        "tldr": "62개 PDAC 원발 종양의 단일세포 RNA-seq + 공간전사체로 클론 이질성·전사 가소성·종양미세환경 상호작용을 고해상도로 규명하고, MYC 증폭이 classical→basal 전환과 면역 억제를 유발함을 밝힘.",
        "question": "PDAC 내 유전적으로 구분되는 클론들이 종양 진행, 표현형 전환, 면역 회피에 어떻게 기여하는가?",
        "key_result": "종양 내 다수의 유전적으로 구분된 클론 공존 확인; 리간드/수용체 증폭·결실이 클론 특이적 세포-세포 상호작용을 조절; MYC 증폭이 classical→basal 전환 및 면역 프로그램 억제와 반복 연관; MYC 녹다운 시 classical 전사 프로그램 및 면역 반응 경로 복원; EMT 활성화 분산 클론이 림프절 전이와 상관.",
        "why_for_us": "단일세포 + 공간전사체 + 클론 진화 통합 분석 파이프라인이 랩의 cancer single-cell 멀티오믹스 관심사와 부합; 세포-세포 커뮤니케이션 및 TME 분석 방법론 참고 가능.",
        "limitations": "원발 종양 중심 코호트로 전이 부위 직접 샘플은 제한적; 화학요법 짝 샘플 수(n=6)가 적음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Intratumoral Bacillus cereus orchestrates stem-like lymphoid niches to potentiate immunotherapy response in hepatocellular carcinoma.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42607676/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42607676/",
        "doi": "https://doi.org/10.1016/j.ccell.2026.07.016",
        "journal": "Cancer cell",
        "year": "2026",
        "author": "Hu C",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "HCC 환자 종양 조직에 공간 멀티오믹스(spatial multi-omics) 분석 적용",
          "기존 TLS와 구별되는 stem-like lymphoid niches(SLN) 구조 동정",
          "SLN과 PD-1/PD-L1 차단 치료 반응 간의 상관관계 분석",
          "CD70+ 세포를 포함한 SLN의 특수 니치 구성 특성 규명",
          "종양 내 Bacillus cereus의 역할 탐색"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "cell-cell-communication"
        ],
        "tldr": "간세포암(HCC)에서 공간 멀티오믹스로 'stem-like lymphoid niches(SLN)'라는 새로운 면역 니치를 발견하고, 이것이 PD-1/PD-L1 차단 치료 반응과 강하게 연관됨을 규명.",
        "question": "HCC에서 기존 TLS(삼차 림프구조)의 기능적 이질성이 면역치료 반응 예측을 어렵게 하는데, 실제로 치료 효능을 결정하는 면역 니치는 무엇인가?",
        "key_result": "SLN은 기존 TLS와 달리 CD70+ 특수 니치를 특징으로 하며, PD-1/PD-L1 차단 치료에 더 강한 반응과 상관관계를 보임. 종양 내 Bacillus cereus가 SLN 형성을 조율하는 것으로 확인.",
        "why_for_us": "암 면역치료 반응의 공간 멀티오믹스 기반 예측, 종양 미세환경(TME) 내 면역 니치 분석은 랩의 cancer immunology(T cell exhaustion·TME·면역치료) 관심사와 직결됨.",
        "limitations": "초록에 샘플 수, 구체적 통계 수치, 검증 코호트 정보가 명시되지 않음. SLN의 인과적 역할 및 Bacillus cereus의 기전이 초록 수준에서 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatiotemporal AI-based modeling of gene regulation and variant effects in the developing human brain using Seal.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42881222/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42881222/",
        "doi": "https://doi.org/10.1038/s41593-026-02470-2",
        "journal": "Nature neuroscience",
        "year": "2026",
        "author": "Hao Y",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "26개 뇌 영역·30개 세포 유형·7개 발달 단계를 아우르는 전이학습 기반 게놈 AI 모델 Seal 개발",
          "Seal을 6개 신경정신질환 GWAS에 적용해 공유 및 질환별 특이적 조절 구조 비교",
          "Simons Simplex Collection ASD 코호트 전장유전체 데이터에서 de novo 조절 변이 부담 분석",
          "변이를 전사 조절인자와 연결하는 시공간적 기전 해석 제공"
        ],
        "concepts": [
          "brain-eqtl-grn",
          "caqtl",
          "cis-regulatory-element-mapping",
          "de-novo-variants",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "brain-cell-atlas",
          "colocalization",
          "atac-seq",
          "chromatin-accessibility",
          "cell-type-annotation"
        ],
        "tldr": "개발 중인 인간 뇌의 26개 영역·30개 세포 유형·7개 발달 단계에 걸쳐 유전 변이의 유전자 발현 및 조절 효과를 시공간 해상도로 예측하는 해석 가능 AI 전이학습 프레임워크 Seal을 개발.",
        "question": "유전 변이가 발달 중 인간 뇌의 유전자 조절에 미치는 영향을 시공간적으로 어떻게 해석할 수 있는가?",
        "key_result": "ASD 코호트에서 태아 흥분성 뉴런(transient fetal excitatory neurons)에서 de novo 조절 변이의 유의한 부담 확인; 6개 신경정신 질환 간 조절 구조의 공유·차별 패턴 식별; 세포 유형·발달 단계 특이적 변이 효과 해석 가능.",
        "why_for_us": "GWAS-기능유전체 통합, eQTL/caQTL, fine-mapping, 신경발달 단일세포 에피게놈 분석, ASD·SCZ 등 신경정신질환 연구 관심과 정확히 부합. de novo 변이·조절 요소 매핑·세포 유형 특이적 효과 분석 방법론으로 직접 활용 가능.",
        "limitations": "AI 예측 기반이므로 예측 변이 효과의 실험적 검증 필요; 데이터가 제한적인 태아 발달 단계에서 전이학습 일반화 한계 가능성.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A microexon regulatory code reveals autism-linked genetic variation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42875502/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42875502/",
        "doi": "https://doi.org/10.1038/s41586-026-11119-w",
        "journal": "Nature",
        "year": "2026",
        "author": "Parada GE",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "광범위한 트랜스크립톰 프로파일링을 통해 수백 개의 새로운 마이크로엑손을 발굴하고, 신경 아형 특이적 스플라이싱 패턴 및 NMD(nonsense-mediated mRNA decay) 활성화 마이크로엑손을 정의",
          "머신러닝 모델로 신경 마이크로엑손 스플라이싱을 예측하는 시퀀스 코드를 구축하고 핵심 조절 요소를 규명",
          "이 코드를 활용해 자폐증 환자 게놈에서 마이크로엑손 스플라이싱을 교란할 것으로 예측되는 희귀 변이를 발굴하고, 자폐 상태와의 연관성 분석 수행"
        ],
        "concepts": [
          "brain-isoform-diversity",
          "allele-specific-expression",
          "de-novo-variants",
          "brain-eqtl-grn"
        ],
        "tldr": "뇌 특이적 마이크로엑손의 전체 목록을 확장하고, 머신러닝으로 신경 마이크로엑손 스플라이싱 조절 코드를 해독한 뒤, 자폐증 환자에서 마이크로엑손 스플라이싱을 변화시킬 것으로 예측되는 희귀 유전 변이를 체계적으로 식별했다.",
        "question": "자폐증 뇌에서 마이크로엑손 스플라이싱이 광범위하게 교란된다고 알려져 있는데, 이를 유발하는 유전 변이와 조절 코드는 무엇인가?",
        "key_result": "희귀 변이가 마이크로엑손 스플라이싱에 가장 강한 영향을 미치는 것으로 추정되었으며, 이 변이들은 주로 특발성(idiopathic) 자폐 개인에서 검출되고 시냅스 유전자 및 기존에 자폐와 연관되지 않은 유전자에 집중되었다.",
        "why_for_us": "ASD 유전 변이 → sQTL(스플라이싱 QTL) 분석과 직결되며, 희귀 변이의 기능 해석, 뇌 특이적 RNA 스플라이싱 조절, fine-mapping과의 연계 측면에서 랩의 neuro/ASD 프로젝트 및 sQTL 방법론에 높은 참고 가치가 있다.",
        "limitations": "예측된 변이 영향은 ML 모델 기반 추정이며 대규모 실험적 검증은 제한적; 트랜스크립톰 프로파일링의 조직·세포 유형 커버리지 한계 가능성",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multi-omic profiling of 85 iPSC lines from familial dementia reveals cellular diversity and regulators of organoid development.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42874591/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42874591/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.09.022",
        "journal": "Neuron",
        "year": "2026",
        "author": "Qi L",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "MAPT 변이 및 동질 유전체 대조군 85개 iPSC 라인에 대해 WGS, MAPT 좌위 장거리 시퀀싱, bulk/scRNA-seq, DNA 메틸레이션 어레이를 수행했다.",
          "단일세포 분석으로 4가지 재현성 있는 iPSC 상태와 이를 분리할 수 있는 표면 마커 후보를 확인했다.",
          "WGS로 의도치 않은 게놈 편집 이벤트 및 재발성 20q11.21 중복을 발견하고, 이것이 ID1 발현 증가 및 피질 오가노이드 패터닝 장애와 연관됨을 보였다.",
          "전사체 분석으로 오가노이드 품질과 연관된 경로, 클론 선택 및 편집과 연관된 변화를 규명했다."
        ],
        "concepts": [
          "dna-methylation",
          "batch-integration",
          "cell-type-annotation",
          "ambient-rna-and-doublets",
          "brain-isoform-diversity",
          "brain-cell-atlas"
        ],
        "tldr": "MAPT 변이를 가진 85개 iPSC 라인을 WGS·장거리 시퀀싱·scRNA-seq·DNA 메틸레이션 등 멀티오믹스로 체계적으로 분석해, iPSC의 세포 상태 다양성과 오가노이드 발달 조절인자를 규명했다.",
        "question": "가족성 치매 관련 MAPT 변이 iPSC 라인들 사이의 분자적 이질성이 어느 정도이며, 질환 생물학 시그널을 세포 상태·편집 아티팩트 등 기술적 변이로부터 어떻게 분리할 수 있는가?",
        "key_result": "20q11.21 중복이 ID1 발현 증가 및 오가노이드 피질 패터닝 손상과 연관되었으며, 4개의 재현성 있는 iPSC 상태가 단일세포 수준에서 확인되었다. 비변환 라인을 동질 대조군으로 사용할 필요성이 강조되었다.",
        "why_for_us": "멀티오믹스 통합(scRNA-seq, WGS, DNA 메틸레이션), 단일세포 분석, 신경 질환(familial dementia/AD 관련 MAPT) 도메인이 모두 랩의 핵심 관심사와 직결된다. iPSC 세포 상태 이질성 분석은 scRNA-seq QC·배치보정·세포 유형 어노테이션 방법론 측면에서도 참고 가치가 높다.",
        "limitations": "iPSC 라인이 특정 MAPT 변이에 한정되어 있어 다른 치매 유전자 변이로의 일반화에 제한이 있을 수 있다. 기능적 검증(오가노이드 표현형)은 일부 라인에만 수행된 것으로 보인다.",
        "reuse": "85개 iPSC 라인의 WGS·scRNA-seq·DNA 메틸레이션 데이터가 공개될 경우 MAPT 변이 연구 및 iPSC QC 벤치마킹에 활용 가능. 초록에 데이터 접근 방법 명시 없음.",
        "next_step": ""
      },
      {
        "title": "Genome-wide analysis of common structural variants in Alzheimer's disease identifies a risk-associated regulatory CCG repeat in FAM193B.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42864446/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42864446/",
        "doi": "https://doi.org/10.1038/s41593-026-02481-z",
        "journal": "Nature neuroscience",
        "year": "2026",
        "author": "Cao H",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "장거리 시퀀싱(n=11)과 단거리 시퀀싱(n=3,190) 중국인 코호트 데이터로 AD 관련 SV 게놈 전체 분석 수행",
          "공통 SV가 SNP와 독립적으로 AD 유전율에 기여함을 통계적으로 제시",
          "FAM193B 프로모터의 CCG 반복 확장과 AD 위험 간 게놈 전체 유의 연관(OR=2.20 per 10-repeat, P=5.5×10⁻⁸ 수준) 확인"
        ],
        "concepts": [
          "credible-set",
          "cross-ancestry-transferability",
          "colocalization",
          "cis-regulatory-element-mapping"
        ],
        "tldr": "장거리·단거리 시퀀싱을 결합해 알츠하이머병(AD)에서 구조변이(SV) 기여도를 게놈 전체 수준으로 분석하고, FAM193B 프로모터의 CCG 반복 확장이 AD 위험과 유의하게 연관됨을 발견.",
        "question": "일반 SNP 분석으로 설명되지 않는 AD 유전 위험 중 구조변이(특히 반복 확장)가 얼마나 기여하는가?",
        "key_result": "공통 SV가 SNP 독립적으로 AD 유전율에 기여하며, FAM193B 프로모터 CCG 반복 확장이 AD 위험 증가와 강하게 연관(OR=2.20 per 10-repeat 증가).",
        "why_for_us": "랩의 GWAS/fine-mapping·AD 관심 및 구조변이·반복 서열 분석(T2T 참조패널 관심사)과 직접 연관. SV가 heritability에 기여하는 실증 사례로 활용 가능.",
        "limitations": "중국인 집단에 국한된 분석으로 다른 조상 집단으로의 이전 가능성 불명확. 장거리 시퀀싱 샘플 수(n=11)가 매우 적음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Cellular scaling laws in the mammalian brain.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42880229/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42880229/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.044",
        "journal": "Cell",
        "year": "2026",
        "author": "Chen F",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "기존 전뇌 단세포 아틀라스 데이터를 재분석하여 영역별 세포 유형 수 vs. 뉴런 수 관계 도식화",
          "피질·소뇌(모듈 복제 방식 스케일링) vs. 시상하부·뇌간(세포 유형 다양화 방식 스케일링)의 이원 구조 이론 수립",
          "AI 모델 스케일링 법칙과의 유비 분석"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "cell-type-annotation"
        ],
        "tldr": "전뇌 세포 아틀라스 데이터를 바탕으로 포유류 뇌의 세포 다양성 분포를 '학습 서브시스템(피질·선조체·소뇌)'과 '조향 서브시스템(시상하부·담창구·뇌간)'으로 구분하는 스케일링 법칙 이론 프레임워크 제안.",
        "question": "뇌 영역별 신경세포 수와 세포 유형 다양성의 불균형을 어떻게 진화·기능적으로 설명할 수 있는가?",
        "key_result": "뇌세포 유형 다양성의 최고점은 피질·소뇌가 아닌 시상하부·뇌간 등 심부 피질하 구조; 학습/조향 서브시스템 이분법이 진화적 분기와 뇌 질환 병인 설명에 유용.",
        "why_for_us": "brain-cell-atlas, brain-cell-type-vocabulary 등 단세포 뇌 아틀라스 관련 개념 페이지와 연결되며, 신경정신질환(ASD, SCZ 등) 세포 유형 특이성 분석의 해석 틀로 활용 가능.",
        "limitations": "이론적 리뷰로 실험적 검증 데이터 제한적; 특정 질환과의 직접 연결은 추론 수준.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Extracellular vesicle α-synuclein topology reveals disease-associated conformers in brain and blood.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42872588/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42872588/",
        "doi": "https://doi.org/10.1093/brain/awag356",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Dutta S",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "PD, DLB, MSA, 정상 대조군의 사후 뇌 조직에서 EV를 분리하고 단백체학(정량 질량분석), 전기화학발광, dSTORM 나노이미징으로 αSyn의 에피토프 노출 패턴과 세포 기원(L1CAM+ 뉴런, 글리아)을 분석함.",
          "혈청에서도 L1CAM+ EV를 분리하여 뇌 소견의 혈액 내 재현 가능성을 검증함."
        ],
        "concepts": [
          "alpha-synuclein-proteostasis",
          "affinity-proteomics"
        ],
        "tldr": "파킨슨병(PD), 루이체 치매(DLB), 다계통 위축증(MSA) 뇌 사후 조직 및 혈액에서 분리한 세포외소포(EV)의 α-시누클레인(αSyn) 에피토프 접근성과 위상(topology)이 질환 유형을 구별하는 분자적 지표임을 제시한다.",
        "question": "EV에 결합된 αSyn의 단순 총량이 아닌 구조적 형태(conformer)와 위상 정보가 시누클레인병증 아형을 감별하는 바이오마커가 될 수 있는가?",
        "key_result": "PD·DLB에서는 CD81 보정 총 αSyn 및 응집형 αSyn 비율이 L1CAM+ EV에서 증가; MSA에서는 총 EV-αSyn 증가 없이 잔기 34-45를 인식하는 N-말단 형태의 αSyn이 L1CAM+ EV 표면에 특이적으로 농축됨. 이 구조적 차이는 혈청 EV에서도 재현되어 혈액 기반 질환 층화에 활용 가능함을 시사.",
        "why_for_us": "프로테오믹스(EV 단백체 정량) 및 단일 소포 이미징 기법이 활용된 신경계 바이오마커 연구로, 랩의 신경질환(PD) 도메인 및 프로테오믹스 관심사와 직접 연결됨. αSyn 구조 기반 층화 개념은 멀티오믹스 통합 관점에서도 참고 가능.",
        "limitations": "사후 뇌 조직 기반이므로 ante-mortem 진행 경과 추적 불가; 혈청 코호트 규모가 초록에 명시되지 않아 검증력 불분명.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Embracing macrophage complexity for research and translation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42887498/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42887498/",
        "doi": "https://doi.org/10.1016/j.immuni.2026.09.015",
        "journal": "Immunity",
        "year": "2026",
        "author": "Ginhoux F",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "대식세포 동일성이 발달 기원·조직 니치·후성유전 이력·환경 신호의 통합에서 나온다는 관점을 제시",
          "단일세포 게놈·공간 프로파일링·후성유전체·in vivo 교란 실험·계산 모델링의 최신 성과를 종합",
          "대식세포 상태를 모듈식 유전자 프로그램의 조합으로 기술하는 프레임워크를 제안"
        ],
        "concepts": [
          "cell-type-annotation",
          "cell-cell-communication",
          "atac-seq",
          "chip-seq",
          "chromatin-accessibility",
          "differential-abundance"
        ],
        "tldr": "단일세포 게놈·공간·후성유전체 기술 발전을 바탕으로, 대식세포의 상태를 고정된 서브셋이 아닌 '모듈식 유전자 프로그램의 가중 조합'으로 이해해야 한다는 개념적 리뷰.",
        "question": "대식세포의 기능적 다양성을 어떻게 정의하고 치료 표적으로 활용할 수 있는가?",
        "key_result": "대식세포 상태는 이산적 라벨이 아닌 프로그램 활성의 연속적 조합으로 표현되며, 치료 개입은 질환 관련 상태 정의→ 표면 접근점 식별→ 공간·시간적 정밀도로 프로그램 재배선을 순서로 설계해야 한다고 주장.",
        "why_for_us": "단일세포 전사체·후성유전체 통합, 세포 상태 어노테이션, 세포-세포 커뮤니케이션 등 랩의 핵심 방법론과 직접 연결되며, 면역·신장·자가면역 도메인의 대식세포 분석 시 개념적 참고자료로 유용.",
        "limitations": "리뷰 논문으로 실험적 신규 데이터 없음; 모듈식 프레임워크의 구체적 계산 구현 방법은 제시되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multidimensional view of immunotherapy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42868990/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42868990/",
        "doi": "https://doi.org/10.1016/j.immuni.2026.09.016",
        "journal": "Immunity",
        "year": "2026",
        "author": "Yu J",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "면역관문억제제 이후 면역치료 혁신 동향을 여러 분야 연구자 관점에서 종합 정리",
          "암, 자가면역, 기타 질환에서의 면역치료 적용 사례 논의"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "car-t-in-autoimmunity",
          "car-t-solid-tumors",
          "b-cell-depletion-therapy"
        ],
        "tldr": "면역관문억제제(ICB) 도입 이후 암·자가면역 등 다양한 맥락에서 면역치료 전략이 어떻게 재구상되고 있는지 다학제적 관점에서 조망한 리뷰.",
        "question": "암과 자가면역을 포함한 다양한 질환 맥락에서 면역치료를 어떻게 재설계할 수 있는가?",
        "key_result": "면역치료 분야가 ICB를 넘어 다양한 질환 맥락으로 급속히 확장 중이며, 새로운 치료 전략들이 활발히 개발되고 있음.",
        "why_for_us": "암 면역(T세포 탈진·TME), 자가면역(RA·루푸스·CAR-T) 관련 랩 관심사와 직접 연결되는 리뷰 자료로 활용 가능.",
        "limitations": "특정 연구 데이터가 아닌 다학제적 논의 형식으로, 개별 전략의 근거 수준 평가가 어려울 수 있음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Multi-omics atlas of chronic exercise.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42880284/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42880284/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.044",
        "journal": "Cell",
        "year": "2026",
        "author": "Maier G",
        "rating": 3,
        "emoji": "📄",
        "domain": "기타",
        "what_they_did": [
          "마우스 8주 자발 휠 러닝 후 22개 조직·혈장 수집(활동기·비활동기 각각)",
          "Bulk RNA-seq, 대사체학, 단백질체학, 단핵 RNA-seq 및 단핵 메틸화 시퀀싱 수행",
          "세포유형별 메틸화-전사체 연계 분석으로 근섬유형 전환 추적",
          "머신러닝으로 포유류 종간 보존 운동 시그니처 동정"
        ],
        "concepts": [
          "dna-methylation",
          "bisulfite-sequencing",
          "differential-methylation",
          "co-expression-network-analysis"
        ],
        "tldr": "마우스 8주 자발 운동 모델에서 22개 조직·혈장을 대상으로 bulk RNA-seq, 대사체, 단백질체, 단핵 RNA·메틸화 시퀀싱을 통합해 운동의 전신 분자 지도를 작성한 멀티오믹스 아틀라스.",
        "question": "만성 운동이 조직·성별·일주기 위상에 따라 어떤 분자 경로를 통해 건강 효과를 매개하는가?",
        "key_result": "가장 큰 전사체 변화는 골격근에서 관찰; 시상하부·신장·폐를 제외한 대부분 조직은 활동기에 더 큰 변화; 여성은 더 광범위한 전사 반응과 뚜렷한 하향조절 패턴; 단핵 메틸화-전사체 통합으로 근섬유형 전환 특이적 세포 유형 규명; 근육에서 부분 메틸화 도메인의 성별 편향 후성유전 반응 확인.",
        "why_for_us": "멀티오믹스 통합(RNA-seq+proteomics+metabolomics+snRNA+snMethyl) 방법론과 세포유형별 후성유전 분석 파이프라인 설계에 참고 가능. 신장·노화 조직 데이터 포함.",
        "limitations": "마우스 모델로 인간으로의 직접 외삽 제한; 자발 운동으로 운동량 개체 간 편차 존재; 조직 수집 시점 제한으로 동역학적 변화 추적 한계.",
        "reuse": "초록에 명시 없음.",
        "next_step": "초록에 명시 없음."
      }
    ]
  },
  {
    "date": "2026-10-11",
    "count": 21,
    "papers": [
      {
        "title": "Mapping transcriptional responses to cellular perturbations with RNA fingerprinting.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42854686/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42854686/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.017",
        "journal": "Cell",
        "year": "2026",
        "author": "Grabski IN",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "단일세포 교란 실험 데이터에서 'fingerprint' 표현을 학습하고, 새 실험의 쿼리 세포를 후보 교란에 확률적으로 배정하는 RNA fingerprinting 프레임워크 개발",
          "Ground-truth 데이터셋으로 단일세포 해상도 배정 정확도, 게놈 규모 스크린 확장성, 복합 교란 분해 능력 벤치마크",
          "리보솜 스트레스 하 p53의 맥락 특이적 조절자 규명, 용량 의존 약물 작용 기전 특성화, 2차 인플루엔자 감염 시 사이토카인 구동 B세포 이질성 분석에 적용"
        ],
        "concepts": [
          "cis-regulatory-element-mapping",
          "co-expression-network-analysis",
          "cell-type-annotation",
          "allele-specific-expression"
        ],
        "tldr": "단일세포 수준에서 유전·화학적 교란(perturbation)에 대한 전사 반응을 레퍼런스 딕셔너리에 매핑하는 'RNA fingerprinting' 통계 프레임워크 개발",
        "question": "단일세포 데이터에서 관찰된 세포 상태를 어떤 교란(perturbation)이 유발했는지 확률적으로 추론할 수 있는가?",
        "key_result": "RNA fingerprinting은 단일세포 해상도에서 정확한 교란 배정을 달성하며, 게놈 전체 스크린으로 확장 가능하고 복합 교란도 분해 가능함; p53 조절자, 약물 기전, in vivo B세포 이질성 분석에서 생물학적 유용성 입증",
        "why_for_us": "단일세포 교란 데이터 해석, 특히 유전자 조절 네트워크 추론 및 세포 상태-교란 인과관계 규명에 직접 활용 가능한 방법론; sc-eQTL 또는 CRISPR 스크린 데이터 분석에 응용 가능",
        "limitations": "레퍼런스 딕셔너리의 품질과 커버리지에 크게 의존; 새로운 교란 유형이 레퍼런스에 없으면 배정 불가",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Dynamics of human cardiogenesis and its disruption in trisomy 21.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42844467/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42844467/",
        "doi": "https://doi.org/10.1038/s41586-026-11125-y",
        "journal": "Nature",
        "year": "2026",
        "author": "Cranley J",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "단일세포 + 공간 멀티오믹스를 결합해 발달 심장에서 21개 조직 니체를 정의",
          "컨텍스트 인식 니체 분류 도구 TissueTypist를 개발",
          "고해상도 공간 프로파일링으로 동방결절(sinoatrial node) 세포 아형 3종을 선형 축을 따라 분해",
          "심방·심실 심근세포의 성숙 궤적 및 지질-대사 전환 규명",
          "21번 삼염색체 심장과 정배수체 심장 비교 및 iPSC 유래 심근세포 검증"
        ],
        "concepts": [
          "cell-type-annotation",
          "cell-cell-communication",
          "batch-integration",
          "cell-clustering",
          "differential-abundance"
        ],
        "tldr": "단일세포·공간 멀티오믹스로 발달 중인 인간 심장의 21개 조직 니체를 정의하고, 21번 삼염색체 심장에서 compact 심근세포 결핍과 세포자멸 증가를 확인했다.",
        "question": "발달 중인 인간 심장의 세포 구성 및 공간적 조직은 어떻게 되어 있으며, 21번 삼염색체(다운증후군)에서는 어떻게 교란되는가?",
        "key_result": "21번 삼염색체 심장은 compact 심근세포가 결핍되고 세포자멸이 증가하며, iPSC 동질유전체 쌍에서 이를 재현 확인함.",
        "why_for_us": "단일세포 + 공간 멀티오믹스 통합 파이프라인(TissueTypist), 조직 니체 분류, 세포유형 궤적 분석 등의 방법론이 우리 랩의 멀티오믹스 통합 및 single-cell 분석 방법론에 직접 참고 가능.",
        "limitations": "심장 발달의 특정 시기(주로 1분기)에 초점이 맞춰져 있어 후기 발달 단계 정보가 제한적임.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Epigenetic aging and transposon dysregulation reflect size-related lifespan compression in dogs.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42848887/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42848887/",
        "doi": "https://doi.org/10.1126/science.aeb2986",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Mariner BL",
        "rating": 3,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "894마리 개에서 1640개 혈액 메틸롬을 수집하여 후성유전학적 시계(epigenetic clock) 구축",
          "인간 연령 연관 유전자의 오솔로그에서 개와 인간 간 프로모터 메틸화 변화의 보존성 분석",
          "체형(대형 vs 소형) 및 성별에 따른 메틸화 차이 지도화",
          "전이인자(TE) 부위 메틸화와 수명·체형 연관성 분석"
        ],
        "concepts": [
          "epigenetic-clock",
          "dna-methylation",
          "aging-genetics",
          "bisulfite-sequencing"
        ],
        "tldr": "개 1640개 메틸롬을 이용해 후성유전학적 시계를 개발하고, 체형과 성별에 따른 수명 차이가 전이인자(TE) 메틸화 및 X염색체 메틸화 변화와 연결됨을 보였다.",
        "question": "개에서 체형·성별에 따른 수명 차이가 분자 수준의 노화 속도 차이로 설명될 수 있는가?",
        "key_result": "대형·수컷 개(수명 짧음)에서 후성유전학적 노화 가속이 관찰됨. 성별 의존적 메틸화 변화는 X염색체에 집중, 체형 연관 메틸화 변화는 전이인자 부위에 두드러짐. 면역 경로 리모델링이 인간과 보존됨.",
        "why_for_us": "epigenetic clock, 전이인자 메틸화, aging-genetics 교차점으로, 랩의 DNA 메틸화·노화·후성유전체 관심에 직접 연결됨.",
        "limitations": "혈액 메틸롬만 사용하여 조직 특이적 효과 확인 불가; 인과관계(TE 메틸화 → 수명 단축) 미검증.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Shared patterns of human milk composition link mammary gland function to infant growth.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42848910/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42848910/",
        "doi": "https://doi.org/10.1126/science.aee7240",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Jauhal A",
        "rating": 3,
        "emoji": "⚗️",
        "domain": "대사체",
        "what_they_did": [
          "세 코호트 1,543개 샘플에서 HM 메타볼로믹스, 프로테오믹스, 미량·다량영양소, HMO 동시 측정",
          "궤적 모델링 및 멀티오믹 통합으로 HM 조성의 공유 축 도출",
          "Human Protein Atlas 기반 프로테오믹스 + 머신러닝으로 7개 유선 도메인 바이오마커 선정"
        ],
        "concepts": [],
        "tldr": "인간 모유(HM)를 멀티오믹스(메타볼로믹스·프로테오믹스·영양소·올리고당)로 분석하여 유선 기능 상태와 영아 성장을 연결하는 공유 조성 축을 발견하고, ML 기반으로 7개 바이오마커를 도출했다.",
        "question": "모유의 멀티오믹스 조성이 유선 기능 상태를 어떻게 반영하며, 이것이 영아 성장과 어떻게 연결되는가?",
        "key_result": "모성 보충제가 초기 성장 저하로부터의 회복을 개선했고, 모유 합성·장벽 무결성·면역/수복 활성을 반영하는 7개 단백질 바이오마커가 확인됐으며, valerylcarnitine 상승 및 pantothenic acid 감소가 유선 기능 상태와 영아 성장을 연결하는 대사 신호로 부상했다.",
        "why_for_us": "대규모 멀티오믹스 통합(메타볼로믹스+프로테오믹스) 파이프라인 및 머신러닝 바이오마커 선정 방법론이 랩의 멀티오믹스 통합 연구에 방법론적 참고가 될 수 있다.",
        "limitations": "모유라는 특수한 생물학적 매트릭스에 한정되어 있어 다른 조직/질환 컨텍스트로의 일반화가 제한적일 수 있다.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Prehistoric global migration of vanishing gut microbes with humans.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42844483/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42844483/",
        "doi": "https://doi.org/10.1038/s41586-026-11106-1",
        "journal": "Nature",
        "year": "2026",
        "author": "Carter MM",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "선사시대 인류 집단의 이동 경로와 현대 인류 집단의 장내 미생물 데이터를 통합 분석",
          "생활습관(산업화 vs 비산업화)에 따른 미생물 다양성 변화 추적",
          "소실 위기에 처한 장내 미생물 계통 동정"
        ],
        "concepts": [
          "alpha-diversity",
          "beta-diversity",
          "amplicon-vs-shotgun"
        ],
        "tldr": "고대 인류 이동과 함께 전파된 장내 미생물의 역사적 분포와 현대 생활습관에 의한 소실 패턴을 분석한 연구.",
        "question": "인류의 선사시대 이동 경로와 장내 미생물 군집의 진화적 공이동(co-migration) 패턴은 어떻게 연결되어 있는가?",
        "key_result": "초록에 세부 수치 명시 없음. 장내 미생물의 전 지구적 선사시대 이동 패턴 및 현대 생활습관에 의한 소실 경향 확인.",
        "why_for_us": "메타게노믹스·마이크로바이옴 연구 방법론 및 다양성 분석에 관심 있는 랩에서 인류 집단유전학과 마이크로바이옴 공진화 연구의 배경 지식으로 활용 가능.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Next-generation immune cell engagers for B cell depletion in autoimmune diseases.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42844361/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42844361/",
        "doi": "https://doi.org/10.1038/s41573-026-01534-z",
        "journal": "Nature reviews. Drug discovery",
        "year": "2026",
        "author": "Fu Y",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "CD19·BCMA 등 B세포/형질세포 계열 항원을 표적하는 다양한 ICE 포맷(BiTE, 트리특이적 등) 설계 원리 정리",
          "혈액암에서의 ICE 임상 경험(내성, 독성, CRS)을 자가면역 적용 시 시사점과 연계",
          "CD19·BCMA 지향 T세포 인게이저의 SLE·SSc 등 전신 자가면역질환 초기 임상 결과 검토",
          "CD8 편향 T세포 참여, 공동자극 다중특이적 포맷, NK/γδT세포 동원 등 신흥 전략 논의"
        ],
        "concepts": [
          "b-cell-depletion-therapy",
          "b-cell-tolerance-autoreactivity",
          "car-t-in-autoimmunity",
          "extrafollicular-b-cell-response",
          "cytokine-signaling-networks"
        ],
        "tldr": "자가면역질환에서 병원성 B세포를 제거하기 위한 차세대 면역세포 인게이저(ICE) 기술을 리뷰. T세포·NK세포·γδT세포·골수세포 동원 전략, 타깃 선택, 독성 관리, 임상 초기 결과를 망라함.",
        "question": "CAR-T의 오프더쉘프 대안으로서 ICE가 자가면역질환의 B세포 고갈에 어떻게 적용될 수 있으며, 혈액암 경험에서 무엇을 배울 수 있는가?",
        "key_result": "CD19/BCMA 지향 T세포 인게이저는 여러 전신 자가면역질환에서 지속적인 임상 개선을 초기 보고로 확인; ICE는 CAR-T 대비 오프더쉘프 이점이 있으나 CRS·면역 이펙터 기능부전·불완전 표적세포 제거가 남은 과제.",
        "why_for_us": "autoimmune(RA·루푸스) B세포 고갈 치료 전략과 직결; 랩의 B_cell_in_RA 및 car-t-in-autoimmunity 연구 방향에 핵심 배경.",
        "limitations": "리뷰 논문; ICE의 자가면역 임상 데이터는 아직 소규모 초기 보고 수준; 자가면역 특이적 B세포 이질성 대응 전략은 미성숙.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatial omics resolves adrenergic and mesenchymal cell states in neuroblastoma.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42849441/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42849441/",
        "doi": "https://doi.org/10.1016/j.ccell.2026.09.008",
        "journal": "Cancer cell",
        "year": "2026",
        "author": "Patel AG",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "54개 신경모세포종 종양에 sc/snRNA-seq, bulk RNA-seq, 공간전사체학(spatial transcriptomics), 공간단백질체학(spatial proteomics) 수행",
          "기존 세포주 유래 ADRN/MES 시그니처의 환자 종양 적용 한계를 확인하고, 조기 계대 PDX로부터 새 시그니처 개발",
          "전사체·후성유전체·단백질체·초미세구조·기능 검증으로 MES 세포 동정 검증",
          "임상·유전·조직학적 특성에 걸친 종양 내외 세포 이질성 체계적 분석"
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "cell-type-annotation",
          "cell-clustering",
          "cell-cell-communication"
        ],
        "tldr": "신경모세포종 54개 종양에 scRNA-seq, 공간전사체학, 공간단백질체학을 적용해 ADRN/MES 세포 상태를 재정의하고, PDX 기반 새 시그니처로 환자 종양 내 MES 세포를 처음으로 신뢰성 있게 동정. MES 발현 높을수록 예후 불량.",
        "question": "신경모세포종 환자 종양에서 세포주 기반 ADRN/MES 시그니처가 실제로 작동하는가, 그리고 MES 세포가 실제 환자 종양에 존재하는가?",
        "key_result": "PDX 기반 시그니처로 환자 종양 내 MES 세포 첫 신뢰성 있는 동정 성공; MES 유전자 발현 高 → 무사건생존율·전체생존율 모두 불량; 종양 세포는 면역·기질 세포와 구분된 공간적 니치 점유.",
        "why_for_us": "scRNA-seq + 공간오믹스 + 멀티오믹스 통합(전사체·후성유전체·단백질체) + 암 세포 이질성 분석이 랩 관심 방법론과 직접 부합. cancer single-cell atlas 구축 방법론 참조 가능.",
        "limitations": "PDX 기반 시그니처가 모든 신경모세포종 아형을 포괄하는지 불명확; 공간오믹스 해상도 한계; 인과적 MES 전환 메커니즘은 추가 연구 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "LAG3 checkpoint function and its mechanism of action in therapeutic targeting.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42855599/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42855599/",
        "doi": "https://doi.org/10.1038/s41577-026-01359-2",
        "journal": "Nature reviews. Immunology",
        "year": "2026",
        "author": "Jiang Y",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "LAG3 하위 신호 전달 경로(tonic signaling, 유비퀴틴화 의존 스위치, TCR 근접 억제)를 종합 정리",
          "T세포 기능 저하(exhaustion)에서 LAG3의 역할 및 다른 억제 수용체와의 관계 분석",
          "현재 임상에서 사용 중이거나 개발 중인 LAG3 표적 치료제 및 바이오마커 전략 검토"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "cancer-immune-escape-hla"
        ],
        "tldr": "LAG3의 신호 전달 기전, T세포 기능 억제 메커니즘, 치료 항체의 작용 원리, 바이오마커 전략을 종합적으로 정리한 리뷰",
        "question": "LAG3는 어떤 분자 기전으로 T세포를 억제하며, LAG3 차단 항체는 어떻게 작동하는가?",
        "key_result": "LAG3는 tonic signaling, 리간드 유도 유비퀴틴화 의존 신호 전환, LAG3-TCR 근접 억제라는 세 가지 핵심 기전으로 T세포를 억제함; 이를 바탕으로 종양 면역 및 자가면역에서의 치료 적용 방향 제시",
        "why_for_us": "T세포 exhaustion 및 암 면역 탈출 메커니즘 연구, 특히 TME에서 면역치료 타깃으로서 LAG3의 역할 이해에 유용한 리뷰",
        "limitations": "리뷰 논문이므로 새로운 실험 데이터는 없음; LAG3 하위 신호의 많은 부분이 아직 미완전하게 규명됨",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A preinvasive regulatory T cell axis for lung cancer interception.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42844481/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42844481/",
        "doi": "https://doi.org/10.1038/s41586-026-11066-6",
        "journal": "Nature",
        "year": "2026",
        "author": "Gamble S",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "자가형광 기관지경·CT로 모니터링한 전침습 폐병변 환자의 다중오믹스 교차조직 면역 프로파일링 수행",
          "고등급 전악성 기도 병변에서 BATF 발현 eTreg 세포 축적 및 혈액 내 클론성 관련성 확인",
          "마우스 발암물질 유도 모델에서 PI3Kδ 억제를 통한 eTreg 축 차단 실험 수행",
          "CT 스크리닝으로 발견된 조기 NSCLC 환자에서 eTreg 회로와 빠른 진행의 연관성 분석"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "cancer-immune-escape-hla",
          "cell-cell-communication"
        ],
        "tldr": "폐암 전침습 단계에서 BATF+ 이펙터 조절 T세포(eTreg)가 혈액·기도·림프절에 걸쳐 클론성 네트워크를 형성하며, PI3Kδ 억제로 이 축을 차단하면 종양 발생을 억제할 수 있음.",
        "question": "비소세포폐암의 전침습(preinvasive) 단계에서 T세포 조절 네트워크는 어떻게 재편되며, 이를 치료적으로 차단할 수 있는가?",
        "key_result": "고등급 전악성 병변에서 BATF+ eTreg 세포 축적 확인; 순환 eTreg이 전침습 진행과 함께 단계적으로 증가; PI3Kδ 억제로 eTreg 풍부 미성숙 삼차 림프구 구조(iTLS) 형성 억제, 폐 종양 발생률 및 크기 감소.",
        "why_for_us": "암 면역학(T세포 소진·TME) 및 단일세포 다중오믹스 방법론에 관심 있는 랩에서 전침습 단계의 면역조절 기전과 theranostic 바이오마커 발굴 전략으로 참고 가능.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Intestinal epithelial GSK3β governs fumarate-dependent neutrophil reprogramming to promote colorectal cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42839060/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42839060/",
        "doi": "https://doi.org/10.1038/s43018-026-01253-9",
        "journal": "Nature cancer",
        "year": "2026",
        "author": "He XS",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "마우스 대장암 모델과 멀티오믹스 프로파일링(전사체·후성유전체·대사체)을 통해 GSK3β-fumarate-TIN 축 규명",
          "GSK3β의 핵 내 기능: 히스톤 H1FX 인산화 → 프로테아좀 분해 → 해당계 유전자의 크로마틴 접근성 증가",
          "Lactate에 의한 fumarate hydratase lactylation → 종양 내 fumarate 축적 → KDM2B 억제 → H3K36me2 상승 → TIN 면역억제 재프로그래밍",
          "GSK3β 억제제 tideglusib와 checkpoint blockade 병합 전임상 실험"
        ],
        "concepts": [
          "chromatin-accessibility",
          "ferroptosis",
          "cancer-immunity-cycle",
          "cancer-associated-fibroblasts"
        ],
        "tldr": "대장암에서 장 상피 GSK3β가 fumarate 축적을 통해 종양 침윤 호중구(TIN)를 면역억제성 T3 표현형으로 후성유전학적 재프로그래밍시키고, GSK3β 억제제(tideglusib)가 면역관문억제제 병합 효능을 높인다.",
        "question": "대장암 종양 미세환경에서 장 상피 GSK3β가 호중구 극성화를 어떻게 조절하며, 이를 치료적으로 차단할 수 있는가?",
        "key_result": "GSK3β 억제 시 T3 호중구 극성화 감소 및 면역관문억제제 병합 효과 증강(전임상 CRC 모델); T3 TIN은 FTH1·PD-L1 발현으로 페롭토시스 저항 및 면역 회피 부여",
        "why_for_us": "대장암 TME·면역치료 내성 연구와 연결되며, 대사-후성유전 축이 면역세포 상태 전환을 조절한다는 관점은 멀티오믹스 통합 분석 프레임에 활용 가능",
        "limitations": "전임상(마우스) 모델 위주; 인간 CRC에서 동일 축 검증 필요; fumarate 측정의 세포 특이적 해상도 한계",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Cancer competition for vitamin B2 creates metabolic checkpoint for T cell ferroptosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42838046/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42838046/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.020",
        "journal": "Cell",
        "year": "2026",
        "author": "Chen H",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "CareSLCs 플랫폼을 구축하여 T세포 항종양 기능에 필수적인 SLC 수송체 스크리닝 수행",
          "SLC52A3 의존적 VB2 흡수가 T세포 생존에 필수임을 유전자 넉아웃 모델로 검증",
          "VB2 결핍 시 미토콘드리아 호흡 장애 → 글루타티온 재생 억제 → 미토파지/유리철 축적 → 지질 과산화 → 페로토시스 경로 규명",
          "종양이 SLC52A2로 VB2를 선점해 T세포와 경쟁함을 동계 마우스 모델에서 확인",
          "임상 데이터에서 종양 SLC52A2 발현과 T세포 기능 저하·불량 생존 상관관계 분석",
          "VB2 보충 또는 SLC52A3 과발현이 CAR-T세포 효능을 향상시킴을 실증"
        ],
        "concepts": [
          "ferroptosis",
          "cancer-immunity-cycle",
          "cytokine-signaling-networks"
        ],
        "tldr": "종양세포가 비타민 B2(VB2)를 SLC52A2를 통해 선점함으로써 T세포에서 페로토시스를 유발하고 항암면역을 억제하는 대사 체크포인트를 규명한 연구",
        "question": "종양-T세포 간 대사 경쟁에서 비타민 B2 수송체가 T세포 기능 억제의 핵심 매개체인가?",
        "key_result": "종양 SLC52A2 제거 시 면역적격 마우스에서 T세포 기능 향상; 고종양 SLC52A2 발현은 T세포 기능 저하·불량 예후와 연관; VB2 보충/SLC52A3 과발현이 CAR-T 항종양 효능 증대",
        "why_for_us": "암 면역학·T세포 탈진·TME 대사 경쟁 분야에 해당하며, 대사-면역 축 멀티오믹스 연구(대사체학, 면역세포 기능 유전체학)와 접점이 있음",
        "limitations": "주로 마우스 및 in vitro 실험 기반; 임상 VB2 보충 개입의 효능·안전성 미검증",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Decoding epithelial-mesenchymal transitions with multi-omics.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42834121/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42834121/",
        "doi": "https://doi.org/10.1038/s41576-026-01015-4",
        "journal": "Nature reviews. Genetics",
        "year": "2026",
        "author": "Narwade N",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "EMT 연구에 적용된 단일세포 및 공간 오믹스 기술의 발전 현황을 정리",
          "머신러닝, 네트워크 모델링, 멀티오믹스 통합 계산 방법론을 리뷰",
          "바이오마커 발굴 및 중개 응용 측면에서의 과제와 기회를 논의"
        ],
        "concepts": [
          "cell-type-annotation",
          "batch-integration",
          "co-expression-network-analysis",
          "differential-methylation",
          "dna-methylation",
          "atac-seq",
          "chip-seq"
        ],
        "tldr": "EMT의 중간 상태와 세포 이질성을 단일세포·공간 오믹스 및 멀티오믹스 통합으로 체계적으로 해석하는 최신 리뷰.",
        "question": "EMT의 연속적·이질적 세포 상태를 전사체·후성유전체·단백질체·대사체 수준에서 어떻게 통합적으로 이해할 수 있는가?",
        "key_result": "단일세포·공간 플랫폼과 계산 프레임워크의 융합이 EMT 연구의 복잡도를 해소하는 핵심 접근임을 제시; 구체적 수치는 리뷰 특성상 제시되지 않음.",
        "why_for_us": "멀티오믹스 통합, 단일세포 기술, 공간전사체 분석 방법론이 랩의 핵심 관심사와 직결되며, 암·섬유화 관련 EMT 맥락은 cancer 및 nephro 분야 응용에도 참고 가능.",
        "limitations": "리뷰 논문으로 원데이터 없음; 특정 질환 맥락에서의 검증 연구는 원문 인용에 의존.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Alzheimer's disease target and drug discovery by leveraging multiomics and electronic health data.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42850312/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42850312/",
        "doi": "https://doi.org/10.1038/s41593-026-02472-0",
        "journal": "Nature neuroscience",
        "year": "2026",
        "author": "Hou Y",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "다수의 AD GWAS 및 기능성 멀티오믹스 데이터셋(eQTL, pQTL 등)에 Mendelian Randomization을 적용해 약물화 가능한 표적을 탐색",
          "EPHX2의 보호 미스센스 변이(p.Arg287Gln)를 발굴하고, AD 환자 유래 iPSC 뉴런 및 대뇌 오가노이드에서 기능 검증 수행",
          "5xFAD 마우스 모델에서 EPHX2 약리학적 억제 후 인지 개선 효과 확인",
          "11만 1,680명의 경도인지장애 환자 EHR을 분석해 AD 발생 감소와 연관된 기존 약물 12개 동정"
        ],
        "concepts": [
          "colocalization",
          "drug-target-genetics",
          "epistasis"
        ],
        "tldr": "AD GWAS + 다중오믹스 데이터에 MR을 적용해 신규 약물 표적 19개(유럽계), 7개(아프리카계)를 발굴하고, EPHX2 억제가 AD 보호적임을 iPSC 뉴런·오가노이드·마우스 모델로 검증. 전자건강기록(EHR) 데이터로 트라조돈 등 12개 기존 약물이 AD 위험 감소와 연관됨을 추가 확인.",
        "question": "AD GWAS 신호를 기능성 멀티오믹스·MR·EHR과 통합하면 실제 임상에서 쓸 수 있는 약물 표적을 찾을 수 있는가?",
        "key_result": "MR로 유럽계 19개, 아프리카계 7개 약물 표적 발굴; EPHX2 억제는 iPSC 뉴런에서 pTau-181 감소 및 5xFAD 마우스 인지 개선; 트라조돈(ADRA1A 표적)·바클로펜(GABBR1 표적) 등 12개 약물이 AD 발생률 감소와 연관.",
        "why_for_us": "GWAS→MR→멀티오믹스(eQTL/pQTL)→기능 검증→EHR 연계의 전형적인 계산유전체학·통계유전학 파이프라인. AD 도메인 + drug target genetics + MR 방법론 모두 랩 핵심 관심사.",
        "limitations": "MR은 인과 추론이지만 교란 변수 완전 배제 불가; EHR 분석은 처방 편향·혼란 변수 존재; 단일 기관 동물 모델에서만 검증.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Prenatal stress reprograms placental signaling and opposes maternal immune activation effects in the fetal brain.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42844313/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42844313/",
        "doi": "https://doi.org/10.1038/s41380-026-03914-8",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Verosky BG",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "마우스 만성 스트레스 모델에서 태반 단일세포 RNA-seq 수행 → 면역세포의 인터페론 신호 억제 및 영양막세포의 산화적 인산화 하향조절 확인",
          "Poly(I:C) MIA 모델과 스트레스 모델을 교차하여 태반-태아 뇌 전사체를 매칭 비교",
          "태아 뇌에서 WGCNA로 DNA 수선·시냅스·번역 네트워크가 스트레스와 MIA에 의해 반대 방향으로 조절됨을 도출",
          "인간 태반 RNA-seq에서 지각 스트레스 수준과 연관된 크로마틴 조절·RNA 대사·세포외기질 모듈 확인"
        ],
        "concepts": [
          "co-expression-network-analysis",
          "brain-cell-atlas",
          "brain-eqtl-grn",
          "cytokine-signaling-networks",
          "brain-body-immune-circuits"
        ],
        "tldr": "산전 심리사회적 스트레스와 모체 면역 활성화(MIA)가 태반을 통해 태아 뇌 발달에 미치는 영향을 마우스 단일세포 RNA-seq·전사체·사이토카인 프로파일링과 인간 태반 RNA-seq으로 해부. 두 자극이 공유 신경발달 경로를 반대 방향으로 조절함을 발견.",
        "question": "산전 스트레스와 MIA는 태반을 통해 태아 뇌에 어떤 분자적 기전으로 영향을 미치며, 두 자극의 효과는 수렴하는가 발산하는가?",
        "key_result": "스트레스는 조기 성숙 시그니처를 촉진하고 MIA는 복제 스트레스를 유도하며, 두 자극이 공유 신경발달 경로(시냅스, DNA 수선)를 반대 방향으로 조절. 인간 태반에서 스트레스-연관 전사 프로그램이 마우스와 보존됨.",
        "why_for_us": "ASD·MDD 등 신경발달/정신질환 관련 산전 환경 요인 연구에 단일세포 전사체 + 매칭 벌크 전사체 + WGCNA 통합 분석 파이프라인 참고. 뇌-면역 상호작용 맥락에서도 관련.",
        "limitations": "마우스 모델 기반; 인간 데이터는 관찰적이며 인과관계 확립 불가; 태반 단일세포 데이터와 태아 뇌 벌크 데이터의 해상도 차이.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Association between polygenic liability to depression and lifetime depression in at-risk adolescents.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42839001/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42839001/",
        "doi": "https://doi.org/10.1038/s41380-026-03917-5",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Byrne EM",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "호주 브리즈번 두 종단 인구집단 코호트 메가분석(MDD 302명, 대조 1,693명)",
          "14세 내면화 증상 상위 10% 집단 정의 후 성인기 평생 MDD(CIDI 기반)와의 연관성 분석",
          "PGC 최신 우울증 GWAS 요약통계(호주 코호트 제외)로 MD-PGS 산출",
          "내면화 고위험군 내에서 PGS 최상위 10%와 나머지 90%를 비교하여 추가적 위험 층화 검증"
        ],
        "concepts": [
          "aging-genetics",
          "family-history-gwas"
        ],
        "tldr": "청소년기에 내면화 증상이 높은 집단에서 주요우울증 다유전자위험점수(MD-PGS)가 성인기 MDD 발병 위험을 추가적으로 층화해 줄 수 있음을 두 종단 코호트 메가분석으로 입증.",
        "question": "청소년기 내면화 증상과 주요우울증 PGS를 결합하면 성인기 MDD 발병 위험을 더 정밀하게 예측할 수 있는가?",
        "key_result": "14세 내면화 증상 상위 10%는 나머지 대비 평생 MDD 오즈비 2.56(95% CI 1.92–3.49, p=5.4×10⁻¹⁰); 해당 고위험군 내에서도 MD-PGS 상위 10%가 추가적으로 MDD 위험을 유의하게 높임",
        "why_for_us": "PRS 기반 위험 층화 방법론이 MDD 도메인에 직접 적용된 사례로, 랩의 PRS·GWAS·MDD 관심 분야와 직접 연결됨",
        "limitations": "호주 단일 민족 코호트 위주로 ancestral diversity 부족; 자기보고 증상 척도와 CIDI 진단 간 이질성; PGS 설명력 제한",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Imputation of fluid intelligence scores reduces ascertainment bias and increases power for analyses of common and rare variants.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42834203/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42834203/",
        "doi": "https://doi.org/10.1038/s41588-026-02787-5",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "van den Berg DM",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "UK Biobank 내 다양한 유동 지능 측정치를 통합하고 미측정 개체에 대해 FI를 유전적으로 임퓨테이션",
          "임퓨테이션 표현형과 실측 FI의 유전적 유사성을 extensive validation으로 검증",
          "측정+임퓨테이션 합산 샘플(>455,000명)로 공통 SNP GWAS 수행: 유의 독립 연관 SNP 390→550개로 증가",
          "희귀변이 분석(FDR<1%)으로 26개 유의 유전자 확인, 이 중 8개는 지능·신경발달 연관 선행증거 없는 신규 유전자",
          "외부 코호트에서 희귀변이 집합 복제"
        ],
        "concepts": [
          "family-history-gwas",
          "cross-ancestry-transferability",
          "de-novo-variants"
        ],
        "tldr": "UK Biobank에서 유동 지능(FI) 점수를 미측정 개체에 대해 대리 표현형 대입(imputation)하여 GWAS 표본 크기를 ~27만→45.5만으로 늘리고 희귀변이 분석에서 새로운 신경발달 관련 유전자를 발굴한 연구",
        "question": "표현형 임퓨테이션을 통해 지능 GWAS의 검정력을 높이고 희귀 신경발달 유전자를 추가로 발굴할 수 있는가?",
        "key_result": "유의 공통 SNP 연관 390→550개로 증가; 희귀변이 분석에서 26개 유전자 유의(FDR<1%), 이 중 8개 신규; 표현형 임퓨테이션이 참여자 선택 편향(ascertainment bias) 완화에 기여",
        "why_for_us": "표현형 임퓨테이션을 활용한 GWAS 검정력 증대 전략은 랩의 GWAS/QTL/PRS 방법론에 직접 응용 가능; 신경발달·인지 유전체학 연구와 neuro 도메인 관심사와 연관",
        "limitations": "임퓨테이션 표현형에 비인지적 신호 잔존 가능성; UK Biobank 단일 코호트 기반으로 앤세스트리 다양성 제한",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Maternal-fetal type I interferon signaling drives TREM2 dysregulation and synaptic dysfunction in neurodevelopmental disorders.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42190661/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42190661/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.04.043",
        "journal": "Neuron",
        "year": "2026",
        "author": "Bizzotto M",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "poly(I:C) 모체 면역 활성화 마우스 모델에서 자손 해마 단세포 전사체 프로파일링",
          "자손 미세아교세포의 TREM2 발현 및 식세포 기능 분석",
          "조현병 환자 사후 조직에서 IFN-I 시그니처 확인",
          "모체 IFN-I 차단 실험으로 시냅스 결함 및 TREM2 기능 회복 검증"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-eqtl-grn",
          "cytokine-signaling-networks",
          "autoinflammatory-interferonopathies",
          "cgas-sting-regulation"
        ],
        "tldr": "임신 중 면역 활성화(poly(I:C))로 유발된 모체 1형 인터페론이 자손 해마에서 TREM2 발현 저하와 시냅스 기능 이상을 일으키며, 이를 차단하면 회복 가능함을 밝힘.",
        "question": "임신 중 감염에 의한 모체 1형 인터페론 신호가 자손 뇌 발달과 신경면역 상호작용에 어떤 영향을 미치는가?",
        "key_result": "Poly(I:C) 자손 미세아교세포에서 TREM2 발현 감소 및 IFN-I 반응 억제 확인; 조현병 환자 조직에서도 IFN-I 시그니처 둔화 관찰; 모체 IFN-I 차단 시 시냅스 결함 및 TREM2 기능 회복.",
        "why_for_us": "신경발달장애(ASD, SCZ) 및 뇌 면역(microglia) 관련 단일세포 전사체 분석, 유전자 발현 궤적 분석이 랩의 neuro 관심사와 연결됨. TREM2는 AD와도 연관된 핵심 뇌면역 유전자.",
        "limitations": "마우스 모델 의존; 인간에서 인과관계 직접 검증 어려움; 조현병 외 다른 신경발달 장애로의 일반화 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Hepatic expression of APOE3 Christchurch mitigates APOE4-related Alzheimer's disease pathologies in mice.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42097136/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42097136/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.04.027",
        "journal": "Neuron",
        "year": "2026",
        "author": "Tang JY",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "APP/PS1-APOE4 마우스에 AAV를 이용한 간 특이적 APOE3Ch 또는 APOE3 발현 유도",
          "Aβ 부담, 신경염증 마커, 신경퇴행, 인지 기능을 다양한 assay로 평가",
          "단핵구 및 간세포의 Aβ 클리어런스 용량 분석"
        ],
        "concepts": [
          "brain-body-immune-circuits",
          "aging-genetics",
          "drug-target-genetics"
        ],
        "tldr": "APOE4를 발현하는 AD 마우스 모델에서 간에 AAV 매개 APOE3 Christchurch(APOE3Ch) 변이체를 전달하면 Aβ 부담, 신경염증, 인지 장애가 감소함을 확인.",
        "question": "간 유래 APOE3Ch 단백질이 혈액을 통해 뇌로 전달되어 APOE4 관련 AD 병리를 완화할 수 있는가?",
        "key_result": "간 APOE3Ch 발현 시 뇌 내 Aβ 부담 감소, 신경염증·신경퇴행·인지 손상 약화; 단핵구·간세포의 Aβ 클리어런스 증가가 기전으로 제시.",
        "why_for_us": "APOE4는 AD GWAS의 최대 위험 유전자로, 간-뇌 축과 말초 면역세포(단핵구)를 통한 Aβ 클리어런스 기전은 뇌-체순환 면역 회로(brain-body-immune-circuits) 연구와 연결. AD 병리 모델 유전자 전략 참고 가능.",
        "limitations": "마우스 동물 모델 한계; APOE3Ch의 인간 임상 적용까지 안전성·약동학 검증 필요; AAV 간 전달 효율의 인간 번역 가능성 미검증.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Immunoregulatory gene GIMAP6 suppresses lethal atherosclerotic vasculopathy and ischemic heart failure.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42849439/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42849439/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.032",
        "journal": "Cell",
        "year": "2026",
        "author": "Xiang C",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "Gimap6 결손 마우스에서 혈관병증·죽상경화·심부전 표현형 규명",
          "미토콘드리아 ROS-PPARγ-CD36 경로를 통한 폼세포 형성 및 IL-6/MCP-1/TNF 염증 메커니즘 분석",
          "인간 GIMAP6 기능저하 변이(아프리카계 V65I 포함)와 단핵구 표현형·ASCVD 연관성 분석"
        ],
        "concepts": [
          "autoinflammatory-disease-genetics",
          "efferocytosis"
        ],
        "tldr": "면역조절 유전자 GIMAP6의 결손이 고지혈증 없이도 혈관 염증·죽상경화증·심부전·조기 사망을 유발함을 마우스 모델에서 규명. 사람에서 GIMAP6 기능저하 변이(아프리카계 V65I 포함)가 단핵구 산화환원 이상 및 CD36 매개 지질 흡수 증가, 조기 ASCVD와 연관.",
        "question": "면역조절 유전자 GIMAP6가 심혈관계 항상성 유지에 어떤 역할을 하며, 인간 유전 변이와 ASCVD 위험이 연관되는가?",
        "key_result": "Gimap6 KO 마우스는 정상 지질 조건에서도 혈관 장벽 손상, 폼세포 형성, 심근경색, 조기 사망 발생; 인간 V65I 변이 보유자에서 CD36 매개 지질 흡수 증가 및 조기 ASCVD 연관 확인.",
        "why_for_us": "인간 유전 변이(기능저하 변이)와 면역세포 표현형·질환 연관을 연결하는 유전체-면역 통합 분석. 조상별(African ancestry) 변이 분석과 GWAS 맥락에서 참고 가능.",
        "limitations": "마우스 모델 결과의 인간 적용 한계; V65I 변이의 인과성 검증을 위한 대규모 유전 연구 부재; 혈관 표현형 세부 기전 일부 미확인.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A guide to B cell metabolism.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42844382/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42844382/",
        "doi": "https://doi.org/10.1038/s41577-026-01355-6",
        "journal": "Nature reviews. Immunology",
        "year": "2026",
        "author": "Yazicioglu YF",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "B세포 발달(골수 내 commitment → 말초 항상성 → 활성화 → 형질세포/기억세포 분화) 전 과정의 대사 경로 변화를 문헌 기반으로 체계적으로 정리",
          "BCR 신호·PI3K·mTOR 등 신호전달 네트워크와 대사 경로의 연계 기술",
          "B세포 악성종양, 자가면역질환, 선천성 면역 결핍, B세포 친화성 감염에서의 대사 이상 사례 검토"
        ],
        "concepts": [
          "b-cell-development-genetics",
          "b-cell-tolerance-autoreactivity",
          "b-cell-depletion-therapy",
          "cytokine-signaling-networks"
        ],
        "tldr": "B세포의 발달·활성화·분화 전 과정에 걸친 대사 리프로그래밍을 체계적으로 정리한 리뷰. 골수 발달에서 형질세포 분화까지, 그리고 악성종양·자가면역·감염에서의 B세포 대사 이상을 망라한다.",
        "question": "B세포는 발달 및 기능 수행 단계별로 어떤 독자적 대사 전략을 사용하며, 이 대사 조절의 이상이 질환에 어떻게 기여하는가?",
        "key_result": "B세포는 T세포 등 타 면역세포와 구별되는 기계론적으로 독특한 대사 전략(예: 형질세포의 고강도 분비를 위한 ER 스트레스-대사 연계)을 보유하며, 공간·시간적 영양소 환경이 이를 조율함을 보임.",
        "why_for_us": "자가면역(RA·루푸스) B세포 연구 및 B세포 고갈 치료 맥락에서 B세포 대사 이해는 새로운 타깃 발굴에 유용. B_cell_in_RA 및 autoimmune 관련 프로젝트에 배경 지식 제공.",
        "limitations": "리뷰 논문이므로 신규 실험 데이터 없음; 일부 대사 경로는 마우스 모델 기반 증거에 의존.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Temporal assessment of spatial and single-cell transcriptomes identifies CD226-NECTIN2 T cell-cholangiocyte interaction in bile duct inflammation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42833310/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42833310/",
        "doi": "https://doi.org/10.1016/j.jhep.2026.09.021",
        "journal": "Journal of hepatology",
        "year": "2026",
        "author": "Jördens MS",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "10·20·40주령 NOD.c3c4 수컷 마우스 간에서 공간전사체 및 scRNA-seq 수행",
          "CellphoneDB를 이용한 T세포 관련 세포 상호작용 분석",
          "CD226-NECTIN2 상호작용을 in vitro 공배양 실험 및 항체 차단으로 기능 검증",
          "인간 PSC·PBC·ALD 간 explant에서 공간전사체와 면역형광으로 인간 관련성 확인"
        ],
        "concepts": [
          "cell-cell-communication",
          "cell-type-annotation",
          "batch-integration",
          "differential-abundance"
        ],
        "tldr": "NOD.c3c4 마우스 담도 염증 모델에서 공간전사체와 scRNA-seq을 결합해 T세포-담관세포 간 CD226-NECTIN2 상호작용을 발굴하고 인간 PSC/PBC에서 검증.",
        "question": "담도 염증(PSC, PBC)에서 T세포와 담관세포 간 어떤 세포-세포 상호작용이 병인에 핵심적인가?",
        "key_result": "공간전사체와 scRNA-seq 통합으로 CD226-NECTIN2 T세포-담관세포 상호작용 발굴; Nectin2 knockdown 및 항-CD226 차단이 T세포 활성화를 선택적으로 감소시킴; 인간 질환 조직에서 CD226-NECTIN2 공동 위치 확인.",
        "why_for_us": "공간전사체 + scRNA-seq 통합 파이프라인 및 CellphoneDB 기반 세포-세포 상호작용 분석이 랩의 단일세포 멀티오믹스 방법론과 직결. 자가면역/염증 맥락 분석 참고 가능.",
        "limitations": "마우스 모델 중심으로 인과 관계를 인간에서 직접 검증하기 어려움; 수컷 마우스만 사용하여 성별 편향 존재.",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-10-06",
    "count": 40,
    "papers": [
      {
        "title": "Human genetics implicates a BACH2-NRF2 axis in fetal haemoglobin activation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42816612/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42816612/",
        "doi": "https://doi.org/10.1038/s41586-026-11113-2",
        "journal": "Nature",
        "year": "2026",
        "author": "Guo CJ",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "28,279명 다조상 HbF GWAS 수행, 12개 유전체 영역에서 91개 조건부 독립 연관 신호 확인",
          "신규 연관 영역에서 rs1010474-C 변이가 BACH2 발현을 감소시키고 HbF를 증가시킴을 확인",
          "BACH2 직접 교란(perturbation)/억제 실험으로 HbF 발현 증가 확인",
          "NRF2 크로마틴 점유와 γ-글로빈 활성화 촉진 기전 규명",
          "γ-글로빈 프로모터의 BACH2/NRF2 결합 모티프 선택적 편집으로 독립적 조절 확인"
        ],
        "concepts": [
          "colocalization",
          "credible-set",
          "cis-regulatory-element-mapping",
          "allele-specific-expression"
        ],
        "tldr": "28,279명 대규모 다조상 GWAS로 태아 헤모글로빈(HbF) 조절 유전자좌 91개 독립 신호를 발굴하고, BACH2-NRF2 축이 BCL11A와 독립적으로 γ-글로빈을 조절함을 규명했다.",
        "question": "HbF 발현을 조절하는 유전적 변이와 그 기전은 무엇이며, BCL11A 이외의 새로운 치료 표적이 존재하는가?",
        "key_result": "rs1010474-C(BACH2 locus)가 BACH2 발현 감소 및 HbF 증가와 연관됨. BACH2 손실 시 NRF2 크로마틴 점유 증가→γ-글로빈 활성화 촉진. BACH2-NRF2 축은 BCL11A와 독립적으로 작동.",
        "why_for_us": "대규모 다조상 GWAS + 파인매핑 + 기능 검증의 모범 사례; HbF QTL 신호 해석 및 cis-regulatory element 분석 방법론으로 참고 가치 높음.",
        "limitations": "인과 변이의 세포유형 특이적 기능은 추가 검증 필요; 임상 적용 가능성은 초록에 명시 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "X and Y chromosomes as determinants of aging and disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42821693/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42821693/",
        "doi": "https://doi.org/10.1126/science.aeh0145",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Dubal DB",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "X염색체 불활성화 탈출, X 재활성화, X 모계 기원 효과, X-skew, Y 소실 등 성염색체 생물학의 최신 기전을 통합 리뷰",
          "마우스 모델, 인간 코호트, 단일세포·후성유전체 등 신기술 데이터를 통합하여 호르몬 효과와 염색체 효과를 분리",
          "노화, 신경질환, 면역, 암, 심대사 질환 영역에서 성염색체의 역할 논의"
        ],
        "concepts": [
          "aging-genetics",
          "epigenetic-clock",
          "dna-methylation"
        ],
        "tldr": "성염색체(XX/XY)가 호르몬과 독립적으로 세포 자율적 방식으로 노화·면역·신경·암·심대사 질환에 미치는 영향을 종합한 리뷰",
        "question": "성별 차이는 성호르몬만으로 설명되는가, 아니면 성염색체 자체가 세포 자율적으로 노화와 질환에 독립적으로 기여하는가?",
        "key_result": "X염색체 불활성화 탈출 유전자, Y 연결 유전자 기능, Y 소실(LOY) 등이 면역 신호, 후성유전 프로그래밍, 대사 스트레스 반응에 독립적으로 영향을 미침이 다수 연구에서 지지됨",
        "why_for_us": "aging-genetics, 후성유전체(epigenetic clock), 면역·자가면역 관련 성차 연구, GWAS에서 성별 층화 분석의 필요성과 직결되며, 랩의 노화·유전·다오믹스 관심사에 부합",
        "limitations": "리뷰 논문으로 개별 연구의 인과관계 한계를 직접 해결하지 않음; 호르몬 효과와 염색체 효과를 완전히 분리하기 어려운 실험적 한계 존재",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "ArchMap is a web-based platform for reference-based analysis of single-cell datasets.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42816602/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42816602/",
        "doi": "https://doi.org/10.1038/s41588-026-02756-y",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Lotfollahi M",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "노코드(no-code) 웹 기반 플랫폼 ArchMap 개발",
          "Human Cell Atlas 등 다수의 공개 레퍼런스 아틀라스와 통합하여 자동 매핑·세포 유형 주석 기능 제공",
          "협업 기능 및 아틀라스 확장 기능 포함"
        ],
        "concepts": [
          "cell-type-annotation",
          "cell-atlas",
          "batch-integration",
          "brain-cell-atlas"
        ],
        "tldr": "ArchMap은 코딩 없이 단일세포 데이터를 공개된 레퍼런스 아틀라스에 매핑하고, 세포 유형 주석 및 협업 분석까지 자동화해 주는 웹 플랫폼이다.",
        "question": "단일세포 레퍼런스 매핑에 필요한 계산 전문 지식을 낮춰 더 많은 연구자가 아틀라스 기반 분석에 접근할 수 있을까?",
        "key_result": "단일세포 데이터를 레퍼런스 아틀라스에 자동 매핑하고 세포 유형을 주석하는 올인원 파이프라인을 웹 인터페이스로 제공, 계산 장벽 제거 및 접근성 민주화 달성",
        "why_for_us": "랩의 단일세포(scRNA/snRNA/ATAC/Multiome) 분석 파이프라인에서 새 데이터를 공개 아틀라스에 매핑하거나 세포 유형을 주석할 때 직접 활용 가능한 도구",
        "limitations": "웹 기반 플랫폼이므로 대규모 데이터 처리 속도나 커스텀 파이프라인 확장성에 한계가 있을 수 있음; 초록에 벤치마크 수치 없음",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A human single-cell atlas identifies OLR1",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42806145/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42806145/",
        "doi": "https://doi.org/10.1038/s41588-026-02774-w",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Papachristoforou E",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "건강 42명·CLD 35명의 간 조직에서 649,295개 세포에 대한 단일세포 RNA-seq atlas 구축",
          "125개 전사체 구별 세포 상태(cellular states) 분류",
          "질환 단계에서 확장되는 TREM2+ 대식세포 두 가지 유형 규명",
          "섬유화 연관 세포 OLR1 표지 집단 동정 및 치료 타깃 가능성 제시"
        ],
        "concepts": [
          "cell-atlas",
          "cell-type-annotation",
          "batch-integration",
          "cell-type-deconvolution",
          "differential-abundance"
        ],
        "tldr": "만성 간질환(CLD) 환자 35명 및 건강 대조 42명의 649,295개 세포를 포함한 간 단일세포 atlas를 구축하고, 섬유화 진행을 주도하는 TREM2+ 대식세포 하위 유형과 OLR1 양성 세포 집단을 동정함.",
        "question": "만성 간질환에서 섬유화를 주도하는 특정 대식세포 하위집단은 무엇이며, 이를 어떻게 단일세포 atlas로 규명할 수 있는가?",
        "key_result": "649,295개 세포, 125개 세포 상태에서 두 종류 TREM2+ 대식세포 하위군이 CLD에서 확장되며 OLR1이 섬유화 핵심 마커로 동정됨.",
        "why_for_us": "대규모 단일세포 atlas 구축 방법론(세포 상태 분류, 배치 통합, 세포유형 주석)이 우리 랩의 scRNA-seq 파이프라인에 직접 적용 가능; 멀티오믹스 통합 분석 참고.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Computational approaches for multimodal lineage tracing.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42151571/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42151571/",
        "doi": "https://doi.org/10.1038/s41576-026-00969-9",
        "journal": "Nature reviews. Genetics",
        "year": "2026",
        "author": "Wang K",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "계통 재구성, 궤적 추론, 조상 상태 추정, 세포 상태 전환 분자 프로그램 식별 등 최신 계산 방법론 종합 조사",
          "멀티오믹스 단일세포 데이터와 계통 정보 통합 분석 접근법 비교 정리",
          "딥러닝 기반 분석 모델 및 고해상도 계통 추적 기술 전망 검토"
        ],
        "concepts": [
          "cell-atlas",
          "cell-type-annotation",
          "batch-integration",
          "differential-abundance",
          "co-expression-network-analysis"
        ],
        "tldr": "단일세포 멀티오믹스와 유전자 계통 추적(lineage tracing)을 결합한 다중모달 분석의 최신 계산 방법론을 종합적으로 리뷰.",
        "question": "다중모달 계통 추적 데이터를 분석하는 계산 프레임워크의 현 수준과 발전 방향은 무엇인가?",
        "key_result": "계통 해상도 단일세포 멀티오믹 데이터 분석을 위한 계산 툴킷이 급속 확장; 딥러닝·고해상도 기술이 세포 운명 결정 연구의 완전한 정량적 이해를 가능하게 할 전망.",
        "why_for_us": "단일세포 멀티오믹스 통합 분석, 궤적 추론, 세포 상태 분석 방법론 전반이 랩 핵심 관심사와 직결.",
        "limitations": "리뷰 논문으로 실험적 검증 없음; 기술 발전 속도로 인해 일부 내용 빠르게 구식화 가능.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Deep learning perturbation models can outperform baselines on calibrated metrics.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42823510/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42823510/",
        "doi": "https://doi.org/10.1038/s41587-026-03307-w",
        "journal": "Nature biotechnology",
        "year": "2026",
        "author": "Miller HE",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "14개 데이터셋·18개 메트릭에 걸쳐 기존 벤치마크 메트릭(MSE, Pearson Δ 등)의 calibration 문제를 분석",
          "positive control baseline 및 메트릭 보정 프레임워크를 새로 도입",
          "보정된 메트릭 하에서 DL 섭동 모델과 uninformative baseline 성능을 비교"
        ],
        "concepts": [],
        "tldr": "딥러닝 기반 유전자 섭동 예측 모델이 기존 벤치마크에서 baseline을 못 이긴다고 알려진 문제를, 메트릭 보정(calibration) 프레임워크로 재평가하면 실제로는 DL 모델이 baseline을 능가한다는 것을 보여줌.",
        "question": "딥러닝 유전자 섭동 모델이 uninformative baseline 대비 실제로 예측력이 없는가, 아니면 평가 메트릭이 잘못 설계된 것인가?",
        "key_result": "보정된 메트릭 기준으로 DL 기반 유전자 섭동 모델은 uninformative baseline을 능가함; 기존 벤치마크의 부정적 결론은 메트릭 miscalibration에 기인함.",
        "why_for_us": "single-cell perturbation 예측 및 유전자 기능 분석 관련 DL 도구 선택 시, 벤치마크 결과의 신뢰성 평가에 직접 활용 가능. 섭동 모델 평가 방법론 자체가 랩의 멀티오믹스·QTL 분석 파이프라인 도구 선택에 참고될 수 있음.",
        "limitations": "실제 어떤 생물학적 태스크에서 DL이 얼마나 이기는지 세부 결과 초록에 불충분; 모델 해석 가능성에 대한 논의 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Prefibrotic bone marrow microenvironment is a hallmark of clonal hematopoiesis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42816584/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42816584/",
        "doi": "https://doi.org/10.1038/s41590-026-02668-3",
        "journal": "Nature immunology",
        "year": "2026",
        "author": "Aguilar-Navarro AG",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "신선 분리 골수 샘플에서 단일세포 전사체 프로파일링 수행",
          "조직학적 분석 및 공간전사체 분석 병행",
          "섬유아세포, 중간엽세포, 혈관세포 등 비조혈 세포 집단의 전사 상태 변화 분석"
        ],
        "concepts": [
          "cancer-associated-fibroblasts",
          "cell-cell-communication",
          "differential-abundance",
          "cellular-senescence"
        ],
        "tldr": "클론성 조혈(CHIP)이 골수 미세환경을 섬유-염증 방향으로 리모델링함을 단일세포 전사체+공간전사체 분석으로 밝혔다.",
        "question": "클론성 조혈(CHIP)은 골수 미세환경을 어떻게 변화시키는가?",
        "key_result": "CHIP에서 섬유아세포가 크게 확장되고 암-관련 섬유아세포(CAF) 유사 전사 상태 획득; 중간엽·혈관세포에서 콜라겐 생산 및 세포외기질 리모델링 경로 상향; 공간전사체로 섬유 풍부 구역과 CXCL12 발현 세포 공존 확인",
        "why_for_us": "단일세포 전사체·공간전사체·차등 세포 조성 분석 방법론 모두 랩 관심 영역; 면역-기질 상호작용(cell-cell communication) 및 노화-관련 염증(inflammaging) 맥락에서 참고 가능",
        "limitations": "초록이 일부 잘림; 인과 관계보다 연관성 기반; CHIP 유형별 세부 분석 결과 확인 불가",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single-allele nanoscale mapping of regulatory variants.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42827183/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42827183/",
        "doi": "https://doi.org/10.1038/s41588-026-02776-8",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Hamley JC",
        "rating": 5,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "Micro Capture-C를 기반으로 한 variant-to-function 플랫폼(MCCv)을 개발하여 단일 대립유전자 수준의 나노스케일 염색질 3D 구조를 분석",
          "면역 매개 염증 질환 연관 cis-regulatory element 405개를 CD4+ T세포 등 면역세포에서 조사",
          "이형접합 변이들을 위상(phase) 결정하여 조절 변이와 대립유전자 불균형 유전자 발현을 직접 연결",
          "게놈 편집 후 염색질 상호작용 변화를 직접 판독하는 검증 실험 수행"
        ],
        "concepts": [
          "caqtl",
          "allele-specific-expression",
          "cis-regulatory-element-mapping",
          "chromatin-accessibility",
          "colocalization",
          "credible-set",
          "atac-seq"
        ],
        "tldr": "단일 대립유전자 수준의 나노스케일 염색질 구조 분석 기반 플랫폼(MCCv)을 개발하여, 면역 매개 염증 질환 관련 cis-regulatory element 405개에서 변이→표적 유전자 연결 및 대립유전자별 발현 불균형을 직접 규명하였다.",
        "question": "비코딩 게놈에 위치한 수백만 개 유전 변이 중 실제 기능적 인과 변이를 어떻게 단일 대립유전자 수준에서 정확히 동정하고 표적 유전자와 연결할 수 있는가?",
        "key_result": "405개 cis-regulatory element에서 단일 대립유전자 수준의 염색질 구조 변화를 포착하고, 변이가 표적 유전자 발현에 미치는 영향을 대립유전자 특이적으로 규명하는 데 성공함. 게놈 편집 후 염색질 상호작용 변화도 직접 확인.",
        "why_for_us": "caQTL·eQTL fine-mapping 및 cis-regulatory element 기능 규명, allele-specific expression 분석과 직결되는 핵심 방법론. 면역 질환 관련 비코딩 변이의 기능적 해석에 즉시 적용 가능하며, 우리 랩의 GWAS→기능 검증 파이프라인의 중요한 참고 프레임워크.",
        "limitations": "초록에 처리량(throughput) 한계, 비용, 특정 세포 유형 적용 범위 등에 대한 상세 기술 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Written in development and lost in ageing: the grammar of cellular identity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42816559/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42816559/",
        "doi": "https://doi.org/10.1038/s41586-026-10955-0",
        "journal": "Nature",
        "year": "2026",
        "author": "Yücel AD",
        "rating": 4,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "Waddington의 epigenetic landscape를 확장하여 '세포 정체성 탈정렬(decanalization)' 노화 모델 제안",
          "PRC2 억제와 H3K4/36 메틸화·RNAPII 결합 간 길항적 크로마틴 경로를 분석",
          "체세포 유사분열 조직에서 연령 관련 DNA 메틸화 증가가 PRC2 결합 저메틸화 영역에 집중됨을 보임",
          "범포유류 후성유전체 노화 시계의 보존성을 모델로 설명"
        ],
        "concepts": [
          "epigenetic-clock",
          "dna-methylation",
          "chromatin-accessibility",
          "aging-genetics",
          "cellular-senescence",
          "atac-seq"
        ],
        "tldr": "노화를 발달 과정에서 기록된 크로마틴 문법(PRC2 등 다층적 조절 구조)이 유지 메커니즘의 불완전성으로 인해 점진적으로 소실되는 세포 정체성 탈정렬 현상으로 이론화했다.",
        "question": "노화의 기계론적 기반을 발달-후성유전학적 관점에서 통합적으로 설명할 수 있는가?",
        "key_result": "연령 관련 DNA 메틸화 증가의 대부분이 PRC2 결합 저메틸화 영역에서 발생; 발달 시기와 수명 간 상관, 조직 간 노화 서명 공유를 단일 이론 틀로 설명",
        "why_for_us": "epigenetic clock·DNA methylation·chromatin accessibility·aging genetics 모두 랩 관심 주제; 후성유전체 노화 시계 해석 및 노화-질환 연구의 이론적 배경으로 직접 활용 가능",
        "limitations": "리뷰/이론 논문으로 새로운 실험 데이터 제시 없음; 인과 개입 실험 검증 부재",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Sugar-rich foods exacerbate antibiotic-induced microbiome disruption.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42816625/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42816625/",
        "doi": "https://doi.org/10.1038/s41586-026-11077-3",
        "journal": "Nature",
        "year": "2026",
        "author": "Dai A",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "조혈모세포 이식 입원 환자 173명의 식사 9,419끼를 정밀 기록",
          "158명의 페어드 종단 마이크로바이옴 샘플에 Bayesian inference 적용하여 식이-마이크로바이옴 관계 분석",
          "항생제 노출 중 당류·과자 섭취와 α-diversity 및 Enterococcus 증식 연관성 평가",
          "마우스 실험으로 수크로스 보충이 항생제 유도 Enterococcus 증식에 미치는 영향 검증"
        ],
        "concepts": [
          "alpha-diversity",
          "compositional-data-analysis"
        ],
        "tldr": "조혈모세포 이식 입원 환자 173명의 9,419끼 식사를 정밀 추적하고 장내 마이크로바이옴 변화를 분석하여, 항생제 복용 중 당류 섭취가 마이크로바이옴 교란을 악화시킴을 규명.",
        "question": "항생제 사용 중 식이 구성, 특히 당류 섭취는 장내 마이크로바이옴 교란의 정도에 영향을 주는가?",
        "key_result": "항생제 노출 중 당류·과자류 섭취는 α-diversity 감소 및 병원성 Enterococcus의 더 큰 증식과 연관. 마우스 모델에서도 수크로스 보충이 항생제 유도 Enterococcus 증식을 증가·연장시킴.",
        "why_for_us": "마이크로바이옴 α-diversity, 종단 동태, Bayesian 모델링 접근법은 랩의 metagenomics 관심 영역과 연결. 임상 코호트 기반 식이-마이크로바이옴 연동 분석 설계 참고 가능.",
        "limitations": "단일 기관(이식 환자) 코호트로 일반화 제한. 인과관계 확립을 위해 독립 코호트 검증 필요(저자들도 언급).",
        "reuse": "",
        "next_step": "독립 코호트에서 결과 일반화 및 마이크로바이옴 보호 중재 평가 제안(저자 명시)"
      },
      {
        "title": "Microbiome signatures linked to cancer and treatment adverse events in a real-world cohort.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42810338/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42810338/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.009",
        "journal": "Cell",
        "year": "2026",
        "author": "Yang L",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "Mayo Clinic 실세계 혼합암 코호트(암환자 1,364명, 건강대조 287명)를 구성하고 장내 미생물 메타게놈 분석 수행",
          "동반질환, 인구통계, 임상 변수를 보정하는 프레임워크를 적용해 5개 암 클래스에서 341개 암 연관 종 동정",
          "조기발병 유방암에서 담즙산·C. scindens 감소, 조기발병 대장암에서 젖산·Veillonella parvula 증가 확인",
          "Anaerostipes hadrus의 dihydropyrimidine dehydrogenase 인코딩이 5-FU 유발 설사에 보호적임을 발견"
        ],
        "concepts": [
          "beta-diversity",
          "alpha-diversity",
          "compositional-data-analysis",
          "activity-metabolomics"
        ],
        "tldr": "Mayo Clinic 다암종 코호트(암환자 1,364명+대조 287명)에서 암 유형별 장내 미생물 시그니처와 치료 부작용 관련 종을 체계적으로 규명함.",
        "question": "다양한 암 유형에서 장내 미생물 시그니처가 암 특이적인지, 아니면 동반질환·인구통계 요인에 의한 비특이적 연관인지 어떻게 구분할 수 있는가?",
        "key_result": "5개 암 클래스에서 341개 암 연관 미생물 종 규명; 조기발병 암에서 담즙산·젖산 대사 차이; 5-FU 부작용에 미생물 효소 연관.",
        "why_for_us": "멀티오믹스 통합(미생물+대사체) 및 암-미생물 연관 분석 방법론이 우리 랩의 메타게놈·멀티오믹스 통합 연구에 참고 가능.",
        "limitations": "실세계 코호트 특성상 인과관계 해석의 한계; 다양한 암종 혼재로 암 특이적 효과 해석에 주의 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Targeting the aldosterone-mineralocorticoid receptor pathway in cardiovascular-kidney-metabolic syndrome.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42806023/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42806023/",
        "doi": "https://doi.org/10.1038/s41581-026-01125-6",
        "journal": "Nature reviews. Nephrology",
        "year": "2026",
        "author": "Sánchez-Bayuela T",
        "rating": 3,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "CKM 증후군의 병태생리(만성 염증, 산화 스트레스, 섬유화)를 알도스테론-MR 축 과활성 관점에서 통합 정리",
          "스테로이드성 MRA와 비스테로이드성 MRA(피네레논 등)의 기전·안전성·임상 결과를 비교 서술",
          "알도스테론 합성효소 억제제의 전임상·임상 데이터를 요약하고 병용 전략의 가능성을 논의"
        ],
        "concepts": [
          "complement-system",
          "egfr-and-albuminuria"
        ],
        "tldr": "CKM(심혈관-신장-대사) 증후군에서 알도스테론-MR 경로가 핵심 병태생리 드라이버이며, 비스테로이드성 MRA(피네레논) 및 알도스테론 합성효소 억제제가 심신장 보호 효과를 보인다는 리뷰.",
        "question": "CKM 증후군에서 알도스테론-미네랄코르티코이드 수용체(MR) 경로를 표적으로 하는 치료 전략은 어떤 기전과 임상 근거를 갖는가?",
        "key_result": "피네레논은 CKD 및 심부전 환자에서 심혈관·신장 사건을 유의미하게 감소시켰으며, 스테로이드성 MRA 대비 조직 선택성 개선 및 부작용 감소를 보임. 알도스테론 합성효소 억제제는 저항성 고혈압 및 CKD에서 유망한 결과를 보임.",
        "why_for_us": "CKD·신장 도메인 연구(nephro)에 해당하며, CKD 진행의 분자 기전과 치료 표적 이해에 배경 지식으로 활용 가능. 향후 CKD 관련 유전체(GWAS/QTL) 연구에서 알도스테론-MR 경로 유전자를 후보로 검토할 때 참고 가능.",
        "limitations": "리뷰 논문으로 독립적 신규 데이터 없음; 비당뇨성 CKD, 저항성 고혈압 등에서의 병용 효능은 진행 중인 임상시험 결과 대기 중.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "DNA methylation signatures distinguish gout from asymptomatic hyperuricaemia and converge with genetic risk at immune-metabolic loci.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42810907/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42810907/",
        "doi": "https://doi.org/10.1016/j.ard.2026.07.001",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Chen Z",
        "rating": 4,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "통풍(n=124), 무증상 고요산혈증(n=121), 정상 요산 대조군(n=124)의 말초혈액에서 genome-wide targeted bisulfite sequencing으로 DNA 메틸화 프로파일링 수행",
          "발견 코호트(n=83)에서 DMR·DMC 동정 후 GWAS 위험 유전자좌 및 전사인자 결합 부위와 통합 분석",
          "독립 코호트(n=286)에서 targeted amplicon methylation sequencing으로 후보 서명 검증",
          "LASSO 로지스틱 회귀로 메틸화 단독 및 임상·후성유전 통합 분류 모델 구축"
        ],
        "concepts": [
          "dna-methylation",
          "bisulfite-sequencing",
          "differential-methylation",
          "colocalization",
          "cis-regulatory-element-mapping"
        ],
        "tldr": "통풍과 무증상 고요산혈증을 DNA 메틸화 서명으로 구별하고, GWAS 위험 유전자좌와의 수렴을 확인한 후 메틸화 기반 분류 모델을 구축함.",
        "question": "같은 고요산혈증이라도 통풍 발병 여부에 따라 말초혈액 DNA 메틸화 패턴이 어떻게 다르며, 이를 분자적 층화에 활용할 수 있는가?",
        "key_result": "DMR이 HLA-DRB1, TAP2, GNAS 등 통풍/혈청요산 GWAS 위험 유전자좌에 매핑됨; 메틸화 단독 모델의 통풍 vs 정상대조 AUC 0.96, 통풍 vs 비통풍 0.91; 메틸화+임상변수 통합 시 통풍 vs 고요산혈증 AUC 0.67→0.87(DeLong P=0.018).",
        "why_for_us": "DNA 메틸화(mQTL/epigenetic clock 관심)·GWAS 위험 유전자좌와의 colocalization·분류 모델 구축 등 랩의 핵심 방법론이 직접 적용되는 사례. HLA 위험 유전자좌의 메틸화 수렴도 HLA/nephro-autoimmune 관심과 연계됨.",
        "limitations": "말초혈액 메틸화만 측정해 조직-특이적 변화 반영 불가; 전향적 검증이 부재해 임상 적용에 한계; 인과관계(메틸화 → 발병) 미확립.",
        "reuse": "검증된 113개 DMC 목록 및 LASSO 분류기 가중치를 확보하면 다른 자가면역 질환 또는 신장 질환 메틸화 연구에 직접 활용 가능.",
        "next_step": ""
      },
      {
        "title": "A two-hit mechanism triggers autoimmune hair loss.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42816609/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42816609/",
        "doi": "https://doi.org/10.1038/s41586-026-11098-y",
        "journal": "Nature",
        "year": "2026",
        "author": "Cui J",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "모낭 성장기(anagen) vs 휴지기(telogen)에 Treg 세포 일시 고갈 후 탈모 유도 여부 비교",
          "교감신경 절제 및 광유전학적 교감신경 활성화 실험으로 신경 활성이 취약성 결정에 관여함을 입증",
          "HFSCs에서 ADRB2 매개 노르아드레날린 신호와 ERV 활성화 연관성 규명",
          "Aim2 유전자 결손 및 ERV 역전사 억제제로 질환 예방 가능성 확인"
        ],
        "concepts": [
          "b-cell-tolerance-autoreactivity",
          "cgas-sting-regulation",
          "autoinflammatory-interferonopathies"
        ],
        "tldr": "조절 T세포 고갈과 교감신경 활성화라는 두 가지 타격이 동시에 작용해야 자가면역 탈모가 유발되며, 이 과정에서 모낭줄기세포 내인성 레트로바이러스(ERV) 활성화가 핵심 매개체임을 규명했다.",
        "question": "자가면역 조직 특이 질환이 시작되기 위해 어떤 조건들이 동시에 갖춰져야 하는가?",
        "key_result": "anagen 기간에만 Treg 고갈이 CD8+ T세포 의존적 HFSC 파괴를 유도. 교감신경 활성화→ADRB2→HFSC ERV 활성화→AIM2 선천면역→CD8+ T세포 병리 경로 확인. Aim2 결손 또는 ERV 억제제 투여 시 질환 억제.",
        "why_for_us": "HERV/ERV 재활성화와 자가면역 발병의 직접 연결 고리를 보여주는 기전 연구; 랩의 HERV-자가면역 관심사 및 Treg 생물학과 직결됨.",
        "limitations": "마우스 모델 한정; 인간 원형탈모증에서 동일 기전 여부는 미확인.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Obexelimab for the Treatment of IgG4-Related Disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42233621/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42233621/",
        "doi": "https://doi.org/10.1056/NEJMoa2601337",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Della-Torre E",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "IgG4-RD 활성기 환자 194명을 obexelimab 250 mg 피하주사(주 1회) vs. 위약군으로 1:1 무작위 배정, 52주 추적",
          "글루코코르티코이드를 8주 내 표준 감량·중단 후 첫 재발까지 시간(primary endpoint) 분석",
          "완전 관해율, 글루코코르티코이드 누적 구제 용량 등 주요 이차 지표 평가"
        ],
        "concepts": [
          "b-cell-tolerance-autoreactivity",
          "b-cell-depletion-therapy",
          "antibody-fc-effector-functions"
        ],
        "tldr": "IgG4 관련 질환(IgG4-RD) 환자를 대상으로 한 3상 임상시험에서 obexelimab(CD19×FcγRIIb 이중특이 항체)이 질환 재발을 유의하게 감소시켰다.",
        "question": "B세포를 고갈시키지 않고 활성을 억제하는 obexelimab이 IgG4-RD의 장기 관해 유지에 효과적인가?",
        "key_result": "Obexelimab군 재발률 26.8% vs. 위약군 54.6% (HR 0.44, 95% CI 0.28–0.71, P<0.001); 완전 관해 37.1% vs. 19.6% (P=0.005); 글루코코르티코이드 구제 용량 329.5 mg vs. 929.8 mg (P=0.004).",
        "why_for_us": "FcγRIIb(ITIM 경로)를 통한 B세포 음성 조절 기전은 랩의 자가면역 B세포 내성·자가반응성, FcγRIIB 관련 아이디어와 직접 연결됨; B세포 표적 치료의 임상 증거로 활용 가능.",
        "limitations": "52주 추적으로 장기 안전성·효능 미확인; IgG4-RD에 국한된 결과로 다른 자가면역 질환에 외삽 필요; 관절통 등 이상반응 빈도 차이 존재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Enhanced lipolysis in synovial fibroblasts mark early pathogenic changes in RA-risk individuals.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42215375/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42215375/",
        "doi": "https://doi.org/10.1016/j.ard.2026.05.005",
        "journal": "Annals of the rheumatic diseases",
        "year": "2026",
        "author": "Jiménez-Martínez M",
        "rating": 3,
        "emoji": "🛡️",
        "domain": "자가면역",
        "what_they_did": [
          "RA-risk(자가항체 양성 전임상), RA, OA, 비염증 대조군의 SF를 분리하여 전사체 프로파일 비교",
          "지질방울(LD) 함량 및 리폴리시스 속도 측정, 지방분해효소(ATGL) 억제 실험",
          "G0S2 발현 조작(과발현)으로 SF 표현형 변화 확인"
        ],
        "concepts": [
          "cancer-associated-fibroblasts"
        ],
        "tldr": "RA 위험군(자가항체 양성, 임상 발현 전) 활막섬유아세포(SF)에서 지질방울 리폴리시스 항진과 G0S2 발현 저하가 조기 대사 변화로 확인됨.",
        "question": "임상적 관절염이 없는 RA 위험 단계에서 활막섬유아세포의 지질 대사 이상이 이미 존재하는가?",
        "key_result": "RA 및 RA-risk SF 모두 대조군 대비 LD 함량 감소; G0S2 발현 저하에 의한 리폴리시스 항진이 원인; G0S2 과발현 시 골수계 세포 지지 SF 표현형 감소; ATGL 억제로 LD 감소 복원 가능.",
        "why_for_us": "RA 조기 발병 기전 연구(autoimmune 도메인) 및 SF 표현형과 대사 연결 축 이해에 유용. 전사체 분석 방법론도 참고 가능.",
        "limitations": "소규모 환자 코호트; in vitro SF 배양 시스템의 생체 내 대표성 한계; 인과관계 확립 미흡.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Unraveling the tapestry: Lessons from multi-omics and spatial biology in hepatocellular cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41678777/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41678777/",
        "doi": "https://doi.org/10.1097/HEP.0000000000001716",
        "journal": "Hepatology (Baltimore, Md.)",
        "year": "2026",
        "author": "Massoudi D",
        "rating": 4,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "HCC에 적용된 spatial transcriptomics, spatial proteomics, spatial genomics, spatial epigenomics, spatial metabolomics 기술들을 체계적으로 리뷰",
          "침윤 경계부(invasive margin), 대식세포·섬유아세포 니치, 면역 회피 관련 공간적 패턴을 정리",
          "공간적으로 해석된 리간드-수용체 네트워크와 치료 저항성·진행 기전을 기술",
          "공간 시그니처의 위험도 층화, 치료 선택, 임상시험 설계 활용 가능성 논의"
        ],
        "concepts": [
          "cell-cell-communication",
          "cancer-associated-fibroblasts",
          "cancer-immune-escape-hla",
          "cancer-immunity-cycle",
          "cancer-evolution-single-cell"
        ],
        "tldr": "공간 오믹스(spatial transcriptomics, proteomics, epigenomics, metabolomics 등)가 간세포암(HCC)의 종양미세환경 공간 구조, 면역 회피, 치료 저항성 기전을 어떻게 밝혀왔는지를 종합 리뷰한 논문.",
        "question": "공간 오믹스 기술이 HCC에서 기존 bulk/single-cell 분석으로는 포착되지 않던 어떤 생물학적 통찰을 제공하는가?",
        "key_result": "공간 오믹스를 통해 bulk/scRNA-seq 단독으로는 발견되지 않은 종양-기질-면역세포 간 배선된 신호 회로 및 예후·예측 바이오마커가 식별되었으며, 암세포와 기질·실질 세포집단 사이의 새로운 통신 축이 규명됨.",
        "why_for_us": "공간 전사체/멀티오믹스 통합 및 TME 분석이 랩 관심 분야(멀티오믹스 통합, single-cell/spatial, cancer immunology)와 직결되며, 특히 spatial 데이터를 QTL·colocalization과 통합하는 방향에 참고가 됨.",
        "limitations": "리뷰 논문이므로 새 데이터 없음; HCC에 특화되어 있어 다른 암종 일반화에 주의 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Genomic alterations and treatment define spatiotemporal patterns of glioblastoma recurrence.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42820945/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42820945/",
        "doi": "https://doi.org/10.1158/2159-8290.CD-25-2302",
        "journal": "Cancer discovery",
        "year": "2026",
        "author": "Artzi SB",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "40명 환자의 수술 절제연·재발 종양·초발 종양을 histology-guided sampling으로 채취",
          "Single-cell 공간 전사체학(spatial transcriptomics)으로 미세환경 및 악성 세포 상태 분석",
          "TP53 변이 여부와 테모졸로미드(TMZ) 치료 노출에 따른 재발 경로 비교",
          "환자 유래 교모세포종 모델에서 TP53 기능 상실과 테모졸로미드 내성 기능 검증"
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "cell-type-annotation"
        ],
        "tldr": "교모세포종 재발의 공간적·시간적 패턴을 single-cell 공간 전사체학으로 분석하여, TP53 변이 유무와 테모졸로미드 치료가 재발 경로를 결정함을 규명.",
        "question": "교모세포종이 재발할 때 수술 절제연 미세환경과 종양 하위유형은 어떻게 변화하며, 그 분자적 결정인자는 무엇인가?",
        "key_result": "수술 절제연은 상처 치유 미세환경을 형성하며 간엽형 전사 특성을 가진 악성 세포가 풍부한 'stromal' 하위유형이 정의됨. TP53 조기 변이 환자는 TMZ 치료 중 지속 증식 후 stromal 하위유형으로 전환되고 생존기간이 짧음. TP53 야생형 환자는 TMZ 치료 중 재발 시 간엽형으로 전환되며 p53 경로 활성 증가·증식 감소를 보임. TP53 기능 상실은 체외 모델에서 TMZ 내성을 증가시킴.",
        "why_for_us": "Single-cell 공간 전사체학 + 종양 진화 단일세포 분석 방법론이 랩 관심 영역(cancer evolution, TME, single-cell RNA)과 직결. 유전체 컨텍스트(TP53)와 치료 노출이 종양 상태 전환을 결정하는 구조는 QTL·colocalization 관점 적용 가능.",
        "limitations": "환자 수(n=40)가 제한적이며, 공간 전사체학의 해상도·커버리지 한계가 있음. 기능 검증이 단일 시험관 모델에서만 수행됨.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatial evolution of a cachexia-promoting microenvironment in pancreatic cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42810340/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42810340/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.012",
        "journal": "Cell",
        "year": "2026",
        "author": "Hu Y",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "인간 비악액질·전악액질·악액질 췌장암 샘플과 마우스 모델을 대상으로 scRNA-seq, Xenium 공간전사체, multiplex IHC, bulk RNA-seq을 통합 분석",
          "악액질 연관 미세환경 니치를 구성하는 핵심 세포 유형(SEMA4A 발현 세포 포함) 규명",
          "기능적 실험을 통해 해당 니치가 전신 소모(wasting)에 미치는 영향 검증"
        ],
        "concepts": [
          "cell-cell-communication",
          "cell-type-annotation",
          "cancer-associated-fibroblasts",
          "cancer-evolution-single-cell"
        ],
        "tldr": "췌장암에서 악액질(cachexia) 발생과 연관된 종양 미세환경 니치를 단일세포 RNA-seq, Xenium 공간전사체, multiplex IHC, bulk RNA-seq을 통합해 정의함.",
        "question": "췌장암 진행 과정에서 악액질을 유도하는 종양 미세환경의 세포 구성과 공간적 배열은 어떻게 형성되는가?",
        "key_result": "악액질 단계에 따라 종양 미세환경 내 특정 세포 니치가 공간적으로 진화하며, SEMA4A 발현 세포 집단이 악액질 연관 신호 허브 역할을 함.",
        "why_for_us": "공간전사체(Xenium)와 scRNA-seq 통합 분석 방법론이 우리 랩의 단일세포·공간 오믹스 파이프라인에 참고 가능하며, 암 TME 세포 구성 연구에 관련됨.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Opposing functions of gut immunomodulatory metabolites on CAR-T therapy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42805174/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42805174/",
        "doi": "https://doi.org/10.1016/j.cell.2026.09.004",
        "journal": "Cell",
        "year": "2026",
        "author": "Perl M",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "혈액암 CAR-T 치료 환자 129명(독일 3개 센터)을 대상으로 치료 전 샷건 메타지노믹스 및 표적 질량분석 수행",
          "단쇄지방산(특히 발레르산) 감소와 질병 진행 위험 증가 간의 연관성 확인",
          "인돌 대사체(인돌-3-카르복스알데히드, 인돌-3-아세트산) 및 이소발레르산 고농도와 불량 예후 연관성 확인",
          "인간 및 마우스 CAR-T 세포 모델에서 발레르산 보충 시 효능 향상, 인돌-3-카르복스알데히드·이소발레르산 처리 시 효능 저하를 기능적으로 검증"
        ],
        "concepts": [
          "activity-metabolomics",
          "cancer-immunity-cycle",
          "car-t-solid-tumors",
          "beta-diversity",
          "amplicon-vs-shotgun"
        ],
        "tldr": "CAR-T 치료 전 장내 미생물 유래 대사체(발레르산 vs. 인돌·이소발레르산)가 CAR-T 세포 치료 효능에 반대 방향으로 영향을 미침을 코호트 및 기능 실험으로 입증.",
        "question": "CAR-T 세포 치료 결과에 장내 미생물 대사체가 어떤 방향으로, 어떤 기전으로 영향을 미치는가?",
        "key_result": "발레르산은 CAR-T 효능을 증강시키고, 인돌-3-카르복스알데히드 및 이소발레르산은 효능을 저해함. 두 방향의 효과가 동일 미생물 생태계에서 공존하며 치료 결과를 반대 방향으로 조절.",
        "why_for_us": "암 면역치료(CAR-T) 및 장내 미생물-대사체 축이 면역세포 기능에 미치는 영향을 다루며, 랩의 메타지노믹스·대사체 관심사 및 암 면역학(T세포 기능) 연구와 교차됨. 마이크로바이옴-면역 통합 분석의 방법론적 참고 자료.",
        "limitations": "단일 질환(혈액암) 코호트로 고형암 CAR-T 치료로의 일반화 불분명; 항생제 노출 등 교란 인자 통제 수준이 초록 수준에서 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "3D multi-omics tumour atlases: from technology to biology and clinical translation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42298141/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42298141/",
        "doi": "https://doi.org/10.1038/s41568-026-00940-0",
        "journal": "Nature reviews. Cancer",
        "year": "2026",
        "author": "Liu M",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "공간 멀티오믹스(spatial multi-omics) 기술의 최신 동향과 한계를 리뷰",
          "3D 종양 아틀라스 생성 접근법(전악성 병변 → 전이까지)을 정리",
          "아틀라스 기반 바이오마커 발굴, 조기 검출, 치료 전략으로의 임상 번역 가능성 논의"
        ],
        "concepts": [
          "cell-atlas",
          "cell-cell-communication",
          "cancer-evolution-single-cell",
          "cancer-associated-fibroblasts",
          "cancer-immunity-cycle"
        ],
        "tldr": "공간 멀티오믹스 기반 3D 종양 아틀라스 구축 기술과 그 암 생물학·임상 적용 가능성을 종합 리뷰한다.",
        "question": "3D 공간 멀티오믹스 아틀라스가 종양 내 세포 이질성과 미세환경 상호작용을 어떻게 체계적으로 포착할 수 있는가?",
        "key_result": "3D 종양 아틀라스가 종양 진화의 분자·세포 기전 규명과 위험도 층화, 조기 진단, 치료 전략 개발에 실질적 기여 가능성이 있음을 제시; 구체적 수치 결과는 리뷰 특성상 없음.",
        "why_for_us": "공간 트랜스크립토믹스·멀티오믹스 통합 및 암 면역 환경(TME) 분석에 직접 활용 가능한 방법론 및 개념 체계를 제공하며, 랩의 cancer 및 spatial 멀티오믹스 관심과 부합.",
        "limitations": "리뷰 논문으로 독자적 실험 데이터 없음; 3D 재구성 기술의 표준화·재현성 문제는 현재 진행형.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Targeting Oncomucin-Driven Immunosuppression Improves the Efficacy of K-ras",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42191046/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42191046/",
        "doi": "https://doi.org/10.1053/j.gastro.2026.04.041",
        "journal": "Gastroenterology",
        "year": "2026",
        "author": "Bhyravbhatla N",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "단일세포 RNA-seq(n=34) 분석으로 oncoMUC 클론 다양성 및 생존 불이익 확인",
          "다중 면역염색(multiplex/sequential immunostaining)으로 TME 구성 분석",
          "NanoString 프로파일링 및 유전자 침묵으로 면역억제 기전 규명",
          "마우스 모델에서 Istradefylline + K-ras 억제제 병용 효능 평가"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "cancer-immune-escape-hla",
          "cell-cell-communication"
        ],
        "tldr": "췌장암(PDA)에서 oncoMUC(MUC4, MUC16, MUC5AC)이 면역체크포인트 발현을 촉진하고 CD8 T세포 침윤을 억제하며, EGFR/UNC5B 신호를 통해 면역 회피를 유도함; Istradefylline 병용으로 K-ras 억제 효과 강화.",
        "question": "췌장암에서 종양 뮤신(oncoMUC)이 집합적으로 종양미세환경의 면역억제를 어떻게 조절하는가?",
        "key_result": "oncoMUC 고발현 환자 생존 불이익(P=0.00013); oncoMUC4/MUC16 결핍 시 VISTA(P<0.0001), TIM3(P<0.0001, P<0.001) 발현 유의 감소 및 CD8 T세포 증가; EGFR/UNC5B 신호 통해 면역 회피 촉진.",
        "why_for_us": "암 면역 회피(cancer immune escape), TME 내 T세포 기능 분석, 단일세포 전사체 활용 측면에서 랩 관심 주제와 연관.",
        "limitations": "초록에 Istradefylline 병용 결과의 구체적 수치 미기재; 인간 임상 검증 단계 미상.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The immunology of human breast cancer.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42151556/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42151556/",
        "doi": "https://doi.org/10.1038/s41577-026-01307-0",
        "journal": "Nature reviews. Immunology",
        "year": "2026",
        "author": "García-Torralba E",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "유방암 아형(삼중음성, HR 양성 등)별 면역 특성 및 ICI 반응률 문헌 종합",
          "종양 내재적·미세환경적 면역억제 기전 정리",
          "호르몬 조절과 면역계 상호작용 고찰"
        ],
        "concepts": [
          "cancer-immunity-cycle",
          "cancer-immune-escape-hla",
          "cancer-associated-fibroblasts"
        ],
        "tldr": "유방암 면역학의 최신 지식을 종합 리뷰: 면역체크포인트 억제제(ICI)에 대한 반응성의 아형별 차이, 호르몬 수용체 양성 유방암의 면역억제 미세환경 특성, 치료 전략 함의.",
        "question": "유방암 아형별 면역 환경과 ICI 반응성 차이를 어떻게 이해할 수 있는가?",
        "key_result": "삼중음성 유방암 외 아형은 ICI 반응 불량; HR 양성 유방암은 낮은 면역원성 및 국소·전신 면역억제 환경 구축; 호르몬-면역계 상호작용이 ICI 반응성에 핵심 역할.",
        "why_for_us": "유방암 TME 및 암 면역 회피 기전 이해, BRCA 관련 랩 프로젝트 배경 지식으로 활용 가능.",
        "limitations": "리뷰 논문으로 신규 데이터 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A Spatial Atlas of Muscle-Invasive Bladder Cancer Reveals Lineage-Specific Vulnerabilities and Immune Architecture.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42126225/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42126225/",
        "doi": "https://doi.org/10.1158/2159-8290.CD-26-0099",
        "journal": "Cancer discovery",
        "year": "2026",
        "author": "Yu K",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "22개 MIBC 종양에서 공간 전사체 데이터를 생성하고 bulk RNA-seq, WES와 통합했다.",
          "개별 종양 내 luminal-to-basal 연속 축을 확인하고 위치별 유전자 발현 패턴을 분석했다.",
          "3,000개 이상의 pan-cohort 종양에서 FGFR3-EGFR lineage 배타성과 관련 면역 프로그램을 검증했다.",
          "공간적 위치에 따른 TLS(Tertiary Lymphoid Structure) 상태 차이를 분석했다."
        ],
        "concepts": [
          "cancer-evolution-single-cell",
          "cancer-immunity-cycle",
          "cell-cell-communication",
          "cell-type-deconvolution"
        ],
        "tldr": "근육침윤성 방광암(MIBC) 22개 종양의 공간 전사체 아틀라스를 구축해 luminal-basal 연속축과 면역 미세환경 구조를 공간적으로 해부했다.",
        "question": "MIBC 내 종양 세포 상태의 공간적 조직은 어떻게 구성되며, 이것이 면역 침윤 및 치료 취약성과 어떻게 연결되는가?",
        "key_result": "Luminal 코어에는 FGFR3/NECTIN4가 농축되고, basal 상태는 침윤 경계부에 위치하며 EGFR 신호, EMT, 면역 침윤, 화학요법 감수성이 높음. Pan-cohort에서 FGFR3-EGFR 배타성 확인.",
        "why_for_us": "공간 전사체와 bulk WES 통합 방법론, 종양 미세환경의 세포 상태 공간 분석이 랩의 single-cell/spatial 멀티오믹스 관심과 일치한다.",
        "limitations": "22개 종양이라는 제한된 샘플 수; 공간 해상도의 한계로 단일세포 수준 세포 유형 구분이 불완전할 수 있다.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single-cell profiling and genetic regulation of alternative polyadenylation in the human brain.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42816601/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42816601/",
        "doi": "https://doi.org/10.1038/s41588-026-02758-w",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Nan J",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "알츠하이머 유무 포함 379명 사후 뇌 샘플에서 단일세포 APA 아틀라스 구축(~200만 세포)",
          "전장유전체서열과 통합하여 세포 유형별 3'UTR QTL(3'aQTL) 4,288 유전자에서 발굴",
          "17개 뇌 형질 GWAS와 colocalization 분석으로 168개 좌위에서 3'aQTL 의존적 신호 확인",
          "SNCA 3'UTR 선택이 mRNA 세포 내 위치화를 바꿈을 기능 실험으로 검증"
        ],
        "concepts": [
          "colocalization",
          "brain-eqtl-grn",
          "brain-cell-atlas",
          "brain-isoform-diversity",
          "cis-regulatory-element-mapping",
          "allele-specific-expression"
        ],
        "tldr": "인간 뇌 379명의 200만 세포에서 세포 유형별 alternative polyadenylation(APA) 아틀라스를 구축하고, 3'aQTL을 이용해 APA가 AD·SCZ·PD 등 뇌 질환 GWAS 유전좌위를 eQTL과 독립적으로 설명함을 보였다.",
        "question": "뇌에서 세포 유형별 APA 변이의 유전적 조절(3'aQTL)은 뇌 질환 GWAS 신호를 얼마나, 어떻게 설명하는가?",
        "key_result": "168개 GWAS 좌위가 3'aQTL로 설명되며, 이 중 17.5%만 eQTL과 공유; PLEKHA1·APOC2(AD), PAK6·AP3B2(SCZ), SNCA(PD)가 대표 예시; 3'aQTL은 pQTL과 더 강하게 colocalize",
        "why_for_us": "QTL(eQTL·pQTL·sQTL)·colocalization·뇌 단일세포 분석·fine-mapping 모두 랩 핵심 관심사이며, APA라는 새로운 QTL 레이어가 기존 eQTL 기반 해석을 보완할 수 있음; AD·PD·SCZ 질환 도메인 직결",
        "limitations": "APA 측정의 단일세포 기술적 노이즈 및 커버리지 한계; 기능 검증은 SNCA에만 집중",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Integrating cell-type-specific gene expression and genome-wide associations identifies risk genes for schizophrenia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42106519/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42106519/",
        "doi": "https://doi.org/10.1038/s41380-026-03652-x",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Lou W",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "4개의 세포 유형별 eQTL 데이터셋과 조현병 GWAS를 개별적으로 MR 분석했다.",
          "8개 뇌 세포 유형(흥분성·억제성 뉴런, 성상교세포, 미세아교세포, 희소돌기아교세포, OPC, 내피세포, 주위세포)에 걸쳐 메타분석을 수행했다.",
          "복수의 증거를 통합해 MAU2, PPP1R13B를 우선순위 인과 유전자로 선별했다.",
          "동정된 유전자들에 대해 약물 타겟 분석을 실시했다."
        ],
        "concepts": [
          "eQTL",
          "colocalization",
          "brain-eqtl-grn",
          "brain-cell-type-vocabulary",
          "cell-type-annotation"
        ],
        "tldr": "세포 유형별 eQTL 데이터와 조현병 GWAS를 MR 및 메타분석으로 통합해, 흥분성 뉴런·억제성 뉴런·교세포 등 8개 세포 유형에서 조현병과 인과적으로 연관된 유전자를 체계적으로 발굴했다.",
        "question": "뇌 세포 유형 특이적 eQTL과 조현병 GWAS를 통합하면 어떤 인과 유전자가 어떤 세포 유형에서 동정되는가?",
        "key_result": "흥분성 뉴런 148개, 억제성 뉴런 71개, 성상교세포 63개, 미세아교세포 48개, 희소돌기아교세포 70개, OPC 39개, 내피세포 20개, 주위세포 7개 유전자가 SCZ와 인과 연관; 뇌 조직 eQTL 기반으로 206개 유전자 추가 동정.",
        "why_for_us": "세포 유형별 eQTL + GWAS MR 통합은 랩의 핵심 방법론(eQTL, MR, single-cell)과 완전히 일치한다. SCZ 질환 도메인도 관심사이며, 세포 유형 특이적 QTL 분석의 실제 응용 예시로 가치가 높다.",
        "limitations": "사용된 세포 유형별 eQTL 데이터셋의 샘플 규모가 bulk 조직 대비 작아 통계력 제한; MR가정(다면발현성 등) 위반 가능성.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Lysosomal dysfunction in neurodegenerative disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42811116/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42811116/",
        "doi": "https://doi.org/10.1038/s41582-026-01262-3",
        "journal": "Nature reviews. Neurology",
        "year": "2026",
        "author": "Brooker SM",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "PD, AD, FTD, ALS의 GWAS·희귀변이 유전 연구 결과를 통합하여 리소좀 관련 유전자 목록화",
          "엔도-리소좀 경로의 단백질 응집체 분해 역할 및 신호전달 허브 기능(영양소 감지, 지질대사, 막 복구, 신경염증) 정리"
        ],
        "concepts": [
          "alpha-synuclein-proteostasis",
          "cellular-senescence",
          "cgas-sting-regulation",
          "apoptosis-core-machinery"
        ],
        "tldr": "파킨슨병·알츠하이머병·전두측두엽 치매·ALS 등 주요 신경퇴행 질환에서 리소좀 기능 이상이 공통 병리 기전임을 유전 위험 인자 데이터를 중심으로 리뷰.",
        "question": "신경퇴행 질환에서 리소좀 기능 이상은 어떤 기전으로 신경세포 사멸을 촉진하는가?",
        "key_result": "GWAS/유전 연구가 GBA, LRRK2, PGRN, TMEM106B 등 다수 리소좀 경로 유전자를 신경퇴행 위험 유전자로 지목; 리소좀 기능 이상은 단백질 응집 촉진뿐 아니라 mTOR 신호, 신경염증에도 영향을 미침.",
        "why_for_us": "우리 랩이 다루는 PD·AD·ALS 신경퇴행 도메인과 직접 연결; GWAS hit의 리소좀 경로 수렴 해석, HBV 리소좀 프로젝트와도 교차 관련성 있음. 유전 위험인자 → 기능 경로 연결 방식이 우리의 fine-mapping/colocalization 분석과 시너지.",
        "limitations": "리뷰 논문으로 자체 실험 데이터 없음; 질환별 리소좀 기능 이상의 인과 방향성 확정이 어려움.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "OpenFISH enables same-section spatial transcriptomics and MALDI-MSI integration.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42810347/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42810347/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.09.007",
        "journal": "Neuron",
        "year": "2026",
        "author": "Li X",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "오픈소스·저비용·모듈형 공간 전사체 플랫폼 OpenFISH 개발 및 MALDI-MSI 호환 조직 처리 워크플로우 구축",
          "guided registration 파이프라인으로 전사체-대사체 동일 절편 공동 정합",
          "중추신경계에서 세포 유형별 대사 이질성 및 해마의 구획 수준 대사 구역화 확인",
          "5xFAD 알츠하이머 모델에서 미세아교세포 인지질 변화·흥분성 뉴런 대사 변화·희소돌기아교세포 lysophosphatidylethanolamine 변화 등 세포 유형-대사체 연관 변화 탐색",
          "면역 자극 후 트랜스포손 활성화 독립 정량 및 Reeler 돌연변이의 선조체 D1 뉴런 패턴 변화 분석"
        ],
        "concepts": [
          "atac-seq",
          "cell-type-annotation",
          "cell-cell-communication",
          "brain-cell-atlas",
          "brain-region-map"
        ],
        "tldr": "동일 절편에서 공간 전사체(OpenFISH)와 MALDI-MSI 대사체를 동시에 측정하는 오픈소스 멀티오믹스 플랫폼을 개발하고, 뇌 세포 유형별 대사 이질성을 규명함.",
        "question": "단일 조직 절편에서 세포 유형 해상도의 전사체와 대사체 정보를 동시에 얻을 수 있는 실용적인 방법론은 무엇인가?",
        "key_result": "OpenFISH는 기존 상용 플랫폼 대비 저비용으로 동일 절편 공간 전사체+대사체 동시 측정을 가능케 하며, 5xFAD 뇌에서 세포 유형별 인지질·lysophosphatidylethanolamine 변화 등 집합 분석에서는 보이지 않는 대사 변화를 포착함.",
        "why_for_us": "공간 전사체·멀티오믹스 통합·단일세포 대사체 분석이 랩의 핵심 관심사이며, 오픈소스 플랫폼이라 직접 적용 가능. AD·신경계 분석 프로젝트에 즉시 활용 가능한 방법론 논문.",
        "limitations": "초록에 5xFAD 실험은 '탐색적(exploratory)'으로 기술되어 통계적 검증 수준 불명확; 다양한 조직 유형으로의 일반화 가능성 미검증.",
        "reuse": "OpenFISH 코드·프로토콜이 오픈소스로 공개되어 있어 랩에서 직접 구현 가능.",
        "next_step": ""
      },
      {
        "title": "An African ancestry-enriched H1 sub-haplotype challenges MAPT haplotype assignment and reveals distinct tau regulatory programs.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42810345/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42810345/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.09.008",
        "journal": "Neuron",
        "year": "2026",
        "author": "Weitzman SA",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "장독서열(long-read sequencing)로 17q21.31 역위 유전자좌 구조 재분석",
          "사후 인간 뇌 조직 전사체 및 iPSC 유래 뉴런·성상교세포 전사체로 하플로타입별 MAPT 발현·isoform 조성 비교",
          "아프리카 계통에 농축된 비역위 H1 서브-하플로타입(H1_A) 동정; H2 하플로타입 표지 변이 rs8070723이 H1_A에도 존재함을 발견",
          "조상·하플로타입에 따른 세포외기질·면역신호·산화스트레스 경로 차이 분석",
          "성상교세포 이동 및 글루타티온 조절에 대한 기능적 연구 수행"
        ],
        "concepts": [
          "allele-specific-expression",
          "brain-eqtl-grn",
          "brain-isoform-diversity",
          "cross-ancestry-transferability",
          "colocalization",
          "alpha-synuclein-proteostasis"
        ],
        "tldr": "17q21.31 MAPT 유전자좌에서 아프리카 계통에 농축된 새로운 H1 서브-하플로타입(H1_A)을 발견하고, 조상 및 하플로타입에 따른 뇌 세포 유형별 tau 조절 프로그램 차이를 규명함.",
        "question": "비유럽 조상(특히 아프리카 계통)에서 MAPT 하플로타입 분류의 한계는 무엇이며, 조상-의존적 tau 조절 프로그램이 존재하는가?",
        "key_result": "H1_A는 아프리카 계통에서 발견되는 새로운 비역위 H1 서브-하플로타입으로, H2 표지 변이(rs8070723)를 보유해 기존 하플로타입 분류를 무효화함; 뇌 조직 및 신경세포에서 조상·하플로타입에 따라 MAPT 발현, tau isoform 조성, 면역·산화스트레스 경로가 달리 조절됨.",
        "why_for_us": "cross-ancestry 유전체 연구(비유럽 집단에서의 GWAS 위험 변이 해석), allele-specific expression, brain eQTL, 그리고 신경퇴행(PD·AD 관련 tau) 분야 관심과 직결. 하플로타입 미해결 변이 문제는 fine-mapping·colocalization 연구의 중요한 함의를 가짐.",
        "limitations": "H1_A의 빈도 및 기능적 영향이 아프리카 계통에 국한되어 있어 다른 조상 집단에서의 검증 미흡; iPSC 유래 세포 모델이 실제 뇌 조직 복잡성을 완전히 재현하지 못할 수 있음.",
        "reuse": "rs8070723 기반 MAPT 하플로타입 분류를 사용하는 기존 연구(GWAS, QTL, PRS 등)에서 아프리카 계통 샘플에 대한 재해석 필요성 제기.",
        "next_step": ""
      },
      {
        "title": "Assessing the de novo paradigm in sporadic early-onset Alzheimer disease trios.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42215639/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42215639/",
        "doi": "https://doi.org/10.1038/s41380-026-03665-6",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Zarea A",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "전국 모집을 통해 37개 신규 sEOAD 트리오를 구성하고, 기존 12개 트리오와 합쳐 총 49개 트리오 분석",
          "트리오 기반 엑솜 시퀀싱으로 비동의어 코딩 DNM 38개, de novo CNV 4개 식별",
          "16개 트리오에 대해 게놈 시퀀싱을 추가 수행하여 비코딩 DNM 탐색",
          "5,643명 EOAD 케이스 vs. 16,097명 대조군에서 DNM 주변 희귀 변이 부담 분석",
          "GWAS 기반 GRS 분포를 환자와 대조군 비교"
        ],
        "concepts": [
          "de-novo-variants",
          "family-history-gwas",
          "credible-set"
        ],
        "tldr": "산발성 조기 발병 알츠하이머(sEOAD) 환자-부모 트리오 49쌍의 엑솜·게놈 시퀀싱으로 de novo 변이(DNM) 가설을 검증한 결과, 단독 DNM보다 복잡한 다중 유전 위험인자가 주요 원인임을 시사했다.",
        "question": "산발성 조기 발병 알츠하이머의 유전 구조에서 de novo 변이가 차지하는 비중은 얼마이며, GWAS 기반 유전 위험 점수(GRS)로 이를 설명할 수 있는가?",
        "key_result": "APP/PSEN1 병원성 DNM은 3/49명(약 6%)에서만 확인; SPHK2·DDR1 등 AD 관련 유전자에서 추가 DNM 후보 발굴; 희귀 코딩 변이 부담은 유의하지 않음; 48%의 환자가 OR>1.5 이상 유전 위험인자 ≥1개를 보유했으나 GRS 분포는 무작위에 가까움.",
        "why_for_us": "AD 유전 구조(de novo vs. 다중 유전 위험인자), GWAS GRS의 sEOAD 설명력 한계, 엑솜/게놈 기반 희귀 변이 분석 방법론이 랩의 GWAS·fine-mapping·PRS·희귀 변이 부담 분석 관심과 직접 연관됨.",
        "limitations": "트리오 수가 49개로 통계 검정력 제한; 엑솜 기반으로 비코딩 영역 탐색 불완전; DNM 후보 유전자의 기능 검증 미수행; GRS가 sEOAD 유전 구조를 충분히 설명하지 못하는 이유는 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Rethinking schizophrenia: insights from genomics and implications for research.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42162224/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42162224/",
        "doi": "https://doi.org/10.1038/s41380-026-03654-9",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Owen MJ",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "GWAS, 희귀변이 연구 등 최근 유전체 연구 결과를 기존 신경생물학 지식과 통합하여 조현병 병인 재검토",
          "인지 결손·구조적 뇌 이상과 가족성 유전적 위험의 상관 분석 고찰",
          "조현병과 다른 신경발달·정신과 질환 간 연속성 검토"
        ],
        "concepts": [
          "brain-eqtl-grn",
          "brain-cell-type-vocabulary",
          "de-novo-variants",
          "epistasis"
        ],
        "tldr": "유전체 연구 결과를 통해 조현병이 발달 전반에 걸친 다중 신경세포 유형·뇌 영역을 아우르는 신경발달 스펙트럼 질환임을 재정의하고, 시냅스 기능 이상이 핵심 병인임을 논증.",
        "question": "최신 유전체 연구가 조현병의 병인론과 연구 방향에 어떤 개념적 전환을 제공하는가?",
        "key_result": "유전적 위험은 태아기부터 성인기까지 발현; 시냅스 기능 이상이 중심 기전; 인지 결손·뇌 구조 이상은 가족성 유전 위험과 약하게 상관하며 신경발달 취약성 마커로 해석해야 함; 비가족성 유전·환경 요인이 중요한 역할; 조현병 내 이질성 및 신경발달 연속체 근거 제시.",
        "why_for_us": "GWAS 및 fine-mapping, 유전 구조 분석, 신경계 질환 도메인(SCZ) 관련 랩 핵심 관심사에 직접 해당.",
        "limitations": "리뷰 논문으로 원자료 분석 없음; 개념적 재해석에 집중하여 구체적 신규 분석 미포함.",
        "reuse": "",
        "next_step": "병인 기전 규명 및 진단 체계 정교화를 위한 후속 연구 필요성 제시."
      },
      {
        "title": "Effects of SSRIs on the spatial transcriptome of dorsal raphe serotonin neurons.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42141080/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42141080/",
        "doi": "https://doi.org/10.1038/s41380-026-03644-x",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Henningson C",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "마우스 DRN 및 인접 중뇌 절편에 공간 전사체학 적용",
          "급성·만성 플루옥세틴 투여 후 유전자 발현 변화 분석",
          "유전자 농축·네트워크 분석으로 주요 경로 확인",
          "in situ hybridization으로 신경펩타이드(Trh, Pdyn) 공간 분포 검증"
        ],
        "concepts": [
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "brain-eqtl-grn"
        ],
        "tldr": "공간 전사체학(spatial transcriptomics)으로 마우스 등쪽솔기핵(DRN)의 6개 세로토닌 신경세포 아집단을 규명하고, SSRI(플루옥세틴)의 급성·만성 투여가 이들에 미치는 유전자 발현 변화를 세포 유형·공간 특이적으로 분석.",
        "question": "SSRI 투여가 세로토닌 뉴런 아집단에 어떤 세포 유형·공간 특이적 전사체 변화를 유발하는가?",
        "key_result": "DRN 내 6개 세로토닌 아집단 식별; Htr1a 발현이 급성 투여 후 증가, 만성 후 감소; Ras/MAPK/cAMP 경로 및 축삭 안내 경로 조절; Trh·Pdyn 신경펩타이드는 투여 조건에 따라 반대 방향 변화 및 공간적 분리 확인.",
        "why_for_us": "MDD 관련 공간 전사체 분석 방법론 및 뇌 세포 유형 특이적 전사 변화 이해에 직결; 랩의 neuro/MDD 프로젝트 및 공간 전사체 방법론 관심에 부합.",
        "limitations": "마우스 모델 기반으로 인간 뇌로의 직접 전환 한계; 단일 약물(플루옥세틴) 집중으로 다른 SSRI로의 일반화 불분명.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Study of blood linear RNA nominates CD55 and DLD as early-stage biomarkers for Parkinson's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41525793/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/41525793/",
        "doi": "https://doi.org/10.1093/brain/awag014",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Beric A",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "4개 독립 데이터셋(총 4,343명)의 혈액 전사체 데이터로 차등 발현 분석(differential abundance) 수행",
          "뇌 전사체, CSF 단백체, 혈장 단백체, 게놈(eQTL) 데이터와 통합하여 생물학적 맥락 부여",
          "발굴된 전사체로 PD vs. 건강대조군 분류 예측 모델 3개 개발(AUC 0.727–0.733)",
          "CD55, DLD를 eQTL 분석 및 CSF 단백질 축적 데이터로 검증"
        ],
        "concepts": [
          "alpha-synuclein-proteostasis",
          "brain-eqtl-grn",
          "colocalization"
        ],
        "tldr": "4,343명 규모 혈액 전사체 메타분석으로 PD 연관 전사체를 발굴하고, eQTL·CSF/혈장 단백체와 통합하여 CD55와 DLD를 조기 진단 바이오마커로 제안한 연구.",
        "question": "혈액 전사체 데이터만으로 증상 발현 이전 파킨슨병을 탐지할 수 있는 바이오마커를 찾을 수 있는가?",
        "key_result": "296개 차등 발현 전사체 발굴(그 중 28개는 기존 PD 연관 유전자좌); 예측 모델 AUC 0.727–0.733; 절반 가까이가 증상 발현 전 이미 이상 발현; CD55(추정 eQTL 존재)와 DLD(eQTL 유의)는 CSF 단백질 축적과도 연관되며 모든 모델에 포함됨.",
        "why_for_us": "eQTL 분석과 멀티오믹스 통합(전사체-단백체-유전체)이 랩의 QTL·colocalization·MR 관심과 직결되며, PD 조기 바이오마커 발굴 파이프라인이 참고 자료로 활용 가능.",
        "limitations": "혈액 전사체에 국한되어 조직 특이적 해석에 한계; 예측 모델 AUC가 임상 적용 수준(0.73)으로 높지 않음; 인과성 검증 부족.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Different functional connectivity gradients reflect aging and Alzheimer's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42823476/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42823476/",
        "doi": "https://doi.org/10.1038/s41593-026-02402-0",
        "journal": "Nature neuroscience",
        "year": "2026",
        "author": "Rittmo J",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "BioFINDER-2(N=973), ADNI(N=129) 두 독립 코호트에서 기능적 연결성 그래디언트 분석 수행",
          "AD 병리 축적 및 인지 저하와 기능 변화의 축 정렬 분석",
          "연령 관련 기능 변화와 AD 관련 기능 변화를 각각 대뇌피질 전체 수준에서 비교"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-region-map"
        ],
        "tldr": "노화와 알츠하이머병(AD)에 따른 뇌 기능적 연결성 변화가 각각 서로 다른 독립적 계층 축(sensory-association 축 vs. representation-executive 축)을 따라 발생함을 두 독립 코호트로 규명.",
        "question": "노화와 AD에 의한 뇌 기능적 연결성 변화가 동일한 축을 따르는가, 아니면 별개의 계층적 축을 따르는가?",
        "key_result": "AD 초기 병리 축적 및 인지 저하는 sensory-association 축과 연계; 연령 관련 기능 변화는 representation-executive 축과 연계. 두 변화 축은 서로 직교(orthogonal)함.",
        "why_for_us": "랩의 AD/aging 연구에서 뇌 기능적 연결성과 병리 진행의 관계를 이해하는 데 참고 가능. 특히 AD와 정상 노화를 구분하는 바이오마커 또는 QTL 표현형 설계 시 활용 여지 있음.",
        "limitations": "단면적 분석으로 인과관계 추론에 한계; 기능적 MRI의 confounders(혈관 변화 등) 통제 여부 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatiotemporal clonal architecture of the newborn mouse forebrain.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42816613/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42816613/",
        "doi": "https://doi.org/10.1038/s41586-026-11064-8",
        "journal": "Nature",
        "year": "2026",
        "author": "Yuan G",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "마우스 신생아 전뇌(피질·해마·선조체·시상·후각구)에 렌티바이러스 바코딩 적용",
          "공간 전사체학으로 세포를 해부학적 위치에 등록, 클론-세포유형 지도 작성",
          "복측·배측 중간가시뉴런의 클론 생성 차이 분석",
          "신경발달장애 관련 유전자와 광범위 분산 GABAergic 클론의 연관성 분석"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-region-map",
          "brain-cell-type-vocabulary",
          "cell-type-annotation"
        ],
        "tldr": "렌티바이러스 바코딩과 공간 전사체학을 결합해 신생 마우스 전뇌의 클론 계통 지도를 제작하고, 세포유형별·영역별 발생 원리를 규명했다.",
        "question": "전뇌의 다양한 세포 유형들이 어떤 공통 전구세포 클론에서 유래하며, 뇌 영역 간 이동 및 잔류 패턴은 어떻게 결정되는가?",
        "key_result": "글루타민산성 뉴런·성상교세포는 클론 내 기원 영역에 잔류하는 반면, GABAergic 뉴런은 희소돌기교세포 전구세포와 클론 연관성을 가지면서 뇌 영역을 광범위하게 분산함. 광범위 분산 GABAergic 클론은 신경발달장애 관련 유전자가 농축됨.",
        "why_for_us": "뇌 세포 발생 계통·공간 전사체 데이터가 결합된 레퍼런스 아틀라스로, 뇌 세포 유형 어노테이션 및 신경발달장애(ASD 등) 유전체 연구의 세포 맥락 이해에 활용 가능.",
        "limitations": "마우스 신생아 시점 한 스냅샷에 국한; 인간 전뇌로의 직접 전환 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Autism-associated SCN2A deficiency disrupts cortico-striatal circuitry in human brain assembloids.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42815470/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42815470/",
        "doi": "https://doi.org/10.1016/j.neuron.2026.08.031",
        "journal": "Neuron",
        "year": "2026",
        "author": "Chen X",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "인간 피질-선조체 어셈블로이드 모델 구축",
          "SCN2A 이형접합 단백질 절단 변이(PTV) 도입 후 회로 수준 표현형 분석",
          "피질 축삭 투사, 선조체 척추 밀도, 흥분성 시냅스 전달 측정",
          "CAV-2 벡터를 이용한 SCN2A 유전자 대체 치료 검증"
        ],
        "concepts": [
          "de-novo-variants",
          "basal-ganglia-motor-circuit"
        ],
        "tldr": "자폐 관련 SCN2A 단백질 절단 변이가 인간 피질-선조체 어셈블로이드 모델에서 장거리 피질 축삭 투사 손상, 선조체 수상돌기 밀도 감소, 흥분성 시냅스 전달 약화를 유발하지만, 뉴런 자체는 오히려 흥분성이 증가한다는 역설적 표현형을 보임.",
        "question": "ASD 고위험 단일유전자 SCN2A 결핍이 인간 피질-선조체 회로 기능에 어떤 영향을 미치는가?",
        "key_result": "SCN2A PTV → 피질 축삭 투사 손상 + 선조체 수상돌기 척추 밀도 감소 + 흥분성 시냅스 전달 약화; 반면 뉴런 내재적 흥분성 증가·네트워크 자발 발화 증가라는 역설적 표현형 관찰. CAV-2 기반 SCN2A 유전자 교체로 세포·회로 결손 구제.",
        "why_for_us": "ASD 단일유전자(de novo variant) 기능 연구로, 우리 랩의 de novo 변이 및 ASD 유전체 관심과 연결됨. 인간 오가노이드 모델에서 회로 수준 표현형 판독은 향후 ASD GWAS hit의 기능 검증 전략으로 참고 가능.",
        "limitations": "어셈블로이드 모델이 실제 인간 발달 과정을 완전히 재현하지 못할 수 있음; 이형접합 PTV만 다루어 다른 SCN2A 변이 유형 포괄 불가.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Microglia with distinct origins and non-canonical phenotypes coexist within the border-like niche of the brain's circumventricular organs.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42810333/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42810333/",
        "doi": "https://doi.org/10.1016/j.immuni.2026.09.002",
        "journal": "Immunity",
        "year": "2026",
        "author": "Van Hove H",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "Area postrema(AP)와 median eminence(ME) 두 CVO에서 멀티오믹스 분석 수행",
          "CLEC7A 발현 세포를 포함한 이질적 phenotype의 CVO 미세아교세포 하위 집단 특성 규명",
          "뇌 경계부 유사(brain-border-like) 환경 구조 및 대식세포 구획 분석"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-cell-type-vocabulary",
          "brain-region-map",
          "cell-type-annotation"
        ],
        "tldr": "혈뇌장벽이 없는 뇌 circumventricular organs(CVO)의 면역 환경을 멀티오믹스로 분석해, 독특한 phenotype의 미세아교세포 집단과 뇌 경계부 유사 환경을 규명함.",
        "question": "혈뇌장벽 부재 뇌 영역(CVO)에서 대식세포/미세아교세포의 기원과 표현형은 어떻게 다른가?",
        "key_result": "CVO 미세아교세포는 기원이 다양하고 비전형적 표현형을 가지며, CVO는 독특한 대식세포 구획을 지닌 뇌 경계부 유사 환경임.",
        "why_for_us": "뇌 면역세포 atlas 구축, 단일세포 멀티오믹스 분석, 뇌 영역별 세포유형 분류와 관련해 우리 랩 뇌 오믹스 연구에 참고 가능.",
        "limitations": "",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Unlocking the complex interplay between epigenetics and epitranscriptomics in neuropsychiatric disorders.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42803303/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42803303/",
        "doi": "https://doi.org/10.1093/brain/awag335",
        "journal": "Brain : a journal of neurology",
        "year": "2026",
        "author": "Dwivedi Y",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "DNA 메틸화·히스톤 변형이 크로마틴 구조를 변환하는 고전적 에피제네틱 기전을 정리",
          "m6A 변형이 ncRNA(carRNA, eRNA, miRNA, circRNA)를 통해 크로마틴 접근성·히스톤 변형·게놈 구조에 미치는 영향 기술",
          "eRNA의 R-loop 형성, m6A의 RNA 안정성 조절이 뉴런 신호 및 시냅스 가소성에 연결되는 경로 리뷰",
          "신경계 외 연구 결과를 신경정신 질환 모델에 적용 시 한계점 논의"
        ],
        "concepts": [
          "dna-methylation",
          "chromatin-accessibility",
          "brain-eqtl-grn",
          "atac-seq",
          "bisulfite-sequencing",
          "caqtl"
        ],
        "tldr": "DNA 메틸화·히스톤 변형 등 에피제네틱스와 m6A 기반 에피트랜스크립토믹스가 뇌 발달 및 신경정신 질환 위험에서 상호 조절하는 메커니즘을 종합 리뷰.",
        "question": "에피제네틱과 에피트랜스크립토믹 조절 층위가 어떻게 상호작용하여 신경정신 질환 위험을 결정하는가?",
        "key_result": "에피제네틱-에피트랜스크립토믹 쌍방향 상호작용이 신경정신 질환 위험·회복력의 핵심 결정 인자임을 제안; 구체적 수치 결과는 리뷰 논문이므로 원 연구들에 귀속됨.",
        "why_for_us": "DNA 메틸화(mQTL), 크로마틴 접근성(caQTL, ATAC-seq), 뇌 유전자 발현 조절(eQTL/GRN) 등 랩 관심 주제와 직결되며, 신경정신 질환 멀티오믹스 통합 연구의 배경 지식으로 활용 가능.",
        "limitations": "대부분의 분자 메커니즘 근거가 비신경계 시스템에서 도출되어 신경정신 질환 맥락 적용에 추가 검증 필요; 인과관계보다 상관관계 수준의 증거가 주를 이룸.",
        "reuse": "",
        "next_step": "신경정신 질환 동물/오가노이드 모델에서 에피제네틱-에피트랜스크립토믹 교차 조절의 직접적 인과 실험 필요"
      },
      {
        "title": "Genetic architecture of postpartum psychosis: from common to rare genetic variation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42135523/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42135523/",
        "doi": "https://doi.org/10.1038/s41380-026-03637-w",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Jung S",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "스웨덴 국가 레지스트리를 활용해 가족력 기반 유전율을 추정(55%)했다.",
          "All of Us Research Program WGS 데이터로 WGS 기반 유전율을 추정(46%)했다.",
          "240,009명(All of Us) 및 58,990명(Mount Sinai BioMe Biobank)에서 희귀 손상 변이 부담 분석을 수행해 HMGCR을 위험 유전자로 동정했다.",
          "상위 200개 후보 유전자가 양극성 장애, 조현병, 자가면역 질환과 공유 유전 경로를 갖는지 분석했다."
        ],
        "concepts": [
          "de-novo-variants",
          "epistasis"
        ],
        "tldr": "산후 정신증의 유전적 구조를 가족력 기반 및 WGS 기반 유전율 추정과 희귀 변이 분석으로 규명하고, HMGCR을 위험 유전자로 발굴했다.",
        "question": "산후 정신증(postpartum psychosis)의 유전적 구조에서 common variant와 rare variant가 각각 어떤 역할을 하는가?",
        "key_result": "가족력 기반 유전율 55%, WGS 기반 유전율 46% 추정; HMGCR 희귀 손상 변이가 산후 정신증 위험과 연관(FDR<0.05); 상위 후보 유전자의 17%가 양극성, 21%가 조현병과 공유.",
        "why_for_us": "희귀 변이 기반 유전율 추정 및 유전자 부담 분석 방법론이 랩의 GWAS/rare variant 분석 파이프라인에 참고 가능하다. 정신과 질환 유전 구조(SCZ 연관)도 관심 영역이다.",
        "limitations": "산후 정신증 자체의 GWAS 기반 common variant 분석이 제한적이며, 표본 규모가 희귀 변이 분석에는 여전히 작다.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Population-scale immune multiome atlas reveals regulatory disease mechanisms.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42816628/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42816628/",
        "doi": "https://doi.org/10.1038/s41586-026-11078-2",
        "journal": "Nature",
        "year": "2026",
        "author": "Kanai M",
        "rating": 5,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "1,108명 핀란드인 PBMC에서 snATAC-seq + snRNA-seq 페어드 측정(총 1,000만 세포)",
          "51,083 cis-eQTL(20,829 유전자), 338,100 cis-caQTL(210,584 피크) 매핑",
          "119,094 추정 인과 변이 및 593,765 peak-gene 연결 식별",
          "크로마틴→발현 연쇄 완성 변이의 질환 colocalization 분석",
          "MPRA(massively parallel reporter assay)로 10,428 fine-mapped QTL 기능 검증",
          "진화적으로 제한된 유전자에서 다층적 조절 완충(regulatory buffering) 메커니즘 분석"
        ],
        "concepts": [
          "caqtl",
          "colocalization",
          "credible-set",
          "cis-regulatory-element-mapping",
          "atac-seq",
          "chromatin-accessibility",
          "cell-type-annotation",
          "allele-specific-expression"
        ],
        "tldr": "1,108명 핀란드인의 면역세포 단일핵 ATAC+RNA 페어드 데이터로 대규모 cis-eQTL·caQTL을 동시에 매핑하고, 크로마틴→발현 연쇄를 통해 면역 질환 변이의 조절 기전을 해상도 높게 규명.",
        "question": "면역세포에서 유전변이가 크로마틴 접근성과 유전자 발현에 미치는 영향을 동시에 측정하면, 비코딩 질환 변이의 조절 기전을 어떻게 추적할 수 있는가?",
        "key_result": "크로마틴→발현 연쇄를 완성하는 변이는 크로마틴 효과만 있는 변이보다 질환 colocalization이 2배 높음. MPRA로 fine-mapped QTL의 조절 활성 확인. 제한된 유전자에서 크로마틴 접근성 변화는 정상 효과크기를 보이지만 발현 전달은 약하고 수많은 인핸서-유전자 연결을 통해 완충됨. TICAM1, RHOH(자가면역), TNRC18, IL21R(핀란드 농축 변이) 등 구체적 카스케이드 제시.",
        "why_for_us": "랩 핵심 관심사(eQTL, caQTL, fine-mapping, colocalization, single-cell multiome, 면역 자가면역)를 모두 포괄하는 플래그십 방법론+분석 논문. MPRA 기반 QTL 검증 + peak-gene 연결 + regulatory buffering 개념은 향후 자가면역 QTL 프로젝트에 직접 응용 가능.",
        "limitations": "핀란드인 단일 집단이라 다집단 transferability 제한. 세포유형별 세부 분석 깊이는 샘플 수에 따라 달라질 수 있음.",
        "reuse": "eQTL·caQTL 카탈로그, peak-gene 연결 데이터, fine-mapped 변이 목록 공개(초록에 명시 없음-데이터 공개 여부는 본문 확인 필요)",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-09-27",
    "count": 21,
    "papers": [
      {
        "title": "Machine learning and statistical methods for molecular quantitative trait loci.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42791384/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42791384/",
        "doi": "https://doi.org/10.1038/s41576-026-00990-y",
        "journal": "Nature reviews. Genetics",
        "year": "2026",
        "author": "Engelhardt BE",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "molQTL 매핑의 통계적 접근법(선형 혼합 모델, fine-mapping, colocalization 등)과 머신러닝 기반 접근법을 체계적으로 분류·비교",
          "대규모 코호트 및 단일세포 플랫폼 등 기술 발전에 따른 새로운 방법론 필요성 논의",
          "유전자 조절 맥락에서 molQTL 하류 분석(예: 인과 추론, 기능 해석)도 포괄"
        ],
        "concepts": [
          "molecular-qtl",
          "fine-mapping",
          "colocalization",
          "single-cell-eqtl",
          "pqtl-proteomics",
          "summary-statistics-methods",
          "mixed-model-association",
          "noncoding-regulatory-variants"
        ],
        "tldr": "molQTL 매핑에 사용되는 통계 모델 및 머신러닝 방법론을 종합 정리한 리뷰. eQTL·caQTL 등 다양한 분자 표현형에 대한 최신 방법론의 흐름과 한계를 정리.",
        "question": "유전 변이가 분자 표현형(유전자 발현, 염색질 접근성 등)에 미치는 효과를 어떻게 더 정확하고 강력하게 매핑할 수 있는가?",
        "key_result": "표준 molQTL 매핑의 한계를 보완하는 ML/통계 방법들이 증가하고 있으며, 단일세포·공간 트랜스크립토믹스 등 새로운 플랫폼과 결합해 분자 기전 이해가 심화되고 있음.",
        "why_for_us": "랩의 핵심 관심사인 eQTL/pQTL/caQTL/sQTL 분석 및 fine-mapping, colocalization 방법론을 모두 포괄하는 핵심 리뷰 논문. 방법론 선택과 파이프라인 설계에 직접 활용 가능.",
        "limitations": "리뷰 논문이므로 새로운 실험 결과나 검증 데이터 없음; 방법론의 실용적 비교 벤치마크 부재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Genetic factor analysis for characterizing phenome-wide patterns of genetic pleiotropy.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42778724/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42778724/",
        "doi": "https://doi.org/10.1038/s41588-026-02753-1",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Morrison J",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "GWAS 요약통계 기반으로 cross-trait 공유 유전인자를 추출하는 GFA(Genetic Factor Analysis) 방법론을 개발함.",
          "인자 수를 자동으로 결정하고, 샘플 중복을 보정하며, 인자 간 비직교성을 허용하는 설계를 채택함.",
          "관상동맥질환·2형 당뇨의 22개 공통 위험인자에 GFA를 적용해 15개 다면발현 구성요소로 유전성을 분해함.",
          "혈액세포 조성 표현형의 대규모 집합에 GFA를 적용하고, 결과를 다변수 MR에 활용하여 정밀도를 높임."
        ],
        "concepts": [
          "mendelian-randomization",
          "partitioned-heritability",
          "genetic-correlation",
          "gwas-association-testing",
          "summary-statistics-methods",
          "missing-heritability"
        ],
        "tldr": "다형질 유전인자분석(GFA)을 제안하여 GWAS 요약통계에서 cross-trait 유전적 다면발현 패턴을 자동으로 추출하고, 심혈관·대사 위험인자의 유전성을 15개 다면발현 구성요소로 분해함.",
        "question": "다수의 형질에 걸쳐 공유되는 유전적 연관성 패턴(다면발현)을 어떻게 체계적으로 분해하고, 이를 다변수 멘델리안 무작위화(MVMR)에 활용할 수 있는가?",
        "key_result": "22개 위험인자의 유전성이 15개 다면발현 인자로 분해되었으며, 샘플 중복 보정이 생물학적으로 해석 가능한 결과를 얻는 데 필수적임을 확인함. MVMR에 GFA 도입 시 추정 정밀도가 향상됨.",
        "why_for_us": "GWAS 다면발현 분해, 유전성 분할, 다변수 MR 등 랩의 핵심 관심사(pleiotropy, heritability partitioning, MR)와 직결되는 방법론 논문.",
        "limitations": "초록에 방법의 계산 복잡도·확장성 및 실제 바이오뱅크 적용 한계에 대한 상세 논의 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Clinical Uses of Common Genetic Variants Associated with Common Diseases.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42777243/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42777243/",
        "doi": "https://doi.org/10.1056/NEJMra2413201",
        "journal": "The New England journal of medicine",
        "year": "2026",
        "author": "Hunter DJ",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "GWAS가 밝힌 공통 성인 질환의 다유전자 구조를 개관",
          "PRS의 예측력·임상 유용성·현재 한계를 체계적으로 검토",
          "약물유전체학과 PRS를 결합한 임상 적용 시나리오 논의"
        ],
        "concepts": [
          "polygenic-risk-score",
          "gwas-association-testing",
          "drug-target-genetics",
          "missing-heritability",
          "genetic-architecture",
          "cross-ancestry-transferability",
          "summary-statistics-methods"
        ],
        "tldr": "인간 유전체 초안 발표 25주년 시점에서 GWAS·PRS·약물유전체학이 임상에 미친 영향과 앞으로의 활용 가능성을 비판적으로 정리한 리뷰.",
        "question": "수천 개의 소효과 공통 변이로 구성된 다유전자 위험점수(PRS)가 왜 아직 임상 현장에서 널리 쓰이지 못하는가, 그리고 저가 전장유전체 서열분석 시대에 어떻게 활용될 수 있는가?",
        "key_result": "PRS는 위험 예측에 통계적으로 유의미하나, 단독으로 임상 의사결정을 바꾸기에는 효과크기가 작고 조상 다양성·교육 격차·비용 등 장벽이 크다고 결론. 저가 WGS 확산 시 희귀 변이와 공통 변이를 통합한 복합 위험 모델 및 약물유전체학이 실질적 임상 가치를 가질 수 있다.",
        "why_for_us": "랩의 핵심 주제인 PRS, GWAS, drug target genetics, 유전자 구조(missing heritability) 전반을 아우르는 리뷰로, 연구 방향 설정 및 임상 번역 논의에 직접 활용 가능.",
        "limitations": "구체적 신규 데이터 없이 기존 문헌 기반 서술이며, PRS 성능 수치는 특정 형질·조상에 따라 크게 다름.",
        "reuse": "",
        "next_step": "저가 전장유전체 서열분석 시대에서 PRS와 약물유전체학을 결합한 임상 프레임워크 개발이 향후 과제로 제시됨."
      },
      {
        "title": "Genome-wide mapping of common and rare variant effects on adiposity across childhood.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42791368/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42791368/",
        "doi": "https://doi.org/10.1038/s41588-026-02772-y",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Kentistou KA",
        "rating": 4,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "객관적 측정 기반 소아 비만 형질(n=62,276) 및 회고적 소아 비만 형질 데이터를 활용한 연령층별 유전적 연관 분석 수행",
          "흔한 변이(common variant) 및 희귀 변이(rare variant) 효과 모두 분석"
        ],
        "concepts": [
          "genetic-architecture",
          "gwas-association-testing",
          "rare-variant-collapsing",
          "statistical-power-gwas",
          "missing-heritability"
        ],
        "tldr": "소아기 비만 관련 형질에 대해 연령층별 GWAS 및 희귀 변이 분석을 수행하여 성인 기반 결과와의 차이를 탐색한 대규모 유전체 연구.",
        "question": "소아기 비만의 유전적 구조는 성인과 어떻게 다르며, 성장 시기별로 비만 관련 유전 변이가 어떻게 변화하는가?",
        "key_result": "초록이 일부만 제공되어 수치적 결과는 확인 불가; 소아기 비만의 연령별 유전 효과 변화를 GWAS로 포착하려는 시도.",
        "why_for_us": "연령층별 GWAS 설계, rare variant collapsing, 비표준 GWAS 방법론 참고에 유용; 소아 발달 표현형에 대한 유전적 구조 이해에 활용 가능.",
        "limitations": "초록이 중간에 잘려 전체 결과 파악 불가; 소아 비만에 특화된 분석으로 질환 도메인 직접 관련도 낮음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Atlas of cell types and regulatory elements underlying human facial diversity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42786296/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42786296/",
        "doi": "https://doi.org/10.1038/s41588-026-02748-y",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Erickson AG",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "배아 6~11주에 걸쳐 단일세포 전사체(scRNA-seq), 크로마틴 접근성(scATAC-seq), 공간 전사체를 단일세포 해상도로 획득",
          "56개 세포 상태 및 간엽 아형과 이들의 유전자-인핸서 cis-조절 경관(landscape)을 시공간적으로 매핑",
          "안면 특성 GWAS와 유전자 발현 연관 분석, 자기상관(autocorrelation) 분석으로 공간 패터닝 유전자 동정",
          "PAX1 연결 인핸서의 마우스 기능 검증 수행"
        ],
        "concepts": [
          "spatial-transcriptomics",
          "noncoding-regulatory-variants",
          "gwas-association-testing",
          "fine-mapping",
          "molecular-qtl",
          "crispr-enhancer-mapping"
        ],
        "tldr": "인간 안면 발생 6~11주 배아를 대상으로 단일세포 전사체·크로마틴 접근성·공간 전사체를 통합한 멀티모달 아틀라스를 구축하고, 안면 형태 GWAS 변이의 세포-조절 기제를 규명했다.",
        "question": "게놈의 안면 형태 다양성은 어떤 세포 유형과 시공간적 조절 요소를 통해 매개되는가?",
        "key_result": "안면 형태와의 유전자 발현 연관은 초기 간엽 전구세포에서 가장 강하고 발생이 진행될수록 지역 제한적으로 변함. PAX1 인핸서가 마우스 골격 발달에 필수적임을 확인. 말초 신경이 상악(maxilla) 형태를 배아기에 미세 조정함을 세포 신호 상호작용 분석으로 제안.",
        "why_for_us": "단일세포 멀티오믹스(snRNA+snATAC+spatial) 통합 방법론, cis-조절 요소와 GWAS 변이 연결, 세포 유형별 유전자 조절 아틀라스 구축 등이 랩의 단일세포/epigenomics/GWAS fine-mapping 파이프라인과 직접 맞닿아 있음.",
        "limitations": "배아 안면 발생에 특화된 데이터셋으로 성인·질환 조직으로의 일반화 여부 불명확. 인핸서 기능 검증은 일부 유전자(PAX1)에만 국한.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The gene-regulatory evolution of the human skeleton.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42778609/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42778609/",
        "doi": "https://doi.org/10.1038/s41586-026-11053-x",
        "journal": "Nature",
        "year": "2026",
        "author": "Yan Y",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "연골세포에서 561,410개의 인간 유래 치환을 프로모터·인핸서 대상 MPRA로 기능 검증",
          "인간-유인원 하이브리드 세포를 골연골 전구세포로 분화시켜 시스-조절 발현 아틀라스 구축",
          "MPRA와 하이브리드 세포 데이터를 통합해 15,077개의 인간 특이적 조절 활성 loci 동정",
          "선택 신호 분석 및 인간 vs 비인간 유인원 관절 GAG 함량 비교"
        ],
        "concepts": [
          "mpra",
          "noncoding-regulatory-variants",
          "fine-mapping",
          "cross-species-cell-type-evolution"
        ],
        "tldr": "MPRA와 인간-유인원 하이브리드 세포를 결합해 인간 골격 진화를 이끈 시스-조절 변이를 게놈 전체 수준에서 지도화하고, 인간 특이적 글리코사미노글리칸(GAG) 억제가 퇴행성 골격 질환 취약성의 핵심임을 밝혔다.",
        "question": "인간 골격의 독특한 형태는 어떤 유전자-조절 변화에 의해 진화했는가?",
        "key_result": "인간 특이적 조절 변화로 세포외기질(ECM) 재편성이 광범위하게 일어났으며, 특히 GAG 생합성이 억제되어 인간 관절의 GAG 함량이 비인간 유인원 대비 약 3~4배 감소; 이 변화에 자연선택의 흔적이 확인됨.",
        "why_for_us": "MPRA를 이용한 대규모 시스-조절 변이 기능 검증 및 인간 특이적 조절 진화 분석 방법론이 우리 랩의 noncoding regulatory variant 해석·fine-mapping 연구에 참고 가능.",
        "limitations": "연골세포·골연골 전구세포 모델에 국한되어 다른 골격 세포 유형에서의 조절 변화는 다루지 못함; 하이브리드 세포 모델이 생체 내 환경을 완전히 재현하지 못할 수 있음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Interpreting human genetic variation at atomic resolution.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42768124/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42768124/",
        "doi": "https://doi.org/10.1038/s41588-026-02763-z",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Zimmermann MT",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "계산구조유전체학(CSG)이 지난 20년간 발전해 온 흐름을 정리",
          "서열 정보, 모티프·도메인, 분자구조, 분자동역학 시뮬레이션, 멀티오믹스 주석, AI 도구를 통합하는 프레임워크 제시",
          "변이를 기능장애 메커니즘에 따라 동시에 분류하는 접근법을 기술"
        ],
        "concepts": [
          "noncoding-regulatory-variants",
          "fine-mapping",
          "variant-to-cell-type",
          "saturation-genome-editing"
        ],
        "tldr": "계산구조유전체학(CSG)을 활용해 개인 유전변이의 기능을 원자 수준에서 해석하는 방법론적 관점 논문.",
        "question": "임상 시퀀싱과 대규모 유전체 이니셔티브로 발견된 변이들을 단순 통계적 주석이 아닌 분자 메커니즘 수준에서 어떻게 해석할 수 있는가?",
        "key_result": "CSG 통합 접근법이 유전변이 효과를 원자 해상도로 예측하고, 단백질·DNA·RNA·소분자 복합체 수준의 메커니즘 분류를 가능하게 한다는 개념적 증거 제시.",
        "why_for_us": "GWAS/fine-mapping 후보 변이의 기능적 해석 및 variant-to-mechanism 연결에 CSG 파이프라인을 참고할 수 있음.",
        "limitations": "Perspective 논문으로 새로운 실험적 검증 데이터는 제한적; 실제 임상 적용 범위 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single-nucleus atlas of cell-type specific genetic regulation in the human brain.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42778721/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42778721/",
        "doi": "https://doi.org/10.1038/s41588-026-02733-5",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Zeng B",
        "rating": 5,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "1,384명의 다조상 기증자로부터 560만 핵의 snRNA-seq 데이터를 생성하여 전전두피질 단핵 eQTL 아틀라스 구축.",
          "8개 주요 세포 클래스 및 27개 서브클래스 수준에서 다해상도 eQTL 분석을 수행.",
          "eQTL 변이와 알츠하이머병·조현병 등 질환 GWAS 변이의 colocalization 분석 수행.",
          "기증자 연령 범위를 활용한 발달궤적 추론을 통해 동적 eQTL(2,073개 유전자) 동정.",
          "1,655개 유전자의 trans-eQTL 효과를 확인하여 원거리 조절 지도 작성."
        ],
        "concepts": [
          "single-cell-eqtl",
          "molecular-qtl",
          "colocalization",
          "fine-mapping",
          "brain-eqtl-grn",
          "brain-cell-atlas",
          "variant-to-cell-type",
          "noncoding-regulatory-variants",
          "cell-type-deconvolution",
          "neurodevelopmental-trajectory",
          "partitioned-heritability",
          "cross-ancestry-transferability"
        ],
        "tldr": "인간 전전두피질의 140만 핵을 포함하는 단핵 다조상 eQTL 아틀라스를 구축하여 세포유형별·발달궤적별 유전적 조절 구조를 고해상도로 해석함.",
        "question": "인간 뇌에서 유전적 조절이 세포유형별로 어떻게 달라지며, 신경정신·신경퇴행 질환의 GWAS 변이를 어느 세포유형에 귀속시킬 수 있는가?",
        "key_result": "14,258개 유전자의 유전적 조절을 동정했으며, 981개(클래스 수준)·857개(서브클래스 수준)가 세포유형 특이적 조절 효과를 보임. 벌크 분석에서 감지되지 않은 AD·SCZ 관련 세포유형 특이적 유전자 다수 발굴.",
        "why_for_us": "단핵 eQTL, colocalization, 세포유형 특이성, 신경 질환 GWAS 기능 해석 등 랩 핵심 관심사와 완전히 일치하는 대규모 참조 아틀라스.",
        "limitations": "초록에 기능적 검증(CRISPR 등) 실험 결과 없음; 특정 희귀 세포 서브클래스에서의 검정력 한계에 대한 논의 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Photolabile oligonucleotides with topological light gradients enable spatially resolved single-cell transcriptomics and epigenomics.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42791355/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42791355/",
        "doi": "https://doi.org/10.1038/s41587-026-03328-5",
        "journal": "Nature biotechnology",
        "year": "2026",
        "author": "Piscopio RA",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "콜레스테롤-접합 광분해성 해시태그 올리고뉴클레오타이드(HTO)를 세포에 부착하는 방법 개발",
          "패턴화된 광노출(light exposure)로 세포 위치에 공간 바코드를 각인(stamp)",
          "표준 단일세포 멀티오믹 시퀀싱(snMultiome)과 결합하여 RNA + ATAC 동시 측정",
          "인간 embryoid에 적용하여 공간-후성유전 상태와 세포 프로그램 간 관계 분석"
        ],
        "concepts": [
          "spatial-transcriptomics",
          "molecular-qtl",
          "noncoding-regulatory-variants"
        ],
        "tldr": "광분해성 해시태그 올리고뉴클레오타이드와 패턴 광조사를 결합한 scSTAMP-seq으로 공간 좌표를 보존하면서 단일세포 멀티오믹스(RNA+ATAC)를 수행하는 새로운 방법론 개발.",
        "question": "표준 단일세포 플랫폼에서 공간 정보를 잃지 않으면서 단일세포 수준의 전사체·후성유전체를 동시에 측정할 수 있는가?",
        "key_result": "scSTAMP-seq을 통해 생세포 및 고정 세포 모두에서 공간 좌표가 인코딩된 단일세포 멀티오믹 데이터 획득 성공; 공간 조직화와 후성유전 상태가 세포 프로그램을 공동 조절함을 확인.",
        "why_for_us": "랩의 단일세포 멀티오믹스(snMultiome), 공간 트랜스크립토믹스, chromatin accessibility 분석 관심과 직접 부합하는 새로운 방법론; 파이프라인에 통합 시 세포 유형별 조절 분석 강화 가능.",
        "limitations": "현재 인간 embryoid에만 적용; 공간 해상도가 현존 spatial transcriptomics 전용 플랫폼 대비 상대적으로 낮을 수 있음; 초록에 상세 벤치마크 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single-cell analysis of chromatin accessibility in the human intestine identifies regulatory programs and clarifies genetic associations in Crohn's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42791370/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42791370/",
        "doi": "https://doi.org/10.1038/s41588-026-02755-z",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Zhao Y",
        "rating": 4,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "크론병 환자 23명과 정상인 16명의 장 조직(말단 회장, 상행 결장)에서 단일세포 ATAC-seq 수행",
          "557,310개의 후보 시스-조절 요소(cCRE) 아틀라스 구축",
          "세포 유형별·해부학적 위치별·맥락별 cCRE 특성화 및 GWAS fine-mapped 변이와 cCRE 겹침 분석(30개 변이 확인)",
          "heritability enrichment 분석으로 적응면역(T세포)·선천면역(중성구) 기여도 확인"
        ],
        "concepts": [
          "fine-mapping",
          "partitioned-heritability",
          "noncoding-regulatory-variants",
          "credible-set",
          "molecular-qtl",
          "variant-to-cell-type",
          "colocalization"
        ],
        "tldr": "크론병 환자 및 정상 장 조직에서 단일세포 수준의 chromatin accessibility 아틀라스를 구축하고, 크론병 GWAS 변이의 세포 유형별 조절 기능을 규명.",
        "question": "크론병 유전적 위험 변이가 어떤 세포 유형의 시스-조절 요소에 위치하며, 어떤 세포가 질환 유전적 위험에 주로 기여하는가?",
        "key_result": "크론병 유전적 위험은 주로 적응면역세포(T세포) 및 선천면역세포(중성구)의 chromatin accessibility에 농축되어 있으며, fine-mapped 비코딩 변이 30개가 cCRE 내에 위치.",
        "why_for_us": "caQTL/fine-mapping/partitioned heritability 분석과 직접 연관; 면역세포 유형별 조절 변이 해석 파이프라인 참고 가능. autoimmune 질환에도 응용 가능.",
        "limitations": "크론병에 특화된 아틀라스로 다른 IBD나 자가면역질환으로의 일반화 제한; 샘플 수(23명 환자)가 비교적 소규모.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Genetic landscape of an in vivo protein interactome.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42768123/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42768123/",
        "doi": "https://doi.org/10.1038/s41588-026-02747-z",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Besse S",
        "rating": 4,
        "emoji": "🧪",
        "domain": "단백체",
        "what_they_did": [
          "S. cerevisiae 인브레드 균주(~12,000 SNP)에서 61개 reporter PPI를 in vivo 측정",
          "PPI 강도에 연결된 protein-interaction QTL(piQTL) 매핑 수행",
          "trans-/cis-piQTL 비교 및 PPI 네트워크 위상과의 관계 분석",
          "비코딩 RNA, 3'UTR 내 piQTL 동정 및 pQTL·eQTL과의 중첩 비교"
        ],
        "concepts": [
          "molecular-qtl",
          "pqtl-proteomics",
          "noncoding-regulatory-variants",
          "epistasis"
        ],
        "tldr": "효모 인브레드 균주 패널에서 단백질-단백질 상호작용(PPI) 강도를 QTL로 매핑해 piQTL이라는 새로운 분자 QTL 유형을 제시.",
        "question": "자연 유전변이가 세포 내 단백질-단백질 상호작용 강도에 어떤 영향을 미치며, 이를 QTL 분석으로 포착할 수 있는가?",
        "key_result": "trans-acting piQTL이 cis보다 유의하게 풍부하고 효과크기가 더 컸음; piQTL은 eQTL보다 pQTL과 더 많이 중첩되어 전사 후 조절을 반영; 비코딩 RNA·3'UTR 변이도 코딩 SNP에 필적하는 효과 보유.",
        "why_for_us": "pQTL 방법론의 확장판으로서, 단백질 상호작용 수준의 QTL 개념을 인간 멀티오믹스·pQTL 연구에 적용할 수 있는 틀 제공.",
        "limitations": "효모 모델 시스템으로 인간 게놈으로의 직접 전이 가능성 불확실; reporter 기반 PPI 측정의 포화 범위 제한.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The role of senescence in kidney ageing, injury and fibrosis.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42778710/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42778710/",
        "doi": "https://doi.org/10.1038/s41581-026-01123-8",
        "journal": "Nature reviews. Nephrology",
        "year": "2026",
        "author": "Janas PP",
        "rating": 3,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "급성·만성 senescence의 생물학적 특성과 신장 맥락에서의 역할을 구분하여 개념 정리.",
          "신장 노화 및 CKD에서 만성 senescent 세포가 섬유화·백혈구 침윤·근섬유아세포 활성화에 기여하는 증거를 문헌으로 종합.",
          "전임상 senolytic 연구에서 신장 기능 보존 및 수명 연장 효과를 정리."
        ],
        "concepts": [],
        "tldr": "신장 노화·CKD에서 세포 노화(senescence)가 섬유화·기능 손상의 핵심 원인임을 정리하고, senolytic 전략의 치료 가능성을 리뷰함.",
        "question": "세포 노화(senescence)는 신장 노화와 CKD 진행에서 어떤 역할을 하며, senolytic 개입이 치료 전략이 될 수 있는가?",
        "key_result": "전 세계 약 8억 5천만 명이 영향받는 CKD에서 만성 senescent 상피세포 증가가 섬유화 드라이버임을 다중 증거로 지지. Senolytic 전략이 신장을 포함한 다수 장기에서 기능 보존·섬유화 감소를 보임.",
        "why_for_us": "랩 nephro 도메인(CKD)과 aging 관심사가 교차하는 리뷰; 신장 섬유화의 세포 수준 기전 이해에 도움.",
        "limitations": "임상시험 데이터 부족; 리뷰 논문이므로 자체 실험 결과 없음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Targeting ZMYND8 unleashes IL-2 signalling to override T cell exhaustion.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42778612/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42778612/",
        "doi": "https://doi.org/10.1038/s41586-026-11059-5",
        "journal": "Nature",
        "year": "2026",
        "author": "Wang Y",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "CD8+ T세포 고갈 맥락에서 ZMYND8의 기능적 역할을 조사함.",
          "ZMYND8 표적화가 IL-2 신호전달을 활성화하여 T세포 고갈을 역전시키는지 평가함."
        ],
        "concepts": [],
        "tldr": "ZMYND8을 억제하면 IL-2 신호가 활성화되어 고갈된 CD8+ T세포의 기능이 회복됨을 제시한 연구.",
        "question": "T세포 고갈을 극복하는 후성유전학적 표적으로 ZMYND8이 기능하며, IL-2 신호 경로를 통해 항종양 면역을 강화할 수 있는가?",
        "key_result": "초록이 불완전하게 제공되어 구체적 수치 확인 불가. ZMYND8 억제 → IL-2 신호 해방 → T세포 고갈 극복이라는 기전적 연결고리 제안.",
        "why_for_us": "랩의 cancer immunology(T cell exhaustion·TME) 관심사와 직결되는 후성유전-면역 기전 연구.",
        "limitations": "초록이 잘려 있어 구체적 실험 설계·결과·임상 관련성 평가 불가.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Transcriptomic Plasticity and Its Spatial Architecture Shape Melanoma Response to Immunotherapy and Its Combination With BRAF/MEKi.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42771837/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42771837/",
        "doi": "https://doi.org/10.1200/JCO-25-02766",
        "journal": "Journal of clinical oncology : official journal of the American Society of Clinical Oncology",
        "year": "2026",
        "author": "Shah K",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "IMspire150, BRIM, AVAST-M 등 다수 코호트의 임상·다중오믹스 데이터를 통합하여 전사 상태를 분류",
          "공간전사체 분석으로 종양미세환경(TME) 구조를 검증",
          "CDK7 억제제 전임상 민감도 실험 및 항-VEGF 치료 후향 분석 수행"
        ],
        "concepts": [
          "spatial-transcriptomics"
        ],
        "tldr": "멜라노마 환자에서 다중오믹스·공간전사체 분석으로 ICB 저항성 전사 상태 두 가지를 정의하고, 각 상태별 최적 치료 전략을 제시함.",
        "question": "멜라노마에서 면역관문억제제(ICB) 단독 또는 BRAF/MEK 억제제 병용 치료에 대한 반응/저항성을 결정하는 전사적 상태는 무엇인가?",
        "key_result": "ICB 저항성 상태 두 종류(분화형·미분화형) 식별; 분화형은 BRAF/MEK+ICB 병용에서 개선된 예후, 미분화형은 혈관생성·기질 프로그램 농축 및 항-VEGF 반응성, CDK7 억제에 민감.",
        "why_for_us": "공간전사체 분석 및 TME 다중오믹스 통합 방법론이 랩의 cancer immunology·T cell exhaustion·공간전사체 분석 관심사와 연결됨.",
        "limitations": "후향적 코호트 분석 포함, 인과관계 확립 한계; CDK7 억제는 전임상 수준.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Exploring the shared genetic architecture and causal relationship between childhood maltreatment and psychiatric disorders.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42768143/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42768143/",
        "doi": "https://doi.org/10.1038/s41380-026-03912-w",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Li N",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "CM 및 10개 정신질환 대규모 GWAS 요약통계를 수집",
          "LD score regression으로 유전상관 추정",
          "복합 귀무가설 하 다면발현(pleiotropy) 분석으로 공유 SNP 식별",
          "두 표본 및 두 단계 MR로 인과 효과 및 매개 경로 평가",
          "다중오믹스 통합으로 12개 다면발현 유전자 우선순위화"
        ],
        "concepts": [
          "genetic-correlation",
          "mendelian-randomization",
          "gwas-association-testing",
          "summary-statistics-methods",
          "partitioned-heritability",
          "fine-mapping",
          "molecular-qtl"
        ],
        "tldr": "아동기 학대(CM)와 10개 정신질환 간의 공유 유전 구조, 잠재적 인과 관계, 매개 경로를 GWAS 요약통계 기반의 유전상관·MR·다중오믹스 통합으로 체계적으로 분석.",
        "question": "아동기 학대는 정신질환 발생 위험을 인과적으로 높이는가, 그리고 이를 공유 유전 변이와 매개 경로 측면에서 어떻게 설명할 수 있는가?",
        "key_result": "CM은 10개 정신질환 모두와 유의한 양의 유전상관; PTSD와 가장 강함(rg=0.71); MR에서 CM→MDD(OR=1.61), 양극성장애(1.70), 조현병(2.33), ADHD(2.40), OCD(1.76), PTSD(1.24) 위험 증가 지지; 4,113개 공유 SNP → 167개 유전자; 12개 다면발현 유전자 신경발달·면역·신경신호 경로 농축; 생활습관·심리사회적 특성이 주요 매개변수로 제안.",
        "why_for_us": "GWAS 요약통계 기반 유전상관·MR·pleiotropy 분석·다중오믹스 통합 전 과정이 랩 핵심 방법론과 정확히 일치; 정신질환(MDD·SCZ·ASD) 도메인 커버.",
        "limitations": "MR 인과 추론은 가정 위반 가능성; 공유 SNP·유전자는 가설 생성 수준; 매개 분석은 직접 개입 연구 아님.",
        "reuse": "GWAS 요약통계(CM, 10개 정신질환) 재활용 가능; 공유 SNP 목록 및 다면발현 유전자 목록",
        "next_step": ""
      },
      {
        "title": "Long-Read sequencing in psychiatric omics: a systematic review of current evidence.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42791269/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42791269/",
        "doi": "https://doi.org/10.1038/s41380-026-03909-5",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Real Karia BT",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "PRISMA 가이드라인에 따라 2,166개 문헌 검색 후 14개 논문 최종 선정하여 체계적 리뷰 수행",
          "LRS의 게놈(SV·de novo 변이), 전사체(아이소폼·이배체), 후성유전체(대립유전자 특이적 메틸화) 적용 분야별 증거 종합"
        ],
        "concepts": [
          "missing-heritability",
          "structural-variants-gwas",
          "allele-specific-expression",
          "tandem-repeats",
          "brain-isoform-diversity",
          "de-novo-variants",
          "haplotype-phasing"
        ],
        "tldr": "정신질환(조현병, ASD, MDD 등) 연구에서 장기 읽기 시퀀싱(LRS)의 적용 현황을 PRISMA 기반 체계적 리뷰로 정리. LRS가 SV 검출, 전장 전사체, 대립유전자 특이적 메틸화 분석에서 기존 단기 읽기 대비 우월함을 입증.",
        "question": "장기 읽기 시퀀싱은 정신질환의 유전체·전사체·후성유전체 연구에서 기존 단기 읽기 대비 어떤 추가적 정보를 제공하는가?",
        "key_result": "LRS는 중간 크기 SV 및 반복 서열 내 역위 검출에서 SRS보다 우수; 대뇌 피질의 신규 아이소폼 다양성과 광범위한 alternative splicing 사건 규명; 정신질환 위험은 유전자 총 발현량 변화보다 아이소폼 불균형에서 기인함을 제시; GWAS 유의 loci 내 대립유전자 특이적 메틸화 매핑 가능.",
        "why_for_us": "랩의 neuro(MDD, ASD, SCZ) 연구와 missing heritability, structural variants, allele-specific expression, mQTL 관심사에 직결; LRS 기반 분석 도입 검토에 유용한 참고 자료.",
        "limitations": "최종 포함 논문 수가 14개로 매우 제한적; 기술 비용·접근성 문제로 대규모 코호트 연구 부재; 결과 일반화에 한계.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "A pericyte-to-myofibroblast transition links APOE4 to cerebrovascular degeneration.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42785300/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42785300/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.058",
        "journal": "Cell",
        "year": "2026",
        "author": "Schuldt BR",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "인간 뇌혈관 단일세포 전사체 아틀라스를 구축하여 APOE4 보인자와 비보인자를 비교",
          "APOE4 환자 및 마우스 뇌에서 근섬유아세포 유사 세포군 면역형광 확인",
          "TGF-β 신호 억제 실험으로 pericyte 회복 및 섬유화·아밀로이드 감소 효과 검증"
        ],
        "concepts": [
          "brain-cell-atlas",
          "brain-eqtl-grn",
          "variant-to-cell-type"
        ],
        "tldr": "APOE4가 뇌혈관 주위세포(pericyte)를 근섬유아세포(myofibroblast)로 전환시켜 혈관 아밀로이드 축적과 섬유화를 유발하며, TGF-β 억제로 이를 되돌릴 수 있다.",
        "question": "APOE4가 어떤 세포 메커니즘을 통해 알츠하이머 뇌혈관 병변을 일으키는가?",
        "key_result": "APOE4 보인자에서 pericyte 수 유의미하게 감소, 근섬유아세포 유사 세포군 출현; APOE4 pericyte가 fibronectin을 분비해 혈관 아밀로이드 축적 촉진; TGF-β 억제 시 pericyte 커버리지 회복 및 섬유화·아밀로이드가 APOE3 수준으로 감소",
        "why_for_us": "단일세포 전사체 아틀라스 기반 세포 유형 특이적 분석과 AD 유전 위험 인자(APOE4) 연구가 랩의 sc-RNA, 뇌 eQTL/GRN, AD 병인 관심과 직결됨",
        "limitations": "TGF-β 억제의 전신 부작용 및 임상 적용 가능성 미검증; 단일 세포 아틀라스의 샘플 다양성 제한",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Hippocampal AdipoR1 regulates the microglial response and delays disease progression in a mouse model of Alzheimer's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42778580/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42778580/",
        "doi": "https://doi.org/10.1038/s41380-026-03907-7",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Li J",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "APP/PS1 AD 마우스에서 해마 AdipoR1 발현 변화를 확인하고 knockdown/overexpression 실험을 수행",
          "In vitro·in vivo에서 AdipoR1이 미세아교세포 자가포식 및 지질 방울 축적에 미치는 영향 분석",
          "Aβ 제거, 시냅스 과식작용, 염증 인자 발현을 측정"
        ],
        "concepts": [
          "microglia-neuroimmune"
        ],
        "tldr": "알츠하이머 마우스 모델에서 해마 AdipoR1 과발현이 미세아교세포 자가포식 조절을 통해 지질 항상성을 회복시키고 Aβ 제거를 촉진하며 인지기능을 개선한다.",
        "question": "해마의 아디포넥틴 수용체 1(AdipoR1)이 AD 병태에서 미세아교세포 기능 및 인지기능에 어떤 역할을 하는가?",
        "key_result": "APP/PS1 마우스에서 해마 AdipoR1 발현 감소 확인; AdipoR1 과발현 시 인지기능 개선, 미세아교세포 활성화 억제, Aβ 제거 촉진, 시냅스 과식작용 감소; AdipoR1이 자가포식 조절을 통해 미세아교세포 내 비정상적 지질 방울 축적을 줄이는 메커니즘 규명.",
        "why_for_us": "랩의 microglia-neuroimmune 및 AD 병태생리 관심 영역에 해당하며, 미세아교세포 기능·지질 대사·신경면역 상호작용을 다루는 AD 분자 기전 논문으로 참고 가능.",
        "limitations": "인간 AD 조직 데이터 부재; 말초 아디포넥틴과 중추 AdipoR1 연계 메커니즘의 정량적 근거 부족.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Single cell RNA-sequencing reveals neuron type-specific vulnerabilities in a model of STXBP1-related disorder.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42768145/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42768145/",
        "doi": "https://doi.org/10.1038/s41380-026-03869-w",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Roig Adam A",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "Stxbp1 haploinsufficiency 마우스 체성감각피질에서 단일세포 RNA-seq 수행",
          "퓨로마이신 편입 측정으로 단백질 번역 속도 평가",
          "발작 부담과 번역 관련 유전자 발현 상관분석 수행"
        ],
        "concepts": [
          "single-cell-eqtl",
          "de-novo-variants",
          "neurodevelopmental-trajectory",
          "brain-cell-atlas"
        ],
        "tldr": "STXBP1 반수체기능부전 마우스 모델의 체성감각피질에서 단일세포 RNA-seq을 수행해 세포 유형별 전사체 취약성을 지도화하고, GABAergic 및 흥분성 뉴런의 시냅스·번역 관련 경로 이상을 규명.",
        "question": "STXBP1 haploinsufficiency는 뇌 세포 유형별로 어떻게 다른 전사체 변화를 초래하며, 이것이 E/I 불균형과 STXBP1-RD 표현형을 어떻게 설명하는가?",
        "key_result": "GABAergic(특히 Sncg 인터뉴런)·심층 피라미드 뉴런에서 가장 두드러진 전사체 변화; 흥분성 뉴런에서 억제성보다 시냅스 조절장애 더 심함; 세포 유형 간 DEG 중복 거의 없음; 발작 부담은 아교세포·뉴런의 번역 유전자 발현과 음의 상관 관계.",
        "why_for_us": "단일세포 전사체 분석을 통한 세포 유형별 취약성 매핑 접근법이 랩의 ASD·신경발달장애 관심사 및 sc-RNA 방법론과 직접 연관.",
        "limitations": "마우스 모델 기반 결과로 인간 STXBP1-RD에 대한 직접 번역 제한; 체성감각피질 한 영역에 국한.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Switching of transcriptional control from interferon regulatory factor 2 to interferon regulatory factor 1 drives innate immune cell activation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42772280/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42772280/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.049",
        "journal": "Cell",
        "year": "2026",
        "author": "Cadena C",
        "rating": 3,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "Irf2 결핍 마우스에서 피부 염증의 원인을 유전·세포 수준으로 규명",
          "크로마틴 프로파일링(ChIP 등)으로 IRF1·IRF2가 동일한 ISG 조절 부위를 점유함을 확인",
          "TLR 신호 후 Irf1 유도 및 SPOP-프로테아솜 경로에 의한 IRF2 분해 메커니즘 규명"
        ],
        "concepts": [
          "noncoding-regulatory-variants",
          "crispr-enhancer-mapping"
        ],
        "tldr": "IRF2가 항상성 조건에서 ISG 전사를 IRF1보다 약한 활성화인자로서 제한하지만, TLR 신호에 의해 IRF1이 유도되고 SPOP-프로테아솜 경로로 IRF2가 분해되면 IRF1 주도의 ISG 전사가 강화됨을 밝힘.",
        "question": "IRF2가 일부 염증 유전자를 활성화하면서도 피부 염증을 억제하는 역설적 기능의 분자 기전은 무엇인가?",
        "key_result": "IRF2는 IRF1보다 약한 전사 활성화인자로 동일 ISG 사이트를 경쟁적으로 점유해 ISG 전사를 제한하며, TLR 자극 후 IRF1 증가 및 SPOP 매개 IRF2 분해로 IRF1 주도 ISG 발현이 증폭되어 선천면역·자가염증이 강화됨.",
        "why_for_us": "자가면역(SLE, RA 등)에서 IFN 신호의 전사 조절 계층 구조를 이해하는 데 직접 관련되며, caQTL·ChIP-seq 분석 및 noncoding regulatory variant 해석에 참고할 수 있는 크로마틴 수준 전사인자 경쟁 모델을 제공함.",
        "limitations": "마우스 모델 중심이며 인간 자가면역 질환에서의 직접 검증은 제한적; SPOP 기질 특이성의 전체적 범위는 미규명.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The evolving landscape of drug targets.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42768085/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42768085/",
        "doi": "https://doi.org/10.1038/s41573-026-01530-3",
        "journal": "Nature reviews. Drug discovery",
        "year": "2026",
        "author": "Halip L",
        "rating": 3,
        "emoji": "📄",
        "domain": "기타",
        "what_they_did": [
          "2000년대 이후 승인 약물의 표적 수·유형 트렌드 분석",
          "소분자·생물제제·유전자치료 등 치료 양식별 표적 분포 정량화",
          "유전체·단백체 데이터가 표적 발굴에 기여한 사례 검토"
        ],
        "concepts": [
          "drug-target-genetics",
          "mendelian-randomization",
          "pqtl-proteomics"
        ],
        "tldr": "지난 25년간 약물 표적 지형의 변화를 정량적으로 추적한 리뷰. 현재 686개 생체분자가 1,702개 약물의 표적으로 파악됨.",
        "question": "유전체학·단백체학·치료 양식의 다양화가 신약 표적 지형을 어떻게 변화시켜 왔는가?",
        "key_result": "현재 1,702개 약물이 686개 생체분자를 표적으로 함; 유전체·단백체 기반 표적 발굴이 지난 25년간 급격히 확장됨.",
        "why_for_us": "MR 및 drug-target genetics 관점에서 인과적 표적 발굴의 배경 지식으로 활용 가능.",
        "limitations": "리뷰 논문으로 새로운 실증 분석 없음; 미래 예측 일부는 투기적.",
        "reuse": "",
        "next_step": ""
      }
    ]
  },
  {
    "date": "2026-09-20",
    "count": 25,
    "papers": [
      {
        "title": "All of Us diversity and scale yield context-dependent improvements in polygenic prediction.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42736379/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42736379/",
        "doi": "https://doi.org/10.1038/s41588-026-02734-4",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Tsuo K",
        "rating": 5,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "All of Us WGS 245,388명과 UK Biobank 데이터를 통합해 32개 형질·질환에 대한 다조상 PRS 훈련",
          "조상별(African, European 등) PRS 성능 지표 비교",
          "meta-analysis(AoU+UKB) vs. AoU 단독 훈련 전략 비교",
          "조상 분기(ancestry divergence)에 따른 PRS 정확도 감쇠 패턴 분석"
        ],
        "concepts": [
          "polygenic-risk-score",
          "cross-ancestry-transferability",
          "genetic-architecture",
          "gwas-association-testing",
          "summary-statistics-methods",
          "statistical-power-gwas",
          "missing-heritability"
        ],
        "tldr": "All of Us 245,388명 전장유전체서열과 UK Biobank를 결합해 32개 형질에 대한 다조상 PRS를 개발하고, 조상·방법론·유전구조가 PRS 성능에 미치는 영향을 체계적으로 평가.",
        "question": "다양한 조상 배경의 대규모 바이오뱅크 데이터가 다조상 PRS 정확도를 향상시키는가? 특히 과소대표 집단에서 어떤 조건(샘플크기 vs. 조상 다양성)이 더 중요한가?",
        "key_result": "다조상 훈련 데이터가 과소대표 집단의 PRS 정확도를 향상; 다각형성(polygenic) 형질에서는 메타분석이 유리하지만, 덜 다각형성인 형질에서는 AoU 단독이 African 조상 참여자에게 더 우수(조상-특이 효과 반영). 개인 PRS 정확도는 발견 GWAS와의 조상 분기에 선형으로 감소하나, 다조상 훈련으로 이 감쇠가 완화됨.",
        "why_for_us": "PRS 방법론·교차조상 이전가능성 연구의 핵심 참고문헌; 다조상 PRS 훈련 전략 선택 시 직접 인용 가능. cross-ancestry-transferability, polygenic-risk-score, genetic-architecture 개념과 직결.",
        "limitations": "AoU 내에서도 일부 조상 집단의 샘플 크기가 제한적; 32개 형질에 한정된 분석으로 모든 형질에 일반화 불확실.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "3D chromatin remodeling during domestication defines novel targets for crop improvement.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42748920/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42748920/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.038",
        "journal": "Cell",
        "year": "2026",
        "author": "Huang X",
        "rating": 3,
        "emoji": "🧬",
        "domain": "유전학·GWAS",
        "what_they_did": [
          "반야생 34개·재배 267개 면화의 집단 규모 Hi-C 프로파일링으로 pan-3D 게놈 아틀라스 구축",
          "Chromatin interactome-wide association study(CIWAS)로 TAD 재구성 105개·루프 재배선 58개 발굴",
          "서열 기반 모델링 및 돌연변이 분석으로 YY1 단백질의 3D 구조 조절 역할 검증"
        ],
        "concepts": [
          "noncoding-regulatory-variants",
          "partitioned-heritability",
          "gwas-association-testing",
          "credible-set"
        ],
        "tldr": "집단 규모 Hi-C 데이터를 활용해 면화 작물화 과정의 3D 게놈 재구성을 GWAS 방식(chromatin interactome-wide association study)으로 표현형과 연결하고, YY1이 3D 구조의 보존적 조절자임을 규명.",
        "question": "작물화 과정에서 3D 크로마틴 재구성이 어떻게 표현형 혁신에 기여하며, 이를 유전자형과 연결할 수 있는가?",
        "key_result": "CIWAS가 섬유 강도 유전력 추정치를 16%, 섬유 길이를 20% 향상; 작물화 선택 내 57%의 3D 형태 서명이 서열 수준 선택과 분리; YY1이 보존적 3D 게놈 조절자로 확인.",
        "why_for_us": "Hi-C 기반 chromatin interactome GWAS 방법론이 랩의 caQTL·noncoding regulatory variants·partitioned heritability 연구에 방법론적 참고가 됨.",
        "limitations": "식물(면화) 연구로 인간 질환 직접 적용에 한계; Hi-C 집단 분석의 실험 비용과 기술적 복잡성 높음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Type 1 interferon perturbates clonal competition by reshaping human blood development.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42745000/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42745000/",
        "doi": "https://doi.org/10.1038/s41588-026-02751-3",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Lama C",
        "rating": 4,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "MPN 환자의 HSC·전구세포·면역세포를 IFNα 치료 전후에 단세포 멀티오믹스(전사체 + 크로마틴 접근성)로 프로파일링",
          "정상 HSC와 돌연변이 HSC를 동시에 구분하여 각각의 분화 궤적, 면역표현형, 크로마틴 변화를 비교",
          "CALR- 및 JAK2-돌연변이별 IFNα 반응 차이를 세포주기 진입률과 분화 방향 측면에서 분석"
        ],
        "concepts": [
          "mosaic-chromosomal-alteration",
          "single-cell-eqtl",
          "caQTL",
          "noncoding-regulatory-variants"
        ],
        "tldr": "myeloproliferative neoplasm(MPN) 환자에서 IFNα 치료 전후 HSC를 단세포 멀티오믹스로 분석해, IFNα가 돌연변이 HSC의 클론 경쟁력을 어떻게 바꾸는지 밝힌 연구.",
        "question": "IFNα는 정상·돌연변이 조혈모세포(HSC) 각각의 분화 방향과 세포주기 진입에 어떤 차별적 영향을 미쳐 클론 경쟁을 변화시키는가?",
        "key_result": "IFNα는 HSC를 ① 항염증성 림프구 전구세포 확장 상태와 ② 염증성 골수 전구세포 상태 두 방향으로 동시에 활성화한다. 림프구 분화 증가가 MPN 특유의 골수 편향을 상쇄해 혈구 수를 정상화한다. CALR·JAK2 돌연변이 HSC는 염증성 골수 전구세포로의 분화에 저항성을 보여 IFNα 노출 시 클론 우위를 유지한다.",
        "why_for_us": "단세포 멀티오믹스(snRNA+ATAC)로 돌연변이·야생형 HSC를 동시 분석하는 방법론, 클론 동태(clonal fitness) 추적, 크로마틴 접근성 변화 해석이 우리 랩의 single-cell epigenomics·multiome 분석 역량과 직결된다. mosaic chromosomal alteration·caQTL·single-cell eQTL 연구에도 참조 가능.",
        "limitations": "단일 치료제(IFNα)에 국한되어 있고, 환자 코호트 규모 및 시계열 시점 수가 초록에 명시되지 않음. 기능적 검증(in vitro/in vivo)의 범위도 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "scBaseCount: An AI agent-curated, standardized, auto-updated single-cell data repository.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42753696/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42753696/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.025",
        "journal": "Cell",
        "year": "2026",
        "author": "Youngblut ND",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "SRA 전체를 마이닝하여 10x Genomics scRNA-seq 데이터셋을 AI 에이전트로 자동 발견·메타데이터 추출",
          "27개 생물체, 75개 조직에 걸쳐 5억 200만 개 세포를 균일한 파이프라인으로 처리",
          "인트론·엑손 reads 및 비코딩 유전자 발현을 모두 측정하도록 정렬 파이프라인 통일",
          "scBaseCount 공개 데이터베이스 및 AI 큐레이션 청사진 공개"
        ],
        "concepts": [
          "brain-cell-atlas",
          "cell-type-deconvolution"
        ],
        "tldr": "SRA 내 10x Genomics 단일세포 RNA-seq 데이터 전체를 AI 에이전트로 자동 탐색·메타데이터 추출·표준화 처리하여 5억 200만 개 세포로 구성된 scBaseCount 데이터베이스를 구축했다.",
        "question": "공개 시퀀싱 리포지터리(SRA)에서 단일세포 데이터를 자동으로 표준화하고 통합하려면 어떤 AI 기반 파이프라인이 필요한가?",
        "key_result": "현존 최대 공개 단일세포 유전자 발현 리포지터리 구축(502M+ 세포). 균일 처리로 실험 간 측정 일관성 향상 및 광범위한 표현형 다양성 확보.",
        "why_for_us": "랩의 단일세포 분석 파이프라인 구축 및 대규모 레퍼런스 데이터 활용 시 직접 참고 가능. 세포 유형 어노테이션, 배치 통합, 멀티오믹스 통합 연구에 유용한 자원.",
        "limitations": "10x Genomics 플랫폼에만 국한되어 있어 다른 단일세포 기술(Smart-seq 등)은 포함되지 않음. 메타데이터 자동 추출 오류 가능성 존재.",
        "reuse": "scBaseCount 데이터베이스 공개. 대규모 단일세포 모델 훈련 및 세포 유형 레퍼런스 구축에 재활용 가능.",
        "next_step": ""
      },
      {
        "title": "A world model of the virtual cell.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42753692/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42753692/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.042",
        "journal": "Cell",
        "year": "2026",
        "author": "Xing EP",
        "rating": 3,
        "emoji": "🔬",
        "domain": "단일세포",
        "what_they_did": [
          "Virtual Cell World Model(VCWM)의 개념, 아키텍처, 데이터 프레임워크, 학습 전략, 평가 원칙을 제안",
          "기존 생물학 foundation model들을 VCWM의 구성 요소로 활용하는 방안 논의",
          "행동 조건부 시뮬레이션·반사실적 추론·장기 계획을 지원하는 AI 패러다임을 세포 생물학에 적용"
        ],
        "concepts": [
          "perturb-seq",
          "spatial-transcriptomics"
        ],
        "tldr": "가상 세포(Virtual Cell)를 구현하기 위한 world model 아키텍처—세포 상태를 표현하고 유전·화학·환경 개입 하에서 분자·구조·형태적 결과를 시뮬레이션—를 제안한 비전 논문.",
        "question": "세포 생물학 실험의 조합 폭발 문제를 극복하기 위해 AI world model로 세포의 동적 상태와 개입 효과를 디지털로 시뮬레이션할 수 있는가?",
        "key_result": "실험적 결과 없음; VCWM이 특정 엔드포인트 예측 모델과 달리 세포 시스템 자체를 모델링하여 개입이 진화하는 상태를 통해 전파되도록 설계됨을 개념적으로 제시.",
        "why_for_us": "단일세포 RNA/ATAC 및 perturb-seq 데이터를 활용하는 랩에서 세포 상태 예측·개입 설계 연구의 장기 방향으로 참고 가치가 있음.",
        "limitations": "비전 논문으로 실증적 구현·벤치마크 부재; 실제 생물학적 복잡성에서의 한계 미검증.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Gene regulatory mechanisms downstream of DNA methylation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42754729/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42754729/",
        "doi": "https://doi.org/10.1038/s41576-026-01008-3",
        "journal": "Nature reviews. Genetics",
        "year": "2026",
        "author": "Buckley TJ",
        "rating": 4,
        "emoji": "🧫",
        "domain": "후성유전·크로마틴",
        "what_they_did": [
          "메틸화 리더(reader) 단백질의 종류와 기능을 체계적으로 정리",
          "전사인자가 메틸화를 해석해 크로마틴 접근성을 조절하는 기전 검토",
          "포유류와 식물에서 메틸화-의존적 전사 억제·활성화 비교",
          "메틸화와 히스톤 변형 등 병렬 후성유전 시스템 간 상호작용 고찰"
        ],
        "concepts": [
          "molecular-qtl",
          "noncoding-regulatory-variants",
          "allele-specific-expression"
        ],
        "tldr": "DNA 메틸화가 전사 조절에 영향을 미치는 하위(downstream) 기전—리더 단백질, 전사인자, 크로마틴 구조 재편—을 포유류·식물을 아울러 종합 리뷰함.",
        "question": "DNA 메틸화 표지는 어떤 단백질/복합체를 통해 크로마틴 구조와 전사 프로그램을 변화시키는가?",
        "key_result": "전사적·후성유전적 상태는 중첩·계층화된 메틸화 의존 기전들의 부분적 중복으로부터 견고성을 얻음. 리더 단백질이 효과기 복합체를 유도해 메틸화 패턴을 유지하거나 크로마틴 접근성을 조절함.",
        "why_for_us": "mQTL/caQTL 분석 및 메틸화 기반 멀티오믹스 통합 연구의 생물학적 배경 이해에 직접 기여. 자가면역·신경계 질환에서 후성유전 조절 연구와도 연결됨.",
        "limitations": "리뷰 논문으로 원천 실험 데이터 없음. 포유류-식물 간 직접 비교의 해석적 한계.",
        "reuse": "초록에 명시 없음.",
        "next_step": "초록에 명시 없음."
      },
      {
        "title": "Encoded and non-genetic protein variants expand human functional proteome.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42742175/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42742175/",
        "doi": "https://doi.org/10.1038/s41586-026-11124-z",
        "journal": "Nature",
        "year": "2026",
        "author": "Tretyachenko V",
        "rating": 4,
        "emoji": "🧪",
        "domain": "단백체",
        "what_they_did": [
          "29개 건강한 인간 조직 유래 대규모 프로테오게노믹스 데이터셋을 구축·분석",
          "이형접합성, 체세포 돌연변이, 전사 오류, 번역 오류 등 각 단계별 변이 기원을 구분하는 분석 파이프라인 적용",
          "7,215개 고유 단일 아미노산 치환을 포함한 13,910개 변이체를 신뢰도 높게 국소화 및 정량화",
          "변이체의 기능적 결과를 평가하는 방법론 개발"
        ],
        "concepts": [
          "proteomics-quantification",
          "pqtl-proteomics",
          "mass-spectrometry-proteomics",
          "allele-specific-expression",
          "dda-vs-dia"
        ],
        "tldr": "29개 건강한 인간 조직의 대규모 프로테오게노믹스 데이터셋에서 이형접합성·체세포 돌연변이·전사/번역 오류 유래 단일 아미노산 치환 변이체 13,910개를 발굴하여, 인간 기능적 프로테옴이 유전체 서열 이상으로 훨씬 다양함을 보임.",
        "question": "센트럴 도그마의 각 단계(DNA→RNA→단백질)에서 발생하는 변이가 단일 인간 프로테옴 내에 어느 정도의 다양성을 만들어내는가?",
        "key_result": "단일 인간 프로테옴 내에 13,910개의 신뢰도 높은 변이 위치(7,215개 고유 단일 아미노산 치환)가 공존하며, 이는 기존 유전체 서열만으로 예측되던 프로테옴 다양성을 대폭 상회함.",
        "why_for_us": "pQTL 및 프로테오믹스 통합 분석에서 단백질 변이체의 출처(유전적 vs 비유전적)를 구분하는 것이 중요한 랩 연구와 직접 관련; 프로테오게노믹스 방법론 및 proteomics-quantification 개념 확장에 활용 가능.",
        "limitations": "건강한 조직만 분석하여 질환 상태에서의 변이체 다양성 추론이 제한적; 비유전적 변이체(전사/번역 오류)의 기능적 의의 검증이 초록 수준에서 명확히 기술되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Faecalibacterium prausnitzii EXL01 Strain for the prevention of multiple-recurrent Clostridioides difficile Infection.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42753987/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42753987/",
        "doi": "https://doi.org/10.1053/j.gastro.2026.09.002",
        "journal": "Gastroenterology",
        "year": "2026",
        "author": "Benech N",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "마우스 CDI 모델에서 EXL01의 C. difficile 부하 및 장 염증 감소 효과 검증",
          "다기관 오픈라벨 단일군 1상 임상시험(n=6, ≥3회 CDI 삽화 성인)에서 8주 EXL01 경구 투여",
          "종단 분변 샘플에 쇼트건 메타게노믹스 + 대사체학 적용",
          "in vitro에서 EXL01의 담즙산 탈포합(deconjugation) 능력 확인",
          "결과를 매칭된 FMT 코호트와 비교"
        ],
        "concepts": [
          "functional-profiling",
          "strain-level-profiling",
          "amplicon-vs-shotgun"
        ],
        "tldr": "단일 공생균 주(Faecalibacterium prausnitzii EXL01)를 이용해 재발성 C. difficile 감염(rCDI) 6명에서 안전성과 재발 억제(83.3%)를 확인하고, 쇼트건 메타게노믹스+대사체학으로 담즙산·단쇄지방산 복원 기전을 규명.",
        "question": "분류학적 복잡성 없이 단일 균주로 rCDI 생태계 기능을 회복하고 재발을 막을 수 있는가?",
        "key_result": "6명 중 5명(83.3%)이 8주 시점 무재발. 처리 관련 중대 이상반응 없음(grade 1-2만). EXL01 정착은 1차 담즙산 감소·2차 담즙산 증가·부티레이트 생산 증가와 상관. 분류학적 회복이 제한적임에도 기능적 복원 달성.",
        "why_for_us": "쇼트건 메타게노믹스 + 대사체학 통합 분석 방법론이 랩 관심 영역(metagenomics, metabolomics)과 일치. 마이크로바이옴 기능 복원 vs. 분류학적 복원의 해리는 기능적 프로파일링 관련 개념에 유용한 사례.",
        "limitations": "임상 n=6으로 통계적 결론 제한. 오픈라벨 단일군 설계로 위약 효과 배제 불가. 대조 임상시험은 진행 중.",
        "reuse": "초록에 명시 없음.",
        "next_step": "대조 임상시험(NCT06306014) 진행 중."
      },
      {
        "title": "Gut single-microbe landscape in patients with major depressive disorder and bipolar disorder.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42736349/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42736349/",
        "doi": "https://doi.org/10.1038/s41380-026-03882-z",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Chen Y",
        "rating": 3,
        "emoji": "🦠",
        "domain": "마이크로바이옴",
        "what_they_did": [
          "MDD 5명, BD 5명, 건강대조군 5명 장내 미생물 샘플에 droplet 기반 smRNA-seq2 적용",
          "33,174개 단일 미생물 세포를 37개 클러스터로 비지도 군집화",
          "산화 스트레스·대사 유전자(sodB, mdh2, eno2) 및 스트레스 반응 유전자(htpG_1, groL, dnaK, clpB) 발현 차이 분석",
          "ko03110(샤페론·단백질 접힘) 경로의 종 특이적 패턴 분석"
        ],
        "concepts": [
          "functional-profiling",
          "alpha-diversity",
          "compositional-data-analysis",
          "strain-level-profiling"
        ],
        "tldr": "단일 미생물 RNA 시퀀싱(smRNA-seq2)을 MDD·BD·건강대조군 장내 미생물에 적용하여 33,174개 단일 미생물 세포의 전사 아틀라스를 구축한 탐색적 연구.",
        "question": "단일 미생물 수준의 RNA-seq으로 MDD·BD 환자 장내 미생물의 기능적·표현형적 이질성을 포착할 수 있는가?",
        "key_result": "질환군 간 종 조성 및 전사 패턴 차이 확인; Clostridium_Q sp.는 건강군에서 증가, Enterocloster sp.·Fusicatenibacter saccharivorans는 BD에서 상승, Phocaeicola dorei는 MDD에서 감소.",
        "why_for_us": "단일 미생물 RNA-seq이라는 신규 방법론이 메타지노믹스 툴킷 확장에 참고가 되며, MDD 관련 미생물 기능 이질성은 우리 랩 neuro-microbiome 연구와 연계 가능.",
        "limitations": "샘플 수 극소(각 군 5명), 탐색적 연구로 인과 관계 불명, 더 큰 코호트 검증 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Epidemiology, mechanisms and clinical implications of heat-related kidney disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42749859/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42749859/",
        "doi": "https://doi.org/10.1038/s41581-026-01126-5",
        "journal": "Nature reviews. Nephrology",
        "year": "2026",
        "author": "McMullen L",
        "rating": 3,
        "emoji": "🫘",
        "domain": "신장",
        "what_they_did": [
          "고온과 신장 이환율 간의 역학 데이터를 종합 검토",
          "직업적·농업적 코호트에서 열 스트레스 신장 손상과 CKD 연관성 분석 문헌 고찰",
          "열 취약성의 구조적 결정요인(주거 환경, 직업 노출, 냉방 접근성) 및 생리적 취약성(연령, 동반 질환) 정리",
          "CKD 환자 대상 개별화된 열 위험 완화 근거 및 정책 대응 방향 제시"
        ],
        "concepts": [],
        "tldr": "열 노출이 신장 건강에 미치는 역학·기전·임상적 함의를 체계적으로 리뷰하고, 기후변화 맥락에서 CKD 환자군의 이중 위협과 불평등 문제를 조명함.",
        "question": "기후변화로 인한 열 노출이 CKD 발생·진행에 얼마나 기여하며, 고위험군을 어떻게 보호할 수 있는가?",
        "key_result": "고온은 급성 신장 손상 및 CKD 이환율 증가와 일관되게 연관됨. CKD 환자는 열 사건 시 급성 이환과 신기능 가속 감소의 이중 위협에 노출되며, 현재의 임상 근거는 주로 건강한 자원자 연구에서 외삽된 것임.",
        "why_for_us": "신장 도메인(nephro) 연구 맥락에서 CKD의 환경적 위험 인자를 이해하는 배경 리뷰로 활용 가능. 유전-환경 상호작용 연구 및 CKD GWAS 해석 시 환경 공변량 고려에 참고.",
        "limitations": "광범위 인구에서의 CKD 발생·진행에 대한 열 기여도는 아직 불충분하게 규명됨. 임상 근거가 건강한 지원자 데이터에서 외삽된 것으로 CKD 환자 특이적 지침 부재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Tahoe-100M: Mapping drug-induced molecular phenotypes at single-cell resolution.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42753697/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42753697/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.035",
        "journal": "Cell",
        "year": "2026",
        "author": "Zhang J",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "Mosaic 플랫폼으로 유전적으로 다양한 세포주를 '세포 빌리지'로 다중화하여 배치 효과를 최소화",
          "50개 암 세포주 × 1,100 약물-용량 조건에서 1억 개 단일세포 전사체 생성",
          "증식·세포독성·세포주기·계통 취약성 등 세포 표현형을 정량화",
          "경로 기반 시그니처로 약물 유도 발현 프로그램, 작용 기전 분류, 오프-타겟 활동 및 내성 관련 적응 스트레스 반응 규명"
        ],
        "concepts": [
          "perturb-seq",
          "drug-target-genetics"
        ],
        "tldr": "50개 암 세포주에 1,100가지 약물·용량 조건을 처리한 1억 개 단일세포 전사체 퍼터베이션 아틀라스(Tahoe-100M)를 구축, 약물 작용 기전·내성 기전·세포 운명 이질성을 체계적으로 분석했다.",
        "question": "대규모 단일세포 약물 퍼터베이션 데이터를 통해 약물 반응의 분자적 표현형과 세포 이질성을 어떻게 포괄적으로 특성화할 수 있는가?",
        "key_result": "약물이 세포를 분기된 운명 또는 수렴된 상태로 유도하는지 집단 수준에서 특성화 가능함을 보였으며, 경로 시그니처로 작용 기전 분류 및 내성 관련 스트레스 반응을 노출했다.",
        "why_for_us": "단일세포 퍼터베이션 아틀라스는 랩의 single-cell 멀티오믹스, 암 면역학, 약물 표적 유전학 연구와 직결되며, 대규모 공개 데이터를 재분석하거나 AI 모델 훈련에 활용 가능하다.",
        "limitations": "세포주 기반 데이터라 in vivo 종양 미세환경과의 괴리가 있음. 단일 오믹스(전사체)만 측정하여 단백체·후성유전체 변화는 반영 안 됨.",
        "reuse": "Tahoe-100M 데이터셋 공개. AI 프레임워크 훈련 및 유전자 조절 네트워크 모델링에 재활용 가능.",
        "next_step": ""
      },
      {
        "title": "Viral mimicry escape as a necessary feature of malignant transformation.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42744865/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42744865/",
        "doi": "https://doi.org/10.1038/s41568-026-00977-1",
        "journal": "Nature reviews. Cancer",
        "year": "2026",
        "author": "Chen R",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "암 관련 DNA 메틸화·히스톤 변형·스플라이싱·RNA 가공 변화가 TE 재활성화와 면역원성 핵산 축적을 야기하는 기전 정리",
          "암세포의 바이러스 모방 억제 전략(후성유전적 재억제, RNA 편집, 핵산 분해, 인터페론 신호 감쇠) 체계적 리뷰",
          "바이러스 모방 탈출을 암 개시·진행의 보편적 필수 과정으로 개념화하고 면역치료와의 병용 가능성 제시"
        ],
        "concepts": [
          "noncoding-regulatory-variants",
          "allele-specific-expression"
        ],
        "tldr": "암세포가 정상적으로 침묵된 전이인자(TE)·내인성 레트로바이러스 등을 재활성화해 항바이러스 반응(바이러스 모방)을 유발하고, 이를 억제(탈출)하는 것이 악성 형질전환의 필수 과정임을 주장하는 리뷰.",
        "question": "암세포는 어떻게 transposable element(TE) 유래 면역원성 핵산이 촉발하는 '바이러스 모방(viral mimicry)' 억제 면역 감시를 회피하는가?",
        "key_result": "바이러스 모방 탈출은 암 형질전환의 필수 단계로, DNMT·HDAC 등의 후성유전 경로와 인터페론 신호 억제가 핵심 메커니즘이다. 이를 치료 표적으로 활용하면 면역치료 병용 시 시너지가 기대된다.",
        "why_for_us": "HERV·TE 재활성화와 자가면역(autoimmune) 및 암 면역의 교차점이 우리 랩 HERV 관심사와 일치. 특히 epigenetic dysregulation → HERV reactivation → 면역 활성화 경로가 직접 관련.",
        "limitations": "리뷰 논문으로 독자적 실험 데이터 없음. 특정 암종·TE 서브패밀리에 대한 일반화 가능성 검토 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Targeting BLVRB Overcomes Immunosuppression and Potentiates Immunotherapy in Monocytic Acute Myeloid Leukemia.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42742315/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42742315/",
        "doi": "https://doi.org/10.1158/2159-8290.CD-26-0447",
        "journal": "Cancer discovery",
        "year": "2026",
        "author": "Mo Z",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "원발성 AML 샘플에 대해 단세포 멀티오믹스(scRNA + 추가 오믹스) 분석을 수행하여 면역억제 지형을 규명",
          "BLVRB를 면역억제성 단핵구성 AML 세포의 마커로 동정",
          "BLVRB 결핍 시 면역조절 유전자 발현 감소 및 T세포 세포독성 감수성 증가를 세포주·PDX 모델에서 검증",
          "BLVRB-MAFB 전사인자 축에 의한 면역억제 유전자 발현 조절 기전을 규명",
          "소분자 Tamibarotene이 BLVRB를 표적으로 CAR-T 및 항-PD-1 효능을 향상시킴을 확인"
        ],
        "concepts": [
          "single-cell-eqtl",
          "variant-to-cell-type"
        ],
        "tldr": "단세포 멀티오믹스로 단핵구성 AML의 면역억제 지형을 해독하고, BLVRB를 핵심 면역억제 마커로 동정하여 CAR-T·항-PD-1 병용 효능을 높이는 치료 타깃으로 제시함.",
        "question": "단핵구성 AML에서 면역억제를 주도하는 분자 드라이버는 무엇이며, 이를 표적화하면 면역치료 효과를 개선할 수 있는가?",
        "key_result": "BLVRB 고발현이 단핵구성 AML의 면역억제 표현형을 규정하며, Tamibarotene 처리 시 CAR-T·항-PD-1 병용 효능이 세포주 및 PDX 모델에서 유의하게 향상됨.",
        "why_for_us": "단세포 멀티오믹스 분석 방법론과 암 면역(T세포 탈진·TME) 관심에 직결되는 논문; 종양 미세환경 내 면역억제 세포 동정에 단세포 오믹스를 활용한 사례로 참고 가능.",
        "limitations": "단핵구성 AML에 국한된 연구로 다른 AML 아형 또는 고형암으로의 일반화 여부 불명확; in vivo 효능 데이터가 PDX 모델에 한정.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Spatial analysis reveals the evolving organization of IDH-mutant glioma.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42735681/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42735681/",
        "doi": "https://doi.org/10.1016/j.ccell.2026.08.005",
        "journal": "Cancer cell",
        "year": "2026",
        "author": "Hoefflin R",
        "rating": 3,
        "emoji": "🎗️",
        "domain": "암",
        "what_they_did": [
          "IDH 돌연변이 신경교종 88개 조직 절편에 공간 전사체(ST) 및 공간 단백체 적용, 3개 시점에 걸쳐 분석",
          "저등급 종양에서 피질-백질 경계부의 기능적 장벽 역할 확인",
          "OPC 유사 악성 세포의 경계 침범 패턴 분석",
          "고등급 종양에서 저산소증 주도 공간 구조 확인(IDH-wild-type 교모세포종과 유사)"
        ],
        "concepts": [
          "spatial-transcriptomics",
          "cell-type-deconvolution"
        ],
        "tldr": "IDH 돌연변이 신경교종에서 공간 전사체·단백체를 결합하여 조직학적 등급별 종양 공간 조직화 원리를 규명한 연구.",
        "question": "IDH 돌연변이 신경교종에서 종양 등급에 따른 공간적 세포 구성과 미세환경 상호작용은 어떻게 달라지는가?",
        "key_result": "저등급 종양: 뇌 해부학 주도 공간 구조 및 피질-백질 기능 경계 존재; 중간 등급: 비조직화; 고등급: 저산소증 주도 구조로 등급-공간 조직화 2축 프레임워크 제시.",
        "why_for_us": "공간 전사체+단백체 통합 방법론 및 종양 미세환경 분석 전략이 우리 랩 멀티오믹스 통합·cancer immunology 연구에 참고가 됨.",
        "limitations": "단일 종양 유형(IDH-mut 신경교종)에 국한, 인과적 기전 미확정.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "APOE-stratified genome-wide association analyses provide insights into the genetic etiology of Alzheimers's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42736378/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42736378/",
        "doi": "https://doi.org/10.1038/s41588-026-02713-9",
        "journal": "Nature genetics",
        "year": "2026",
        "author": "Thomassen JQ",
        "rating": 5,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "90개 이상의 기존 AD GWAS 위험 유전자좌를 배경으로 APOE ε2/ε3/ε4 유전형별 층화 분석 수행",
          "APOE 유전형에 따른 유전-환경 상호작용(이형성) 검정",
          "층화 분석으로 새로운 유전자좌 및 APOE 유전형 특이적 효과 확인"
        ],
        "concepts": [
          "gwas-association-testing",
          "fine-mapping",
          "genetic-architecture",
          "credible-set",
          "partitioned-heritability"
        ],
        "tldr": "APOE ε2/ε3/ε4 유전형으로 층화한 GWAS를 수행하여 알츠하이머병의 유전적 이질성과 새로운 위험 유전자좌를 규명한 대규모 연구.",
        "question": "APOE 유전형별로 AD GWAS를 층화하면 전체 분석에서 놓쳤던 유전적 위험 요인을 발굴할 수 있는가?",
        "key_result": "APOE 유전형 층화 GWAS를 통해 APOE-의존적 유전 구조를 해명하였으며, 기존 전체 분석 대비 추가적인 위험 유전자좌 발굴(구체적 수치는 초록에 미기재).",
        "why_for_us": "AD GWAS 층화 전략, fine-mapping, 유전적 이질성 분석은 우리 랩의 GWAS/QTL/fine-mapping 파이프라인과 직접 연결되며, 신경 질환 도메인에서의 방법론적 참고 사례.",
        "limitations": "초록에 구체적인 샘플 수, p값, 새 유전자좌 수 등 수치가 명시되지 않음.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Transcriptome-based classification in mice with ASD-risk mutations.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42752124/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42752124/",
        "doi": "https://doi.org/10.1126/science.adz6688",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Roh JD",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "17개 ASD 위험 돌연변이 마우스 계통에 대해 성별 균형을 맞춘 1008개 전전두피질 bulk RNA-seq 프로파일을 생성",
          "두 개의 상반된 전사체 상태(그룹1, 그룹2) 분류 체계 수립",
          "그룹 간 성별 편향, 지역 특이성, 발달 안정성, 세포 유형 리모델링, 플루옥세틴/리튬 반응 차이 분석",
          "단핵 RNA-seq(snRNA-seq)으로 세포 유형별 모듈 분석 및 bulk 전사체 패턴과의 대응 확인"
        ],
        "concepts": [
          "de-novo-variants",
          "single-cell-eqtl",
          "neurodevelopmental-trajectory",
          "sex-differences-psychiatric",
          "brain-cell-atlas"
        ],
        "tldr": "ASD 위험 돌연변이를 가진 17개 마우스 계통에서 1008개 전전두엽 RNA-seq 프로파일을 수집해 두 가지 대립적 전사체 상태(그룹1/2)를 발견하고, 단핵 RNA-seq으로 세포 유형 수준의 재편성을 분석함.",
        "question": "1200개 이상의 ASD 위험 유전자가 전사체 수준에서 공통된 분자적 패턴을 가지는가?",
        "key_result": "그룹1은 그룹2보다 더 광범위한 세포 유형 리모델링을 보였으며, 시냅스 방향성이 보존된 하위그룹을 식별함. 독립적인 마우스 계통도 이 분류 체계로 분류 가능.",
        "why_for_us": "ASD 유전 구조와 분자적 계층화(molecular stratification)에 관한 연구로, 단일세포 전사체·유전자 발현 모듈·신경발달 표현형 연계 분석에 직접적으로 연관됨. de novo 변이·세포 유형 특이적 eQTL 해석에도 활용 가능.",
        "limitations": "마우스 모델 기반으로 인간 ASD에 대한 직접 일반화에는 한계가 있음. 분류 기반의 계층화가 임상적 표현형과 어떻게 연결되는지 불명확.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The genetic overlap between schizophrenia and major depression with cognitive function.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42749774/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42749774/",
        "doi": "https://doi.org/10.1038/s41380-026-03887-8",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Su Q",
        "rating": 4,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "SCZ(N=175,799), MDD(N=2,622,273), 인지 4종 형질 GWAS 요약 통계량 통합",
          "LD score regression으로 유전 상관 추정",
          "Bayesian colocalization으로 공유 유전 영역 탐색",
          "유전자 매핑 및 과대표현 분석(ORA)으로 경로 분석"
        ],
        "concepts": [
          "genetic-correlation",
          "colocalization",
          "gwas-association-testing",
          "summary-statistics-methods",
          "fine-mapping"
        ],
        "tldr": "SCZ·MDD와 인지 기능 간의 공유 유전 구조를 대규모 GWAS 통계량 통합(LD score regression + Bayesian colocalization)으로 체계적으로 해부.",
        "question": "SCZ·MDD와 인지 기능(반응 시간, 기억력 등) 사이의 공유 유전 변이는 무엇인가?",
        "key_result": "SCZ-반응시간·기억·언어수리추론 간 유의한 음의 유전 상관; SCZ-인지 7개 유전체 영역 colocalization 강한/지지 증거, MD-인지 2개 영역 지지 증거; SCZ 연관 유전자는 수송 경로, MDD 연관 유전자는 신경 발달 경로에 집중.",
        "why_for_us": "GWAS summary statistics 통합, 유전 상관(genetic-correlation), colocalization 방법론이 랩 핵심 방법과 정확히 일치; SCZ·MDD 질환 도메인 해당.",
        "limitations": "GWAS 요약 통계량만 사용해 인과 방향 불분명; 인지 형질 측정 이질성; 동양인 집단 포함 여부 불확실.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Atypical Alzheimer disease: a multi-axis framework toward defining heterogeneity.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42760345/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42760345/",
        "doi": "https://doi.org/10.1038/s41582-026-01267-y",
        "journal": "Nature reviews. Neurology",
        "year": "2026",
        "author": "Grinberg LT",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "후방 피질 위축, 언어변이형 원발성 진행성 실어증, 행동·실행기능 AD, 피질기저 증후군 등 비전형 AD 변이형의 임상·신경병리·영상·유전·분자 근거를 종합 리뷰함",
          "임상 표현형 / AD 생물학적 맥락(Aβ·타우·동반 병리) / 네트워크 위상(영역별 패턴) / 진행 속도(tempo) 4축으로 구성된 실용적 분류 체계 제안",
          "선택적 신경회로 취약성에 관여하는 면역-신경교, 혈관, 단백질 처리, 시냅스, 유전 요인들을 검토"
        ],
        "concepts": [
          "genetic-architecture",
          "fine-mapping",
          "partitioned-heritability"
        ],
        "tldr": "비전형(atypical) AD의 임상 변이형들을 통합하는 다축(multi-axis) 분류 체계를 제안하여, 이질적인 AD 스펙트럼을 임상표현형·생물학적 맥락·네트워크 위상·진행 속도 네 축으로 구조화함.",
        "question": "전형적 기억 장애 외 다양한 증상을 보이는 비전형 AD를 어떻게 일관된 틀로 분류하고 병태생리적 이질성을 설명할 수 있는가?",
        "key_result": "비전형 AD는 총 Aβ·타우 부담보다 국소 타우 분포·네트워크 위상이 증상을 더 잘 예측하며, 다축 체계는 진단 불일치 감소·코호트 비교 가능성 향상·맞춤형 임상시험 아웃컴 설계를 지원한다.",
        "why_for_us": "AD 유전체·멀티오믹스 연구 시 비전형 AD 이질성을 고려한 층화(stratification) 전략 설계에 참고할 수 있으며, 신경회로 취약성 관련 유전 인자 발굴(GWAS/QTL) 방향을 제시함.",
        "limitations": "리뷰 논문으로 자체 데이터 없음; 제안된 다축 체계의 임상적 타당성은 전향적 검증 필요.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "De novo variants in the poly(rC)-binding protein gene PCBP1 cause a neurodevelopmental disorder.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42749777/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42749777/",
        "doi": "https://doi.org/10.1038/s41380-026-03877-w",
        "journal": "Molecular psychiatry",
        "year": "2026",
        "author": "Deb W",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "국제 다기관 공동연구로 16개 가계 17명에서 PCBP1 de novo 병원성 변이 16종 발굴",
          "생쥐 해마 신경세포 배양에서 수지상 분지 형성에 미치는 기능 분석 수행",
          "환자 유래 T세포의 RNA-seq으로 엑손 스킵 증가 등 전사체 서명 분석"
        ],
        "concepts": [
          "de-novo-variants",
          "neurodevelopmental-trajectory",
          "brain-isoform-diversity"
        ],
        "tldr": "PCBP1 유전자의 de novo 변이가 지적장애·ASD를 유발하며, 스플라이싱 결함과 수지상 형성 장애가 핵심 기전임을 다국가 코호트에서 규명.",
        "question": "PCBP1 de novo 변이가 어떻게 신경발달장애를 유발하는가?",
        "key_result": "전체 대상자가 지적장애를 보이고 ASD가 두드러지는 표현형을 가짐; PCBP1 변이는 수지상 분지 형성 감소, 환자 T세포에서 엑손 스킵 유의미하게 증가.",
        "why_for_us": "ASD·신경발달 유전학(de novo 변이, 스플라이싱 QTL) 관심 영역과 직결; de-novo-variants 및 neurodevelopmental-trajectory 위키 개념과 연결됨.",
        "limitations": "소규모 환자 코호트(N=17), T세포 기반 전사체 데이터가 뇌 신경세포를 대리하는지 불확실.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Inflection points and transitions in Alzheimer's disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42749285/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42749285/",
        "doi": "https://doi.org/10.1038/s41586-026-11110-5",
        "journal": "Nature",
        "year": "2026",
        "author": "De Strooper B",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "아밀로이드 축적→Tau 인산화→신경 퇴행의 기존 선형 모델을 비판적으로 검토",
          "분자·세포·네트워크 수준의 이산 위상과 생물학적 변곡점 개념 제안",
          "아밀로이드 연관 Tau 인산화를 핵심 변곡점으로 제시하는 2단계 모자이크 진행 모델 구성"
        ],
        "concepts": [
          "microglia-neuroimmune",
          "brain-cell-atlas"
        ],
        "tldr": "알츠하이머병을 선형 아밀로이드 캐스케이드가 아닌, 생물학적 변곡점(inflection point)에서 질적 전환이 일어나는 비선형 위상 모델로 재개념화한 리뷰·관점 논문.",
        "question": "알츠하이머병의 병리-증상 해리와 가족성/산발성 공통 구조를 어떻게 통일된 프레임으로 설명할 수 있는가?",
        "key_result": "병리와 증상의 해리, 뇌 내 모자이크 분포, 가족성·산발성 공유 구조를 변곡점 모델로 설명; 항상성 회복력 점진적 소실이 진행 속도를 결정한다고 제안.",
        "why_for_us": "AD 신경유전학·멀티오믹스 연구의 개념적 배경 자료로 활용 가능; 질환 단계 구분이 GWAS/QTL 층화 분석 설계에 참고가 됨.",
        "limitations": "실험 데이터가 없는 관점(Perspective) 논문; 변곡점의 정량적 정의 및 측정 방법 미제시.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "Somatic mosaicism in the brain: linking development, ageing and neurodegeneration.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42736451/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42736451/",
        "doi": "https://doi.org/10.1038/s41582-026-01268-x",
        "journal": "Nature reviews. Neurology",
        "year": "2026",
        "author": "Zhou Z",
        "rating": 3,
        "emoji": "🧠",
        "domain": "신경",
        "what_they_did": [
          "체세포 모자이시즘 관련 현재까지의 증거를 체계적으로 종합(리뷰)",
          "벌크·오류보정·단일세포 시퀀싱 등 검출 방법론의 장단점 비교",
          "발생 초기 vs. 노화 관련 변이의 클론 구조 차이 분석",
          "신경발달(ASD 등)과 신경퇴행(AD, PD 등) 표현형과의 연관 데이터 요약"
        ],
        "concepts": [
          "mosaic-chromosomal-alteration",
          "de-novo-variants",
          "variant-calling",
          "single-cell-eqtl"
        ],
        "tldr": "뇌 체세포 모자이시즘의 발생·노화·신경퇴행 전반을 포괄하는 리뷰. 발생 타이밍, 클론 구조, 세포유형별 선택압이 신경질환에 미치는 영향을 정리하고, 단일세포 시퀀싱 기반 검출 기법과 임상 번역 가능성을 논한다.",
        "question": "발생 이후 후접합체적으로 획득된 체세포 변이가 뇌의 구조·기능에 어떤 메커니즘으로 기여하며, 신경발달장애와 신경퇴행 사이를 어떻게 연결하는가?",
        "key_result": "초기 배아 변이는 광역 클론·심각한 표현형을 만들고, 후기 변이는 제한적; 노화 시 DNA 손상 축적으로 세포 회복력 저하. 뇌 체세포 변이가 국소 병변에서 네트워크 수준 기능장애까지 연결되는 통합 프레임워크 제시.",
        "why_for_us": "mosaic-chromosomal-alteration, de-novo-variants 개념과 직접 연결되며, 신경(ASD, AD, PD) 도메인 분석 시 체세포 변이 영향을 이해하는 배경 지식으로 활용 가능.",
        "limitations": "인과성 확립을 위한 종단 코호트 데이터 부족; 단일세포 시퀀싱의 검출 민감도·임상 번역 한계 언급.",
        "reuse": "",
        "next_step": "게놈·세포·생리 분석을 종단 인체 연구에 통합하여 인과관계 정의, 바이오마커 발굴, 표적 치료 개발 방향 제시."
      },
      {
        "title": "Spatiotemporal single-cell profiling reveals T cell clonal dynamics and phenotypic plasticity in human graft-versus-host disease.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42754741/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42754741/",
        "doi": "https://doi.org/10.1038/s41590-026-02631-2",
        "journal": "Nature immunology",
        "year": "2026",
        "author": "Shi L",
        "rating": 4,
        "emoji": "⚔️",
        "domain": "면역",
        "what_they_did": [
          "이식 수혜자 31명에서 종단 TCR 시퀀싱 + scRNA-seq/TCR-seq + 공간전사체 데이터를 통합 수집",
          "DecompTCR 계산 도구를 개발해 클론별 시간적 동태를 분해",
          "공간전사체 기반 클론 표현형·니치 매핑 파이프라인 구축",
          "사이클로포스파마이드 처리 전후 동종반응성 클론 변화 분석"
        ],
        "concepts": [
          "spatial-transcriptomics",
          "single-cell-eqtl",
          "variant-to-cell-type"
        ],
        "tldr": "이식편대숙주병(GvHD) 환자 31명을 대상으로 TCR 프로파일링·단일세포 RNA-seq·공간전사체를 통합해 T세포 클론의 시간적 동태와 조직 내 위치를 동시에 추적함.",
        "question": "인간 GvHD에서 동종반응성 T세포 클론은 어떻게 확장·유지되며, 중증도와 어떤 연관이 있는가?",
        "key_result": "사이클로포스파마이드는 동종반응성 클론을 선택적으로 제거하지만, 초기 확장이 불충분하면 불완전 제거로 중증 GvHD가 유발됨. 중증 GvHD는 동종반응성 클론의 지속 확장, 항상성 세포유형의 재배선, 공여자 유래 CD8 T세포의 다양화로 특징지어짐.",
        "why_for_us": "단일세포 eQTL/QTL 연구에서 활용되는 scRNA-seq+TCR 통합 분석 및 공간전사체 방법론이 직접 사용됨. T세포 탈진·상태·클론 동태는 암 면역학 및 자가면역 관심 분야와 일치. DecompTCR 등 새 계산 도구는 재활용 가능.",
        "limitations": "단일군 관찰 연구(n=31)로 인과 추론 제한. 인간 GvHD 특이적 결과의 일반화 한계.",
        "reuse": "DecompTCR 도구 및 scRNA-seq+TCR+공간전사체 통합 파이프라인 재활용 가능성 있음.",
        "next_step": "초록에 명시 없음."
      },
      {
        "title": "An open benchmark and language models for AI in aging biology.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42753698/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42753698/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.026",
        "journal": "Cell",
        "year": "2026",
        "author": "Zhavoronkov A",
        "rating": 3,
        "emoji": "📄",
        "domain": "기타",
        "what_they_did": [
          "메틸화, 전사체, 단백체, 임상 등 5개 바이오데이터 도메인에서 17개 태스크로 구성된 LongevityBench 오픈 벤치마크를 설계",
          "18개 프론티어 AI 모델(6개 팀)을 LongevityBench로 평가",
          "노화 도메인 특화 데이터로 5종의 Longevity-LLM(멀티태스크, 0.6B~9B) 파인튜닝",
          "노화 연구자용 에이전틱 인터페이스 Longevity Claw 공개"
        ],
        "concepts": [
          "aging-genetics"
        ],
        "tldr": "노화 생물학 AI 평가용 벤치마크 LongevityBench(17개 태스크, DNA 메틸화·전사체·단백체·임상 데이터)를 제시하고, 파인튜닝된 소형 Longevity-LLM(0.6B~9B)이 대형 프론티어 모델을 능가함을 보였다.",
        "question": "현재 AI 시스템이 이종 노화 오믹스 데이터를 얼마나 잘 해석할 수 있는가?",
        "key_result": "단일 프론티어 모델이 모든 태스크를 지배하지 못했으며, 오믹스 기반 연령 예측이 모델 규모와 무관하게 가장 어려운 태스크였음. 소형 Longevity-LLM이 다수 태스크에서 훨씬 큰 범용 모델과 동등하거나 초과하는 성능을 보였다.",
        "why_for_us": "랩에서 멀티오믹스(메틸화, 전사체, 단백체) 데이터를 다루고 aging 관련 연구도 진행하므로, 이 벤치마크는 자체 AI 파이프라인 성능 평가 및 도메인 특화 모델 활용 시 참고 가능하다.",
        "limitations": "벤치마크가 주로 기존 오믹스 모달리티에 국한되어 있으며, LLM의 hallucination 문제나 인과 추론 능력은 충분히 평가되지 않았을 가능성이 있다.",
        "reuse": "LongevityBench, Longevity-LLM, Longevity Claw 모두 공개 배포됨. 노화 오믹스 AI 평가 시 재활용 가능.",
        "next_step": ""
      },
      {
        "title": "World models for biomedicine.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42753693/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42753693/",
        "doi": "https://doi.org/10.1016/j.cell.2026.08.032",
        "journal": "Cell",
        "year": "2026",
        "author": "Noori A",
        "rating": 3,
        "emoji": "📄",
        "domain": "기타",
        "what_they_did": [
          "AI의 world model(행동-조건부 시뮬레이션) 패러다임을 생물의학에 도입하는 개념적 프레임워크를 제안",
          "관찰 데이터와 개입·종단 데이터를 다중 모달리티로 결합하는 방법론적 방향 제시",
          "분자→세포→조직→임상 스케일을 아우르는 멀티스케일 시뮬레이션의 필요성과 구성 원리를 논의"
        ],
        "concepts": [
          "perturb-seq",
          "molecular-qtl"
        ],
        "tldr": "생물의학 분야에 'world model' AI 패러다임을 확장하여 분자·세포·조직·임상 스케일에서 개입(intervention) 후 생물학적 궤적을 시뮬레이션하자는 비전 논문.",
        "question": "AI의 world model 개념을 생물의학에 적용해 복잡한 개입 전에 시스템 반응을 예측할 수 있는가?",
        "key_result": "구체적인 실험 결과 없음; 생물의학 world model의 개념·요구사항·잠재적 활용(새 perturbation 반응 예측, 원하는 상태로 유도하는 개입 탐색, 장기 실험 계획)을 체계화한 전망 논문.",
        "why_for_us": "멀티오믹스 통합 및 perturb-seq 등 개입 데이터를 다루는 랩 입장에서, world model 프레임이 QTL·단일세포·다중오믹스 데이터를 인과적으로 연결하는 미래 방향을 제시함.",
        "limitations": "구체적 구현 방법·벤치마크 없음; 순수 비전/리뷰 논문으로 실증적 검증 부재.",
        "reuse": "",
        "next_step": ""
      },
      {
        "title": "The Virtual Biotech: A multi-agent AI framework for therapeutic discovery and development.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42752167/",
        "pubmed": "https://pubmed.ncbi.nlm.nih.gov/42752167/",
        "doi": "https://doi.org/10.1126/science.aeg6779",
        "journal": "Science (New York, N.Y.)",
        "year": "2026",
        "author": "Zhang HG",
        "rating": 3,
        "emoji": "📄",
        "domain": "기타",
        "what_they_did": [
          "표적 발굴·안전성 평가·치료 모달리티 선택·임상 개발 부서로 구성된 다중 에이전트 AI 프레임워크 구축",
          "37,000개 에이전트가 55,984건 임상시험 결과를 어노테이션하여 세포 유형 특이적 유전자 표적의 임상 성공률 분석",
          "폐암 치료 전략 제안 및 종료된 궤양성 대장염 임상시험 실패 기전 추론에 적용"
        ],
        "concepts": [
          "drug-target-genetics",
          "cell-type-deconvolution"
        ],
        "tldr": "약물 개발 회사 구조를 모방한 다중 에이전트 AI 시스템(Virtual Biotech)을 구축해, 37,000개 에이전트가 55,984건 임상시험을 분석하고 세포 유형 특이적 표적이 성공률 48% 향상·부작용 32% 감소를 보임을 보인 연구.",
        "question": "약물 개발의 전 단계(표적 발굴→안전성→모달리티→임상)를 AI 에이전트 조직으로 통합해 의사결정을 지원할 수 있는가?",
        "key_result": "세포 유형 특이적 유전자를 표적으로 한 약물은 시장 진입 가능성이 48% 높고 부작용이 32% 적음; 멀티모달 증거 통합으로 새로운 치료 전략 제안 가능.",
        "why_for_us": "drug-target genetics와 cell-type-specific 분석을 결합하는 랩 방향성과 연관; 특히 QTL→약물 표적 연결 연구에 영감 제공.",
        "limitations": "에이전트 기반 시스템의 재현성·환각 문제 미검증; 특정 질환 사례에 국한된 시연.",
        "reuse": "",
        "next_step": ""
      }
    ]
  }
];
