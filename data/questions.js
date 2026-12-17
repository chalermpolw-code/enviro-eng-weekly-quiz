/**
 * Weekly Environmental Engineering Question Bank
 * ----------------------------------------------
 * Each entry in `sets` represents one weekly release for a category.
 * Every set contains 5 multiple-choice questions (`questions` array).
 *
 * Tip: You can use author.html ("Instructor Upload Tool") to create and
 * download an updated copy of this file every Sunday without editing code.
 */
window.ENV_ENG_QUESTIONS = {
  sets: [
    /* ================= Week 01 · 22 Nov 2026 · Nitrogen Oxides (NOₓ) Formation and Control ================= */
    {
      id: "2026-11-22-easy",
      weekLabel: "Week 01",
      weekDate: "2026-11-22",
      category: "easy",
      title: "Nitrogen Oxides (NOₓ): Formation Basics",
      questions: [
        {
          id: "q1",
          topic: "Air Pollution • NOₓ Basics",
          prompt: "Nitrogen oxides (NOₓ) are a major group of air pollutants released by power plants, factories, and vehicles. Which pair of gases makes up NOₓ, and what are two major environmental problems they help cause?",
          choices: [
            "Nitrous oxide (N₂O) and ammonia (NH₃); ozone-layer thickening and soil salinization",
            "Nitric oxide (NO) and nitrogen dioxide (NO₂); acid rain and ground-level ozone (smog)",
            "Nitrogen gas (N₂) and carbon monoxide (CO); ocean acidification and deforestation",
            "Ammonia (NH₃) and sulfur dioxide (SO₂); thermal pollution and water eutrophication"
          ],
          correctIndex: 1,
          instructorNote: "NOₓ is the collective term for nitric oxide (NO) and nitrogen dioxide (NO₂). In the atmosphere, NOₓ reacts with sunlight and volatile organic compounds (VOCs) to form ground-level ozone (photochemical smog), and reacts with moisture to form nitric acid, a major contributor to acid rain."
        },
        {
          id: "q2",
          topic: "Combustion • Thermal NOₓ",
          prompt: "Even when a factory burns a very clean fuel that contains almost no nitrogen—such as natural gas—NOₓ is still formed in the exhaust. Where does the nitrogen in this \"thermal NOₓ\" come from?",
          choices: [
            "From the steel walls of the furnace",
            "From the combustion air, because normal air is mostly nitrogen gas (N₂)",
            "From water vapor used to cool the steam pipes",
            "From carbon dioxide breaking apart inside the smokestack"
          ],
          correctIndex: 1,
          instructorNote: "Ambient air is roughly 78% nitrogen gas (N₂) and 21% oxygen gas (O₂). At very high flame temperatures, N₂ and O₂ from the combustion air break apart and combine to form thermal NOₓ, even when the fuel itself contains no nitrogen."
        },
        {
          id: "q3",
          topic: "Combustion • Flame Temperature",
          prompt: "How does increasing the peak flame temperature inside a boiler or furnace affect the amount of thermal NOₓ produced?",
          choices: [
            "Higher flame temperatures produce significantly more thermal NOₓ.",
            "Higher flame temperatures produce less thermal NOₓ.",
            "Flame temperature has no effect on thermal NOₓ.",
            "Thermal NOₓ only forms after the furnace is shut down and cooled."
          ],
          correctIndex: 0,
          instructorNote: "Thermal NOₓ formation is strongly driven by heat—once flame temperatures climb above roughly 1,400 °C (2,600 °F), thermal NOₓ increases exponentially. Lowering peak flame temperature is therefore one of the most effective ways to curb thermal NOₓ."
        },
        {
          id: "q4",
          topic: "Control Technology • SCR Catalyst",
          prompt: "Selective Catalytic Reduction (SCR) is a common air-pollution control system that injects ammonia (NH₃) into exhaust gas to convert harmful NOₓ into harmless nitrogen gas (N₂) and water vapor (H₂O). What is the main purpose of the catalyst inside an SCR unit?",
          choices: [
            "It traps solid ash particles like a mechanical filter.",
            "It allows the chemical reaction to happen efficiently at much lower exhaust temperatures without being consumed itself.",
            "It burns extra fuel to heat the exhaust gas above 1,000 °C.",
            "It turns nitrogen gas into liquid fertilizer inside the chimney."
          ],
          correctIndex: 1,
          instructorNote: "A catalyst lowers the activation energy needed for a chemical reaction without being consumed. In SCR, the catalyst allows NH₃ to convert NOₓ into N₂ and H₂O at moderate exhaust temperatures (around 250–400 °C), rather than the 930–1,090 °C required without a catalyst."
        },
        {
          id: "q5",
          topic: "Combustion • Fuel NOₓ",
          prompt: "Coal and heavy fuel oil naturally contain nitrogen chemically bound inside the fuel, whereas natural gas contains almost none. If a power plant switches from burning heavy fuel oil to burning natural gas, what happens to its fuel NOₓ emissions?",
          choices: [
            "They stay the same because all fossil fuels contain equal amounts of nitrogen.",
            "They increase sharply because natural gas burns faster.",
            "They drop dramatically because far less nitrogen enters the furnace with the fuel.",
            "They double because natural gas reacts with carbon dioxide."
          ],
          correctIndex: 2,
          instructorNote: "Fuel NOₓ forms when nitrogen chemically bound inside the fuel oxidizes during combustion. Switching from a high-nitrogen fuel (like heavy fuel oil or coal) to a virtually nitrogen-free fuel (like natural gas) eliminates most fuel NOₓ at the source."
        }
      ]
    },
    {
      id: "2026-11-22-intermediate",
      weekLabel: "Week 01",
      weekDate: "2026-11-22",
      category: "intermediate",
      title: "Nitrogen Oxides (NOₓ): Control Calculations",
      questions: [
        {
          id: "q1",
          topic: "Control Calculation • Low-NOₓ Burners",
          prompt: "An industrial boiler emits 200 ppm of NOₓ before any pollution control is installed. After retrofitting the boiler with Low-NOₓ Burners that achieve a 45% reduction in NOₓ, what is the new NOₓ emission level?",
          choices: [
            "90 ppm",
            "110 ppm",
            "155 ppm",
            "180 ppm"
          ],
          correctIndex: 1,
          instructorNote: "A 45% reduction means 100% − 45% = 55% of the original NOₓ remains:\nNew NOₓ = 200 ppm × (1 − 0.45) = 200 × 0.55 = 110 ppm\n(Note: 90 ppm is the amount removed, not the amount remaining.)"
        },
        {
          id: "q2",
          topic: "Stoichiometry • SCR Ammonia Demand",
          prompt: "In a Selective Catalytic Reduction (SCR) reactor, nitric oxide (NO) reacts with ammonia (NH₃) according to the balanced chemical equation:\n4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O\nIf an exhaust stream contains 80 mol/h of NO that must be removed, how many moles per hour of NH₃ are required for an exact stoichiometric reaction?",
          choices: [
            "20 mol/h",
            "40 mol/h",
            "80 mol/h",
            "120 mol/h"
          ],
          correctIndex: 2,
          instructorNote: "From the balanced equation 4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O, the molar ratio of NH₃ to NO is 4:4, or 1:1. Therefore, removing 80 mol/h of NO requires 80 mol/h of NH₃."
        },
        {
          id: "q3",
          topic: "Control Calculation • Controls in Series",
          prompt: "A natural-gas boiler has an uncontrolled NOₓ emission level of 100 ppm. First, Low-NOₓ Burners reduce the emissions by 40%. Next, Flue Gas Recirculation (FGR) reduces the remaining NOₓ by 50%. What is the final NOₓ concentration?",
          choices: [
            "10 ppm",
            "30 ppm",
            "45 ppm",
            "50 ppm"
          ],
          correctIndex: 1,
          instructorNote: "Apply each reduction step sequentially to what remains:\n• After Low-NOₓ Burners (40% reduction): 100 × (1 − 0.40) = 60 ppm\n• After FGR (50% reduction of the remaining 60 ppm): 60 × (1 − 0.50) = 30 ppm\n(Simply adding 40% + 50% = 90% is incorrect because the second control only acts on the NOₓ left after the first control.)"
        },
        {
          id: "q4",
          topic: "SCR Operation • Ammonia Slip",
          prompt: "An SCR system receives exhaust gas containing 100 ppm of NO. Because gas mixing is never completely uniform, operators inject 85 ppm of NH₃ in order to remove 80 ppm of NO (reacting in a 1:1 ratio). Assuming no other side reactions occur, how much unreacted ammonia (ammonia slip) leaves the reactor?",
          choices: [
            "5 ppm",
            "15 ppm",
            "20 ppm",
            "85 ppm"
          ],
          correctIndex: 0,
          instructorNote: "Since NH₃ and NO react in a 1:1 ratio, removing 80 ppm of NO consumes 80 ppm of NH₃. The leftover ammonia escaping the reactor is:\nAmmonia slip = 85 ppm injected − 80 ppm consumed = 5 ppm"
        },
        {
          id: "q5",
          topic: "Energy Trade-off • Air Preheat",
          prompt: "Preheating combustion air saves fuel, but it also raises flame temperature and increases thermal NOₓ. As a practical engineering rule of thumb, lowering the combustion-air preheat temperature by 40 °F reduces boiler thermal efficiency by about 1%. If a plant lowers its air preheat temperature by 120 °F to curb NOₓ emissions, what is the expected drop in boiler efficiency?",
          choices: [
            "1.5%",
            "3%",
            "4%",
            "12%"
          ],
          correctIndex: 1,
          instructorNote: "Using the rule of thumb of 1% efficiency loss per 40 °F drop in air preheat temperature:\nEfficiency loss = (120 °F ÷ 40 °F) × 1% = 3%"
        }
      ]
    },
    {
      id: "2026-11-22-hard",
      weekLabel: "Week 01",
      weekDate: "2026-11-22",
      category: "hard",
      title: "Nitrogen Oxides (NOₓ): Real-World Applications",
      questions: [
        {
          id: "q1",
          topic: "Combustion Tuning • Excess Air",
          prompt: "A plant engineer wants to cut NOₓ emissions from an industrial boiler without purchasing new equipment, so they gradually reduce the excess combustion air supplied to the burners. At first, fuel efficiency improves and NOₓ drops. However, if the engineer reduces the air supply too far, what real-world problem will force them to stop?",
          choices: [
            "The boiler will begin producing large amounts of sulfur dioxide (SO₂) from the air.",
            "Incomplete combustion will cause carbon monoxide (CO) emissions to spike and make the flame unstable or overly long.",
            "The flame will become so hot that it immediately melts the smokestack.",
            "The exhaust gas will become too cold for nitrogen gas (N₂) to remain a gas."
          ],
          correctIndex: 1,
          instructorNote: "Lowering excess air restricts oxygen in the flame zone, which reduces NOₓ and cuts heat lost up the stack. However, pushing excess air too low starves the flame of oxygen (fuel-rich operation), causing incomplete combustion—resulting in high carbon monoxide (CO), unburned fuel, long smoky flames, and flame instability."
        },
        {
          id: "q2",
          topic: "Control Selection • Flue Gas Recirculation",
          prompt: "Flue Gas Recirculation (FGR)—which routes cooled exhaust gas back into the burner to lower flame temperature—can cut NOₓ by 50–70% in a natural-gas boiler, yet it is far less effective on a coal-fired boiler. Why does FGR work so much better on natural gas than on coal?",
          choices: [
            "Natural gas produces mainly thermal NOₓ (which drops sharply when flame temperature is lowered), whereas coal produces substantial fuel NOₓ from nitrogen bound in the coal (which is much less sensitive to flame temperature).",
            "Coal exhaust contains no carbon dioxide, so it cannot dilute or cool the flame.",
            "Natural gas burns at a much lower temperature than coal, so FGR freezes the coal flame.",
            "FGR increases the oxygen concentration inside a coal burner, creating additional NOₓ."
          ],
          correctIndex: 0,
          instructorNote: "FGR works primarily as a thermal diluent that lowers peak flame temperature—making it ideal for curbing thermal NOₓ in natural-gas boilers. In coal-fired boilers, however, a large share of NOₓ comes from organically bound nitrogen in the coal (fuel NOₓ). Because carbon–nitrogen bonds in coal break much more easily than atmospheric N₂ bonds, fuel NOₓ depends mostly on local air–fuel mixing (stoichiometry) rather than flame temperature."
        },
        {
          id: "q3",
          topic: "Retrofit Design • Flame Length",
          prompt: "A refinery upgrades an older fired heater by installing Low-NOₓ Burners (LNBs), which intentionally slow down air–fuel mixing to keep peak flame temperatures lower. During startup, operators observe that the flames are 50–100% longer than before. What is the main real-world risk of these longer flames inside an existing heater?",
          choices: [
            "The longer flames will pull nitrogen out of the steel furnace walls and increase fuel NOₓ.",
            "The flames may directly touch (\"impinge on\") the process tubes inside the heater, causing localized overheating and tube damage.",
            "The heater will no longer release enough total heat to warm the process fluid.",
            "The longer flames will convert all NOₓ into ammonia inside the firebox."
          ],
          correctIndex: 1,
          instructorNote: "Because Low-NOₓ Burners delay air–fuel mixing to avoid hot spots, they naturally produce cooler, longer flames (50–100% longer than conventional burners). In an existing fired heater with fixed dimensions, engineers must check burner-to-tube clearances carefully; if the flame touches the tubes (flame impingement), it can cause severe localized overheating, internal fouling, or tube rupture."
        },
        {
          id: "q4",
          topic: "Safety • Ammonia Reagent Storage",
          prompt: "SCR systems require ammonia (NH₃) to reduce NOₓ. Many modern industrial facilities choose aqueous ammonia (a liquid solution of about 27% NH₃ in water) instead of pure anhydrous ammonia, even though aqueous ammonia requires extra energy to vaporize the water. What is the primary real-world reason for choosing aqueous ammonia?",
          choices: [
            "Aqueous ammonia removes twice as much NOₓ per mole of NH₃ as anhydrous ammonia.",
            "Pure anhydrous ammonia is toxic and must be stored under high pressure, whereas aqueous ammonia has a much lower vapor pressure and is significantly safer to transport and store near populated areas.",
            "Anhydrous ammonia cannot react with NO in the presence of a catalyst.",
            "Adding water vapor to the exhaust gas permanently doubles the lifespan of the SCR catalyst."
          ],
          correctIndex: 1,
          instructorNote: "Pure anhydrous ammonia is a toxic gas at ambient conditions and must be stored and transported under high pressure in thick-walled tanks, posing significant community and worker safety hazards if a leak occurs. Aqueous ammonia (~27% NH₃ in water) has a near-atmospheric vapor pressure at room temperature, making storage and handling far safer—a real-world safety benefit that usually outweighs the modest energy cost of vaporizing the water."
        },
        {
          id: "q5",
          topic: "SCR Operation • Ammonium Bisulfate",
          prompt: "In a power plant burning sulfur-containing coal, the SCR reactor is carefully operated above roughly 320 °C, and ammonia slip is kept very low (below 5 ppm). What practical problem occurs if the exhaust gas cools below this temperature while excess ammonia and sulfur trioxide (SO₃) are both present?",
          choices: [
            "Excess ammonia freezes into solid ice crystals that block the smokestack.",
            "Excess ammonia reacts with SO₃ and water vapor to form sticky ammonium bisulfate (NH₄HSO₄), which coats and clogs the catalyst and downstream heat-exchange equipment.",
            "The catalyst melts and releases sulfur dioxide back into the furnace.",
            "NOₓ converts into liquid nitric acid and explodes inside the boiler."
          ],
          correctIndex: 1,
          instructorNote: "Burning sulfur-bearing coal produces SO₂ and small amounts of SO₃ (and the SCR catalyst itself oxidizes some SO₂ to SO₃). If flue-gas temperatures fall below about 320 °C, SO₃ reacts with excess NH₃ and water vapor to form sticky ammonium bisulfate (NH₄HSO₄):\nSO₃ + NH₃ + H₂O → NH₄HSO₄\nThis sticky compound coats the catalyst pores and downstream air preheaters, causing fouling, pressure-drop buildup, and equipment plugging."
        }
      ]
    },
    /* ================= Week 02 · 29 Nov 2026 · Activated Carbon Adsorption in Air and Water Pollution Control ================= */
    {
      id: "2026-11-29-easy",
      weekLabel: "Week 02",
      weekDate: "2026-11-29",
      category: "easy",
      title: "Activated Carbon Adsorption: Fundamentals",
      questions: [
        {
          id: "q1",
          topic: "Adsorption • Terminology",
          prompt: "In air and water pollution control using activated carbon, pollutants adhere as an extremely thin layer onto the surface of the porous solid rather than dissolving uniformly throughout its interior bulk. What is this surface-adhesion process called, and what term describes the pollutant molecules being captured?",
          choices: [
            "Absorption; adsorbent",
            "Adsorption; adsorbate",
            "Adsorption; adsorbent",
            "Desorption; adsorbate"
          ],
          correctIndex: 1,
          instructorNote: "Adsorption is a surface phenomenon in which molecules from a gas or liquid adhere to the surface of a solid (in contrast to absorption, where a substance penetrates into the bulk volume of another phase). The solid providing the surface (e.g., activated carbon) is the adsorbent, and the pollutant molecule being attached to the surface is the adsorbate."
        },
        {
          id: "q2",
          topic: "Activated Carbon • Surface Area",
          prompt: "What physical property of activated carbon enables a relatively small mass of it to capture large quantities of pollutants from air or water streams?",
          choices: [
            "Its high electrical conductivity attracts neutral pollutant molecules.",
            "Its highly porous internal structure provides an enormous surface area per unit mass (typically around 1,000 m²/g).",
            "It dissolves slowly into water to chemically neutralize dissolved contaminants.",
            "Its smooth, nonporous outer surface prevents pollutants from bouncing off."
          ],
          correctIndex: 1,
          instructorNote: "Because adsorption occurs at surfaces, capacity is closely tied to available surface area. Thermal or chemical activation creates a vast network of microscopic internal pores in carbon, yielding surface areas on the order of 500–1,500 m²/g (commonly ~1,000 m²/g)."
        },
        {
          id: "q3",
          topic: "Adsorption • Physisorption vs. Chemisorption",
          prompt: "How does physical adsorption differ from chemisorption?",
          choices: [
            "Physical adsorption relies on weak intermolecular (van der Waals) forces and is generally reversible, whereas chemisorption involves stronger chemical bonding with surface atoms and is typically irreversible.",
            "Physical adsorption occurs only in liquid streams, whereas chemisorption occurs only in gas streams.",
            "Physical adsorption permanently destroys the pollutant molecule, whereas chemisorption leaves it unchanged.",
            "Physical adsorption requires extremely high temperatures to occur, whereas chemisorption occurs only below freezing."
          ],
          correctIndex: 0,
          instructorNote: "Physical adsorption (physisorption) is driven by weak van der Waals forces, allowing adsorbed species to be released (desorbed) relatively easily by raising temperature or lowering pressure. Chemisorption involves chemical reaction and electron sharing/transfer with surface sites, making it much stronger and generally irreversible."
        },
        {
          id: "q4",
          topic: "Water Treatment • Target Contaminants",
          prompt: "Because a pure activated carbon surface is predominantly nonpolar, which type of contaminant is activated carbon generally most effective at removing from water?",
          choices: [
            "Dissolved inorganic salts such as sodium chloride (NaCl)",
            "Nonpolar organic compounds such as industrial solvents, pesticides, and odor-causing organics",
            "Pure water molecules",
            "Positively charged metal ions such as sodium (Na⁺)"
          ],
          correctIndex: 1,
          instructorNote: "Adsorption follows the general principle of \"like adsorbs like.\" Because activated carbon has a largely nonpolar surface, it has a strong affinity for nonpolar and weakly polar organic molecules, whereas it is a poor adsorbent for highly polar inorganic electrolytes such as NaCl or simple metal ions like Na⁺."
        },
        {
          id: "q5",
          topic: "Operation • Regeneration",
          prompt: "Once an activated carbon bed becomes saturated with captured pollutants, what is the process of releasing the adsorbed molecules from the carbon surface so the carbon can be reused called?",
          choices: [
            "Coagulation",
            "Sedimentation",
            "Desorption (regeneration)",
            "Filtration"
          ],
          correctIndex: 2,
          instructorNote: "Desorption is the reverse of adsorption—removing adsorbed molecules from the adsorbent surface (for example, via steam stripping, solvent extraction, or thermal treatment) to regenerate the carbon's adsorptive capacity."
        }
      ]
    },
    {
      id: "2026-11-29-intermediate",
      weekLabel: "Week 02",
      weekDate: "2026-11-29",
      category: "intermediate",
      title: "Activated Carbon Adsorption: Design Calculations",
      questions: [
        {
          id: "q1",
          topic: "Air Pollution Control • Carbon Mass",
          prompt: "An industrial drying unit emits 4.5 kg/hr of an organic solvent vapor into an exhaust air stream. A granular activated carbon (GAC) adsorber treats this stream continuously for an 8-hour work shift before being taken offline for regeneration. If the carbon has an effective working adsorption capacity of 15% by weight (0.15 kg of solvent per 1 kg of carbon), what is the minimum mass of activated carbon required in the bed for one 8-hour shift?",
          choices: [
            "5.4 kg",
            "30 kg",
            "240 kg",
            "540 kg"
          ],
          correctIndex: 2,
          instructorNote: "1. Total solvent emitted over the 8-hour shift:\nTotal solvent mass = 4.5 kg/hr × 8 hr = 36 kg\n2. Divide by the working adsorption capacity (0.15 kg solvent / kg carbon):\nRequired carbon mass = 36 kg ÷ 0.15 = 240 kg\n(Common pitfalls: forgetting to multiply by the 8-hour shift gives 30 kg; multiplying instead of dividing by 0.15 gives 5.4 kg.)"
        },
        {
          id: "q2",
          topic: "Water Treatment • GAC Bed Depth",
          prompt: "A fixed-bed GAC column for wastewater treatment requires 2,400 kg of carbon with a bulk (bed) density of 480 kg/m³. The column must treat a steady wastewater flow rate of 24 m³/hr at a design superficial linear velocity (hydraulic loading) of 0.20 m/min. What is the required depth (height) of the carbon bed?",
          choices: [
            "0.042 m",
            "2.5 m",
            "5.0 m",
            "10.0 m"
          ],
          correctIndex: 1,
          instructorNote: "1. Carbon bed volume: V = Mass ÷ Bulk density = 2,400 kg ÷ 480 kg/m³ = 5.0 m³\n2. Convert flow rate to match the velocity units: Q = 24 m³/hr ÷ 60 min/hr = 0.40 m³/min\n3. Bed cross-sectional area: A = Q ÷ vₛ = 0.40 m³/min ÷ 0.20 m/min = 2.0 m²\n4. Bed depth: H = V ÷ A = 5.0 m³ ÷ 2.0 m² = 2.5 m\n(Common pitfall: failing to convert hours to minutes gives an area of 120 m² and an unrealistically shallow bed depth of 0.042 m.)"
        },
        {
          id: "q3",
          topic: "Water Treatment • Residence Time",
          prompt: "A GAC column has an empty-bed volume of 12 m³ and treats wastewater at a steady flow rate of 0.40 m³/min. If the void space between the carbon granules (packed-bed porosity) accounts for 40% of the total bed volume, what is the actual hydraulic residence time of the liquid passing through the carbon bed?",
          choices: [
            "12 minutes",
            "18 minutes",
            "30 minutes",
            "75 minutes"
          ],
          correctIndex: 0,
          instructorNote: "• Empty-Bed Contact Time (EBCT) uses the total empty volume of the bed:\nEBCT = V_bed ÷ Q = 12 m³ ÷ 0.40 m³/min = 30 min\n• The actual hydraulic residence time (τ) depends on the volume actually occupied by liquid (void space, ε = 0.40):\nV_liquid = ε × V_bed = 0.40 × 12 m³ = 4.8 m³\nτ = V_liquid ÷ Q = 4.8 m³ ÷ 0.40 m³/min = 12 min\n(Equivalently, τ = EBCT × ε = 30 × 0.40 = 12 min.)\n(Common pitfalls: reporting the EBCT of 30 min instead of the actual residence time, or multiplying by the solid fraction 1 − 0.40 = 0.60, giving 18 min.)"
        },
        {
          id: "q4",
          topic: "Operation • Makeup Carbon",
          prompt: "A wastewater treatment facility maintains a constant operating inventory of 20,000 kg of granular activated carbon. The entire inventory undergoes thermal regeneration once per month (12 cycles per year), with a 6% carbon loss per cycle due to burn-off and mechanical attrition. Fresh makeup carbon is added after each cycle to restore the bed to its full 20,000 kg inventory. How much total makeup carbon must be purchased per year?",
          choices: [
            "1,200 kg",
            "10,480 kg",
            "14,400 kg",
            "20,000 kg"
          ],
          correctIndex: 2,
          instructorNote: "Because fresh makeup carbon is added after every cycle to maintain a constant 20,000 kg inventory, each monthly cycle loses 6% of 20,000 kg:\nLoss per cycle = 20,000 kg × 0.06 = 1,200 kg/cycle\nOver 12 monthly cycles:\nAnnual makeup carbon = 1,200 kg/cycle × 12 cycles/yr = 14,400 kg/yr\n(Common pitfalls: calculating only one cycle's loss gives 1,200 kg; applying exponential decay, 20,000 × (1 − 0.94¹²) ≈ 10,480 kg, would only apply if the inventory were allowed to shrink without replenishment.)"
        },
        {
          id: "q5",
          topic: "Carbon Selection • Characterization",
          prompt: "An environmental engineer is selecting an activated carbon specifically to decolorize textile-dyeing wastewater containing large, high-molecular-weight organic dye molecules. Which standard carbon characterization parameter is the most appropriate primary indicator of a carbon's capacity for these large molecules?",
          choices: [
            "Iodine number, because it specifically measures the volume of large pores available for high-molecular-weight compounds.",
            "Molasses number (or molasses decolorizing index), because it correlates with the larger pore structure required to adsorb high-molecular-weight substances.",
            "Abrasion number, because it measures the chemical attraction between organic dyes and the carbon surface.",
            "Apparent density, because denser carbon grades always possess larger pores for dye removal."
          ],
          correctIndex: 1,
          instructorNote: "Different characterization indices probe different pore-size regimes. The iodine number uses small iodine molecules and correlates with microporosity and the capacity to adsorb low-molecular-weight organics. By contrast, the molasses number (or molasses decolorizing index) uses larger color bodies and correlates with the larger pores (mesopores/macropores) needed to accommodate high-molecular-weight molecules such as textile dyes. The abrasion number measures mechanical durability against attrition, not chemical affinity."
        }
      ]
    },
    {
      id: "2026-11-29-hard",
      weekLabel: "Week 02",
      weekDate: "2026-11-29",
      category: "hard",
      title: "Activated Carbon Adsorption: Real-World Applications",
      questions: [
        {
          id: "q1",
          topic: "Thermodynamics • Inlet Gas Cooling",
          prompt: "A manufacturing facility plans to route a hot drying-oven exhaust stream (85 °C) containing volatile organic solvent vapors directly into a fixed-bed GAC adsorber. Why is it critical to cool the exhaust gas (typically below ~40 °C) before it enters the carbon bed?",
          choices: [
            "Physical adsorption is endothermic, so cooler gas supplies the thermal energy required for solvent molecules to attach to the carbon.",
            "Physical adsorption is exothermic; elevated inlet temperatures reduce equilibrium adsorption capacity, and the heat of adsorption released inside the bed can further raise bed temperatures—degrading capture efficiency and creating potential hot-spot or fire hazards.",
            "Above 40 °C, activated carbon immediately undergoes complete thermal gasification into carbon dioxide.",
            "Cooling the gas increases its volumetric flow rate, which lowers pressure drop across the packed bed."
          ],
          correctIndex: 1,
          instructorNote: "Physical adsorption releases heat (\"heat of adsorption,\" similar in magnitude to heat of condensation/liquefaction). By thermodynamic equilibrium (Le Chatelier's principle), increasing temperature shifts equilibrium toward desorption, sharply reducing adsorption capacity. In addition, if an already hot gas stream enters a bed adsorbing oxidizable organic vapors, the added heat of adsorption can cause localized overheating (\"hot spots\") or bed fires."
        },
        {
          id: "q2",
          topic: "Process Design • Countercurrent / Lead-Lag",
          prompt: "In continuous industrial wastewater treatment, why do engineers frequently operate granular activated carbon in a countercurrent (moving/pulsed bed) or lead-lag series column configuration rather than relying on a single fixed-bed column?",
          choices: [
            "To ensure that the highest-concentration influent contacts the nearly exhausted carbon (maximizing its saturation loading), while the lowest-concentration effluent contacts fresh virgin carbon just before discharge.",
            "To eliminate the need for backwashing whenever suspended solids are present in the influent stream.",
            "To prevent a mass transfer zone (wave front) from forming inside the carbon bed.",
            "To convert physical adsorption into irreversible chemisorption so that carbon regeneration is no longer required."
          ],
          correctIndex: 0,
          instructorNote: "In a single fixed bed, the column must be taken offline as soon as the mass transfer zone (wave front) reaches the outlet and effluent concentration exceeds the limit, leaving the carbon inside the wave front only partially utilized. Countercurrent (moving/pulsed) beds and lead-lag series columns overcome this by exposing nearly spent carbon to the strongest influent (pushing it to full equilibrium capacity) while using fresh carbon as a polishing zone to achieve very low effluent concentrations."
        },
        {
          id: "q3",
          topic: "Solvent Recovery • Downstream Separation",
          prompt: "In a dual-bed vapor-phase solvent recovery system, low-pressure steam is passed through a saturated carbon bed to desorb the captured organic solvent, and the resulting steam–solvent vapor mixture is cooled in a condenser. How does the chemical nature of the solvent determine the separation equipment needed downstream of the condenser?",
          choices: [
            "Water-insoluble solvents separate into a distinct liquid layer and can be recovered by simple gravity decantation, whereas water-miscible solvents form a single homogeneous aqueous solution and require distillation.",
            "Water-miscible solvents separate automatically by gravity in a decanter, whereas water-insoluble solvents require multi-stage distillation.",
            "Both water-miscible and water-insoluble solvents are separated identically using a rapid sand filter downstream of the condenser.",
            "Steam desorption cannot be used for water-insoluble solvents because steam only desorbs polar molecules."
          ],
          correctIndex: 0,
          instructorNote: "Condensing the steam–solvent vapor mixture produces both liquid water and liquid solvent. If the solvent is immiscible with water (e.g., perchloroethylene or toluene), it forms two distinct liquid phases that separate easily by density in a decanter. If the solvent is water-miscible (e.g., acetone or methanol), it dissolves into the steam condensate, requiring distillation (with higher capital and energy costs) to recover pure solvent."
        },
        {
          id: "q4",
          topic: "Thermal Reactivation • Furnace Control",
          prompt: "When spent GAC from a wastewater treatment plant is thermally reactivated at 800–900 °C in a rotary kiln or multiple-hearth furnace, why is the free oxygen concentration inside the furnace tightly restricted (typically below 1%) and an afterburner or air scrubber installed on the furnace exhaust?",
          choices: [
            "Low oxygen prevents excessive oxidation (\"overburning\") of the carbon skeleton itself while enabling selective volatilization and removal of adsorbed organics; the afterburner/scrubber destroys volatilized contaminants so water pollution is not simply transferred into air pollution.",
            "Low oxygen cools the furnace to keep the carbon granules from melting, while the scrubber recovers liquid wastewater for direct reuse.",
            "Restricting oxygen converts the carbon surface into polar silica gel, while the afterburner cools the exhaust gas before venting.",
            "High oxygen levels cause adsorbed organic pollutants to bond permanently to the carbon surface via chemisorption."
          ],
          correctIndex: 0,
          instructorNote: "At reactivation temperatures (800–900 °C), excess free oxygen would aggressively burn away the activated carbon itself (\"overburning\"), causing severe carbon losses. Maintaining a low-oxygen atmosphere (typically <1% O₂, using steam and/or CO₂) selectively volatilizes and gasifies the adsorbed organics while preserving most of the carbon structure (limiting loss to ~5–10% per cycle). Because thermal reactivation drives hazardous organics into the gas phase, an afterburner and/or scrubber is essential to prevent cross-media pollution transfer from water to air."
        },
        {
          id: "q5",
          topic: "Drinking Water • PAC vs. GAC",
          prompt: "A municipal drinking water plant normally experiences low raw-water organic levels year-round, except during brief 3-week summer algae blooms that cause severe taste-and-odor problems. Why is dosing Powdered Activated Carbon (PAC) ahead of filtration typically favored over installing a permanent Granular Activated Carbon (GAC) post-filtration contactor with on-site thermal regeneration, and what key operational constraint must engineers manage when feeding PAC upstream of a filter?",
          choices: [
            "PAC requires much lower capital investment and provides operational flexibility for intermittent, once-through use, but excessive PAC dosages can cause rapid filter head-loss buildup or breakthrough of fine carbon particles into the finished water.",
            "PAC is easier to thermally regenerate on-site than GAC, but it cannot remove taste-and-odor compounds without high-pressure steam.",
            "PAC provides longer contact time than a dedicated GAC column, but it raises the water's pH to corrosive levels.",
            "GAC is incapable of adsorbing seasonal organic compounds, whereas PAC must be heated above 80 °C to remain suspended in water."
          ],
          correctIndex: 0,
          instructorNote: "GAC contactors with on-site thermal regeneration involve high capital costs and are typically economical only for continuous, high-usage applications. For brief, seasonal taste-and-odor episodes, PAC can be dosed intermittently on a once-through basis with minimal capital expenditure. However, when PAC is applied ahead of rapid sand or mixed-media filters, operators must carefully limit dosage (and often use a small polyelectrolyte dose with mixed-media filtration) to prevent excessive head-loss buildup and avoid carbon-fines breakthrough into the distribution system."
        }
      ]
    },
    /* ================= Week 03 · 6 Dec 2026 · Biochemical Oxygen Demand (BOD) & Wastewater Oxygen Dynamics ================= */
    {
      id: "2026-12-06-easy",
      weekLabel: "Week 03",
      weekDate: "2026-12-06",
      category: "easy",
      title: "Biochemical Oxygen Demand (BOD): Fundamentals",
      questions: [
        {
          id: "q1",
          topic: "Water Quality • What BOD Measures",
          prompt: "What does the Biochemical Oxygen Demand (BOD) test primarily measure in a water or wastewater sample?",
          choices: [
            "The total amount of dissolved oxygen initially present in the water",
            "The amount of dissolved oxygen consumed by aerobic microorganisms as they decompose biodegradable organic matter",
            "The amount of oxygen released by aquatic plants during photosynthesis",
            "The concentration of inorganic salts and suspended minerals in the water"
          ],
          correctIndex: 1,
          instructorNote: "Biochemical Oxygen Demand (BOD) measures the dissolved oxygen required by aerobic microorganisms to biologically oxidize biodegradable organic matter in a water sample. It does not measure initial DO (A), photosynthetic O₂ production (C), or inorganic mineral content (D)."
        },
        {
          id: "q2",
          topic: "Lab Method • Standard BOD₅ Conditions",
          prompt: "Under standard laboratory procedures, what are the incubation temperature and duration for a routine BOD₅ test?",
          choices: [
            "4 °C for 5 days",
            "20 °C for 5 days",
            "25 °C for 10 days",
            "37 °C for 24 hours"
          ],
          correctIndex: 1,
          instructorNote: "The universal standard test (BOD₅) incubates samples at 20 °C for 5 days in the dark. This standardized temperature and duration allow consistent comparison of wastewater strength across laboratories and regulatory programs."
        },
        {
          id: "q3",
          topic: "Receiving Waters • Oxygen Depletion",
          prompt: "Why is discharging wastewater with a very high BOD into a natural river or lake harmful to aquatic ecosystems?",
          choices: [
            "Rapid microbial decomposition of the organic waste depletes dissolved oxygen in the water, which can suffocate fish and other aerobic aquatic life",
            "High BOD directly raises the water temperature to lethal levels",
            "Organic waste immediately converts all dissolved oxygen into toxic chlorine gas",
            "High BOD prevents sunlight from ever reaching the surface of the water"
          ],
          correctIndex: 0,
          instructorNote: "High-BOD wastewater supplies abundant food for aerobic bacteria. As these microbes multiply and oxidize the organic matter, they rapidly consume dissolved oxygen from the receiving water, causing hypoxia or anoxia that can suffocate fish and other aquatic organisms."
        },
        {
          id: "q4",
          topic: "Stabilization Ponds • Algae–Bacteria Symbiosis",
          prompt: "In a sunlit wastewater stabilization (oxidation) pond, how do algae and aerobic bacteria cooperate to treat organic wastewater?",
          choices: [
            "Bacteria produce oxygen through photosynthesis, which algae use to digest heavy metals",
            "Algae produce dissolved oxygen through photosynthesis, which aerobic bacteria use to break down organic matter while releasing carbon dioxide that algae consume",
            "Algae directly consume all solid waste while bacteria remain dormant during daylight hours",
            "Both algae and bacteria convert dissolved oxygen into organic waste to stabilize the pond"
          ],
          correctIndex: 1,
          instructorNote: "Oxidation (stabilization) ponds rely on an algal–bacterial symbiosis. During daylight, algae perform photosynthesis—consuming CO₂ and releasing O₂—while aerobic bacteria use that O₂ to oxidize organic waste and release CO₂ back into the pond."
        },
        {
          id: "q5",
          topic: "Lab Method • Dark Incubation",
          prompt: "Why are standard BOD test bottles incubated in complete darkness?",
          choices: [
            "Aerobic bacteria can only survive and reproduce in total darkness",
            "Exposure to light causes dissolved oxygen to escape through the glass walls of the bottle",
            "Darkness prevents algae in the sample from photosynthesizing and producing extra oxygen, which would distort the measured oxygen consumption",
            "Darkness is required to keep the water frozen at 0 °C"
          ],
          correctIndex: 2,
          instructorNote: "If BOD bottles are exposed to light, any algae present will photosynthesize and generate dissolved oxygen, offsetting microbial oxygen consumption and yielding an artificially low BOD reading."
        }
      ]
    },
    {
      id: "2026-12-06-intermediate",
      weekLabel: "Week 03",
      weekDate: "2026-12-06",
      category: "intermediate",
      title: "Biochemical Oxygen Demand (BOD): Dilution Calculations",
      questions: [
        {
          id: "q1",
          topic: "Calculation • Unseeded BOD₅",
          prompt: "A technician conducts an unseeded BOD₅ test using a standard 300 mL BOD bottle. Exactly 15 mL of wastewater is added to the bottle, and the remaining volume is filled with aerated dilution water. The initial dissolved oxygen (D₁) of the diluted mixture is 8.2 mg/L, and after 5 days at 20 °C, the final dissolved oxygen (D₂) is 3.2 mg/L. What is the BOD₅ of the wastewater?",
          choices: [
            "5.0 mg/L",
            "95 mg/L",
            "100 mg/L",
            "150 mg/L"
          ],
          correctIndex: 2,
          instructorNote: "Dilution fraction: P = sample volume ÷ bottle volume = 15 mL ÷ 300 mL = 0.05\nUnseeded BOD₅ = (D₁ − D₂) ÷ P = (8.2 − 3.2) ÷ 0.05 = 5.0 ÷ 0.05 = 100 mg/L\n(Note: A common mistake is dividing by the dilution water volume (285 mL) instead of the total bottle volume (300 mL), which incorrectly yields 95 mg/L.)"
        },
        {
          id: "q2",
          topic: "Calculation • Initial DO of the Mixture",
          prompt: "In an unseeded BOD₅ test using a 300 mL bottle, 30 mL of wastewater (with a sample DO of 2.0 mg/L) is mixed with 270 mL of aerated dilution water (with a DO of 8.0 mg/L). After 5 days of dark incubation at 20 °C, the final DO (D₂) in the bottle is 2.4 mg/L. What is the BOD₅ of the wastewater?",
          choices: [
            "46 mg/L",
            "50 mg/L",
            "56 mg/L",
            "60 mg/L"
          ],
          correctIndex: 1,
          instructorNote: "Dilution fraction: P = 30 ÷ 300 = 0.10, so the dilution water fraction is 1 − P = 0.90\nMass-weighted initial DO (D₁) of the mixture: D₁ = (0.10)(2.0 mg/L) + (0.90)(8.0 mg/L) = 0.20 + 7.20 = 7.40 mg/L\nUnseeded BOD₅ = (D₁ − D₂) ÷ P = (7.40 − 2.40) ÷ 0.10 = 5.00 ÷ 0.10 = 50 mg/L\n(Note: Assuming D₁ = 8.0 mg/L without accounting for the low-DO wastewater sample overestimates BOD₅ as 56 mg/L.)"
        },
        {
          id: "q3",
          topic: "Calculation • Sizing the Sample Volume",
          prompt: "To obtain a reliable unseeded BOD₅ reading in a 300 mL bottle using dilution water at 8.0 mg/L DO, an analyst targets an optimal DO depletion of 4.0 mg/L (leaving 4.0 mg/L residual DO). If an industrial effluent has an estimated BOD₅ of 240 mg/L, what sample volume should be pipetted into the 300 mL bottle?",
          choices: [
            "2.5 mL",
            "5.0 mL",
            "10.0 mL",
            "20.0 mL"
          ],
          correctIndex: 1,
          instructorNote: "Target DO depletion in the 300 mL bottle: ΔDO = 4.0 mg/L\nRequired dilution fraction: P = ΔDO ÷ estimated BOD₅ = 4.0 ÷ 240 = 1/60\nRequired sample volume: V = P × 300 mL = 300 ÷ 60 = 5.0 mL\n(Equivalently, using the practical sizing rule V = (300 × 4.0) ÷ estimated BOD₅ = 1200 ÷ 240 = 5.0 mL.)\n(Note: Using 8.0 mg/L instead of 4.0 mg/L gives 10.0 mL, which would exhaust all dissolved oxygen in the bottle and invalidate the test.)"
        },
        {
          id: "q4",
          topic: "Calculation • Validity Criteria",
          prompt: "An analyst sets up four unseeded dilutions of the same wastewater in standard 300 mL bottles, each starting with an initial DO of D₁ = 8.0 mg/L. After 5 days at 20 °C, the final DO values (D₂) are:\n• Bottle 1: 3 mL sample → D₂ = 6.3 mg/L\n• Bottle 2: 6 mL sample → D₂ = 4.8 mg/L\n• Bottle 3: 12 mL sample → D₂ = 2.4 mg/L\n• Bottle 4: 20 mL sample → D₂ = 0.4 mg/L\nApplying standard BOD validity criteria (minimum DO depletion of 2.0 mg/L and minimum residual DO of 1.0 mg/L), what is the reported average BOD₅ of the wastewater?",
          choices: [
            "138 mg/L",
            "146 mg/L",
            "150 mg/L",
            "157 mg/L"
          ],
          correctIndex: 2,
          instructorNote: "Check each bottle against both validity criteria (ΔDO = D₁ − D₂ ≥ 2.0 mg/L and D₂ ≥ 1.0 mg/L):\n• Bottle 1 (3 mL, P = 0.01): ΔDO = 8.0 − 6.3 = 1.7 mg/L < 2.0 mg/L → Invalid (insufficient depletion)\n• Bottle 2 (6 mL, P = 0.02): ΔDO = 8.0 − 4.8 = 3.2 mg/L ≥ 2.0 mg/L and D₂ = 4.8 mg/L ≥ 1.0 mg/L → Valid; BOD₅ = 3.2 ÷ 0.02 = 160 mg/L\n• Bottle 3 (12 mL, P = 0.04): ΔDO = 8.0 − 2.4 = 5.6 mg/L ≥ 2.0 mg/L and D₂ = 2.4 mg/L ≥ 1.0 mg/L → Valid; BOD₅ = 5.6 ÷ 0.04 = 140 mg/L\n• Bottle 4 (20 mL, P = 20/300): ΔDO = 7.6 mg/L, but D₂ = 0.4 mg/L < 1.0 mg/L → Invalid (residual DO too low)\nAverage of the valid bottles (Bottles 2 and 3) = (160 + 140) ÷ 2 = 150 mg/L"
        },
        {
          id: "q5",
          topic: "Stoichiometry • Theoretical Oxygen Demand",
          prompt: "Complete aerobic biological oxidation of glucose (C₆H₁₂O₆, molar mass = 180 g/mol) proceeds according to the balanced reaction:\nC₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O\nGiven the molar mass of O₂ is 32 g/mol, what is the Theoretical Oxygen Demand (ThOD) of a solution containing 150 mg/L of glucose?",
          choices: [
            "80 mg/L",
            "150 mg/L",
            "160 mg/L",
            "900 mg/L"
          ],
          correctIndex: 2,
          instructorNote: "From the balanced equation, 1 mol of glucose (180 g) requires 6 mol of O₂ (6 × 32 = 192 g).\nOxygen-to-glucose mass ratio = 192 g O₂ ÷ 180 g glucose = 16/15 ≈ 1.067 mg O₂/mg glucose\nFor 150 mg/L of glucose: ThOD = 150 mg/L × 16/15 = 160 mg/L\n(Note: Using the atomic mass of oxygen (16 g/mol) instead of molecular O₂ (32 g/mol) is a common error that yields 80 mg/L.)"
        }
      ]
    },
    {
      id: "2026-12-06-hard",
      weekLabel: "Week 03",
      weekDate: "2026-12-06",
      category: "hard",
      title: "Biochemical Oxygen Demand (BOD): Real-World Diagnostics",
      questions: [
        {
          id: "q1",
          topic: "Diagnostics • Chlorinated Effluent",
          prompt: "A municipal wastewater treatment plant chlorinates its secondary effluent for disinfection prior to discharge. A technician collects a sample immediately downstream of the chlorine contact basin and runs a standard unseeded BOD₅ test without dechlorinating or reseeding the sample. The test reports an unusually low BOD₅ of 3 mg/L, despite the effluent still containing significant biodegradable organic matter. What is the most likely explanation, and what corrective action is needed?",
          choices: [
            "Chlorine instantaneously oxidizes all organic matter to CO₂, so 3 mg/L is an accurate measurement and no corrective action is needed",
            "Residual chlorine kills or inhibits the aerobic microorganisms needed for biological oxidation, producing a false-low BOD; the sample must be dechlorinated and seeded with active microbes before incubation",
            "Chlorine increases the solubility of oxygen in water so much that biological depletion cannot be detected by standard probes",
            "Residual chlorine triggers rapid nitrification, which releases dissolved oxygen into the bottle and masks organic oxygen demand"
          ],
          correctIndex: 1,
          instructorNote: "The BOD test depends entirely on viable aerobic microorganisms. Residual chlorine from disinfection kills or suppresses the microbial population, causing minimal oxygen uptake and a deceptively low (false-low) BOD₅. Standard practice requires neutralizing residual chlorine (dechlorination) and adding an active microbial seed before incubation."
        },
        {
          id: "q2",
          topic: "Diagnostics • Algae in Pond Effluent",
          prompt: "Effluent discharged from a sunlit wastewater stabilization pond contains a high concentration of living green algae. When this unfiltered effluent is evaluated using the standard 5-day dark BOD test, the measured BOD often appears substantially higher than the net oxygen demand actually exerted in the sunlit pond. What is the primary reason for this discrepancy?",
          choices: [
            "In continuous darkness, algae cannot photosynthesize; instead, they consume oxygen via respiration, and algal cells that die during incubation become additional biodegradable organic matter oxidized by bacteria",
            "Darkness prevents aerobic bacteria from consuming soluble organics, forcing algae to chemically convert dissolved oxygen into carbonate minerals",
            "In the dark, algae release disinfectant compounds that react directly with dissolved oxygen",
            "Standard dark bottles trap heat from algal metabolism, raising the temperature well above 20 °C and doubling chemical oxidation rates"
          ],
          correctIndex: 0,
          instructorNote: "In a sunlit stabilization pond, algae generate more oxygen via photosynthesis during daylight than they consume via respiration. In a standard 5-day dark BOD bottle, photosynthesis stops completely; living algae respire (consuming O₂), and algal cells that die in the dark decompose as organic substrate for bacteria, substantially inflating the apparent BOD."
        },
        {
          id: "q3",
          topic: "Diagnostics • Toxicity in a Dilution Series",
          prompt: "An environmental engineer performs a seeded BOD₅ dilution series on an untreated industrial chemical wastewater in 300 mL bottles. All four bottles satisfy the standard DO depletion and residual criteria, yet the calculated BOD₅ rises sharply as the sample is diluted further:\n• 20 mL sample → calculated BOD₅ = 45 mg/L\n• 10 mL sample → calculated BOD₅ = 110 mg/L\n• 5 mL sample → calculated BOD₅ = 210 mg/L\n• 2 mL sample → calculated BOD₅ = 215 mg/L\nWhat phenomenon best explains this pattern, and which value best represents the true biodegradable oxygen demand?",
          choices: [
            "Analytical error increases at small volumes, so the 20 mL bottle (45 mg/L) is the most reliable result",
            "The wastewater contains toxic or inhibitory compounds that suppress microbial oxidation at lower dilutions; higher dilutions reduce the inhibitor below its toxicity threshold, so the plateau near 210–215 mg/L best represents the true BOD₅",
            "Adding more dilution water supplies extra dissolved oxygen that accelerates chemical oxidation; therefore, the average of all four dilutions (145 mg/L) should be reported",
            "The wastewater contains no biodegradable organics, and all oxygen depletion is solely due to dilution-water contamination"
          ],
          correctIndex: 1,
          instructorNote: "A classic diagnostic signature of toxicity or inhibition in a BOD dilution series is a rising calculated BOD as sample volume decreases (higher dilution). At high sample concentrations, toxicants inhibit microbial metabolism; once diluted below the inhibition threshold, microbes oxidize the substrate normally and the calculated BOD levels off at a plateau (210–215 mg/L)."
        },
        {
          id: "q4",
          topic: "Diagnostics • Nitrogenous BOD (NBOD)",
          prompt: "While reviewing long-term BOD curves for a partially nitrified biological treatment effluent, an engineer notices a distinct second upward surge in oxygen consumption starting around day 4–6. As a result, the plant's uninhibited BOD₅ exceeds its discharge permit limit even though carbonaceous organic removal is operating well. What causes this second-stage demand, and how is it isolated in routine monitoring?",
          choices: [
            "Sulfate-reducing bacteria begin oxidizing dissolved oxygen into hydrogen sulfide after day 4; acidifying the sample to pH 2 isolates the first stage",
            "Nitrifying bacteria (already abundant in a partially nitrified effluent) oxidize ammonia and organic nitrogen to nitrite and nitrate (nitrogenous oxygen demand, NBOD); adding a nitrification inhibitor allows measurement of carbonaceous BOD (CBOD₅) alone",
            "Suspended algae begin photosynthesizing after a 4-day lag; filtering the sample through a coarse mesh isolates the first stage",
            "Atmospheric oxygen leaks past the bottle stopper after day 4; purging the bottle with nitrogen gas isolates the first stage"
          ],
          correctIndex: 1,
          instructorNote: "Biological oxygen demand occurs in two stages: first-stage carbonaceous BOD (CBOD) and second-stage nitrogenous BOD (NBOD), where autotrophic nitrifying bacteria oxidize NH₃/NH₄⁺ to NO₂⁻ and NO₃⁻. In raw sewage, nitrifiers are scarce so NBOD typically starts after day 5–8; in partially nitrified secondary effluent, nitrifiers are already abundant and can exert significant NBOD within the 5-day window. Adding a chemical nitrification inhibitor suppresses nitrifiers so CBOD₅ can be measured separately."
        },
        {
          id: "q5",
          topic: "River Impact • BOD₅ vs. COD",
          prompt: "An engineer is assessing the downstream dissolved oxygen impact of an industrial discharge containing slowly biodegradable and partially non-biodegradable synthetic organics entering a fast-flowing river. Why can neither the standard BOD₅ test alone nor the Chemical Oxygen Demand (COD) test alone fully characterize the river's oxygen response?",
          choices: [
            "BOD₅ always produces a larger numerical value than COD for synthetic industrial wastewaters, so COD is needed only to establish a lower bound",
            "COD measures only oxygen added by river turbulence, whereas BOD₅ measures only inorganic nitrogen and phosphorus",
            "BOD₅ is a static, 5-day bottle test that omits natural stream reaeration and may miss slow biodegradation or microbial acclimation lag, while COD oxidizes nearly all organic matter chemically without distinguishing biodegradable from non-biodegradable fractions",
            "Neither test is applicable to freshwater rivers because both require saline conditions to calibrate microbial activity"
          ],
          correctIndex: 2,
          instructorNote: "The standard BOD₅ test is a static, closed-bottle, 5-day measurement that does not incorporate natural stream reaeration and can underestimate oxygen demand from slowly biodegradable organics (which may take 20–30 days or require acclimated microbes). Conversely, COD uses a strong chemical oxidant to oxidize nearly all organic compounds—including recalcitrant, non-biodegradable fractions—so it overestimates the oxygen demand microbes will actually exert in the river. Using both tests together (along with stream reaeration modeling) provides a far more accurate environmental assessment."
        }
      ]
    },
    /* ================= Week 04 · 13 Dec 2026 · Industrial Gas Scrubbing and Flue Gas Cleaning ================= */
    {
      id: "2026-12-13-easy",
      weekLabel: "Week 04",
      weekDate: "2026-12-13",
      category: "easy",
      title: "Industrial Gas Scrubbing: Fundamentals",
      questions: [
        {
          id: "q1",
          topic: "Air Pollution • Acid Rain Precursors",
          prompt: "Which pair of gaseous pollutants emitted from coal-fired power stations are primary precursors to acid rain and are commonly targeted by flue gas scrubbing systems?",
          choices: [
            "Methane (CH₄) and carbon monoxide (CO)",
            "Sulfur dioxide (SO₂) and nitrogen oxides (NOₓ)",
            "Nitrogen gas (N₂) and water vapor (H₂O)",
            "Argon (Ar) and carbon dioxide (CO₂)"
          ],
          correctIndex: 1,
          instructorNote: "Coal combustion releases sulfur dioxide (SO₂) from sulfur in the fuel and nitrogen oxides (NOₓ) from combustion air and fuel-bound nitrogen. In the atmosphere, both oxidize and react with water to form sulfuric and nitric acids, the primary drivers of acid rain."
        },
        {
          id: "q2",
          topic: "Wet Scrubbing • How It Works",
          prompt: "In a wet gas scrubber, how are gaseous pollutants and fine mist droplets primarily removed from a contaminated exhaust stream?",
          choices: [
            "By burning the exhaust gas at extremely high temperatures to turn pollutants into ash",
            "By passing the gas through a strong magnetic field that pulls pollutant molecules out of the air",
            "By bringing the contaminated gas into close contact with a scrubbing liquid so the pollutants transfer into the liquid phase, which is then separated from the cleaned gas",
            "By freezing the entire exhaust stream until all gases turn into solid crystals"
          ],
          correctIndex: 2,
          instructorNote: "Wet scrubbers remove pollutants via gas-to-liquid mass transfer (absorption) and droplet/particle impaction. Once contaminants are captured in the scrubbing liquid, a separator (such as a mist eliminator or separator tank) removes the liquid from the cleaned exhaust gas."
        },
        {
          id: "q3",
          topic: "Wet Scrubbing • Atomization & Surface Area",
          prompt: "Why is the scrubbing liquid sprayed into fine droplets (atomized) inside a wet scrubber rather than introduced as a single thick stream?",
          choices: [
            "Fine droplets create a much larger total surface area, greatly increasing gas–liquid contact and pollutant capture",
            "Fine droplets are heavier than a continuous stream and sink immediately to the bottom of the tank",
            "Atomizing the liquid eliminates the need to separate the liquid from the cleaned gas downstream",
            "Spraying converts the liquid into a solid porous filter"
          ],
          correctIndex: 0,
          instructorNote: "Mass transfer between gas and liquid occurs across the gas–liquid interface. Breaking a given volume of liquid into fine droplets dramatically increases total surface area per unit volume, speeding up pollutant absorption and cooling."
        },
        {
          id: "q4",
          topic: "Semi-Dry Scrubbing • Temperature & Moisture",
          prompt: "In a semi-dry (spray-dryer) flue gas scrubbing process for sulfur dioxide (SO₂) removal, how do lowering the flue gas temperature (closer to saturation) and increasing its moisture content generally affect SO₂ removal efficiency?",
          choices: [
            "Both decrease SO₂ removal efficiency",
            "Lower temperature decreases efficiency, whereas higher moisture increases efficiency",
            "Neither temperature nor moisture has any noticeable effect on SO₂ removal",
            "Both increase SO₂ removal efficiency"
          ],
          correctIndex: 3,
          instructorNote: "In dry and semi-dry SO₂ scrubbing, lowering the flue gas temperature toward adiabatic saturation and increasing moisture content enhance surface hydration and ionic reaction rates on the sorbent, thereby increasing SO₂ removal efficiency."
        },
        {
          id: "q5",
          topic: "Wet Scrubbing • Chemical Reagents",
          prompt: "When treating a toxic or acidic gas that has low solubility or reacts slowly with plain water, why do environmental engineers often add a chemical reagent (such as an alkali) to the scrubbing liquid?",
          choices: [
            "To raise the temperature of the exhaust gas leaving the stack",
            "To chemically react with the pollutant and convert it into a dissolved, less hazardous compound, greatly improving removal efficiency",
            "To make the exhaust plume more visible for routine inspection",
            "To prevent the liquid from atomizing inside the spray nozzle"
          ],
          correctIndex: 1,
          instructorNote: "Adding a reactive reagent (such as an alkaline solution) promotes chemical absorption: as pollutant molecules dissolve into the liquid, they rapidly react to form stable, non-volatile salts or benign compounds. This maintains a strong concentration driving force from the gas into the liquid and boosts removal efficiency."
        }
      ]
    },
    {
      id: "2026-12-13-intermediate",
      weekLabel: "Week 04",
      weekDate: "2026-12-13",
      category: "intermediate",
      title: "Industrial Gas Scrubbing: Design Calculations",
      questions: [
        {
          id: "q1",
          topic: "Calculation • Baseline-Corrected Efficiency",
          prompt: "During a performance test of a chemical fume scrubber, a continuous gas analyzer records an inlet toxic vapor concentration of 0.021 ppm and an outlet concentration of 0.004 ppm. However, the analyzer has a constant baseline (zero-offset) reading of 0.001 ppm caused by slow background discoloration of its sensing tape in clean air. What is the true (baseline-corrected) pollutant removal efficiency of the scrubber?",
          choices: [
            "81.0%",
            "85.0%",
            "88.5%",
            "95.0%"
          ],
          correctIndex: 1,
          instructorNote: "Subtract the constant 0.001 ppm baseline offset from both measurements before computing efficiency:\n• Corrected inlet: C_in = 0.021 − 0.001 = 0.020 ppm\n• Corrected outlet: C_out = 0.004 − 0.001 = 0.003 ppm\n• Removal efficiency: η = (C_in − C_out) ÷ C_in × 100% = (0.020 − 0.003) ÷ 0.020 × 100% = 0.017 ÷ 0.020 × 100% = 85.0%\n(Using the uncorrected values yields 81.0%, which underestimates true scrubber performance.)"
        },
        {
          id: "q2",
          topic: "Calculation • Liquid-to-Gas (L/G) Ratio",
          prompt: "A jet Venturi wet scrubber treats a contaminated exhaust gas stream flowing at 2,000 m³/h using a scrubbing liquid flow rate of 200 L/min. What is the scrubber's liquid-to-gas (L/G) ratio expressed in m³ of liquid per 1,000 m³ of gas?",
          choices: [
            "0.1 m³ / 1,000 m³",
            "12.0 m³ / 1,000 m³",
            "6.0 m³ / 1,000 m³",
            "60.0 m³ / 1,000 m³"
          ],
          correctIndex: 2,
          instructorNote: "Convert the liquid flow rate to consistent units (m³/h):\nL = 200 L/min × 60 min/h = 12,000 L/h = 12 m³/h\nDivide by the gas flow rate expressed in units of 1,000 m³/h (2,000 m³/h = 2 × 1,000 m³/h):\nL/G = 12 m³/h ÷ 2 (thousand m³/h) = 6.0 m³ / 1,000 m³"
        },
        {
          id: "q3",
          topic: "Calculation • Scrubbers in Series",
          prompt: "An industrial air pollution control system uses two scrubbers operating in series to capture a hazardous vapor. Stage 1 removes 80% of the entering pollutant, and Stage 2 removes 90% of the remaining pollutant leaving Stage 1. What is the overall removal efficiency of the two-stage system?",
          choices: [
            "85%",
            "90%",
            "99.8%",
            "98%"
          ],
          correctIndex: 3,
          instructorNote: "For control units in series, calculate the fraction of pollutant penetrating each stage:\n• Fraction exiting Stage 1: 1 − 0.80 = 0.20\n• Fraction exiting Stage 2: 0.20 × (1 − 0.90) = 0.20 × 0.10 = 0.02 (2%)\n• Overall removal efficiency: η_total = 1 − 0.02 = 0.98 = 98%\n(Efficiencies in series are neither averaged nor directly added; penetration fractions multiply.)"
        },
        {
          id: "q4",
          topic: "Calculation • Multi-Pollutant Outlet Concentrations",
          prompt: "Dry-basis flue gas from a coal-fired boiler contains 3,000 ppm of SO₂, 720 ppm of NO, and 80 ppm of NO₂. Assuming negligible change in total dry gas flow rate, if a post-combustion flue gas cleaning system achieves 90% removal of SO₂ and 75% removal of total NOₓ (NO + NO₂), what are the outlet concentrations of SO₂ and total NOₓ?",
          choices: [
            "300 ppm SO₂ and 200 ppm NOₓ",
            "300 ppm SO₂ and 180 ppm NOₓ",
            "2,700 ppm SO₂ and 600 ppm NOₓ",
            "300 ppm SO₂ and 260 ppm NOₓ"
          ],
          correctIndex: 0,
          instructorNote: "First combine NO and NO₂ to obtain inlet total NOₓ:\n[NOₓ]in = 720 + 80 = 800 ppm\nThen calculate the remaining (outlet) concentrations:\n• Outlet SO₂: 3,000 × (1 − 0.90) = 300 ppm\n• Outlet NOₓ: 800 × (1 − 0.75) = 200 ppm\n(Common pitfalls are applying the 75% removal only to NO or reporting the removed concentrations of 2,700 ppm and 600 ppm instead of outlet concentrations.)"
        },
        {
          id: "q5",
          topic: "Calculation • Nozzle Pressure Drop",
          prompt: "In a jet Venturi wet scrubber, liquid atomization and pollutant removal efficiency are governed by the pressure drop across the spray nozzle (ΔP_nozzle = P_supply − P_scrubber). If a scrubber operates at an internal gas pressure of 10 kPa gauge and the pump supplies scrubbing liquid to the nozzle at 210 kPa gauge, what is the effective nozzle pressure drop, and why do engineers often approximate it simply by the gauge supply pressure?",
          choices: [
            "220 kPa; because atmospheric pressure adds to the internal gauge pressure",
            "200 kPa; because most wet scrubbers operate near atmospheric pressure (0 kPa gauge), making gauge supply pressure approximately equal to nozzle pressure drop",
            "210 kPa; because internal gas pressure inside a scrubber never affects liquid flow through a spray nozzle",
            "20 kPa; because nozzle pressure drop equals supply pressure divided by internal gas pressure"
          ],
          correctIndex: 1,
          instructorNote: "The effective pressure drop driving atomization across the spray nozzle is:\nΔP_nozzle = P_supply − P_scrubber = 210 kPa − 10 kPa = 200 kPa\nBecause most industrial wet scrubbers operate at or very close to atmospheric pressure (P_scrubber ≈ 0 kPa gauge), the gauge supply pressure at the nozzle is usually a close practical approximation of ΔP_nozzle."
        }
      ]
    },
    {
      id: "2026-12-13-hard",
      weekLabel: "Week 04",
      weekDate: "2026-12-13",
      category: "hard",
      title: "Industrial Gas Scrubbing: Real-World Applications",
      questions: [
        {
          id: "q1",
          topic: "Process Design • Emergency Standby Scrubber",
          prompt: "A chemical facility emits a small, continuous stream of toxic vapors during normal operations, but must also protect workers and nearby communities from a rare, massive, hot vapor release if an exothermic batch reactor experiences a runaway reaction. Engineers design a two-stage jet Venturi scrubber system in series:\n• Stage 1 (large, standby): Normally inactive; automatically turns on during a runaway using a large single-use (\"batch\") water supply to quench and condense boiling solvent vapors and capture droplets.\n• Stage 2 (small, continuous): Runs continuously with a recirculating reactive chemical solution to treat normal vent vapors (which pass through the dormant Stage 1) and any uncaptured vapors exiting Stage 1 during an emergency.\nWhy is a large, non-recirculated batch water supply preferred for Stage 1 over a continuous feed-and-blowdown loop with an in-line cooling heat exchanger?",
          choices: [
            "Plain water cannot pass through an in-line heat exchanger without freezing inside the Venturi throat",
            "Because Stage 1 operates only during rare emergencies, installing and maintaining a continuous blowdown, chemical-makeup, and heat-exchanger cooling loop adds unjustified capital cost and control complexity for equipment that rarely or never runs",
            "A non-recirculated water supply eliminates the need for a liquid–gas separator tank downstream of Stage 1",
            "A continuous recirculation loop in Stage 1 would block normal vent gases from reaching Stage 2 when Stage 1 is turned off"
          ],
          correctIndex: 1,
          instructorNote: "In continuously operating scrubbers, liquid recirculation with a small blowdown stream and heat exchanger minimizes water consumption and waste volume. However, for a dedicated emergency standby scrubber that may never (or very rarely) be triggered, a simple batch water supply with adequate tank volume to hold condensed solvent is far more economical, reliable, and less prone to control failures than maintaining a complex continuous recirculation/cooling system."
        },
        {
          id: "q2",
          topic: "Dry Scrubbing Chemistry • NO₂-Enhanced SO₂ Capture",
          prompt: "In dry/semi-dry flue gas scrubbing using a solid metal-oxide sorbent (such as zinc oxide, ZnO), the presence of NOₓ in coal-combustion flue gas significantly enhances SO₂ capture, allowing 90% SO₂ removal at a higher operating temperature (57–66 °C) than in NOₓ-free gas (52–57 °C). Controlled tests further reveal that NO₂ produces a much stronger enhancement than NO, even at a fraction of the concentration. What is the most plausible scientific explanation, and why is operating at the higher temperature practically advantageous?",
          choices: [
            "NO₂ acts as an oxidizing agent that promotes the oxidation of SO₂ to sulfate, accelerating absorption; operating further above the adiabatic saturation temperature reduces moisture condensation, corrosion, and sticky filter-cake blinding in downstream fabric filters",
            "NO₂ chemically reduces SO₂ into elemental sulfur vapor that passes harmlessly out the stack; higher temperatures increase natural stack buoyancy",
            "NO₂ acts as an inert diluent that slows the flue gas; higher temperatures prevent carbon dioxide from solidifying inside the spray dryer",
            "NO competes for active sites because it is far more water-soluble than NO₂; higher temperatures eliminate the need for moisture in the scrubber"
          ],
          correctIndex: 0,
          instructorNote: "NO₂ is a much stronger oxidant than NO and facilitates the oxidation of absorbed SO₂ to sulfate on the sorbent surface, improving capture efficiency. In practical spray-dryer/fabric-filter operations, achieving 90% SO₂ removal at a higher temperature (greater approach to adiabatic saturation) avoids wet deposits, duct corrosion, and blinding of fabric-filter bags."
        },
        {
          id: "q3",
          topic: "Sorbent Design • Dispersed Beds & Operating Windows",
          prompt: "When evaluating a fixed-bed solid sorbent (such as ZnO) for dry flue gas cleaning, engineers often disperse the active sorbent on an inert porous support (such as silica) rather than packing a dense bed of pure sorbent powder. What is the primary engineering benefit of dispersing the sorbent, and what competing operational challenge arises when trying to remove both SO₂ and NOₓ simultaneously in a single dry bed?",
          choices: [
            "Dispersion increases bed pressure drop so that gas velocity approaches zero; however, both SO₂ and NOₓ require identical ultra-low temperatures, making heating unnecessary",
            "Dispersion prevents the sorbent from reacting with SO₂ so only NOₓ is captured; however, silica selectively absorbs CO₂ and blocks NOₓ diffusion",
            "Dispersion minimizes gas channeling and improves sorbent utilization; however, SO₂ removal is favored at lower temperatures near saturation whereas NOₓ removal generally requires higher temperatures and/or higher active sorbent loading, making single-stage simultaneous optimization difficult",
            "Dispersion acts as a combustion catalyst that converts SO₂ and NOₓ directly into harmless N₂ and O₂; however, the reaction only proceeds in completely dry, moisture-free gas"
          ],
          correctIndex: 2,
          instructorNote: "Dispersing fine active sorbent particles in an inert support like silica prevents clumping and gas channeling, exposing more active surface area and increasing reagent utilization. At the same time, simultaneous multi-pollutant control faces an inherent operating-window conflict: SO₂ capture favors cooler, more humid conditions, whereas dry NOₓ capture often performs better at higher temperatures and higher active sorbent concentration—which is why staged configurations (e.g., partial SO₂ removal in a spray dryer followed by NOₓ and polishing SO₂ removal in a fabric filter) are explored."
        },
        {
          id: "q4",
          topic: "Equipment Selection • Jet Venturi vs. Packed Tower",
          prompt: "For industrial exhaust streams that may experience sudden flow surges or contain two-phase mixtures (toxic gas plus entrained liquid droplets), engineers frequently select a jet Venturi (ejector) wet scrubber instead of a conventional packed-tower scrubber paired with a separate upstream blower. Which combination of features best explains this advantage?",
          choices: [
            "Packed towers cannot absorb water-soluble gases, whereas jet Venturi scrubbers rely on dense internal packing to maximize droplet retention",
            "A jet Venturi scrubber requires lower liquid-to-gas (L/G) ratios and zero liquid pumping power because the incoming gas flow drives the spray nozzle",
            "A jet Venturi scrubber removes gases exclusively by electrostatic charging, avoiding contact between the corrosive liquid and scrubber walls",
            "The pressurized atomized liquid jet acts as the driving fluid to induce gas flow (creating draft) with very low internal flow resistance, allowing the scrubber to handle flow surges and two-phase mixtures without flooding, plugging, or damaging a mechanical fan"
          ],
          correctIndex: 3,
          instructorNote: "A jet Venturi scrubber has an open, unobstructed throat with no packing to plug or flood, and the high-velocity atomized liquid jet transfers momentum to the gas phase—simultaneously scrubbing gases/droplets and generating suction draft. This makes it inherently resilient to sudden pressure-relief surges and two-phase releases that would damage a mechanical blower or flood a packed column."
        },
        {
          id: "q5",
          topic: "Systems Thinking • Sorbent Regeneration Trade-offs",
          prompt: "When designing a dry metal-oxide flue gas cleaning system for a large (500 MW) coal-fired power plant, engineers consider regenerating the spent sorbent by cycling it between absorption and thermal desorption (heating to release a concentrated off-gas) rather than disposing of spent sorbent in a landfill. From a systems-level environmental engineering perspective, what is the primary motivation for regeneration, and what critical trade-off must be resolved before full-scale adoption?",
          choices: [
            "Regeneration lowers fresh sorbent consumption and solid-waste landfill volume; however, engineers must account for the thermal energy penalty of heating, sorbent degradation over repeated cycles, and safe downstream recovery or conversion of the concentrated SO₂/NOₓ off-gas (e.g., into sulfuric acid or elemental sulfur) so pollutants are not simply re-emitted",
            "Regeneration completely eliminates both energy consumption and capital costs; however, the thermally desorbed off-gas is diluted below ambient concentrations and can be vented directly without treatment",
            "Regeneration converts the metal-oxide sorbent permanently into coal ash for cement manufacturing; however, the sorbent can never be reused for a second absorption cycle",
            "Regeneration removes the need for particulate collection upstream or downstream of the scrubber; however, heating spent sorbent converts SO₂ into non-toxic CO₂"
          ],
          correctIndex: 0,
          instructorNote: "Regenerable flue gas scrubbing reduces raw material costs and avoids transferring an air pollution problem into a massive solid-waste landfill burden. However, it shifts the engineering challenge to thermal regeneration energy demand, mechanical/chemical attrition of the sorbent over many absorption–desorption cycles, and proper downstream processing of the concentrated SO₂/NOₓ off-gas into marketable byproducts (such as sulfuric acid or elemental sulfur) so that environmental benefits are genuinely realized."
        }
      ]
    },
    /* ================= Week 05 · 20 Dec 2026 · Municipal and Industrial Wastewater Treatment ================= */
    {
      id: "2026-12-20-easy",
      weekLabel: "Week 05",
      weekDate: "2026-12-20",
      category: "easy",
      title: "Wastewater Treatment: Fundamentals",
      questions: [
        {
          id: "q1",
          topic: "Primary Treatment • Grit Chamber",
          prompt: "In a municipal wastewater treatment plant, what is the primary purpose of controlling the horizontal water flow velocity in a grit chamber?",
          choices: [
            "To disinfect harmful bacteria using high water turbulence",
            "To allow heavy inorganic particles such as sand and gravel to settle while keeping lighter organic solids suspended",
            "To dissolve oxygen gas into the water for aquatic life downstream",
            "To filter out dissolved salts and heavy metals from the wastewater"
          ],
          correctIndex: 1,
          instructorNote: "A grit chamber is a modified settling basin designed with a controlled horizontal velocity so that dense, abrasive inorganic solids (sand, grit, gravel) settle out—protecting downstream pumps from wear and preventing inert buildup in sludge digesters—while lighter organic solids remain suspended to move forward to primary sedimentation and biological treatment."
        },
        {
          id: "q2",
          topic: "Secondary Treatment • Role of Aeration",
          prompt: "In an aerobic biological wastewater treatment tank, what is the main role of supplying dissolved oxygen (air) to the water?",
          choices: [
            "To freeze and separate clean water from solid waste",
            "To enable aerobic microorganisms to break down organic pollutants into carbon dioxide, water, and new cellular material",
            "To raise the water pH so that dissolved ammonia escapes as a gas",
            "To react chemically with sand so that it floats to the surface"
          ],
          correctIndex: 1,
          instructorNote: "In aerobic biological treatment (such as activated sludge or trickling filters), oxygen serves as the final electron (hydrogen) acceptor. Aerobic bacteria use oxygen to oxidize dissolved and colloidal organic pollutants into stable end products (CO₂, H₂O, and mineral derivatives—respiration) while using the released energy to grow new settleable bacterial cells (synthesis)."
        },
        {
          id: "q3",
          topic: "Nutrients • Phosphorus & Eutrophication",
          prompt: "Why is it important to remove excess phosphorus from wastewater before discharging it into a lake or river?",
          choices: [
            "Phosphorus causes freshwater to freeze at a higher temperature during winter",
            "Even very small concentrations of phosphorus can trigger excessive algae growth (eutrophication), which depletes dissolved oxygen",
            "Phosphorus reacts with dissolved oxygen to form solid sand deposits",
            "Phosphorus prevents sunlight from warming the surface of the water"
          ],
          correctIndex: 1,
          instructorNote: "Phosphorus is typically the limiting nutrient in freshwater ecosystems. Concentrations above approximately 0.05 mg/L can trigger rapid algal blooms (eutrophication). When the algae die and decompose, aerobic bacteria consume large amounts of dissolved oxygen, harming fish and aquatic ecosystems."
        },
        {
          id: "q4",
          topic: "Tertiary Treatment • Activated Carbon",
          prompt: "What physical property makes activated carbon especially effective at removing dissolved organic pollutants, odors, and tastes from water?",
          choices: [
            "Its extremely large internal surface area created by an extensive network of microscopic pores",
            "Its ability to release chlorine gas when submerged in water",
            "Its high electrical conductivity that neutralizes bacteria on contact",
            "Its ability to dissolve in water and neutralize acids"
          ],
          correctIndex: 0,
          instructorNote: "Activated carbon removes dissolved organic molecules primarily through physical adsorption driven by intermolecular (Van der Waals) forces. Its manufacturing process creates an enormous internal pore network—typically 950 to 1,500 m²/g—providing vast surface area for organic contaminants to adhere to."
        },
        {
          id: "q5",
          topic: "Tertiary Treatment • Reverse Osmosis",
          prompt: "How does a reverse osmosis (RO) system separate pure water from dissolved salts and contaminants?",
          choices: [
            "By boiling the wastewater and condensing the resulting steam",
            "By applying hydraulic pressure to the concentrated wastewater side to force water through a semi-permeable membrane, leaving dissolved solids behind",
            "By using aerobic bacteria to consume dissolved inorganic salts",
            "By passing the water through a coarse metal screen that traps dissolved salt ions"
          ],
          correctIndex: 1,
          instructorNote: "Naturally, osmosis drives water across a semi-permeable membrane from a dilute solution to a concentrated solution. Reverse osmosis applies hydraulic pressure greater than the natural osmotic pressure on the concentrated wastewater side, forcing pure water through the membrane while rejecting dissolved salts and impurities."
        }
      ]
    },
    {
      id: "2026-12-20-intermediate",
      weekLabel: "Week 05",
      weekDate: "2026-12-20",
      category: "intermediate",
      title: "Wastewater Treatment: Design Calculations",
      questions: [
        {
          id: "q1",
          topic: "Calculation • BOD₅ Removal in Series",
          prompt: "Raw municipal wastewater enters a treatment plant with a 5-day biochemical oxygen demand (BOD₅) of 200 mg/L. The primary settling tank removes 30% of the incoming BOD₅, and the subsequent activated sludge process removes 90% of the BOD₅ entering it. What is the final effluent BOD₅ concentration?",
          choices: [
            "6 mg/L",
            "14 mg/L",
            "20 mg/L",
            "54 mg/L"
          ],
          correctIndex: 1,
          instructorNote: "Treatment units in series remove pollutants sequentially, so efficiencies compound rather than add directly:\n• BOD after primary = 200 mg/L × (1 − 0.30) = 140 mg/L\n• Final effluent BOD = 140 mg/L × (1 − 0.90) = 14 mg/L\n(Common trap: skipping the primary step gives 20 mg/L, and misapplying combined percentages yields incorrect values.)"
        },
        {
          id: "q2",
          topic: "Calculation • Sludge Volume Index (SVI)",
          prompt: "A 1.0 L sample of mixed liquor from an aeration tank has a mixed liquor suspended solids (MLSS) concentration of 2,500 mg/L. After settling in a graduated cylinder for 30 minutes, the settled sludge occupies a volume of 200 mL. What is the Sludge Volume Index (SVI), and what does it indicate?",
          choices: [
            "80 mL/g, indicating good settling characteristics",
            "80 mL/g, indicating severe sludge bulking",
            "125 mL/g, indicating severe sludge bulking",
            "250 mL/g, indicating poor settling characteristics"
          ],
          correctIndex: 0,
          instructorNote: "The Sludge Volume Index (SVI) is the volume in millilitres occupied by 1 g (dry weight) of sludge after 30 minutes of settling. First convert MLSS from mg/L to g/L:\n• MLSS = 2,500 mg/L = 2.5 g/L\n• SVI = 200 mL/L ÷ 2.5 g/L = 80 mL/g\nAn SVI between 50 and 150 mL/g (ideally 50–100 mL/g) indicates a dense, well-settling sludge; values exceeding 200 mL/g indicate poor settling or sludge bulking."
        },
        {
          id: "q3",
          topic: "Calculation • Food-to-Microorganism (F/M) Ratio",
          prompt: "An activated sludge aeration tank operates with a hydraulic retention time (θ = V/Q) of 6 hours and receives primary effluent with a BOD₅ of 150 mg/L. The mixed liquor suspended solids (MLSS) concentration is 2,500 mg/L, of which 80% is volatile suspended solids (MLVSS). What is the food-to-microorganism (F/M) ratio in day⁻¹?",
          choices: [
            "0.013 day⁻¹",
            "0.24 day⁻¹",
            "0.30 day⁻¹",
            "0.45 day⁻¹"
          ],
          correctIndex: 2,
          instructorNote: "The F/M ratio (also known as the sludge loading ratio) is based on the active volatile biomass (MLVSS) and expressed per day:\n• θ = 6 hr ÷ 24 hr/day = 0.25 day\n• MLVSS = 0.80 × 2,500 mg/L = 2,000 mg/L\n• F/M = BOD₅ ÷ (θ × MLVSS) = 150 mg/L ÷ (0.25 day × 2,000 mg/L) = 150 ÷ 500 = 0.30 day⁻¹\n(Common trap: using total MLSS instead of MLVSS yields 0.24 day⁻¹; forgetting to convert hours to days yields 0.0125 hr⁻¹.)"
        },
        {
          id: "q4",
          topic: "Calculation • Trickling Filter Hydraulic Loading",
          prompt: "A high-rate trickling filter with a top surface area of 500 m² receives a primary wastewater flow (Q) of 2,000 m³/day and operates with a recirculation ratio (R = Q_r / Q) of 1.5. What is the total hydraulic loading rate applied to the surface of the filter?",
          choices: [
            "4.0 m³/(m²·day)",
            "6.0 m³/(m²·day)",
            "10.0 m³/(m²·day)",
            "12.0 m³/(m²·day)"
          ],
          correctIndex: 2,
          instructorNote: "The total flow applied to the surface of a recirculating trickling filter is the sum of the influent wastewater flow and the recirculated flow:\n• Q_total = Q + Q_r = Q(1 + R) = 2,000 m³/day × (1 + 1.5) = 5,000 m³/day\n• Hydraulic loading rate = Q_total ÷ A = 5,000 m³/day ÷ 500 m² = 10.0 m³/(m²·day)\n(Common trap: omitting the recirculated flow gives 4.0 m³/(m²·day); using only Q_r gives 6.0 m³/(m²·day).)"
        },
        {
          id: "q5",
          topic: "Concept Check • GAC Granule Size",
          prompt: "Two identical adsorption columns are packed with the exact same mass (100 kg) of the same type of granular activated carbon, except Column 1 uses smaller granules than Column 2. How does reducing the granule size primarily affect the performance of Column 1 compared to Column 2?",
          choices: [
            "It increases both the rate of adsorption and the total equilibrium adsorptive capacity proportionally",
            "It increases the rate of adsorption, but does not significantly change the total equilibrium adsorptive capacity",
            "It decreases the pressure drop across the column while doubling the total adsorptive capacity",
            "It decreases the rate of adsorption because smaller granules have less external surface area per unit volume"
          ],
          correctIndex: 1,
          instructorNote: "Reducing particle size increases the external surface area per unit bed volume and shortens the internal diffusion path into the pores, which significantly increases the RATE of adsorption (faster kinetics). However, because almost all of activated carbon's surface area resides in its internal micropores, the TOTAL EQUILIBRIUM ADSORPTIVE CAPACITY per unit mass of carbon remains essentially unchanged.\n(Note that smaller granules also increase pressure drop across the bed.)"
        }
      ]
    },
    {
      id: "2026-12-20-hard",
      weekLabel: "Week 05",
      weekDate: "2026-12-20",
      category: "hard",
      title: "Wastewater Treatment: Real-World Applications",
      questions: [
        {
          id: "q1",
          topic: "Process Integration • Recarbonation Before GAC",
          prompt: "A tertiary wastewater treatment plant uses lime addition (raising the pH to approximately 11) for phosphorus precipitation, followed by an ammonia stripping tower, and finally granular activated carbon (GAC) columns to remove trace refractory organics. Before the water enters the GAC columns, engineers inject carbon dioxide (recarbonation) to lower the pH back to 7–8. What would most likely happen if the recarbonation step failed and pH 11 water entered the GAC columns?",
          choices: [
            "Adsorption efficiency would drop sharply, and calcium carbonate scale would foul the media and piping",
            "The activated carbon would rapidly dissolve into carbon dioxide gas",
            "Stripped ammonia gas would precipitate back into solid phosphorus inside the column",
            "Adsorption efficiency would double because organic pollutants become completely non-polar at high pH"
          ],
          correctIndex: 0,
          instructorNote: "Recarbonation with CO₂ converts excess hydroxides into carbonates and bicarbonates, lowering pH to neutral levels. Without recarbonation, water above pH 9 sharply decreases activated carbon's adsorption efficiency (many organic compounds ionize at high pH, becoming more polar and less attracted to the carbon surface, and supplemental biological activity on the carbon is inhibited). Simultaneously, supersaturated calcium and hydroxide ions precipitate as calcium carbonate (CaCO₃) scale, clogging piping, filter media, and carbon pores."
        },
        {
          id: "q2",
          topic: "Process Selection • Cold-Climate Ammonia Removal",
          prompt: "A municipality located in a cold northern climate (where winter air temperatures routinely fall below 0 °C) requires reliable, year-round ammonia removal from secondary effluent. Why might an engineer choose selective ion exchange (such as a natural zeolite like clinoptilolite) over a conventional air-stripping tower, despite higher operating costs?",
          choices: [
            "Air stripping cannot operate at elevated pH, whereas selective ion exchange requires a pH above 12",
            "Air stripping loses efficiency and suffers from freezing issues below 0 °C, whereas selective ion exchange maintains consistent performance across both summer and winter",
            "Air stripping converts ammonia into toxic heavy metals at low temperatures",
            "Selective ion exchange removes all dissolved organic matter and viruses simultaneously without any pretreatment"
          ],
          correctIndex: 1,
          instructorNote: "Ammonia air stripping relies on mass transfer of free ammonia gas (NH₃) from water droplets into air. At low ambient temperatures (especially below 0 °C), ammonia becomes more soluble in water (lower Henry's law constant), drastically reducing stripping efficiency, and tower icing becomes a serious operational hazard. Selective ion exchange using clinoptilolite zeolite removes ammonium ions (NH₄⁺) effectively in both summer and winter and avoids liquid waste disposal when coupled with closed-loop regenerant recovery."
        },
        {
          id: "q3",
          topic: "Troubleshooting • RO Membrane Fouling",
          prompt: "A tertiary reverse osmosis (RO) system treating brackish secondary effluent with high bicarbonate alkalinity and dissolved ferrous iron experiences a rapid rise in feed pressure drop and declining permeate flux. Which pretreatment strategy directly mitigates both fouling mechanisms?",
          choices: [
            "Raising the feedwater pH above 10 with lime and vigorously aerating the feed tank",
            "Acidifying the feedwater to below pH 6 and minimizing aeration prior to the membrane",
            "Removing back-pressure on the concentrate line so dissolved solids pass through the membrane",
            "Replacing the semi-permeable RO membrane with a primary grit chamber"
          ],
          correctIndex: 1,
          instructorNote: "High bicarbonate alkalinity promotes calcium carbonate (CaCO₃) scaling on the RO membrane surface as salts concentrate on the feed side. Acidifying the feedwater to below pH 6 shifts carbonate equilibrium toward dissolved CO₂/bicarbonate, preventing CaCO₃ precipitation (and also reducing hydrolysis in cellulose acetate membranes). Meanwhile, minimizing aeration keeps dissolved ferrous iron (Fe²⁺) in its soluble reduced state rather than oxidizing it to insoluble ferric hydroxide (Fe(OH)₃) precipitates that foul the membrane."
        },
        {
          id: "q4",
          topic: "Troubleshooting • Sludge Bulking",
          prompt: "Following an unexpected surge of high-carbohydrate industrial waste into a municipal activated sludge plant, operators observe that the SVI jumps from 85 mL/g to 240 mL/g, the sludge blanket in the secondary clarifier rises toward the effluent weirs, and both effluent BOD₅ and suspended solids spike. What is occurring, and why does effluent BOD₅ increase even though microorganisms remain abundant?",
          choices: [
            "All microorganisms have died from toxic shock, leaving raw soluble organics untreated while the clarifier remains clear",
            "Sludge bulking has reduced floc settling density so biomass overflows the clarifier weirs, and the escaping biological solids directly exert BOD₅ in the effluent",
            "The grit chamber has reversed flow, pushing inorganic sand over the weirs, which directly increases BOD₅",
            "High carbohydrate loading has converted the aeration tank into an anaerobic digester that raises effluent BOD₅ by producing methane"
          ],
          correctIndex: 1,
          instructorNote: "An SVI above 200 mL/g signals SLUDGE BULKING, commonly triggered by sudden high-carbohydrate organic shock loads, nutrient imbalances, or improper aeration. Bulking produces low-density, poorly settling floc whose volume exceeds the capacity of the return sludge pumps. As the sludge blanket rises and spills over the secondary clarifier weirs, living and dead microbial cells enter the effluent. Because biomass is organic matter, these escaping solids directly exert oxygen demand, causing effluent BOD₅ and TSS to spike."
        },
        {
          id: "q5",
          topic: "Systems Thinking • Refractory Industrial Wastewater",
          prompt: "A chemical manufacturing facility generates wastewater with low biodegradable organics (BOD₅ = 25 mg/L), high refractory (non-biodegradable) organics such as chlorinated aromatics and pesticides (COD = 350 mg/L), trace heavy metals, and strict discharge limits prohibiting residual chlorinated byproducts in the receiving water. Which treatment strategy is most technically and economically appropriate?",
          choices: [
            "A conventional low-rate trickling filter followed by heavy chlorination",
            "An open stabilization pond relying solely on natural algal photosynthesis",
            "Physical-chemical treatment (such as chemical precipitation and activated carbon adsorption) followed by ozonation as a polishing step",
            "Direct ozonation of the raw untreated wastewater as the sole treatment process, since ozone selectively oxidizes only toxic compounds"
          ],
          correctIndex: 2,
          instructorNote: "A very low BOD₅/COD ratio (25/350 ≈ 0.07) indicates that most organics are refractory (non-biodegradable), and trace heavy metals can cause toxic shock to biological populations—making standalone biological systems (the trickling filter and stabilization pond options) unsuitable. Physical-chemical treatment removes heavy metals (e.g., chemical precipitation) and bulk refractory organics (e.g., activated carbon adsorption). Ozonation is then ideal as a POLISHING step because ozone is a powerful oxidant (E° = 2.07 V) that leaves no chlorinated byproducts; however, because ozone oxidizes indiscriminately, using it alone on untreated raw wastewater is economically inefficient."
        }
      ]
    }
  ]
};
