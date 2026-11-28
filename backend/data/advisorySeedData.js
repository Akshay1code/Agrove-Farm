const ADVISORY_DATA = [
    {
        cropName: "Wheat",
        soilType: "Loamy Silt",
        overview: {
            title: "Winter Wheat Cultivation in Loamy Silt Horizons",
            sowingWindow: "October 25 – November 20 (Rabi Season)",
            optimalPh: "6.0 – 7.5",
            temperatureRange: { min: "3°C", max: "28°C", optimal: "18°C – 23°C" },
            waterRequirement: "400 – 500 mm across 4-6 irrigation cycles",
            summary: "Loamy silt offers superb capillary moisture conduction and optimal soil aeration for winter wheat. The fine-silty texture promotes deep adventitious root crowns and steady nutrient release.",
            coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
        },
        soilGuidance: {
            moistureRetention: "High capillary water storage; holds 1.8–2.2 inches of available water per foot of soil.",
            aeration: "Moderate to high pore porosity; susceptible to surface crusting after overhead rainfall if unworked.",
            nutrientManagement: "High cation retention. Basal application of P2O5 (60 kg/ha) and K2O (40 kg/ha); split Nitrogen in 3 splits.",
            fertilizerBuffer: "Loam texture naturally buffers against sudden salinity shocks; topdress urea before light irrigation.",
            drainageTip: "Maintain broad shallow drainage furrows every 12 meters to prevent standing water during winter cloudbursts."
        },
        stages: [
            {
                stageName: "Land Preparation",
                phenologyCode: "BBCH 00",
                title: "Primary Silt Conditioning & Deep Chisel Tillage",
                description: "Deep plow to 20-25cm depth to break compacted subsoil plow-pans. Incorporate well-decomposed FYM (10-12 tons/ha) to reinforce silt structure and reduce post-irrigation crusting.",
                imageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Primary tillage with chisel plow breaking subsoil hardpan at 22cm depth",
                metrics: [
                    { label: "Tillage Depth", value: "20–25", unit: "cm", note: "Chisel plowing breaks hardpan without inverting nutrient-rich topsoil.", iconType: "tractor" },
                    { label: "Soil Moisture", value: "18–22", unit: "% v/w", note: "Ideal crumbly seedbed condition without clod formation.", iconType: "droplet" },
                    { label: "Organic Matter", value: "> 0.75", unit: "% OC", note: "Promotes biological aggregate formation in silty strata.", iconType: "layers" }
                ],
                keyPractices: [
                    "2 disk harrowings followed by planking to create firm, level seedbed",
                    "Soil solarization or pre-sowing flush irrigation to kill early weed flushes",
                    "Apply Trichoderma viride @ 5kg/ha enriched with compost against root rot"
                ],
                pestDiseaseWatch: {
                    name: "Termites & White Grubs",
                    symptoms: "Damaged seedlings immediately after germination, yellowing patches in field.",
                    prevention: "Treat soil with Chlorpyrifos 20 EC or neem cake during final land preparation.",
                    imageUrl: "https://images.unsplash.com/photo-1582282577218-e3cf14a1a6b0?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Sowing/Planting",
                phenologyCode: "BBCH 01-09",
                title: "Precision Seed Drilling & Basal Nutrition Placement",
                description: "Seed drilling at 4-5 cm depth with row-to-row spacing of 20 cm. Treat seeds with Carboxin + Thiram (2g/kg) and Azotobacter biofertilizer. Ensure seeds are placed into moist silt band.",
                imageUrl: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Zero-till seed drill placing certified seed with basal DAP at 4cm depth",
                metrics: [
                    { label: "Seeding Rate", value: "100–120", unit: "kg/ha", note: "125 kg/ha if sowing past Nov 20 to compensate for reduced tillering.", iconType: "sprout" },
                    { label: "Sowing Depth", value: "4–5", unit: "cm", note: "Deeper placement in silty soils delays emergence and weakens coleoptile.", iconType: "rulers" },
                    { label: "Row Spacing", value: "20", unit: "cm", note: "Standard equidistant spacing for optimal solar interception.", iconType: "gitbranch" }
                ],
                keyPractices: [
                    "Seed treatment with Azotobacter and PSB cultures (250g per 10kg seed)",
                    "Band placement of phosphorus 5cm to the side and 2cm below seed",
                    "Do not broadcast seed; use calibrated seed-cum-fertilizer drills"
                ],
                pestDiseaseWatch: {
                    name: "Loose Smut (Ustilago tritici)",
                    symptoms: "Infected spikes produce powdery black spore masses replacing grain kernels.",
                    prevention: "Mandatory seed dressing with Carboxin 75 WP @ 2.5 g/kg seed before planting.",
                    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Germination",
                phenologyCode: "BBCH 10-19",
                title: "Coleoptile Emergence & Crown Root Initiation (CRI)",
                description: "Critical milestone occurs 20-22 days after sowing (DAS). Crown roots form at the junction of stem and root system. This is the single most vital irrigation window in the crop cycle.",
                imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Uniform coleoptile emergence with first true leaves spreading across loamy silt",
                metrics: [
                    { label: "CRI Window", value: "21–25", unit: "DAS", note: "Delaying irrigation past day 25 can reduce final grain yield by 20-30%.", iconType: "calendar" },
                    { label: "Irrigation Volume", value: "60–65", unit: "mm", note: "Light, uniform irrigation preventing silt crusting.", iconType: "droplet" },
                    { label: "Target Plant Stand", value: "180–220", unit: "plants/m²", note: "Count population across 5 random 1-meter transects.", iconType: "sprout" }
                ],
                keyPractices: [
                    "Apply 1st irrigation at 21 DAS precisely at Crown Root Initiation stage",
                    "Topdress 1/3rd of total Nitrogen (Urea @ 65 kg/ha) immediately after CRI irrigation",
                    "Check for crusting; run light rotary weeder if rainfall caused hard surface skin"
                ],
                pestDiseaseWatch: {
                    name: "Armyworms (Mythimna separata)",
                    symptoms: "Young larvae chew leaf margins and march across seedlings during evening hours.",
                    prevention: "Spray Chlorantraniliprole 18.5 SC @ 0.3 ml/L or Emamectin benzoate 5 SG @ 0.4 g/L.",
                    imageUrl: "https://images.unsplash.com/photo-1629853384218-c2b64a27a42a?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Vegetative",
                phenologyCode: "BBCH 21-29",
                title: "Tillering & Biomass Accumulation Management",
                description: "Tillering phase establishes the total spike density per square meter. Crown root networks expand laterally across the top 15cm horizon. Nitrogen management and weed control are paramount.",
                imageUrl: "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Winter wheat tillering in silt loam with lush green tiller density",
                metrics: [
                    { label: "Tiller Count", value: "4–6", unit: "per plant", note: "Optimal productive tiller density under balanced nutrition.", iconType: "gitbranch" },
                    { label: "Watering Rhythm", value: "18–22", unit: "mm/wk", note: "Low-pressure pivot/sprinkler in morning slots to suppress nocturnal damping-off.", iconType: "droplet" },
                    { label: "Thermal Floor", value: "> 3.5", unit: "°C", note: "Crown tissue remains stable; halt nitrogen when sub-zero frost spans >6h.", iconType: "thermometer" }
                ],
                keyPractices: [
                    "Post-emergence weed control with Clodinafop-propargyl @ 60g a.i./ha against Phalaris minor",
                    "Second topdress of Urea (65 kg/ha) around 40-45 DAS prior to 2nd irrigation",
                    "Monitor soil moisture at 15cm depth using tensiometers; maintain suction < 50 kPa"
                ],
                pestDiseaseWatch: {
                    name: "Yellow / Stripe Rust (Puccinia striiformis)",
                    symptoms: "Yellow pustules arranged in linear stripes along wheat leaf veins.",
                    prevention: "Apply Propiconazole 25 EC @ 1 ml/L at first appearance of yellow stripes.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Flowering",
                phenologyCode: "BBCH 61-69",
                title: "Anthesis & Pollen Viability Protection",
                description: "Spikes emerge completely and yellow anthers shed pollen over 4-6 days. Avoid moisture stress or severe chemical sprays during flowering to ensure 95%+ fertilization rate.",
                imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Wheat head in full anthesis displaying extruded yellow anthers",
                metrics: [
                    { label: "Anthesis Duration", value: "5–8", unit: "days", note: "Cool weather (18-22°C) extends flowering and maximizes grain set.", iconType: "clock" },
                    { label: "Soil Water Tension", value: "< 35", unit: "kPa", note: "Soil moisture must not drop below field capacity during heading.", iconType: "droplet" },
                    { label: "Critical Heat Limit", value: "< 30", unit: "°C", note: "Temperatures >30°C cause pollen sterility and shriveled grains.", iconType: "thermometer" }
                ],
                keyPractices: [
                    "Ensure adequate soil moisture with light irrigation (avoid windy days to prevent lodging)",
                    "Foliar spray of 0.2% Boron (Solubor 1g/L) to boost pollen tube elongation",
                    "Zero insecticide spray while bees and beneficial pollinators are active"
                ],
                pestDiseaseWatch: {
                    name: "Fusarium Head Blight (FHB)",
                    symptoms: "Bleached, prematurely whitened spikelets with pinkish salmon spore masses.",
                    prevention: "Prophylactic spray of Tebuconazole 25.9 EC @ 1 ml/L at early anthesis.",
                    imageUrl: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Fruiting/Grain Filling",
                phenologyCode: "BBCH 71-87",
                title: "Milky to Dough Phase Starch Translocation",
                description: "Photosynthates translocate rapidly from flag leaf to grain kernels. Moisture retention in loamy silt prevents terminal heat shock and promotes heavy test weights (1000-grain weight > 42g).",
                imageUrl: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Plump wheat heads filling rapidly during early dough stage",
                metrics: [
                    { label: "1000-Grain Goal", value: "40–44", unit: "grams", note: "Direct indicator of grain plumpness and milling recovery.", iconType: "package" },
                    { label: "Flag Leaf Health", value: "> 85", unit: "% green area", note: "Flag leaf contributes 75% of grain carbohydrates.", iconType: "leaf" },
                    { label: "Last Irrigation", value: "Soft Dough", unit: "milestone", note: "Stop irrigation at hard dough to facilitate natural dry-down.", iconType: "droplet" }
                ],
                keyPractices: [
                    "Foliar spray of Potassium Nitrate (13:0:45) @ 1% to mitigate terminal heat stress",
                    "Last irrigation during early milk stage (around 95-105 DAS)",
                    "Maintain field vigil against localized bird damage in boundary plots"
                ],
                pestDiseaseWatch: {
                    name: "Wheat Aphids (Sitobion avenae)",
                    symptoms: "Colonies of brown/green aphids suck sap from developing grain heads.",
                    prevention: "Spray Thiamethoxam 25 WG @ 0.2 g/L or Dimethoate 30 EC @ 1.5 ml/L if threshold > 10 aphids/earhead.",
                    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Maturity",
                phenologyCode: "BBCH 89",
                title: "Physiological Dry-Down & Straw Senescence",
                description: "Grain turns golden yellow and reaches hard dough maturity. Moisture content drops naturally from 25% to under 14%. Peduncle turns completely straw-colored.",
                imageUrl: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Golden wheat field ready for mechanized combine harvesting",
                metrics: [
                    { label: "Grain Moisture", value: "12–14", unit: "%", note: "Optimal harvest moisture for safe long-term grain storage.", iconType: "droplet" },
                    { label: "Peduncle Color", value: "100% Golden", unit: "straw", note: "Loss of chlorophyll confirms complete starch deposition.", iconType: "leaf" },
                    { label: "Shattering Risk", value: "Low-Mod", unit: "index", note: "Do not delay harvest past 12% moisture to prevent shatter loss.", iconType: "alert" }
                ],
                keyPractices: [
                    "Inspect grain hardness: thumb-nail dent test should leave only faint impression",
                    "Clear combine harvester access roads and prep clean grain storage bags",
                    "Do not burn crop residue; plan for Happy Seeder or straw mulcher integration"
                ],
                pestDiseaseWatch: {
                    name: "Stored Grain Pests (Pre-harvest infestation)",
                    symptoms: "Weevil entry in overripe unharvested heads during warm dry spells.",
                    prevention: "Harvest promptly once grain moisture dips to 13%; clean grain bins with Malathion 50 EC spray.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Harvesting",
                phenologyCode: "BBCH 99",
                title: "Mechanized Combine Harvesting & Residue Retention",
                description: "Harvest using modern combine harvesters fitted with super-SMS (Straw Management System). Cut at 10-15cm height to retain moisture-conserving stubble for subsequent summer crops.",
                imageUrl: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Combine harvester cutting winter wheat and spreading chopped straw evenly",
                metrics: [
                    { label: "Target Yield", value: "4.8–5.6", unit: "tons/ha", note: "High yield potential achieved under loamy silt conditions.", iconType: "package" },
                    { label: "Combine Speed", value: "3.5–4.5", unit: "km/h", note: "Prevents grain threshing cylinder loss and cracked kernels.", iconType: "gauge" },
                    { label: "Residue Retained", value: "85", unit: "% area", note: "Recycles 30kg Potassium and 15kg Nitrogen per hectare.", iconType: "layers" }
                ],
                keyPractices: [
                    "Begin harvesting after 10:00 AM once morning dew has evaporated completely",
                    "Calibrate combine concave clearance and blower fan speed to avoid grain loss",
                    "Store grain in hermetic silos or clean gunny bags treated with Deltamethrin"
                ],
                pestDiseaseWatch: {
                    name: "Post-Harvest Grain Molds",
                    symptoms: "Musty odor, fungal growth, grain discoloration in moist storage.",
                    prevention: "Sun-dry grain to <12% moisture before bagging; use moisture meter on every lot.",
                    imageUrl: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=600&q=80"
                }
            }
        ],
        microclimateRisks: [
            {
                riskType: "Frost",
                title: "Ground Frost & Radiational Chill Advisory",
                severity: "High Watch",
                expectedWindow: "Expected in 36h",
                temperatureCondition: "-2.8°C Min Expected",
                description: "Radiational cooling forecast projects overnight ground temperatures plunging to -2.8°C across low-lying silt depressions.",
                actions: [
                    {
                        title: "Pre-Freeze Soil Consolidation (Rolling)",
                        tag: "Urgent",
                        body: "Pack loose loamy silt topsoil using cambridge rollers. Compacted moist soil transfers daytime solar heat to canopy 1.8x faster than fluffed ground.",
                        iconType: "tractor"
                    },
                    {
                        title: "Potassium Foliar Buffer Application",
                        tag: "Prior to 16:00",
                        body: "Dispense monopotassium phosphate (MKP 00:52:34) at 2.5 kg/ha. Enhances plant cell osmotic pressure and depresses internal freezing thresholds.",
                        iconType: "layers"
                    },
                    {
                        title: "Light Evening Sprinkler Pulse",
                        tag: "Continuous",
                        body: "Run a 15-minute sprinkler cycle at midnight. Latent heat of freezing releases 80 cal/gram of water, keeping canopy temperature above -0.5°C.",
                        iconType: "droplet"
                    }
                ]
            },
            {
                riskType: "Pest Surge",
                title: "Warm Fog Aphid Colony Multiplication Alert",
                severity: "Moderate",
                expectedWindow: "Next 4 Days",
                temperatureCondition: "Relative Humidity > 85%",
                description: "Extended humid overcast mornings coupled with temperatures around 20°C create an ideal nursery for Sitobion grain aphid flareups.",
                actions: [
                    {
                        title: "Deploy Yellow Sticky Traps",
                        tag: "Preventive",
                        body: "Install 25 yellow sticky cards per hectare along field boundaries to scout winged immigrant aphid populations.",
                        iconType: "radio"
                    },
                    {
                        title: "Targeted Perimeter Spray",
                        tag: "If > 5/tiller",
                        body: "Spot spray border 3 rows with Neem seed kernel extract (5%) or Flonicamid 50 WG before whole-field migration occurs.",
                        iconType: "bug"
                    }
                ]
            }
        ]
    },

    {
        cropName: "Wheat",
        soilType: "Clay Loam",
        overview: {
            title: "Winter Wheat Management in Clay Loam Soils",
            sowingWindow: "November 01 – November 25",
            optimalPh: "6.5 – 7.8",
            temperatureRange: { min: "4°C", max: "27°C", optimal: "16°C – 22°C" },
            waterRequirement: "380 – 460 mm across 4 cycles",
            summary: "Clay Loam retains rich natural nutrient reserves and excellent cation exchange capacity, but demands strict irrigation timing to avoid waterlogging and root hypoxia.",
            coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
        },
        soilGuidance: {
            moistureRetention: "Very high water holding capacity. Slow infiltration rate (5–12 mm/hr); vulnerable to surface puddling.",
            aeration: "Moderate. Prone to deep shrink-swell cracks during dry spells and root suffocation when waterlogged.",
            nutrientManagement: "High natural potassium and calcium. Apply Zinc Sulfate (25 kg/ha) to prevent zinc deficiency common in heavy clay loams.",
            fertilizerBuffer: "Strong buffering against chemical leaching; avoid excessive single doses of urea.",
            drainageTip: "Construct raised bed or ridge-furrow planting layout to elevate wheat crown roots 15cm above saturated clay horizons."
        },
        stages: [
            {
                stageName: "Land Preparation",
                phenologyCode: "BBCH 00",
                title: "Rotary Till & Raised Bed Formation on Clay Loam",
                description: "Work soil strictly at optimal 'wapsa' (50-60% field capacity). Tilling overly wet clay creates impermeable clods; overly dry clay turns into powder. Form broad beds with deep drainage furrows.",
                imageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Raised bed former preparing 1.2m wide seedbeds in heavy clay loam",
                metrics: [
                    { label: "Optimal Moisture", value: "24–28", unit: "% moisture", note: "Do not till if soil sticks to tractor implement shanks.", iconType: "droplet" },
                    { label: "Bed Height", value: "15", unit: "cm", note: "Elevates seedling roots above waterlogging prone clay layer.", iconType: "rulers" },
                    { label: "Gypsum Dose", value: "2.5", unit: "t/ha", note: "Displaces sodium and promotes clay particle flocculation.", iconType: "layers" }
                ],
                keyPractices: [
                    "Apply gypsum @ 2-3 tons/ha if soil shows dispersion or slow percolation",
                    "Adopt Bed-Planting machine (FIRBS: Furrow Irrigated Raised Bed System)",
                    "Incorporate crop stubble with MB plow 3 weeks prior to sowing"
                ],
                pestDiseaseWatch: {
                    name: "Rhizoctonia Root Rot",
                    symptoms: "Sunken brown cankers on young taproots; poor emergence in waterlogged clay pockets.",
                    prevention: "Seed dressing with Trichoderma harzianum @ 10g/kg and avoid over-irrigation.",
                    imageUrl: "https://images.unsplash.com/photo-1582282577218-e3cf14a1a6b0?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Sowing/Planting",
                phenologyCode: "BBCH 01-09",
                title: "Bed Seeding with Precision Furrow Placement",
                description: "Sow 3 rows per raised bed. Seed depth must not exceed 3.5cm because clay crust resistance can prevent seedling emergence.",
                imageUrl: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Multi-row raised bed planter operating in clay loam",
                metrics: [
                    { label: "Depth Limit", value: "3.0–3.5", unit: "cm", note: "Shallower than loam to prevent coleoptile exhaustion under heavy clay.", iconType: "rulers" },
                    { label: "Seed Rate", value: "100", unit: "kg/ha", note: "Bed planting saves 20-25% seed compared to broadcast flat sowing.", iconType: "sprout" },
                    { label: "Furrow Depth", value: "18", unit: "cm", note: "Serves as dual irrigation canal and storm drainage path.", iconType: "droplet" }
                ],
                keyPractices: [
                    "Light rolling immediately after sowing to ensure intimate seed-to-clay contact",
                    "Do not flood the bed top; irrigate only inside the furrows",
                    "Use certified seeds with >90% germination test score"
                ],
                pestDiseaseWatch: {
                    name: "Damping Off (Pythium spp.)",
                    symptoms: "Water-soaked lesions at soil line; seedlings collapse in wet clay hollows.",
                    prevention: "Seed treat with Metalaxyl 35 WS @ 2g/kg seed; ensure rapid surface furrow drainage.",
                    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Germination",
                phenologyCode: "BBCH 10-19",
                title: "Aerated Emergence & Furrow Irrigation Regulation",
                description: "Run light irrigation in furrows at 21 DAS. Do not let water submerge the top of the beds. Heavy clay loam retains moisture longer, so avoid premature 2nd watering.",
                imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Clean raised bed emergence with zero waterlogging in furrows",
                metrics: [
                    { label: "Water Saving", value: "30–35", unit: "% vs flat", note: "Bed furrow irrigation cuts volumetric water consumption dramatically.", iconType: "droplet" },
                    { label: "Subsoil O2", value: "> 12", unit: "% air fill", note: "Essential oxygen levels maintained in root zone via raised beds.", iconType: "radio" },
                    { label: "CRI Siphon", value: "22–24", unit: "DAS", note: "Crown roots establish into moist, loose bed shoulders.", iconType: "sprout" }
                ],
                keyPractices: [
                    "Drain tail-water from furrows within 4 hours of irrigation",
                    "Apply Zinc Sulphate 21% @ 25 kg/ha if young leaves show pale yellow interveinal chlorosis",
                    "Light hoeing on bed shoulders if clay develops shrinkage cracks"
                ],
                pestDiseaseWatch: {
                    name: "Cutworms (Agrotis ipsilon)",
                    symptoms: "Seedlings severed at ground level during night; larvae hide in clay cracks during day.",
                    prevention: "Drench furrows with Chlorpyrifos 20 EC @ 3 ml/L near plant stems.",
                    imageUrl: "https://images.unsplash.com/photo-1629853384218-c2b64a27a42a?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Vegetative",
                phenologyCode: "BBCH 21-29",
                title: "Clay Loam Tiller Strengthening & Soil Crack Prevention",
                description: "Deep clay loam maintains high nutrient exchange. Regulate irrigation intervals to 25-30 days to stimulate deep root exploration while preventing destructive drying fissures.",
                imageUrl: "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Wheat tillers flourishing on raised clay loam beds",
                metrics: [
                    { label: "Tiller Count", value: "5–7", unit: "per plant", note: "Higher nutrient capacity in clay loam fuels superior tiller count.", iconType: "gitbranch" },
                    { label: "Irrigation Gap", value: "25–30", unit: "days", note: "Clay's high water retention allows extended dry intervals.", iconType: "calendar" },
                    { label: "Nitrogen Uptake", value: "85", unit: "kg N/ha", note: "Low leaching losses compared to sandy profiles.", iconType: "layers" }
                ],
                keyPractices: [
                    "Split urea application into 3 doses: 50% basal, 25% at CRI, 25% at late jointing",
                    "Spray Metsulfuron-methyl 20 WP @ 20g/ha for broadleaf weed eradication",
                    "Mulch furrows with straw if early season drying causes soil fissures"
                ],
                pestDiseaseWatch: {
                    name: "Brown Foot Rot / Crown Rot",
                    symptoms: "Chocolate brown discoloration on stem bases; tillers yellow from bottom up.",
                    prevention: "Avoid over-irrigation; ensure furrow tail drains are completely unplugged.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Flowering",
                phenologyCode: "BBCH 61-69",
                title: "Earhead Emergence on Moisture-Buffered Clay",
                description: "Flowering in clay loam is shielded against short dry spells due to subsoil water reservoir. Ensure no standing water during anthesis to avoid spikelet sterility.",
                imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Dense wheat earheads flowering uniformly across clay loam parcel",
                metrics: [
                    { label: "Spikes / m²", value: "380–420", unit: "heads", note: "Optimal canopy density on nutrient-rich clay loam.", iconType: "sprout" },
                    { label: "Soil Suction", value: "40–45", unit: "kPa", note: "Comfortable moisture availability in root zone.", iconType: "droplet" },
                    { label: "Pollination Set", value: "> 96", unit: "%", note: "Extruded anthers signify successful fertilization.", iconType: "sparkles" }
                ],
                keyPractices: [
                    "Irrigate furrows alternate rows only to avoid excessive humidity in crop microclimate",
                    "Foliar spray of 1% Urea + 0.5% Zinc sulphate for sustained flag leaf photosynthesis",
                    "Do not enter wet clay fields with heavy machinery to avoid severe compaction"
                ],
                pestDiseaseWatch: {
                    name: "Karnal Bunt (Neovossia indica)",
                    symptoms: "Rotten fish odor in affected fields; partially bunted grains with black powder.",
                    prevention: "Prophylactic spray of Propiconazole 25 EC @ 500 ml/ha at boot leaf to heading stage.",
                    imageUrl: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Fruiting/Grain Filling",
                phenologyCode: "BBCH 71-87",
                title: "Dough Progression & Sustained Nutrient Translocation",
                description: "Clay loam provides natural slow-release Potassium during the entire grain-filling period. Heavy grains with high hectoliter weight are consistently produced.",
                imageUrl: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Golden-green wheat grain filling on moisture-holding clay loam",
                metrics: [
                    { label: "Kernel Density", value: "78–82", unit: "kg/hL", note: "Exceptional test weight and milling grain hardness.", iconType: "package" },
                    { label: "Moisture Buffer", value: "10–14", unit: "days", note: "Clay provides safety buffer against late-season canal water shutoffs.", iconType: "droplet" },
                    { label: "Cutoff Stage", value: "Late Milk", unit: "stage", note: "Cut off all irrigation earlier than on sandy or silt soils.", iconType: "calendar" }
                ],
                keyPractices: [
                    "Terminate irrigation strictly at the dough transition to prevent late lodging",
                    "Spray Potassium Schoenite (water soluble K2O 23% + Mg 11%) @ 1% for grain luster",
                    "Monitor for late-season powdery mildew if overcast weather persists"
                ],
                pestDiseaseWatch: {
                    name: "Powdery Mildew (Blumeria graminis)",
                    symptoms: "White cottony fungal patches on leaves and lower stems spreading upwards.",
                    prevention: "Spray Hexaconazole 5 EC @ 1 ml/L or wettable sulfur @ 3 g/L.",
                    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Maturity",
                phenologyCode: "BBCH 89",
                title: "Uniform Ripening & Soil Desiccation Phase",
                description: "Crop turns completely pale golden. Clay soil slowly shrinks and forms fine surface cracks, enabling easy traction for heavy combine machinery without rutting.",
                imageUrl: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Ripe golden wheat stand ready for combine cutting on firm clay loam",
                metrics: [
                    { label: "Soil Bearing Strength", value: "> 250", unit: "kPa", note: "Ground dries firm enough to support 12-ton combine without sinkage.", iconType: "tractor" },
                    { label: "Grain Hardness", value: "Vitreous", unit: "grade", note: "Grain shatters under teeth with crisp snap sound.", iconType: "sparkles" },
                    { label: "Grain Moisture", value: "12.5–13.5", unit: "%", note: "Optimal threshold for combine threshing.", iconType: "droplet" }
                ],
                keyPractices: [
                    "Confirm field surface is dry enough to prevent combine wheel ruts",
                    "Inspect field perimeter for uniform maturity before mobilizing combine",
                    "Plan zero-till seed drill for next summer moong/pulse crop into dry wheat stubble"
                ],
                pestDiseaseWatch: {
                    name: "Black Point (Alternaria / Bipolaris)",
                    symptoms: "Brown or black discoloration of the embryo end of mature grains.",
                    prevention: "Harvest promptly; avoid leaving standing crop under unseasonal spring showers.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Harvesting",
                phenologyCode: "BBCH 99",
                title: "Combine Harvest & Stubble Preservation on Clay Loam",
                description: "Harvest using grain combine with straw chopper attachment. Retain stubble as surface mulch to protect heavy clay from intense summer heat and crusting.",
                imageUrl: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Combine harvester cutting heavy crop on firm clay soil",
                metrics: [
                    { label: "Average Yield", value: "5.2–6.0", unit: "tons/ha", note: "Maximum yield plateau reachable under high-input clay loam farming.", iconType: "package" },
                    { label: "Grain Loss", value: "< 1.2", unit: "%", note: "Calibrated combine threshing loss.", iconType: "gauge" },
                    { label: "Soil Protection", value: "100", unit: "% mulched", note: "Stubble prevents summer crack widening.", iconType: "layers" }
                ],
                keyPractices: [
                    "Harvest at combine ground speed of 4 km/h to prevent header shatter losses",
                    "Do not burn straw; mulch residue on surface to cool clay soil during summer",
                    "Bag clean grain and store in dry, fumigated warehouse"
                ],
                pestDiseaseWatch: {
                    name: "Grain Borer / Khapra Beetle",
                    symptoms: "Hollowed-out grains with powdery frass in storage bins.",
                    prevention: "Fumigate clean bins with Aluminium phosphide tablets (3 tablets/ton) under airtight covers.",
                    imageUrl: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=600&q=80"
                }
            }
        ],
        microclimateRisks: [
            {
                riskType: "Waterlogging",
                title: "Clay Loam Saturation & Root Hypoxia Warning",
                severity: "Urgent",
                expectedWindow: "Immediate Post-Rain",
                temperatureCondition: "24h Rainfall > 40mm",
                description: "Slow clay drainage risks ponding in low sectors. Standing water for >24 hours asphyxiates crown roots and induces root rot.",
                actions: [
                    {
                        title: "Open Tail Drain Outlets",
                        tag: "Immediate",
                        body: "Unblock drainage culverts and trench furrow ends to evacuate standing surface water within 6 hours.",
                        iconType: "tractor"
                    },
                    {
                        title: "Foliar Urea Revival Spray",
                        tag: "Post-drainage",
                        body: "Spray 2% Urea + 0.1% Zinc chelate once water recedes to counter nitrogen denitrification in flooded clay.",
                        iconType: "layers"
                    }
                ]
            },
            {
                riskType: "Heatwave",
                title: "Terminal March Heatwave & Premature Dry-down",
                severity: "High Watch",
                expectedWindow: "Late March",
                temperatureCondition: "Daily Max > 34°C",
                description: "Spike in ambient daytime temperatures during grain dough stage threatens to pinch grain size and slash test weight.",
                actions: [
                    {
                        title: "Micro-Sprinkler Canopy Cooling",
                        tag: "Midday 12:00-14:00",
                        body: "Run 20-minute micro-sprinkler pulses during peak afternoon heat to depress microclimate canopy temp by 3-4°C.",
                        iconType: "droplet"
                    },
                    {
                        title: "Salicylic Acid Antitranspirant",
                        tag: "Foliar spray",
                        body: "Apply Salicylic Acid @ 100 ppm (100 mg/L) to close stomata and preserve internal plant moisture reserves.",
                        iconType: "sparkles"
                    }
                ]
            }
        ]
    },

    {
        cropName: "Soybeans",
        soilType: "Black Soil",
        overview: {
            title: "Kharif Soybean Production in High-Fertility Black Cotton Soil (Vertisol)",
            sowingWindow: "June 20 – July 10 (Break of Southwest Monsoon)",
            optimalPh: "6.5 – 8.0",
            temperatureRange: { min: "18°C", max: "35°C", optimal: "25°C – 30°C" },
            waterRequirement: "450 – 650 mm (mostly rainfed monsoon)",
            summary: "Black Cotton Soils (Vertisols) are naturally rich in montmorillonite clay with immense water storage. Soybeans excel in this soil due to high calcium, magnesium, and self-mulching properties.",
            coverImage: "https://images.unsplash.com/photo-1599818816946-b6ef52bc6648?auto=format&fit=crop&w=1200&q=80"
        },
        soilGuidance: {
            moistureRetention: "Exceptional moisture reservoir; can sustain soybean pods for 20+ days of mid-monsoon dry spells.",
            aeration: "Low when fully wet; high shrinkage cracking during dry spells. Needs broad-bed furrows (BBF) to prevent root rotting.",
            nutrientManagement: "High P fixation. Apply single superphosphate (SSP @ 250 kg/ha) which also supplies essential Sulphur (12%).",
            fertilizerBuffer: "Naturally high CEC. Inoculate with Bradyrhizobium japonicum to fix 80% of required Nitrogen biologically.",
            drainageTip: "Broad-Bed Furrow (BBF) layout: 1.5m wide beds separated by 30cm furrows provides safe runoff during heavy monsoon storms."
        },
        stages: [
            {
                stageName: "Land Preparation",
                phenologyCode: "BBCH 00",
                title: "Deep Summer Plowing & Broad-Bed Furrow (BBF) Layout",
                description: "Deep summer plowing before monsoon breaks soil crust and destroys pest pupae. Apply 5 tons/ha well-rotted FYM. Construct Broad-Bed Furrows (BBF) to handle heavy rainfall without root rot.",
                imageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "BBF layout in black cotton soil ensuring drainage during heavy monsoon rains",
                metrics: [
                    { label: "Summer Plowing", value: "25–30", unit: "cm", note: "Solarizes soil and exposes dormant root grubs to sunlight.", iconType: "tractor" },
                    { label: "Bed Width", value: "120–150", unit: "cm", note: "Accommodates 4 soybean rows per bed with drainage furrow on each side.", iconType: "rulers" },
                    { label: "Monsoon Soak", value: "> 75", unit: "mm rainfall", note: "Do not sow until black soil receives at least 75-100mm initial monsoon rain.", iconType: "droplet" }
                ],
                keyPractices: [
                    "Deep plowing once every 3 years with reversible moldboard plow in summer",
                    "Incorporate Single Super Phosphate (SSP) @ 250 kg/ha in the root zone",
                    "Treat soil with Trichoderma harzianum @ 5 kg/ha mixed in 100 kg compost"
                ],
                pestDiseaseWatch: {
                    name: "White Grub (Holotrichia consanguinea)",
                    symptoms: "Larvae feed on seedling taproots causing sudden wilting patches.",
                    prevention: "Apply Fipronil 0.3 GR @ 20 kg/ha in soil during final land preparation.",
                    imageUrl: "https://images.unsplash.com/photo-1582282577218-e3cf14a1a6b0?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Sowing/Planting",
                phenologyCode: "BBCH 01-09",
                title: "Rhizobium Seed Inoculation & BBF Sowing",
                description: "Sow when top 10cm of black soil has reached optimal moisture after 75mm+ rainfall. Treat seeds with Bradyrhizobium japonicum + PSB culture. Seed depth must strictly be 3-4cm.",
                imageUrl: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Soybean seed drill planting treated seeds at 45cm row spacing",
                metrics: [
                    { label: "Seed Rate", value: "65–70", unit: "kg/ha", note: "Certified high-germination seed (>70% germination count).", iconType: "sprout" },
                    { label: "Row Spacing", value: "45", unit: "cm", note: "45cm between rows, 5-7cm between plants within the row.", iconType: "rulers" },
                    { label: "Sowing Depth", value: "3–4", unit: "cm", note: "Soybean has epigeal emergence; deeper planting results in zero emergence.", iconType: "gauge" }
                ],
                keyPractices: [
                    "Bio-fertilizer inoculation: 5g Rhizobium + 5g PSB per kg of seed",
                    "Fungicide treatment: Carboxin + Thiram @ 2g/kg before biofertilizer application",
                    "Spray pre-emergence herbicide Diclosulam 84 WDG @ 26g/ha within 48h of sowing"
                ],
                pestDiseaseWatch: {
                    name: "Collar Rot (Sclerotium rolfsii)",
                    symptoms: "White fungal mycelium at soil level; seedlings rot and collapse.",
                    prevention: "Mandatory seed treatment with Carboxin 37.5% + Thiram 37.5% DS @ 2.5 g/kg.",
                    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Germination",
                phenologyCode: "BBCH 10-19",
                title: "Epigeal Emergence & Cotyledon Expansion",
                description: "Seedlings emerge in 4-6 days pushing thick cotyledons above black soil. Ensure drainage furrows are clear to prevent surface crust water-traps.",
                imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Healthy soybean cotyledons spreading across black soil bed",
                metrics: [
                    { label: "Emergence Day", value: "4–6", unit: "DAS", note: "Rapid uniform emergence confirms good seed vigor and soil moisture.", iconType: "clock" },
                    { label: "Plant Stand", value: "35–40", unit: "plants/m²", note: "Standard target density for maximum nodulation.", iconType: "sprout" },
                    { label: "Nodule Initiation", value: "10–14", unit: "DAS", note: "First pink active nodules appear on main taproot.", iconType: "sparkles" }
                ],
                keyPractices: [
                    "Gap filling with soaked seeds within 7 days of emergence",
                    "Do not allow standing water around young seedling collars",
                    "Check taproots at 15 DAS: nodules should cut open pink/red (active nitrogenase)"
                ],
                pestDiseaseWatch: {
                    name: "Stem Fly (Melanagromyza sojae)",
                    symptoms: "Wilting of central shoot; zig-zag red tunnel inside split stem.",
                    prevention: "Seed treatment with Thiamethoxam 30 FS @ 10 ml/kg or spray Chlorantraniliprole 18.5 SC @ 0.3 ml/L at 15 DAS.",
                    imageUrl: "https://images.unsplash.com/photo-1629853384218-c2b64a27a42a?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Vegetative",
                phenologyCode: "BBCH 21-29",
                title: "Canopy Closure & Symbiotic Nitrogen Fixation",
                description: "Trifoliate leaves multiply and canopy closes rapidly over black soil, shading out weeds. Active root nodules fix up to 100 kg N/ha from atmospheric nitrogen.",
                imageUrl: "https://images.unsplash.com/photo-1599818816946-b6ef52bc6648?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Vigorous trifoliate soybean canopy closing rows across black soil",
                metrics: [
                    { label: "Active Nodules", value: "15–25", unit: "per root", note: "Pink interior proves thriving Rhizobium colony.", iconType: "sparkles" },
                    { label: "Leaf Area Index", value: "3.5–4.2", unit: "LAI", note: "Complete ground shade suppresses late weed emergence.", iconType: "leaf" },
                    { label: "Interculture", value: "20–25", unit: "DAS", note: "Pass wheel hoe / blade harrow through furrows before canopy closes.", iconType: "tractor" }
                ],
                keyPractices: [
                    "Early post-emergence weed spray with Imazethapyr 10 SL @ 1.0 L/ha at 15-20 DAS",
                    "One hoeing at 25 DAS to aerate black soil and break shrinkage fissures",
                    "Foliar spray of 19:19:19 (NPK) @ 1% at 30 DAS to boost branch proliferation"
                ],
                pestDiseaseWatch: {
                    name: "Girdle Beetle (Obereopsis brevis)",
                    symptoms: "Two parallel ring cuts around petiole/stem; leaves above girdle wither and hang down.",
                    prevention: "Spray Thiacloprid 21.7 SC @ 1.5 ml/L or Emamectin benzoate 5 SG @ 0.4 g/L immediately on first sighting.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Flowering",
                phenologyCode: "BBCH 61-69",
                title: "Raceme Blossom & Moisture Stress Vigilance",
                description: "Small purple or white blossoms open in axillary clusters. Soil moisture must remain stable; moisture stress causes flower abscission while waterlogging triggers blossom drop.",
                imageUrl: "https://images.unsplash.com/photo-1599818816946-b6ef52bc6648?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Soybean blossoms in full bloom with dense healthy racemes",
                metrics: [
                    { label: "Flowering Span", value: "15–20", unit: "days", note: "Indeterminate varieties continue flowering while lower pods form.", iconType: "clock" },
                    { label: "Soil Water Need", value: "6.0–7.5", unit: "mm/day", note: "Peak evapotranspiration demand of the crop.", iconType: "droplet" },
                    { label: "Critical Window", value: "45–55", unit: "DAS", note: "If monsoon breaks, provide life-saving furrow irrigation.", iconType: "alert" }
                ],
                keyPractices: [
                    "Spray 0.5% Boron + 1% Potassium Nitrate (13:0:45) to enhance flower retention and pod setting",
                    "If dry spell exceeds 12 days, run alternate furrow irrigation from farm pond",
                    "Do not apply synthetic pyrethroid insecticides during active morning bee visits"
                ],
                pestDiseaseWatch: {
                    name: "Tobacco Caterpillar (Spodoptera litura)",
                    symptoms: "Gregarious early instar caterpillars skeletonize leaves; older larvae chew flowers.",
                    prevention: "Deploy 10 pheromone traps/ha; spray Novaluron 10 EC @ 1.5 ml/L or Spinetoram 11.7 SC @ 0.9 ml/L.",
                    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Fruiting/Grain Filling",
                phenologyCode: "BBCH 71-87",
                title: "Pod Elongation & Seed Expansion in Vertisol",
                description: "Pods lengthen and 3-4 seeds per pod swell rapidly. Black soil moisture reserves become the lifeline if the monsoon recedes early in September.",
                imageUrl: "https://images.unsplash.com/photo-1599818816946-b6ef52bc6648?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Clusters of 3-seeded soybean pods filling plumply",
                metrics: [
                    { label: "Pods / Plant", value: "45–65", unit: "pods", note: "Key determinant of ultimate yield under good fertility.", iconType: "package" },
                    { label: "100-Seed Weight", value: "12–15", unit: "grams", note: "Plump seeds with high oil (>20%) and protein (>40%) content.", iconType: "sparkles" },
                    { label: "Soil Cracking", value: "< 2", unit: "cm width", note: "If cracks exceed 2cm, light furrow irrigation is imperative.", iconType: "layers" }
                ],
                keyPractices: [
                    "Foliar spray of 00:52:34 (MKP) @ 1.5% to boost pod filling and seed weight",
                    "Scout for pod blight or rust; ensure canopy air circulation",
                    "Keep drainage furrows open in case of late cyclonic cloudbursts"
                ],
                pestDiseaseWatch: {
                    name: "Soybean Rust (Phakopsora pachyrhizi)",
                    symptoms: "Tiny brown lesions on undersides of leaves causing rapid defoliation and pod abortion.",
                    prevention: "Spray Hexaconazole 5 EC @ 1 ml/L or Pyraclostrobin 20 WG @ 1 g/L at first sign.",
                    imageUrl: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Maturity",
                phenologyCode: "BBCH 89",
                title: "Leaf Drop & Golden Pod Desiccation",
                description: "All trifoliate leaves yellow and drop to ground, forming rich organic litter over black soil. Pods turn bronze-brown and seeds rattle when shaken.",
                imageUrl: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Defoliated mature soybean plants with golden brown pods ready for harvest",
                metrics: [
                    { label: "Defoliation", value: "95–100", unit: "% leaves shed", note: "Natural senescence returns nutrients to black soil.", iconType: "leaf" },
                    { label: "Seed Moisture", value: "13–15", unit: "%", note: "Ideal window before pod shattering begins.", iconType: "droplet" },
                    { label: "Pod Rattle", value: "Confirmed", unit: "acoustic", note: "Seeds detach cleanly inside pod shell.", iconType: "sparkles" }
                ],
                keyPractices: [
                    "Harvest within 4-5 days of maturity to prevent pod shattering losses",
                    "Black soil dries hard at this stage; ideal for tractor-mounted reaper binders",
                    "Prepare seed storage bags in advance"
                ],
                pestDiseaseWatch: {
                    name: "Pod Shattering Losses",
                    symptoms: "Pods burst open in the field under hot dry afternoons dropping seeds onto soil.",
                    prevention: "Harvest in early morning hours when slight ambient humidity reduces pod brittleness.",
                    imageUrl: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Harvesting",
                phenologyCode: "BBCH 99",
                title: "Low-Cutterbar Harvest & Immediate Post-Harvest Storage",
                description: "Cut plants close to the ground (5cm) using combine harvesters fitted with flexible cutterbars to avoid leaving bottom pods unharvested.",
                imageUrl: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Combine harvester gathering mature soybean crop in black soil parcel",
                metrics: [
                    { label: "Harvest Yield", value: "2.2–2.8", unit: "tons/ha", note: "Standard commercial harvest on fertile black soils.", iconType: "package" },
                    { label: "Thresher Speed", value: "350–400", unit: "RPM", note: "Low cylinder RPM is vital to avoid splitting fragile soybean seed coats.", iconType: "gauge" },
                    { label: "Storage Moisture", value: "10–12", unit: "%", note: "Safeguards seed germination capability for next season.", iconType: "droplet" }
                ],
                keyPractices: [
                    "Thresh at low cylinder speed (400 rpm) to avoid seed coat cracking",
                    "Dry harvested seed on tarpaulins under shade to 10% moisture before bagging",
                    "Do not dump grain directly on wet soil floor; store on wooden pallets in dry room"
                ],
                pestDiseaseWatch: {
                    name: "Bruchid Beetle (Callosobruchus spp.)",
                    symptoms: "Round exit holes in stored soybean seeds.",
                    prevention: "Treat seed bags with Deltamethrin 2.5 WP; store in hermetic bags.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            }
        ],
        microclimateRisks: [
            {
                riskType: "Waterlogging",
                title: "Monsoon Deluge Saturation in Black Soil",
                severity: "Urgent",
                expectedWindow: "Peak Monsoon July-Aug",
                temperatureCondition: "Rainfall > 80mm in 24h",
                description: "High montmorillonite swelling closes all soil pores. Prolonged saturation causes root asphyxiation and collar rot.",
                actions: [
                    {
                        title: "De-silt BBF Furrows",
                        tag: "Immediate",
                        body: "Clear debris from furrow exits to let water drain into primary farm pond without pooling.",
                        iconType: "tractor"
                    },
                    {
                        title: "Foliar Potassium Nitrate",
                        tag: "Post-rain",
                        body: "Spray 1% KNO3 to counteract anaerobic root shock once water drains from surface.",
                        iconType: "layers"
                    }
                ]
            },
            {
                riskType: "Drought",
                title: "Mid-Season Monsoon Break Moisture Stress",
                severity: "High Watch",
                expectedWindow: "August Dry Spell (>15 days)",
                temperatureCondition: "Daily Max > 33°C",
                description: "Extended dry spell causes deep black soil shrinkage cracks, tearing root hairs and inducing flower drop.",
                actions: [
                    {
                        title: "Life-Saving Furrow Irrigation",
                        tag: "Critical",
                        body: "Pump water from farm pond into alternate furrows to keep root zone damp without water waste.",
                        iconType: "droplet"
                    },
                    {
                        title: "Straw / Biomass Mulch in Furrows",
                        tag: "Conserve",
                        body: "Spread crop residue in furrows to reduce evaporative soil water loss by up to 40%.",
                        iconType: "layers"
                    }
                ]
            }
        ]
    },

    {
        cropName: "Corn",
        soilType: "Sandy Loam",
        overview: {
            title: "High-Yield Maize (Corn) Production on Well-Drained Sandy Loam",
            sowingWindow: "June 15 – July 05 (Kharif) or Oct 15 – Nov 10 (Rabi)",
            optimalPh: "5.8 – 7.2",
            temperatureRange: { min: "10°C", max: "35°C", optimal: "24°C – 30°C" },
            waterRequirement: "500 – 700 mm across vegetative to silking phases",
            summary: "Sandy loam soils provide loose, warm, exceptionally aerated seedbeds that accelerate maize root proliferation. However, rapid percolation necessitates frequent light fertigation.",
            coverImage: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1200&q=80"
        },
        soilGuidance: {
            moistureRetention: "Low to moderate (1.2–1.5 inches of water per foot). Requires split irrigation or drip systems.",
            aeration: "Exceptional oxygen exchange. Roots easily penetrate beyond 60cm depth without compaction barriers.",
            nutrientManagement: "Higher risk of Nitrate and Potash leaching. Split Nitrogen into 4 distinct applications rather than 2 large doses.",
            fertilizerBuffer: "Lower cation exchange capacity; apply Zinc Sulfate (25 kg/ha) and Boron (10 kg/ha) to prevent interveinal striping.",
            drainageTip: "Natural drainage is rapid; incorporate organic compost or green manure to build humus and boost moisture retention."
        },
        stages: [
            {
                stageName: "Land Preparation",
                phenologyCode: "BBCH 00",
                title: "Humus Incorporation & Ridge-Furrow Creation",
                description: "Incorporate 15 tons/ha of FYM or press mud into sandy loam to elevate organic carbon and water retention. Form ridges 60cm apart running north-south for uniform sunlight.",
                imageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Ridge and furrow preparation on well-aerated sandy loam",
                metrics: [
                    { label: "Ridge Spacing", value: "60", unit: "cm", note: "Facilitates mechanical weeding and furrow irrigation.", iconType: "rulers" },
                    { label: "Compost Dose", value: "15", unit: "t/ha", note: "Vital to double moisture retention in sandy loam horizons.", iconType: "layers" },
                    { label: "Basal NPK", value: "120:60:40", unit: "kg/ha (split)", note: "Apply all P and 50% K as basal; reserve N for splits.", iconType: "sparkles" }
                ],
                keyPractices: [
                    "Deep plowing followed by fine tilth planking to seal capillary moisture",
                    "Broadcast Zinc Sulfate heptahydrate @ 25 kg/ha during final rotavation",
                    "Install drip irrigation laterals along ridge tops for precision water delivery"
                ],
                pestDiseaseWatch: {
                    name: "Termites (Odontotermes obesus)",
                    symptoms: "Attacks organic matter and young corn seedlings in dry sandy soil.",
                    prevention: "Treat soil with Fipronil 0.3 GR @ 25 kg/ha or Drench with Chlorpyrifos 20 EC @ 4 ml/L.",
                    imageUrl: "https://images.unsplash.com/photo-1582282577218-e3cf14a1a6b0?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Sowing/Planting",
                phenologyCode: "BBCH 01-09",
                title: "Precision Ridge Seeding & Herbicide Blanketing",
                description: "Plant single seeds 20cm apart on the side of ridges (two-thirds up the slope) to protect seeds from standing furrow water while ensuring access to capillary moisture.",
                imageUrl: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Precision planter dropping hybrid corn seed on sandy loam ridges",
                metrics: [
                    { label: "Plant Population", value: "66,000–72,000", unit: "plants/ha", note: "Optimal canopy architecture for modern hybrid corn.", iconType: "sprout" },
                    { label: "Sowing Depth", value: "4–5", unit: "cm", note: "Ensures seed rests in moist sandy loam sub-horizon.", iconType: "rulers" },
                    { label: "Seed Rate", value: "20", unit: "kg/ha", note: "High vigor single-cross hybrid seed.", iconType: "package" }
                ],
                keyPractices: [
                    "Treat seed with Cyantraniliprole 19.8% + Thiamethoxam 19.8% FS @ 6 ml/kg against Fall Armyworm",
                    "Spray pre-emergence Atrazine 50 WP @ 1.0 kg a.i./ha within 48h of sowing",
                    "Irrigate immediately after sowing to ensure uniform germination flush"
                ],
                pestDiseaseWatch: {
                    name: "Fall Armyworm (Spodoptera frugiperda)",
                    symptoms: "Pinholes in emerging leaves; sawdust-like frass inside the central whorl.",
                    prevention: "Seed treatment + apply Chlorantraniliprole 18.5 SC @ 0.4 ml/L into whorls at 15 DAS.",
                    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Germination",
                phenologyCode: "BBCH 10-19",
                title: "Coleoptile Breakthrough & Brace Root Initiation",
                description: "Fast emergence in 4-5 days fueled by warm sandy loam temperatures. Maintain light, frequent watering so fragile sandy topsoil does not dry out.",
                imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Robust hybrid corn seedlings pushing through clean sandy loam",
                metrics: [
                    { label: "Emergence Speed", value: "4–5", unit: "days", note: "Warm soil accelerates metabolic respiration.", iconType: "clock" },
                    { label: "Irrigation Pulse", value: "25–30", unit: "mm/pulse", note: "Light and frequent rather than heavy infrequent soaking.", iconType: "droplet" },
                    { label: "V3 Stage", value: "12–15", unit: "DAS", note: "3 collared leaves visible; growing point remains subterranean.", iconType: "sprout" }
                ],
                keyPractices: [
                    "Scout for early Fall Armyworm egg masses on leaf undersides",
                    "First topdress of Nitrogen (Urea @ 50 kg/ha) at knee-high stage (V6)",
                    "Thin seedlings to strictly 1 plant per spot at 10 DAS"
                ],
                pestDiseaseWatch: {
                    name: "Shoot Fly (Atherigona soccata)",
                    symptoms: "Deadheart in young seedlings; decaying central leaf with foul smell.",
                    prevention: "Timely sowing with onset of season; spray Dimethoate 30 EC @ 2 ml/L.",
                    imageUrl: "https://images.unsplash.com/photo-1629853384218-c2b64a27a42a?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Vegetative",
                phenologyCode: "BBCH 21-29",
                title: "Knee-High Rapid Biomass & Earthing-Up",
                description: "Between V6 and V12 (knee-high to tasseling), maize enters exponential vegetative growth. Earthing-up around plant base supports brace root anchorage in loose sandy loam.",
                imageUrl: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Thick knee-high corn stands earthed-up along sandy loam ridges",
                metrics: [
                    { label: "Earthing-Up", value: "30–35", unit: "DAS", note: "Piles soil around brace roots to prevent lodging in loose sandy ground.", iconType: "tractor" },
                    { label: "Nitrogen Boost", value: "75", unit: "kg Urea/ha", note: "Second split applied prior to earthing-up irrigation.", iconType: "layers" },
                    { label: "Height Increment", value: "4–6", unit: "cm/day", note: "Rapid stem elongation under warm sunshine.", iconType: "rulers" }
                ],
                keyPractices: [
                    "Earthing-up operation with ridger plow to suppress weeds and anchor roots",
                    "Apply Zinc EDTA @ 1g/L if leaves show white/bleached bands along midrib",
                    "Maintain drip fertigation schedule: 2 hours every 3 days"
                ],
                pestDiseaseWatch: {
                    name: "Fall Armyworm (Mid-whorl)",
                    symptoms: "Extensive leaf shredding, heavy fecal pellets accumulated in whorl.",
                    prevention: "Drop Emamectin Benzoate 5 SG granules directly into plant whorls or spray Spinetoram 11.7 SC @ 0.5 ml/L.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Flowering",
                phenologyCode: "BBCH 61-69",
                title: "Tasseling, Silking & Pollen Synchronization",
                description: "Tassels shed pollen as moist green silks emerge from ears. Water stress for even 24-48 hours during silking causes Anthesis-Silking Interval (ASI) lag and barren cobs.",
                imageUrl: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Golden pollen falling from corn tassels onto fresh pink silks",
                metrics: [
                    { label: "ASI Interval", value: "< 2", unit: "days", note: "Pollen shedding and silk emergence must overlap precisely.", iconType: "clock" },
                    { label: "Critical Water Need", value: "8–10", unit: "mm/day", note: "Peak sensitivity; zero drought tolerance during silking.", iconType: "droplet" },
                    { label: "Pollen Shed Span", value: "5–8", unit: "days", note: "Each tassel produces 2 to 5 million pollen grains.", iconType: "sparkles" }
                ],
                keyPractices: [
                    "Third split of Nitrogen (Urea @ 50 kg/ha) at tassel initiation",
                    "Irrigate every 3-4 days in sandy loam to prevent silk dehydration",
                    "Do not spray insecticides during peak 08:00–11:00 AM pollen release window"
                ],
                pestDiseaseWatch: {
                    name: "Corn Earworm (Helicoverpa zea)",
                    symptoms: "Larvae enter through silk channel and feed on developing tip kernels.",
                    prevention: "Spray Chlorantraniliprole 18.5 SC @ 0.4 ml/L targeted directly at ear silks.",
                    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Fruiting/Grain Filling",
                phenologyCode: "BBCH 71-87",
                title: "Milk to Dent Stage Kernel Starch Accumulation",
                description: "Kernel milk turns pasty and hardens into solid starch with the distinctive corn dent. Sandy loam requires regular moisture top-ups until the physiological 'black layer' forms.",
                imageUrl: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Plump yellow corn kernels packing densely across cob row",
                metrics: [
                    { label: "Kernels / Ear", value: "550–700", unit: "kernels", note: "14-16 kernel rows with 35-45 kernels per row.", iconType: "package" },
                    { label: "Milk Line", value: "50% progression", unit: "marker", note: "Starch line migrates downward toward cob base.", iconType: "gauge" },
                    { label: "Last Irrigation", value: "Black Layer -7d", unit: "timing", note: "Taper off watering once milk line passes 75%.", iconType: "calendar" }
                ],
                keyPractices: [
                    "Foliar spray of 00:00:50 (SOP) @ 1.5% to promote grain weight and starch density",
                    "Maintain soil moisture at >50% field capacity until black layer forms at kernel tip",
                    "Erect reflective ribbon or bird deterrents along field borders"
                ],
                pestDiseaseWatch: {
                    name: "Maydis Leaf Blight (Bipolaris maydis)",
                    symptoms: "Elongated diamond-shaped brown lesions on leaves between veins.",
                    prevention: "Spray Mancozeb 75 WP @ 2.5 g/L or Azoxystrobin 23 SC @ 1 ml/L.",
                    imageUrl: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Maturity",
                phenologyCode: "BBCH 89",
                title: "Black Layer Formation & Husk Drying",
                description: "A dark cellular abscission layer (black layer) forms at the base of each kernel, signifying 100% starch transfer. Husk leaves turn papery white and dry.",
                imageUrl: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Dry papery corn husks revealing golden mature ears",
                metrics: [
                    { label: "Black Layer", value: "100% Formed", unit: "status", note: "Confirmed by scraping kernel tip with knife.", iconType: "sparkles" },
                    { label: "Kernel Moisture", value: "18–22", unit: "% in field", note: "Safe for mechanized harvesting.", iconType: "droplet" },
                    { label: "Husk Color", value: "100% Bleached", unit: "appearance", note: "Zero active photosynthesis remaining.", iconType: "leaf" }
                ],
                keyPractices: [
                    "Allow corn to stand 7-10 days in dry sunshine to bring kernel moisture down to 15%",
                    "Check ears randomly across parcel for uniform dry-down",
                    "Clean drying yard and calibrate maize sheller"
                ],
                pestDiseaseWatch: {
                    name: "Stalk Rot (Fusarium / Macrophomina)",
                    symptoms: "Lower stalks become soft and spongy; lodging occurs during windy days.",
                    prevention: "Avoid late over-watering; harvest promptly after black layer formation.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Harvesting",
                phenologyCode: "BBCH 99",
                title: "Mechanical Cob Shelling & Moisture Conditioning",
                description: "Harvest cobs mechanically or by hand. Shell kernels with rotary maize sheller and sun-dry to 12% moisture for safe commercial storage.",
                imageUrl: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Maize cob harvesting and shelling operations",
                metrics: [
                    { label: "Hybrid Yield", value: "7.5–9.0", unit: "tons/ha", note: "High yield potential achieved on fertigated sandy loam.", iconType: "package" },
                    { label: "Kernel Damage", value: "< 1.0", unit: "% broken", note: "Proper cylinder clearance in mechanical sheller.", iconType: "gauge" },
                    { label: "Target Storage", value: "12", unit: "% moisture", note: "Prevents Aflatoxin production by Aspergillus molds.", iconType: "droplet" }
                ],
                keyPractices: [
                    "Sun dry grain kernels on clean tarpaulins for 2-3 sunny days",
                    "Sort damaged or diseased cobs before bulk shelling",
                    "Chop corn stalks with tractor shredder to incorporate valuable organic mulch"
                ],
                pestDiseaseWatch: {
                    name: "Aspergillus flavus (Aflatoxin)",
                    symptoms: "Yellow-green mold on damp grain kernels producing hazardous mycotoxins.",
                    prevention: "Dry grain swiftly to below 12% moisture; never store damp kernels in plastic sacks.",
                    imageUrl: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=600&q=80"
                }
            }
        ],
        microclimateRisks: [
            {
                riskType: "Drought",
                title: "Sandy Loam Desiccation & Silk Scorching Warning",
                severity: "Urgent",
                expectedWindow: "Immediate (Dry spell > 5 days)",
                temperatureCondition: "Ambient Temp > 36°C",
                description: "Rapid percolation in sandy loam drains root zone within 72 hours. High heat dries out corn silks before pollen grains germinate.",
                actions: [
                    {
                        title: "Daily Drip Cycle Operation",
                        tag: "Mandatory",
                        body: "Run drip fertigation for 2.5 hours every morning to keep active root zone at 65% moisture capacity.",
                        iconType: "droplet"
                    },
                    {
                        title: "Evening Furrow Flushing",
                        tag: "Alternate rows",
                        body: "Flush alternate furrows in the evening to cool root rhizosphere and boost microclimate humidity.",
                        iconType: "tractor"
                    }
                ]
            },
            {
                riskType: "Pest Surge",
                title: "Fall Armyworm Aerial Egg-Laying Peak",
                severity: "High Watch",
                expectedWindow: "Warm moonlit nights",
                temperatureCondition: "Night Temp > 22°C",
                description: "FAW adult moths migrate rapidly over sandy plains and lay egg clusters of 100-200 eggs covered in felt-like scales.",
                actions: [
                    {
                        title: "Install Solar Light Traps",
                        tag: "Mass trapping",
                        body: "Erect 2 solar insect light traps per hectare to mass trap egg-laying female FAW moths.",
                        iconType: "radio"
                    },
                    {
                        title: "Neem + Bt Whorl Treatment",
                        tag: "Biological",
                        body: "Apply Bacillus thuringiensis (Bt) @ 2g/L + Azadirachtin 10,000 ppm @ 1 ml/L into leaf whorls.",
                        iconType: "bug"
                    }
                ]
            }
        ]
    },

    {
        cropName: "Rice",
        soilType: "Alluvial Soil",
        overview: {
            title: "Paddy (Rice) Cultivation in Floodplain Alluvial Soil",
            sowingWindow: "June 01 – June 25 (Transplanting July 01–20)",
            optimalPh: "5.5 – 7.0",
            temperatureRange: { min: "20°C", max: "38°C", optimal: "26°C – 32°C" },
            waterRequirement: "1100 – 1300 mm with puddle retention",
            summary: "Alluvial soils offer deep fertile silt-clay horizons with high natural nutrient recharge from river basins. Puddling seals macropores, creating an ideal water-retentive hardpan for lowland rice.",
            coverImage: "https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=1200&q=80"
        },
        soilGuidance: {
            moistureRetention: "High water retention after puddling; forms impervious 5cm subsurface barrier that slows percolation.",
            aeration: "Anaerobic / reduced root zone under submergence; requires ammonia-form nitrogen (Urea/Ammonium sulfate).",
            nutrientManagement: "High availability of Phosphorus and Potassium. Apply Zinc Sulfate (25 kg/ha) to counter submerged zinc fixation (Khaira disease).",
            fertilizerBuffer: "Superb nutrient buffering capacity. Incorporate Azolla or Blue-Green Algae for 25kg biological N contribution.",
            drainageTip: "Provide field inlet/outlet weir gates to maintain 3-5cm shallow ponding and facilitate terminal field drying."
        },
        stages: [
            {
                stageName: "Land Preparation",
                phenologyCode: "BBCH 00",
                title: "Wet Puddling, Leveling & Subsurface Seal Creation",
                description: "Flood field with 5cm water and puddle thoroughly using tractor cage wheels. Puddling breaks soil aggregates and forms an impermeable subsurface plow pan to arrest percolation loss.",
                imageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Puddling operation with cage wheel tractor in alluvial basin",
                metrics: [
                    { label: "Puddling Passes", value: "2–3", unit: "passes", note: "Cage wheel passes in standing water create soft uniform slurry.", iconType: "tractor" },
                    { label: "Standing Water", value: "3–5", unit: "cm", note: "Essential depth to prevent weed emergence and reduce percolation.", iconType: "droplet" },
                    { label: "Planking / Leveling", value: "Laser-flat", unit: "precision", note: "Zero height variation prevents dry patches or drowning seedlings.", iconType: "rulers" }
                ],
                keyPractices: [
                    "Green manuring with Sesbania (Dhaincha) incorporated at 45 days during puddling",
                    "Apply Zinc Sulphate (21%) @ 25 kg/ha in the final puddled slurry",
                    "Plank field level and allow 48 hours for sediment to settle before transplanting"
                ],
                pestDiseaseWatch: {
                    name: "Khaira Disease (Zinc Deficiency)",
                    symptoms: "Rusty bronze/brown discoloration and chlorosis on third leaf of young seedlings.",
                    prevention: "Basal Zinc Sulphate @ 25 kg/ha or foliar spray 0.5% ZnSO4 + 0.25% lime at 15 DAT.",
                    imageUrl: "https://images.unsplash.com/photo-1582282577218-e3cf14a1a6b0?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Sowing/Planting",
                phenologyCode: "BBCH 01-09",
                title: "Transplanting Mat-Nursery Seedlings into Puddle",
                description: "Transplant 20-25 day old robust seedlings at 2-3 seedlings per hill with 20cm x 15cm geometry. Planting depth must not exceed 2-3cm to promote vigorous early tillering.",
                imageUrl: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Manual / mechanical transplanting of paddy seedlings in puddled alluvial soil",
                metrics: [
                    { label: "Hill Density", value: "33", unit: "hills/m²", note: "Standard 20x15cm spacing ensures 600+ productive panicles/m².", iconType: "sprout" },
                    { label: "Seedling Age", value: "20–25", unit: "days", note: "Young seedlings recover faster from transplanting shock.", iconType: "clock" },
                    { label: "Depth", value: "2–3", unit: "cm", note: "Deep transplanting delays tillering by 10-15 days.", iconType: "rulers" }
                ],
                keyPractices: [
                    "Root dip seedlings in Chlorpyrifos (1 ml/L) + Carbendazim (1 g/L) for 30 minutes before planting",
                    "Apply pre-emergence Pretilachlor 50 EC @ 1.5 L/ha with sand within 3 days of transplanting",
                    "Keep standing water at 2-3cm for first 7 days to facilitate root anchoring"
                ],
                pestDiseaseWatch: {
                    name: "Yellow Stem Borer (Scirpophaga incertulas)",
                    symptoms: "Central leaf whorl turns pale brown and dies (Dead Heart).",
                    prevention: "Apply Cartap hydrochloride 4G @ 18 kg/ha or Chlorantraniliprole 0.4 GR @ 10 kg/ha in standing water.",
                    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Germination",
                phenologyCode: "BBCH 10-19",
                title: "Transplant Recovery & Crown Adventitious Rooting",
                description: "Over 5-7 days post-transplanting, new white adventitious roots emerge from the crown into the reduced puddled zone. Maintain a steady 3cm water depth.",
                imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "New green leaf emergence as transplanted rice establishes strong roots",
                metrics: [
                    { label: "Shock Recovery", value: "5–7", unit: "DAT", note: "Green shoots turn erect and new white roots spread into puddle.", iconType: "sprout" },
                    { label: "Water Layer", value: "3–4", unit: "cm", note: "Suppresses terrestrial weed seed germination.", iconType: "droplet" },
                    { label: "Nitrogen Uptake", value: "NH4+ form", unit: "ion", note: "Submerged roots absorb ammoniacal nitrogen preferentially.", iconType: "sparkles" }
                ],
                keyPractices: [
                    "Gap filling missing hills within 7 days of transplanting",
                    "Maintain continuous thin water layer; do not allow puddle to dry and crack",
                    "Scout for Caseworm or Hispa scraping on young leaves"
                ],
                pestDiseaseWatch: {
                    name: "Rice Hispa (Dicladispa armigera)",
                    symptoms: "Parallel white streaks scraped along leaf surfaces; leaves dry into white blisters.",
                    prevention: "Spray Quinalphos 25 EC @ 2 ml/L or Chlorpyrifos 20 EC @ 2.5 ml/L.",
                    imageUrl: "https://images.unsplash.com/photo-1629853384218-c2b64a27a42a?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Vegetative",
                phenologyCode: "BBCH 21-29",
                title: "Active Tillering & Alternate Wetting and Drying (AWD)",
                description: "Rapid tiller multiplication occurs from 20 to 45 DAT. Practice Alternate Wetting and Drying (AWD) using field water tubes to save 30% water while curbing methane emissions.",
                imageUrl: "https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Lush green paddy tillering field under AWD water management",
                metrics: [
                    { label: "Tillers / Hill", value: "16–22", unit: "tillers", note: "Healthy productive tiller density under balanced nutrition.", iconType: "gitbranch" },
                    { label: "AWD Water Saving", value: "25–30", unit: "% water", note: "Re-irrigate when water in observation tube drops 15cm below soil surface.", iconType: "droplet" },
                    { label: "Topdress Split", value: "30–35", unit: "DAT", note: "Second split of Urea (65 kg/ha) + MOP (30 kg/ha).", iconType: "layers" }
                ],
                keyPractices: [
                    "Install perforated PVC AWD field tube to monitor perched water table depth",
                    "Apply Neem-coated Urea in 3 splits (basal, active tillering, panicle initiation)",
                    "Cono-weeder pass at 25 DAT to incorporate weeds and aerate upper root rhizosphere"
                ],
                pestDiseaseWatch: {
                    name: "Bacterial Leaf Blight (Xanthomonas oryzae)",
                    symptoms: "Water-soaked translucent stripes on leaf margins turning wavy yellow-white.",
                    prevention: "Drain field temporarily; spray Streptocycline @ 1.5g + Copper Oxychloride @ 25g in 10L water.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Flowering",
                phenologyCode: "BBCH 61-69",
                title: "Panicle Emergence, Booting & Anthesis",
                description: "Panicles burst through the boot leaf. Maintain a strict 5cm standing water layer from booting through flowering; moisture stress at this stage causes immediate floret sterility.",
                imageUrl: "https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Paddy panicles blooming with white extruded stigmas",
                metrics: [
                    { label: "Panicles / m²", value: "400–450", unit: "panicles", note: "Direct driver of final harvest tonnage.", iconType: "sprout" },
                    { label: "Water Layer", value: "5", unit: "cm continuous", note: "AWD must be stopped; maintain unbroken water layer during flowering.", iconType: "droplet" },
                    { label: "Floret Fertility", value: "> 90", unit: "% set", note: "Healthy grain set free from heat or moisture stress.", iconType: "sparkles" }
                ],
                keyPractices: [
                    "Third split of Nitrogen (Urea @ 30 kg/ha) strictly at Panicle Initiation (PI)",
                    "Foliar spray of 00:52:34 (MKP) @ 1% at 50% flowering to boost grain filling",
                    "Do not spray chemicals during peak morning pollination (09:00–11:30 AM)"
                ],
                pestDiseaseWatch: {
                    name: "Brown Planthopper (Nilaparvata lugens)",
                    symptoms: "Circular drying patches ('hopper burn') in dense canopy; insects cluster at stem base.",
                    prevention: "Drain field water for 3-4 days; spray Pymetrozine 50 WG @ 0.6 g/L or Triflumezopyrim 10 SC @ 0.5 ml/L.",
                    imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Fruiting/Grain Filling",
                phenologyCode: "BBCH 71-87",
                title: "Milk to Dough Panicle Arching & Grain Packing",
                description: "Grain heads become heavy and arch downward gracefully. Ensure the field remains saturated until late dough phase, then begin gradual field drainage.",
                imageUrl: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Golden-green rice panicles bending under heavy grain weight",
                metrics: [
                    { label: "Grains / Panicle", value: "120–160", unit: "grains", note: "High grain filling ratio under optimal nutrient management.", iconType: "package" },
                    { label: "Test Weight", value: "24–28", unit: "g / 1000 grains", note: "Plump unblemished paddy grains.", iconType: "sparkles" },
                    { label: "Field Drainage", value: "10–12 days", unit: "before harvest", note: "Drain completely to harden alluvial soil for machinery.", iconType: "calendar" }
                ],
                keyPractices: [
                    "Drain water completely 10-14 days prior to expected harvest date",
                    "Foliar spray of Propiconazole 25 EC @ 1 ml/L if Sheath Blight or False Smut appears",
                    "Install bird ribbons and scarecrows across open parcels"
                ],
                pestDiseaseWatch: {
                    name: "Rice False Smut (Ustilaginoidea virens)",
                    symptoms: "Individual grains transform into large greenish-yellow velvety spore balls.",
                    prevention: "Prophylactic spray of Copper Hydroxide 77 WP @ 2 g/L at booting stage.",
                    imageUrl: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Maturity",
                phenologyCode: "BBCH 89",
                title: "Panicle Golden Senescence & Field Drying",
                description: "Over 85% of panicle grains turn bright golden straw color. The alluvial soil surface dries hard and crack-free, creating an ideal surface for track combine harvesters.",
                imageUrl: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Golden mature rice crop ready for mechanical harvest",
                metrics: [
                    { label: "Golden Grains", value: "> 85", unit: "% on panicle", note: "Terminal 2-3 grains at cob base may retain slight greenish tint.", iconType: "sparkles" },
                    { label: "Grain Moisture", value: "20–22", unit: "% in field", note: "Prevents milling breakage during de-husking.", iconType: "droplet" },
                    { label: "Soil Hardness", value: "Dry & Firm", unit: "condition", note: "Supports combine without soil rutting.", iconType: "tractor" }
                ],
                keyPractices: [
                    "Perform grain crush test: kernel should be translucent and hard",
                    "Inspect paddy straw: leaves senesced while panicles hang down fully mature",
                    "Clear field bund exits to prevent storm water stagnation before cutting"
                ],
                pestDiseaseWatch: {
                    name: "Rice Bug / Gundhi Bug (Leptocorisa acuta)",
                    symptoms: "Brown stains on mature grains; empty chalky hulls with puncture marks.",
                    prevention: "Dust Malathion 5% D @ 25 kg/ha or spray Deltamethrin 2.8 EC @ 1 ml/L in late afternoon.",
                    imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80"
                }
            },
            {
                stageName: "Harvesting",
                phenologyCode: "BBCH 99",
                title: "Track Combine Harvester & Straw Residue Management",
                description: "Harvest using rubber-track combine harvesters. Straw is chopped and spread evenly across the field to decompose and recharge the alluvial soil organic carbon.",
                imageUrl: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=1200&q=80",
                imageCaption: "Rubber-track combine harvester gathering paddy in alluvial field",
                metrics: [
                    { label: "Harvest Yield", value: "5.5–6.8", unit: "tons/ha", note: "High productivity standard for irrigated alluvial paddy.", iconType: "package" },
                    { label: "Head Rice Recovery", value: "62–66", unit: "% whole grain", note: "High milling recovery without chalkiness.", iconType: "gauge" },
                    { label: "Storage Drying", value: "14", unit: "% target moisture", note: "Essential moisture for safe bag storage.", iconType: "droplet" }
                ],
                keyPractices: [
                    "Sun dry paddy on clean threshing floors to 14% moisture before bagging",
                    "Do not burn paddy straw; incorporate with microbial consortium or bail for industrial use",
                    "Store grain in moisture-proof polypropylene bags placed on wooden pallets"
                ],
                pestDiseaseWatch: {
                    name: "Storage Fungi & Grain Mites",
                    symptoms: "Heating in paddy grain heaps, foul musty smell, discoloration.",
                    prevention: "Never bag paddy at >14% moisture; clean and spray storehouse with Malathion 50 EC.",
                    imageUrl: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=600&q=80"
                }
            }
        ],
        microclimateRisks: [
            {
                riskType: "Pest Surge",
                title: "Brown Planthopper (BPH) Outbreak Alert",
                severity: "Urgent",
                expectedWindow: "Immediate (Overcast humid canopy)",
                temperatureCondition: "Relative Humidity > 90%, Temp 28-30°C",
                description: "Dense canopy with high nitrogen application creates a lethal microclimate for rapid BPH nymph multiplication, threatening sudden hopper burn.",
                actions: [
                    {
                        title: "Open Alleyways (Kankis)",
                        tag: "Cultural",
                        body: "Create 30cm walking alleys every 2 meters in the field to let sunlight and wind penetrate the base of the crop canopy.",
                        iconType: "tractor"
                    },
                    {
                        title: "Directed Stem Base Drench",
                        tag: "Chemical",
                        body: "Direct spray nozzle strictly at the base of rice hills using Pymetrozine 50 WG @ 120 g/ha or Triflumezopyrim 10 SC @ 94 ml/ha.",
                        iconType: "bug"
                    }
                ]
            },
            {
                riskType: "Heatwave",
                title: "Anthesis Thermal Spike Sterility Warning",
                severity: "High Watch",
                expectedWindow: "Midday 10:00–14:00",
                temperatureCondition: "Ambient Temp > 35°C during flowering",
                description: "Temperatures exceeding 35°C during active morning flowering cause pollen grain desiccation and failure of anther dehiscence.",
                actions: [
                    {
                        title: "Increase Water Depth to 8cm",
                        tag: "Thermal buffer",
                        body: "Deepen standing water to 7-8cm to act as a heat sink and depress canopy air temperature by 2-3°C.",
                        iconType: "droplet"
                    },
                    {
                        title: "Foliar Spray of 1% KNO3",
                        tag: "Stress buffer",
                        body: "Spray Potassium Nitrate (13:0:45) at 10 g/L to stabilize cellular membranes during peak heat.",
                        iconType: "sparkles"
                    }
                ]
            }
        ]
    }
];

module.exports = ADVISORY_DATA;
