// ============================================
// MAIN GAME DATA AND STATE MANAGEMENT
// ============================================

const gameData = {
    // User progress and state
    currentLevel: 1,
    completedLevels: [1], // Level 1 starts unlocked
    currentStoryLevel: 1,
    completedStoryLevels: [1], // Story level 1 starts unlocked
    globalProgress: 0,
    
    // Classic mode data for each level
    levels: {
        1: {
            title: "The Locked Room Mystery",
            description: "A valuable artifact was stolen from a locked room. The room was locked from inside, but the window was open. Three suspects were nearby.",
            totalClues: 5,
            sceneItems: [
                { id: "door", name: "Main Door", icon: "fa-door-closed", clue: "Locked from inside. No sign of forced entry.", hint: "The door being locked suggests the criminal might have used another exit." },
                { id: "window", name: "Open Window", icon: "fa-window-maximize", clue: "Window was open. Slight mud on the sill.", hint: "Mud suggests someone entered or exited through the window recently." },
                { id: "artifact-case", name: "Empty Display Case", icon: "fa-box-open", clue: "Case was smashed. Glass fragments on floor.", hint: "The broken glass might have evidence like fibers or fingerprints." },
                { id: "footprint", name: "Muddy Footprint", icon: "fa-shoe-prints", clue: "Size 10 shoe print. Unusual tread pattern.", hint: "Check if any suspect has size 10 shoes or matching tread." },
                { id: "note", name: "Mysterious Note", icon: "fa-sticky-note", clue: "Torn paper with 'Midnight' written on it.", hint: "Midnight could refer to a time - check alibis for that time." }
            ],
            suspects: [
                {
                    id: "security",
                    name: "Alex Morgan",
                    role: "Security Guard",
                    icon: "fa-user-shield",
                    statement: "I was on patrol from 10 PM to 2 AM. I heard a noise at 11:45 PM near the artifact room but found nothing when I checked.",
                    info: "Access: Has master keys\nMotive: Recently denied raise\nAlibi: Claims to have been on patrol alone",
                    isCriminal: false
                },
                {
                    id: "cleaner",
                    name: "Maria Chen",
                    role: "Night Cleaner",
                    icon: "fa-broom",
                    statement: "I finished cleaning at 10:30 PM and left immediately. I saw the security guard near the artifact room as I was leaving.",
                    info: "Access: Cleaning keycard\nMotive: None known\nAlibi: Clocked out at 10:32 PM, confirmed by system",
                    isCriminal: true
                },
                {
                    id: "curator",
                    name: "Dr. James Wilson",
                    role: "Museum Curator",
                    icon: "fa-user-tie",
                    statement: "I left at 8 PM after securing the artifact. I was home all night - my wife can confirm.",
                    info: "Access: Full museum access\nMotive: Artifact was insured for $2M\nAlibi: Wife confirms he was home after 8:30 PM",
                    isCriminal: false
                }
            ],
            questions: [
                {
                    id: 1,
                    text: "Based on the evidence, how did the criminal most likely enter/exit the room?",
                    options: ["Through the window", "Through the door", "Through a secret passage", "They never left"],
                    answer: "A",
                    explanation: "The window was open with mud on the sill, suggesting it was used for entry/exit."
                },
                {
                    id: 2,
                    text: "What time does the evidence suggest the crime occurred?",
                    options: ["Around 8 PM", "Around 10:30 PM", "Around midnight", "Around 2 AM"],
                    answer: "C",
                    explanation: "The note says 'Midnight', and the security guard heard a noise at 11:45 PM."
                },
                {
                    id: 3,
                    text: "Which suspect has the weakest alibi?",
                    options: ["Security Guard", "Night Cleaner", "Museum Curator", "All have strong alibis"],
                    answer: "B",
                    explanation: "The cleaner claims to have left at 10:30 but saw the security guard who heard nothing until 11:45."
                }
            ],
            challenge: null
        },
        2: {
            title: "The Digital Heist",
            description: "Company financial data was stolen from a secure server. The hacker left a digital trail.",
            totalClues: 8,
            sceneItems: [
                { id: "server", name: "Main Server", icon: "fa-server", clue: "Unauthorized access at 2:15 AM. Login from internal IP.", hint: "Internal IP suggests someone inside the building." },
                { id: "keyboard", name: "IT Desk Keyboard", icon: "fa-keyboard", clue: "Unusual wear on 'Ctrl', 'C', 'V' keys.", hint: "Suggests frequent copy-paste activity recently." },
                { id: "coffee", name: "Coffee Cup", icon: "fa-coffee", clue: "Cold coffee with lipstick mark. Timestamp: 1:45 AM.", hint: "Someone was working late - check who drinks coffee." },
                { id: "usb", name: "USB Drive", icon: "fa-usb", clue: "Found in trash. Formatted but recovery possible.", hint: "Someone tried to destroy evidence quickly." },
                { id: "chair", name: "Adjustable Chair", icon: "fa-chair", clue: "Set to maximum height. Unusual for most employees.", hint: "Suggests a taller person was using this station." },
                { id: "calendar", name: "Desk Calendar", icon: "fa-calendar", clue: "Circled date: tomorrow - 'Meeting with competitors'.", hint: "Motive could be selling data to competitors." },
                { id: "plant", name: "Fake Plant", icon: "fa-leaf", clue: "Camera hidden inside. Battery dead.", hint: "Someone was monitoring the area secretly." },
                { id: "notepad", name: "Sticky Note", icon: "fa-sticky-note", clue: "Password hint: 'daughter's birth year'.", hint: "This could help crack an encrypted file." }
            ],
            suspects: [
                {
                    id: "sysadmin",
                    name: "Kevin Ramirez",
                    role: "System Administrator",
                    icon: "fa-user-cog",
                    statement: "I was monitoring the servers remotely. I noticed unusual activity but couldn't trace it in time.",
                    info: "Access: Full server access\nMotive: Recently passed over for promotion\nSkills: Expert hacker",
                    isCriminal: true
                },
                {
                    id: "accountant",
                    name: "Lisa Thompson",
                    role: "Chief Accountant",
                    icon: "fa-calculator",
                    statement: "I was working late on financial reports until 1 AM. I didn't notice anything suspicious.",
                    info: "Access: Financial data access\nMotive: None apparent\nAlibi: Logged out at 1:02 AM",
                    isCriminal: false
                },
                {
                    id: "intern",
                    name: "Tommy Chen",
                    role: "IT Intern",
                    icon: "fa-user-graduate",
                    statement: "I left at 6 PM. I don't know anything about servers. I'm still learning.",
                    info: "Access: Limited access\nMotive: Needs money for tuition\nAlibi: Roommate confirms he was home",
                    isCriminal: false
                }
            ],
            questions: [
                {
                    id: 1,
                    text: "When did the unauthorized access occur?",
                    options: ["1:45 AM", "2:15 AM", "6:00 PM", "1:02 AM"],
                    answer: "B",
                    explanation: "Server logs show unauthorized access at 2:15 AM."
                },
                {
                    id: 2,
                    text: "What evidence suggests the hacker was physically present?",
                    options: ["Coffee cup timestamp", "USB in trash", "Internal IP address", "All of the above"],
                    answer: "D",
                    explanation: "All evidence points to physical presence: coffee, USB, and internal IP."
                },
                {
                    id: 3,
                    text: "What might be the hacker's motive?",
                    options: ["Meeting with competitors", "Getting a promotion", "Paying tuition", "All are possible"],
                    answer: "A",
                    explanation: "The circled calendar suggests a meeting with competitors tomorrow."
                }
            ],
            challenge: {
                type: "password",
                hint: "The hacker's daughter was born in 2015",
                answer: "2015",
                question: "Decrypt the file using the password hint from the evidence"
            }
        },
        3: {
            title: "The Poisoned Chalice",
            description: "A nobleman died during a banquet. His wine was poisoned with a rare compound.",
            totalClues: 10,
            sceneItems: [
                { id: "chalice", name: "Golden Chalice", icon: "fa-wine-glass-alt", clue: "Traces of potassium cyanide (KCN). Smell of bitter almonds.", hint: "KCN is fast-acting and has a distinctive smell." },
                { id: "napkin", name: "Silk Napkin", icon: "fa-scroll", clue: "Lipstick smudge, shade 'Crimson Queen'.", hint: "Check which female suspect uses this lipstick shade." },
                { id: "glove", name: "Evening Glove", icon: "fa-hand-paper", clue: "Left-handed glove. Slight chemical residue.", hint: "The glove has chemical residue matching the poison." },
                { id: "invitation", name: "Banquet Invitation", icon: "fa-envelope", clue: "Guest list with three names crossed out.", hint: "Someone might have been excluded from the event." },
                { id: "ring", name: "Signet Ring", icon: "fa-ring", clue: "Found under table. Engraved with family crest.", hint: "The ring belongs to one of the noble families." },
                { id: "bottle", name: "Wine Bottle", icon: "fa-wine-bottle", clue: "Unopened. Same vintage as poisoned wine.", hint: "The poison must have been added after pouring." },
                { id: "candle", name: "Candelabra", icon: "fa-candy-cane", clue: "One candle shorter than others. Melted quickly.", hint: "Suggests the room was unusually warm at some point." },
                { id: "menu", name: "Evening Menu", icon: "fa-utensils", clue: "Special note: 'No nuts - guest allergy'.", hint: "The bitter almond smell would be noticeable to someone with nut awareness." },
                { id: "chair", name: "Victim's Chair", icon: "fa-chair", clue: "Slightly turned toward the main entrance.", hint: "Victim might have been looking at someone entering." },
                { id: "flower", name: "Centerpiece", icon: "fa-feather-alt", clue: "Oleander flowers - also toxic if ingested.", hint: "Multiple poisons present suggests premeditation." }
            ],
            suspects: [
                {
                    id: "heir",
                    name: "Lord Sebastian",
                    role: "Nephew & Heir",
                    icon: "fa-crown",
                    statement: "I was in the smoking room during the toast. I stand to inherit the estate, but I loved my uncle.",
                    info: "Access: Was at banquet\nMotive: Inheritance ($10M)\nKnowledge: Studied chemistry at university",
                    isCriminal: false
                },
                {
                    id: "rival",
                    name: "Lady Isabella",
                    role: "Business Rival",
                    icon: "fa-chess-queen",
                    statement: "I proposed a business merger earlier that day which he rejected. I was offended but not murderous.",
                    info: "Access: Seated next to victim\nMotive: Failed business deal\nNote: Wears 'Crimson Queen' lipstick",
                    isCriminal: true
                },
                {
                    id: "butler",
                    name: "Charles Whitaker",
                    role: "Family Butler",
                    icon: "fa-user-tie",
                    statement: "I served the wine as usual. The bottle was sealed when I opened it. I've served this family for 30 years.",
                    info: "Access: Handled all drinks\nMotive: None known\nObservation: Left-handed",
                    isCriminal: false
                }
            ],
            questions: [
                {
                    id: 1,
                    text: "What poison was used?",
                    options: ["Arsenic", "Potassium Cyanide (KCN)", "Oleander extract", "Ricin"],
                    answer: "B",
                    explanation: "The chalice showed traces of potassium cyanide (KCN)."
                },
                {
                    id: 2,
                    text: "How would someone detect this poison?",
                    options: ["Sweet smell", "Bitter almond smell", "No smell", "Metallic taste"],
                    answer: "B",
                    explanation: "Potassium cyanide has a distinctive bitter almond smell."
                },
                {
                    id: 3,
                    text: "Who is most likely based on the evidence?",
                    options: ["The left-handed butler", "The nephew with chemistry knowledge", "The rival with matching lipstick", "All are equally likely"],
                    answer: "C",
                    explanation: "The lipstick on the napkin matches Lady Isabella, and she was seated next to the victim."
                }
            ],
            challenge: {
                type: "chemical",
                question: "Which compound is potassium cyanide?",
                answer: "KCN",
                options: ["KCN", "NaCN", "HCN", "AgCN"]
            }
        },
        4: {
            title: "The Bank Vault Robbery",
            description: "Millions were stolen from a high-security bank vault. No alarms were triggered.",
            totalClues: 12,
            sceneItems: [],
            suspects: [],
            questions: [],
            challenge: null
        },
        5: {
            title: "The Mastermind's Gambit",
            description: "A series of connected crimes reveals a criminal mastermind's plan.",
            totalClues: 15,
            sceneItems: [],
            suspects: [],
            questions: [],
            challenge: null
        }
    },
    
    // Story mode data
    storyLevels: {
        1: {
            title: "The Whispering Gallery",
            chapter: "Chapter 1",
            text: `The Grandiose Gallery was silent except for the <span class="clue-highlight" data-clue-id="1">creaking floorboards</span> under Detective Vance's feet. Tonight, the gallery held its most valuable piece yet: "The Whispering Maiden," a portrait said to <span class="clue-highlight" data-clue-id="2">hold secrets in its brushstrokes</span>.

Three people had access after hours:
- <span class="clue-highlight" data-clue-id="3">Eleanor, the gallery owner</span>, who was <span class="clue-highlight" data-clue-id="4">desperate to sell the painting</span> to cover debts.
- <span class="clue-highlight" data-clue-id="5">Marcus, the security guard</span>, who claimed he <span class="clue-highlight" data-clue-id="6">saw nothing unusual</span> during his 2 AM patrol.
- <span class="clue-highlight" data-clue-id="7">Beatrice, the art restorer</span>, who was <span class="clue-highlight" data-clue-id="8">working late</span> on another piece.

The painting was stolen between <span class="clue-highlight" data-clue-id="9">midnight and 3 AM</span>. No alarms sounded. The only clue: a single <span class="clue-highlight" data-clue-id="10">white glove</span> caught on the display case's corner.

Eleanor's office revealed unpaid bills totaling <span class="clue-highlight" data-clue-id="11">$500,000</span>. Marcus's logbook showed his <span class="clue-highlight" data-clue-id="12">2 AM patrol lasted only 5 minutes</span> instead of the usual 15. Beatrice's restoration station had <span class="clue-highlight" data-clue-id="13">fresh blue paint</span> matching the painting's background.

When questioned, Eleanor's hands trembled. Marcus couldn't explain the shortened patrol. Beatrice had <span class="clue-highlight" data-clue-id="14">specks of glass</span> in her hair.

The whisper of guilt grew louder...`,
            clues: [
                { id: 1, text: "Creaking floorboards could reveal someone's movement", context: "Page 1: Gallery description" },
                { id: 2, text: "The painting 'holds secrets' - could be a clue about its value", context: "Page 1: Painting description" },
                { id: 3, text: "Eleanor had access after hours", context: "Page 1: Suspect list" },
                { id: 4, text: "Eleanor was desperate to sell due to debts", context: "Page 1: Eleanor's motive" },
                { id: 5, text: "Marcus had access as security guard", context: "Page 1: Suspect list" },
                { id: 6, text: "Marcus claims he saw nothing unusual", context: "Page 1: Marcus's alibi" },
                { id: 7, text: "Beatrice had access as art restorer", context: "Page 1: Suspect list" },
                { id: 8, text: "Beatrice was working late", context: "Page 1: Beatrice's activity" },
                { id: 9, text: "Crime occurred between midnight and 3 AM", context: "Page 1: Timeline" },
                { id: 10, text: "White glove found at scene", context: "Page 1: Physical evidence" },
                { id: 11, text: "Eleanor owes $500,000", context: "Page 1: Financial motive" },
                { id: 12, text: "Marcus's patrol was only 5 minutes at 2 AM", context: "Page 1: Security log discrepancy" },
                { id: 13, text: "Beatrice had fresh blue paint matching the painting", context: "Page 1: Paint evidence" },
                { id: 14, text: "Beatrice had glass specks in her hair", context: "Page 1: Physical evidence on suspect" }
            ],
            suspects: [
                {
                    id: "eleanor",
                    name: "Eleanor Vance",
                    role: "Gallery Owner",
                    icon: "fa-user-tie",
                    statement: "I was in my office until 1 AM going over finances. The painting was insured, yes, but the gallery's reputation is worth more than money.",
                    info: "Motive: $500,000 debt\nOpportunity: Had master keys\nBehavior: Hands trembled during questioning"
                },
                {
                    id: "marcus",
                    name: "Marcus Reed",
                    role: "Security Guard",
                    icon: "fa-user-shield",
                    statement: "I did my patrols like always. The 2 AM one was quick because I wasn't feeling well. I didn't see anything wrong with the painting.",
                    info: "Motive: Unknown\nOpportunity: Access to all areas\nAnomaly: 5-minute patrol instead of 15"
                },
                {
                    id: "beatrice",
                    name: "Beatrice Crowe",
                    role: "Art Restorer",
                    icon: "fa-paint-brush",
                    statement: "I was restoring a 19th-century landscape. The blue paint? It's ultramarine - common in many works. The glass? Probably from my lunch container.",
                    info: "Motive: Unknown\nOpportunity: Was present during crime\nEvidence: Blue paint and glass fragments"
                }
            ],
            questions: [
                {
                    id: 1,
                    text: "Who had the strongest financial motive?",
                    options: ["Eleanor", "Marcus", "Beatrice", "All had equal motive"],
                    answer: "A",
                    explanation: "Eleanor had $500,000 in debts and needed money urgently."
                },
                {
                    id: 2,
                    text: "Whose behavior was most suspicious?",
                    options: ["Eleanor's trembling hands", "Marcus's shortened patrol", "Beatrice's paint and glass", "All were suspicious"],
                    answer: "C",
                    explanation: "Beatrice had direct physical evidence linking her to the crime scene."
                },
                {
                    id: 3,
                    text: "Based on the evidence, who most likely stole the painting?",
                    options: ["Eleanor", "Marcus", "Beatrice", "It was an outside job"],
                    answer: "C",
                    explanation: "Beatrice had paint matching the painting and glass fragments likely from the broken display case."
                }
            ],
            correctSuspect: "beatrice"
        },
        2: {
            title: "Midnight Express",
            chapter: "Chapter 1",
            text: `The Orient Express sped through the night, its wheels clicking rhythmically on the tracks. In Compartment 7, <span class="clue-highlight" data-clue-id="1">Sir Reginald Ashworth</span> lay dead, a <span class="clue-highlight" data-clue-id="2">silver letter opener</span> protruding from his chest.

The train had made only one stop since departure, and the <span class="clue-highlight" data-clue-id="3">conductor confirmed no one boarded or disembarked</span>. This meant the killer was among the passengers in the first-class carriage.

<span class="clue-highlight" data-clue-id="4">Lady Genevieve Ashworth</span>, the victim's wife, claimed to have been <span class="clue-highlight" data-clue-id="5">sleeping in her compartment</span>. But the porter reported hearing <span class="clue-highlight" data-clue-id="6">arguing voices from their compartment at midnight</span>.

<span class="clue-highlight" data-clue-id="7">Mr. Theodore Finch</span>, a business rival, was traveling in the adjacent compartment. He mentioned that Sir Reginald had <span class="clue-highlight" data-clue-id="8">ruined his company</span> in a recent takeover.

<span class="clue-highlight" data-clue-id="9">Miss Clara Bell</span>, the victim's niece and heir, was <span class="clue-highlight" data-clue-id="10">overheard discussing her inheritance</span> with another passenger. She stood to gain <span class="clue-highlight" data-clue-id="11">£2 million</span>.

The murder weapon belonged to Sir Reginald himself, kept in his <span class="clue-highlight" data-clue-id="12">desk drawer in the compartment</span>. Only someone who had been in his compartment would know it was there.

A <span class="clue-highlight" data-clue-id="13">torn piece of fabric</span> matching Lady Ashworth's dressing gown was found caught on the compartment door. Mr. Finch's <span class="clue-highlight" data-clue-id="14">pocket watch had stopped at 12:15 AM</span>, the estimated time of death.

As the train raced through the darkness, the truth waited to be uncovered...`,
            clues: [
                { id: 1, text: "Sir Reginald Ashworth was the victim", context: "Page 1: Victim identification" },
                { id: 2, text: "Murder weapon was a silver letter opener", context: "Page 1: Weapon description" },
                { id: 3, text: "No one boarded or left the train - killer is among passengers", context: "Page 1: Conductor's statement" },
                { id: 4, text: "Lady Genevieve Ashworth is the victim's wife", context: "Page 1: Suspect introduction" },
                { id: 5, text: "Lady Ashworth claims she was sleeping", context: "Page 1: Alibi" },
                { id: 6, text: "Porter heard arguing at midnight", context: "Page 1: Contradiction to alibi" },
                { id: 7, text: "Mr. Theodore Finch is a business rival", context: "Page 1: Suspect introduction" },
                { id: 8, text: "Sir Reginald ruined Finch's company", context: "Page 1: Motive" },
                { id: 9, text: "Miss Clara Bell is the victim's niece", context: "Page 1: Suspect introduction" },
                { id: 10, text: "Clara was overheard discussing inheritance", context: "Page 1: Suspicious behavior" },
                { id: 11, text: "Clara inherits £2 million", context: "Page 1: Financial motive" },
                { id: 12, text: "Weapon was from victim's own desk drawer", context: "Page 1: Weapon location" },
                { id: 13, text: "Torn fabric matches Lady Ashworth's gown", context: "Page 1: Physical evidence" },
                { id: 14, text: "Finch's watch stopped at 12:15 AM - time of death", context: "Page 1: Timing evidence" }
            ],
            suspects: [
                {
                    id: "lady",
                    name: "Lady Genevieve Ashworth",
                    role: "Victim's Wife",
                    icon: "fa-user-tie",
                    statement: "I was asleep the whole night. Reginald and I had a perfect marriage. That torn gown is from yesterday when it caught on a door.",
                    info: "Motive: Unknown\nAlibi: Claims to have been sleeping\nEvidence: Torn fabric matches her gown"
                },
                {
                    id: "finch",
                    name: "Mr. Theodore Finch",
                    role: "Business Rival",
                    icon: "fa-user-tie",
                    statement: "Yes, Reginald ruined my business, but I've moved on. My watch is always unreliable. I was reading in my compartment all night.",
                    info: "Motive: Business revenge\nAlibi: Claims to have been reading\nEvidence: Watch stopped at time of death"
                },
                {
                    id: "clara",
                    name: "Miss Clara Bell",
                    role: "Victim's Niece",
                    icon: "fa-user",
                    statement: "Uncle Reginald was like a father to me. Yes, I inherit his estate, but I would never harm him. I was playing cards with other passengers.",
                    info: "Motive: £2 million inheritance\nAlibi: Playing cards with others\nBehavior: Discussed inheritance openly"
                }
            ],
            questions: [
                {
                    id: 1,
                    text: "What was the murder weapon?",
                    options: ["A revolver", "A silver letter opener", "A poison vial", "A rope"],
                    answer: "B",
                    explanation: "A silver letter opener was found in the victim's chest."
                },
                {
                    id: 2,
                    text: "Who had the weakest alibi?",
                    options: ["Lady Ashworth", "Mr. Finch", "Miss Bell", "All have strong alibis"],
                    answer: "A",
                    explanation: "Lady Ashworth claims she was sleeping alone, but the porter heard arguing."
                },
                {
                    id: 3,
                    text: "Based on the evidence, who is most likely the killer?",
                    options: ["Lady Ashworth", "Mr. Finch", "Miss Bell", "An unknown passenger"],
                    answer: "A",
                    explanation: "Lady Ashworth's torn gown fabric was found at the scene, and she had opportunity."
                }
            ],
            correctSuspect: "lady"
        },
        3: {
            title: "Digital Ghost",
            chapter: "Chapter 1",
            text: `NeoCyber Systems had been abandoned for six months when the <span class="clue-highlight" data-clue-id="1">security alarm finally tripped</span>. Inside the server room, <span class="clue-highlight" data-clue-id="2">CEO Alexei Volkov's body</span> was found slumped over a terminal.

The company had collapsed after a <span class="clue-highlight" data-clue-id="3">massive data breach exposed millions of user records</span>. Volkov had become a recluse, <span class="clue-highlight" data-clue-id="4">working alone in the empty office</span> trying to trace the hacker.

Three former employees had threatened him:
- <span class="clue-highlight" data-clue-id="5">Maya Chen</span>, lead programmer, was <span class="clue-highlight" data-clue-id="6">fired for questioning security protocols</span>.
- <span class="clue-highlight" data-clue-id="7">David Russo</span>, security head, was <span class="clue-highlight" data-clue-id="8">blamed for the breach and dismissed</span>.
- <span class="clue-highlight" data-clue-id="9">Sarah Klein</span>, CFO, <span class="clue-highlight" data-clue-id="10">lost her life savings</span> when the company stock crashed.

The <span class="clue-highlight" data-clue-id="11">server logs showed remote access</span> from a <span class="clue-highlight" data-clue-id="12">burner IP address at 3:33 AM</span>. Volkov's last keystrokes were: <span class="clue-highlight" data-clue-id="13">"TRACE COMPLETE. I KNOW WHO-"</span>.

A <span class="clue-highlight" data-clue-id="14">custom encryption key</span> was found in the victim's pocket. It matched security protocols <span class="clue-highlight" data-clue-id="15">only David Russo would know</span>.

<span class="clue-highlight" data-clue-id="16">Maya's online portfolio</span> showed she'd been working on <span class="clue-highlight" data-clue-id="17">penetration testing tools</span> recently. <span class="clue-highlight" data-clue-id="18">Sarah's bank records</span> revealed a <span class="clue-highlight" data-clue-id="19">mysterious deposit</span> two days after the breach.

The digital ghost had left fingerprints in the code...`,
            clues: [
                { id: 1, text: "Security alarm tripped after 6 months", context: "Page 1: Discovery of crime" },
                { id: 2, text: "CEO Alexei Volkov was the victim", context: "Page 1: Victim identification" },
                { id: 3, text: "Company collapsed after data breach", context: "Page 1: Background" },
                { id: 4, text: "Volkov worked alone trying to trace hacker", context: "Page 1: Victim's activity" },
                { id: 5, text: "Maya Chen was lead programmer", context: "Page 1: Suspect introduction" },
                { id: 6, text: "Maya was fired for questioning security", context: "Page 1: Motive" },
                { id: 7, text: "David Russo was security head", context: "Page 1: Suspect introduction" },
                { id: 8, text: "David was blamed for breach and fired", context: "Page 1: Motive" },
                { id: 9, text: "Sarah Klein was CFO", context: "Page 1: Suspect introduction" },
                { id: 10, text: "Sarah lost life savings", context: "Page 1: Motive" },
                { id: 11, text: "Server logs show remote access", context: "Page 1: Digital evidence" },
                { id: 12, text: "Access was at 3:33 AM from burner IP", context: "Page 1: Timing and method" },
                { id: 13, text: "Victim's last message: 'TRACE COMPLETE. I KNOW WHO-'", context: "Page 1: Victim's discovery" },
                { id: 14, text: "Custom encryption key found on victim", context: "Page 1: Physical evidence" },
                { id: 15, text: "Key matched protocols only David knew", context: "Page 1: Suspect knowledge" },
                { id: 16, text: "Maya's portfolio shows penetration testing tools", context: "Page 1: Suspect skills" },
                { id: 17, text: "Maya worked on hacking tools recently", context: "Page 1: Technical capability" },
                { id: 18, text: "Sarah's bank records show deposit", context: "Page 1: Financial evidence" },
                { id: 19, text: "Mysterious deposit after breach", context: "Page 1: Possible payment" }
            ],
            suspects: [
                {
                    id: "maya",
                    name: "Maya Chen",
                    role: "Former Lead Programmer",
                    icon: "fa-user",
                    statement: "I warned Alexei about the security flaws. He fired me for it. Yes, I do penetration testing now - it's legitimate security work.",
                    info: "Motive: Wrongful termination\nSkills: Advanced hacking knowledge\nActivity: Working on security tools"
                },
                {
                    id: "david",
                    name: "David Russo",
                    role: "Former Security Head",
                    icon: "fa-user-shield",
                    statement: "Alexei made me the scapegoat. I lost everything - my career, my reputation. That encryption key? Standard protocol anyone could know.",
                    info: "Motive: Career destruction\nKnowledge: Knew security protocols\nEvidence: Encryption key match"
                },
                {
                    id: "sarah",
                    name: "Sarah Klein",
                    role: "Former CFO",
                    icon: "fa-user-tie",
                    statement: "I invested everything in NeoCyber. The deposit? It's from a freelance consulting job. I have an alibi - I was out of town.",
                    info: "Motive: Financial loss\nEvidence: Suspicious deposit\nAlibi: Claims to be out of town"
                }
            ],
            questions: [
                {
                    id: 1,
                    text: "What was the victim doing when he died?",
                    options: ["Sleeping", "Tracing a hacker", "Deleting files", "Making a call"],
                    answer: "B",
                    explanation: "Volkov was trying to trace the hacker who caused the data breach."
                },
                {
                    id: 2,
                    text: "What evidence specifically points to one suspect?",
                    options: ["The encryption key", "The bank deposit", "The penetration tools", "All point equally"],
                    answer: "A",
                    explanation: "The custom encryption key matched protocols only David Russo would know."
                },
                {
                    id: 3,
                    text: "Who is most likely responsible?",
                    options: ["Maya Chen", "David Russo", "Sarah Klein", "An unknown hacker"],
                    answer: "B",
                    explanation: "David had the specific knowledge, motive, and evidence points directly to him."
                }
            ],
            correctSuspect: "david"
        }
    },
    
    // Case creator data
    userCases: [],
    sampleCases: []
};

// Current game state
let currentGameState = {
    level: 1,
    cluesFound: [],
    selectedSuspect: null,
    answers: {},
    startTime: null,
    elapsedTime: 0,
    timerInterval: null,
    
    // Story mode state
    storyLevel: 1,
    storyCluesFound: [],
    storyNotes: [],
    storySelectedSuspect: null,
    storyAnswers: {},
    storyStartTime: null,
    storyElapsedTime: 0,
    storyTimerInterval: null,
    
    // Current modal state
    currentModal: null
};

// ============================================
// DOM ELEMENT REFERENCES
// ============================================

// Pages
const pages = {
    home: document.getElementById('home-page'),
    level: document.getElementById('level-page'),
    scene: document.getElementById('scene-page'),
    suspects: document.getElementById('suspects-page'),
    logic: document.getElementById('logic-page'),
    verdict: document.getElementById('verdict-page'),
    storyMode: document.getElementById('story-mode-page'),
    storyReading: document.getElementById('story-reading-page'),
    storySuspects: document.getElementById('story-suspects-page'),
    storyLogic: document.getElementById('story-logic-page'),
    storyVerdict: document.getElementById('story-verdict-page'),
    creator: document.getElementById('creator-page'),
    library: document.getElementById('library-page')
};

// Home page elements
const startBtn = document.getElementById('start-btn');
const storyModeBtn = document.getElementById('story-mode-btn');
const tutorialBtn = document.getElementById('tutorial-btn');
const caseLibraryBtn = document.getElementById('case-library-btn');
const caseCreatorBtn = document.getElementById('case-creator-btn');
const globalProgress = document.getElementById('global-progress');
const progressText = document.getElementById('progress-text');

// Level page elements
const backToHome2 = document.getElementById('back-to-home-2');
const levelCards = document.querySelectorAll('.level-card');
const levelSelectBtns = document.querySelectorAll('.level-select-btn');
const levelStatuses = {
    2: document.getElementById('level-2-status'),
    3: document.getElementById('level-3-status'),
    4: document.getElementById('level-4-status'),
    5: document.getElementById('level-5-status')
};

// Scene page elements
const backToLevels = document.getElementById('back-to-levels');
const toSuspectsBtn = document.getElementById('to-suspects-btn');
const sceneTitle = document.getElementById('scene-title');
const currentLevelSpan = document.getElementById('current-level');
const caseTitle = document.getElementById('case-title');
const caseDescription = document.getElementById('case-description');
const timer = document.getElementById('timer');
const clueCount = document.getElementById('clue-count');
const totalClues = document.getElementById('total-clues');
const dynamicScene = document.getElementById('dynamic-scene');
const clueList = document.getElementById('clue-list');
let noClues = document.getElementById('no-clues');

// Suspects page elements
const backToScene = document.getElementById('back-to-scene');
const toLogicBtn = document.getElementById('to-logic-btn');
const suspectsTitle = document.getElementById('suspects-title');
const suspectsDescription = document.getElementById('suspects-description');
const dynamicSuspects = document.getElementById('dynamic-suspects');

// Logic page elements
const backToSuspects = document.getElementById('back-to-suspects');
const toVerdictBtn = document.getElementById('to-verdict-btn');
const logicDescription = document.getElementById('logic-description');
const dynamicQuestions = document.getElementById('dynamic-questions');
const extraChallenge = document.getElementById('extra-challenge');
const challengeContent = document.getElementById('challenge-content');

// Verdict page elements
const backToLogic = document.getElementById('back-to-logic');
const submitVerdictBtn = document.getElementById('submit-verdict-btn');
const verdictDescription = document.getElementById('verdict-description');
const verdictSuspects = document.getElementById('verdict-suspects');
const resultSection = document.getElementById('result-section');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const scoreDetails = document.getElementById('score-details');
const scoreDisplay = document.getElementById('score-display');
const levelCompleteMessage = document.getElementById('level-complete-message');
const nextLevelBtn = document.getElementById('next-level-btn');
const restartLevelBtn = document.getElementById('restart-level-btn');
const backToLevels2 = document.getElementById('back-to-levels-2');

// Story mode elements
const backToHomeFromStory = document.getElementById('back-to-home-from-story');
const storyStartBtns = document.querySelectorAll('.story-start-btn');
const storyStatuses = {
    2: document.getElementById('story-level-2-status'),
    3: document.getElementById('story-level-3-status')
};

// Story reading elements
const backToStoryMode = document.getElementById('back-to-story-mode');
const continueStoryBtn = document.getElementById('continue-story-btn');
const toStorySuspectsBtn = document.getElementById('to-story-suspects-btn');
const storyTitle = document.getElementById('story-title');
const storyChapter = document.getElementById('story-chapter');
const storyTimer = document.getElementById('story-timer');
const storyCluesFound = document.getElementById('story-clues-found');
const storyTotalClues = document.getElementById('story-total-clues');
const storyTextContent = document.getElementById('story-text-content');
const storyNotesList = document.getElementById('story-notes-list');
const addCustomNote = document.getElementById('add-custom-note');
const clearNotes = document.getElementById('clear-notes');
const storyCurrentHint = document.getElementById('story-current-hint');

// Story suspects elements
const backToStoryReading = document.getElementById('back-to-story-reading');
const toStoryLogicBtn = document.getElementById('to-story-logic-btn');
const storySuspectsContent = document.getElementById('story-suspects-content');

// Story logic elements
const backToStorySuspects = document.getElementById('back-to-story-suspects');
const toStoryVerdictBtn = document.getElementById('to-story-verdict-btn');
const storyQuestionsContent = document.getElementById('story-questions-content');

// Story verdict elements
const backToStoryLogic = document.getElementById('back-to-story-logic');
const submitStoryVerdictBtn = document.getElementById('submit-story-verdict-btn');
const storyVerdictContent = document.getElementById('story-verdict-content');
const storyResultSection = document.getElementById('story-result-section');
const storyResultTitle = document.getElementById('story-result-title');
const storyResultMessage = document.getElementById('story-result-message');
const storyScoreDetails = document.getElementById('story-score-details');
const storyScoreDisplay = document.getElementById('story-score-display');
const storyCompleteMessage = document.getElementById('story-complete-message');
const nextStoryBtn = document.getElementById('next-story-btn');
const restartStoryBtn = document.getElementById('restart-story-btn');
const backToStorySelect = document.getElementById('back-to-story-select');

// Case creator elements
const backToHomeCreator = document.getElementById('back-to-home-creator');
const saveCaseBtn = document.getElementById('save-case-btn');
const previewCaseBtn = document.getElementById('preview-case-btn');
const addClueBtn = document.getElementById('add-clue-btn');
const addQuestionBtn = document.getElementById('add-question-btn');
const challengeType = document.getElementById('challenge-type');
const challengeDetails = document.getElementById('challenge-details');

// Library elements
const backToHomeLibrary = document.getElementById('back-to-home-library');
const createNewCaseBtn = document.getElementById('create-new-case-btn');
const loadSampleCasesBtn = document.getElementById('load-sample-cases-btn');
const userCasesContainer = document.getElementById('user-cases-container');
const noCasesMessage = document.getElementById('no-cases-message');
const sampleCasesContainer = document.getElementById('sample-cases-container');

// Modals
const clueModal = document.getElementById('clue-modal');
const closeModal = document.getElementById('close-modal');
const modalClueTitle = document.getElementById('modal-clue-title');
const clueText = document.getElementById('clue-text');
const clueHint = document.getElementById('clue-hint');
const hintText = document.getElementById('hint-text');

const passwordModal = document.getElementById('password-modal');
const closePasswordModal = document.getElementById('close-password-modal');

const labModal = document.getElementById('lab-modal');
const closeLabModal = document.getElementById('close-lab-modal');

const securityModal = document.getElementById('security-modal');
const closeSecurityModal = document.getElementById('close-security-modal');

const puzzleModal = document.getElementById('puzzle-modal');
const closePuzzleModal = document.getElementById('close-puzzle-modal');

const previewModal = document.getElementById('preview-modal');
const closePreviewModal = document.getElementById('close-preview-modal');
const closePreviewBtn = document.getElementById('close-preview-btn');
const playPreviewCaseBtn = document.getElementById('play-preview-case-btn');
const previewContent = document.getElementById('preview-content');

const customNoteModal = document.getElementById('custom-note-modal');
const closeCustomNoteModal = document.getElementById('close-custom-note-modal');
const cancelCustomNote = document.getElementById('cancel-custom-note');
const saveCustomNote = document.getElementById('save-custom-note');
const customNoteText = document.getElementById('custom-note-text');

const storyClueModal = document.getElementById('story-clue-modal');
const closeStoryClueModal = document.getElementById('close-story-clue-modal');
const storyClueText = document.getElementById('story-clue-text');
const clueContextText = document.getElementById('clue-context-text');

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showPage(pageId) {
    // Hide all pages
    Object.values(pages).forEach(page => {
        page.classList.remove('active');
    });
    
    // Show requested page
    if (pages[pageId]) {
        pages[pageId].classList.add('active');
    } else {
        // Handle pages with hyphens in ID
        const pageElement = document.getElementById(pageId);
        if (pageElement) {
            pageElement.classList.add('active');
        }
    }
}

function updateGlobalProgress() {
    const totalLevels = Object.keys(gameData.levels).length;
    const completed = gameData.completedLevels.length;
    const progress = Math.round((completed / totalLevels) * 100);
    
    gameData.globalProgress = progress;
    globalProgress.style.width = `${progress}%`;
    
    if (progress === 0) {
        progressText.textContent = "Starting your detective journey...";
    } else if (progress < 30) {
        progressText.textContent = `Novice Detective - ${progress}% complete`;
    } else if (progress < 70) {
        progressText.textContent = `Experienced Investigator - ${progress}% complete`;
    } else if (progress < 100) {
        progressText.textContent = `Master Detective - ${progress}% complete`;
    } else {
        progressText.textContent = `Legendary Investigator - All cases solved!`;
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        currentGameState.currentModal = modalId;
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        currentGameState.currentModal = null;
    }
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.classList.remove('active'));
    currentGameState.currentModal = null;
}

// ============================================
// CLASSIC MODE FUNCTIONS
// ============================================

function startLevel(levelNumber) {
    const level = gameData.levels[levelNumber];
    if (!level) return;
    
    // Reset game state for this level
    currentGameState.level = levelNumber;
    currentGameState.cluesFound = [];
    currentGameState.selectedSuspect = null;
    currentGameState.answers = {};
    currentGameState.startTime = new Date();
    currentGameState.elapsedTime = 0;
    
    // Clear previous timer
    if (currentGameState.timerInterval) {
        clearInterval(currentGameState.timerInterval);
    }
    
    // Update UI
    sceneTitle.textContent = `Crime Scene - Level ${levelNumber}`;
    currentLevelSpan.textContent = levelNumber;
    caseTitle.textContent = level.title;
    caseDescription.textContent = level.description;
    totalClues.textContent = level.totalClues;
    clueCount.textContent = '0';
    
    // Start timer
    timer.textContent = '00:00';
    currentGameState.timerInterval = setInterval(() => {
        currentGameState.elapsedTime++;
        timer.textContent = formatTime(currentGameState.elapsedTime);
    }, 1000);
    
    // Generate crime scene
    generateCrimeScene(level);
    
    // Reset clue list
    clueList.innerHTML = '<p id="no-clues">No clues collected yet. Click on items in the crime scene.</p>';
    noClues = document.getElementById('no-clues');
    
    // Disable suspects button until all clues found
    toSuspectsBtn.disabled = true;
    
    // Show scene page
    showPage('scene-page');
}

function generateCrimeScene(level) {
    dynamicScene.innerHTML = '';
    
    const sceneGrid = document.createElement('div');
    sceneGrid.className = 'scene-grid';
    
    level.sceneItems.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'scene-item';
        itemElement.dataset.id = item.id;
        itemElement.dataset.index = index;
        
        itemElement.innerHTML = `
            <i class="fas ${item.icon}"></i>
            <span>${item.name}</span>
        `;
        
        itemElement.addEventListener('click', () => {
            if (!currentGameState.cluesFound.includes(item.id)) {
                currentGameState.cluesFound.push(item.id);
                clueCount.textContent = currentGameState.cluesFound.length;
                
                // Mark as found
                itemElement.classList.add('found');
                
                // Add to clue list
                addClueToList(item);
                
                // Show clue modal
                modalClueTitle.textContent = `Evidence Found: ${item.name}`;
                clueText.textContent = item.clue;
                hintText.textContent = item.hint;
                clueHint.classList.remove('hidden');
                showModal('clue-modal');
                
                // Check if all clues found
                if (currentGameState.cluesFound.length === level.totalClues) {
                    toSuspectsBtn.disabled = false;
                    
                    // Show special challenge if level has one
                    if (level.challenge && level.challenge.type === 'password' && currentGameState.level === 2) {
                        setTimeout(() => {
                            showPasswordChallenge(level.challenge);
                        }, 1000);
                    }
                }
            }
        });
        
        sceneGrid.appendChild(itemElement);
    });
    
    dynamicScene.appendChild(sceneGrid);
}

function addClueToList(item) {
    // Remove "no clues" message if present
    if (noClues) {
        noClues.remove();
    }
    
    const clueItem = document.createElement('div');
    clueItem.className = 'clue-item found';
    clueItem.innerHTML = `
        <div>
            <strong>${item.name}</strong><br>
            <small>${item.clue}</small>
        </div>
        <i class="fas fa-check-circle"></i>
    `;
    
    clueList.appendChild(clueItem);
}

function showPasswordChallenge(challenge) {
    document.getElementById('password-hint').textContent = challenge.hint;
    document.getElementById('password-input').value = '';
    document.getElementById('password-feedback').classList.add('hidden');
    
    showModal('password-modal');
}

function proceedToSuspects() {
    const level = gameData.levels[currentGameState.level];
    
    // Update UI
    suspectsTitle.textContent = `${level.title} - Suspect Interviews`;
    suspectsDescription.textContent = "Read each suspect's statement carefully. Look for contradictions with the evidence.";
    
    // Generate suspects
    generateSuspects(level);
    
    // Show suspects page
    showPage('suspects-page');
}

function generateSuspects(level) {
    dynamicSuspects.innerHTML = '';
    
    level.suspects.forEach((suspect, index) => {
        const suspectCard = document.createElement('div');
        suspectCard.className = 'suspect-card';
        suspectCard.dataset.id = suspect.id;
        
        suspectCard.innerHTML = `
            <div class="suspect-header">
                <i class="fas ${suspect.icon}"></i>
                <h3>${suspect.name} (${suspect.role})</h3>
            </div>
            <div class="statement">
                "${suspect.statement}"
            </div>
            <div class="suspect-info">
                <p><strong>Additional Information:</strong></p>
                <p>${suspect.info.replace(/\n/g, '<br>')}</p>
            </div>
        `;
        
        dynamicSuspects.appendChild(suspectCard);
    });
}

function proceedToLogic() {
    const level = gameData.levels[currentGameState.level];
    const logicLevel = document.getElementById('logic-level');
    if (logicLevel) logicLevel.textContent = currentGameState.level;
    
    logicDescription.textContent = "Answer these questions based on the clues you collected. Each correct answer adds points to your score.";
    
    // Generate questions
    generateLogicQuestions(level);
    
    // Show special challenge if applicable
    if (level.challenge) {
        extraChallenge.classList.remove('hidden');
        generateChallenge(level.challenge);
    } else {
        extraChallenge.classList.add('hidden');
    }
    
    showPage('logic-page');
}

function generateLogicQuestions(level) {
    dynamicQuestions.innerHTML = '';
    
    level.questions.forEach((question, index) => {
        const questionElement = document.createElement('div');
        questionElement.className = 'question';
        questionElement.dataset.id = question.id;
        
        let optionsHTML = '';
        ['A', 'B', 'C', 'D'].forEach((letter, optIndex) => {
            if (question.options[optIndex]) {
                optionsHTML += `
                    <label>
                        <input type="radio" name="question-${question.id}" value="${letter}">
                        ${letter}. ${question.options[optIndex]}
                    </label>
                `;
            }
        });
        
        questionElement.innerHTML = `
            <h3><i class="fas fa-question-circle"></i> Question ${index + 1}</h3>
            <p>${question.text}</p>
            <div class="options">
                ${optionsHTML}
            </div>
        `;
        
        // Add event listeners to radio buttons
        questionElement.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                currentGameState.answers[question.id] = e.target.value;
                
                // Visual feedback
                questionElement.querySelectorAll('label').forEach(label => {
                    label.classList.remove('selected');
                });
                e.target.closest('label').classList.add('selected');
            });
        });
        
        dynamicQuestions.appendChild(questionElement);
    });
}

function generateChallenge(challenge) {
    challengeContent.innerHTML = '';
    
    switch (challenge.type) {
        case 'password':
            // Already handled in password modal
            break;
        case 'chemical':
            challengeContent.innerHTML = `
                <p><strong>Chemical Analysis Challenge:</strong> ${challenge.question}</p>
                <div class="chemical-options" id="chemical-options">
                    ${challenge.options.map((opt, i) => 
                        `<button class="chemical-btn" data-answer="${opt}">${opt}</button>`
                    ).join('')}
                </div>
                <p id="chemical-result" class="hidden"></p>
            `;
            
            document.querySelectorAll('.chemical-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const selected = this.dataset.answer;
                    const result = document.getElementById('chemical-result');
                    result.classList.remove('hidden');
                    
                    if (selected === challenge.answer) {
                        result.textContent = "✓ Correct! This matches the poison found.";
                        result.style.color = "#27ae60";
                        currentGameState.answers['chemical'] = true;
                    } else {
                        result.textContent = "✗ Incorrect. Try analyzing the evidence again.";
                        result.style.color = "#e74c3c";
                        currentGameState.answers['chemical'] = false;
                    }
                });
            });
            break;
    }
}

function proceedToVerdict() {
    const level = gameData.levels[currentGameState.level];
    verdictDescription.textContent = "Based on the evidence and your analysis, who committed the crime?";
    
    // Generate verdict options
    generateVerdictOptions(level);
    
    // Reset selection
    currentGameState.selectedSuspect = null;
    submitVerdictBtn.disabled = true;
    
    showPage('verdict-page');
}

function generateVerdictOptions(level) {
    verdictSuspects.innerHTML = '';
    
    level.suspects.forEach((suspect, index) => {
        const suspectCard = document.createElement('div');
        suspectCard.className = 'suspect-card suspect-option';
        suspectCard.dataset.id = suspect.id;
        
        suspectCard.innerHTML = `
            <div class="suspect-header">
                <i class="fas ${suspect.icon}"></i>
                <h3>${suspect.name}</h3>
            </div>
            <p><strong>Role:</strong> ${suspect.role}</p>
            <p><strong>Statement:</strong> "${suspect.statement.substring(0, 100)}..."</p>
            <div class="select-indicator">
                <i class="fas fa-hand-pointer"></i> Click to select as culprit
            </div>
        `;
        
        suspectCard.addEventListener('click', () => {
            // Deselect all
            document.querySelectorAll('.suspect-option').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Select this one
            suspectCard.classList.add('selected');
            currentGameState.selectedSuspect = suspect.id;
            submitVerdictBtn.disabled = false;
        });
        
        verdictSuspects.appendChild(suspectCard);
    });
}

function submitVerdict() {
    const level = gameData.levels[currentGameState.level];
    const selectedSuspectId = currentGameState.selectedSuspect;
    const selectedSuspect = level.suspects.find(s => s.id === selectedSuspectId);
    const isCorrect = selectedSuspect ? selectedSuspect.isCriminal : false;
    
    // Calculate score
    let score = 0;
    let maxScore = 100;
    let breakdown = [];
    
    // Time bonus (max 20 points)
    const timeBonus = Math.max(0, 20 - Math.floor(currentGameState.elapsedTime / 30));
    score += timeBonus;
    breakdown.push(`Time bonus: +${timeBonus} points`);
    
    // Clues collected (max 30 points)
    const cluePoints = Math.round((currentGameState.cluesFound.length / level.totalClues) * 30);
    score += cluePoints;
    breakdown.push(`Clues collected: +${cluePoints} points`);
    
    // Questions answered (max 30 points)
    let questionPoints = 0;
    level.questions.forEach(q => {
        if (currentGameState.answers[q.id] === q.answer) {
            questionPoints += 10;
        }
    });
    score += questionPoints;
    breakdown.push(`Logic questions: +${questionPoints} points`);
    
    // Special challenge (20 points if applicable)
    if (level.challenge) {
        if (currentGameState.answers['chemical'] === true || currentGameState.answers['password'] === true) {
            score += 20;
            breakdown.push(`Special challenge: +20 points`);
        }
    }
    
    // Correct accusation (20 points if correct, 0 if wrong)
    if (isCorrect) {
        score += 20;
        breakdown.push(`Correct accusation: +20 points`);
    } else {
        breakdown.push(`Wrong accusation: +0 points`);
    }
    
    // Cap at 100
    score = Math.min(score, 100);
    
    // Display results
    resultTitle.textContent = isCorrect ? "✓ Case Solved!" : "✗ Wrong Accusation";
    resultTitle.className = isCorrect ? 'correct' : 'incorrect';
    
    if (isCorrect) {
        resultMessage.textContent = `Excellent work, Detective! You correctly identified ${selectedSuspect.name} as the criminal. ${selectedSuspect.role} will be brought to justice.`;
        
        // Mark level as completed if not already
        if (!gameData.completedLevels.includes(currentGameState.level)) {
            gameData.completedLevels.push(currentGameState.level);
            
            // Unlock next level
            const nextLevel = currentGameState.level + 1;
            if (gameData.levels[nextLevel]) {
                const levelStatus = levelStatuses[nextLevel];
                if (levelStatus) {
                    levelStatus.classList.remove('locked');
                    levelStatus.classList.add('unlocked');
                    levelStatus.innerHTML = '<i class="fas fa-lock-open"></i>';
                    
                    // Update button
                    const levelBtn = document.querySelector(`.level-select-btn[data-level="${nextLevel}"]`);
                    if (levelBtn) {
                        levelBtn.disabled = false;
                        levelBtn.innerHTML = '<i class="fas fa-play-circle"></i> Select Case';
                    }
                }
            }
        }
    } else {
        const actualCriminal = level.suspects.find(s => s.isCriminal);
        resultMessage.textContent = `Unfortunately, ${selectedSuspect ? selectedSuspect.name : 'your selection'} is not the criminal. The actual culprit was ${actualCriminal.name}. Review the evidence and try again.`;
    }
    
    // Score breakdown
    scoreDetails.innerHTML = '';
    breakdown.forEach(item => {
        const scoreItem = document.createElement('div');
        scoreItem.className = 'score-item';
        scoreItem.innerHTML = `<span>${item.split(':')[0]}:</span><span>${item.split(':')[1]}</span>`;
        scoreDetails.appendChild(scoreItem);
    });
    
    // Final score
    scoreDisplay.textContent = `${score}/100`;
    
    // Level complete message
    if (isCorrect) {
        levelCompleteMessage.textContent = `Level ${currentGameState.level} Complete!`;
        
        // Show next level button if available
        if (gameData.levels[currentGameState.level + 1]) {
            nextLevelBtn.classList.remove('hidden');
        } else {
            nextLevelBtn.classList.add('hidden');
        }
    } else {
        levelCompleteMessage.textContent = "Try again to improve your score!";
        nextLevelBtn.classList.add('hidden');
    }
    
    // Update global progress
    updateGlobalProgress();
    
    // Show result section
    resultSection.classList.remove('hidden');
}

// ============================================
// STORY MODE FUNCTIONS (UPDATED WITH FIX)
// ============================================

function startStoryLevel(storyLevelNumber) {
    const story = gameData.storyLevels[storyLevelNumber];
    if (!story) return;
    
    // Reset game state for this story
    currentGameState.storyLevel = storyLevelNumber;
    currentGameState.storyCluesFound = [];
    currentGameState.storyNotes = [];
    currentGameState.storySelectedSuspect = null;
    currentGameState.storyAnswers = {};
    currentGameState.storyStartTime = new Date();
    currentGameState.storyElapsedTime = 0;
    
    // Clear previous timer
    if (currentGameState.storyTimerInterval) {
        clearInterval(currentGameState.storyTimerInterval);
    }
    
    // Update UI
    storyTitle.textContent = story.title;
    storyChapter.textContent = story.chapter;
    storyTotalClues.textContent = story.clues.length;
    storyCluesFound.textContent = '0';
    
    // Start timer
    storyTimer.textContent = '00:00';
    currentGameState.storyTimerInterval = setInterval(() => {
        currentGameState.storyElapsedTime++;
        storyTimer.textContent = formatTime(currentGameState.storyElapsedTime);
    }, 1000);
    
    // Generate story text with clickable clues
    generateStoryText(story);
    
    // Reset notes
    storyNotesList.innerHTML = '<p class="empty-notes">No clues found yet. Click on suspicious parts of the story to collect clues.</p>';
    
    // Update hint
    storyCurrentHint.textContent = "Look for inconsistencies, specific times, unusual behavior, or detailed descriptions";
    
    // Disable suspects button until some clues found
    toStorySuspectsBtn.disabled = true;
    
    // Show story reading page
    showPage('story-reading-page');
}

function generateStoryText(story) {
    storyTextContent.innerHTML = story.text;
    
    // Add click handlers to clue highlights
    const highlights = storyTextContent.querySelectorAll('.clue-highlight');
    highlights.forEach(highlight => {
        highlight.addEventListener('click', function() {
            const clueId = parseInt(this.dataset.clueId);
            const clue = story.clues.find(c => c.id === clueId);
            
            if (clue && !currentGameState.storyCluesFound.includes(clueId)) {
                currentGameState.storyCluesFound.push(clueId);
                storyCluesFound.textContent = currentGameState.storyCluesFound.length;
                
                // Mark as found
                this.classList.add('found');
                
                // Add to notes
                addStoryNote(clue);
                
                // Show clue modal
                storyClueText.textContent = clue.text;
                clueContextText.textContent = clue.context;
                showModal('story-clue-modal');
                
                // Enable suspects button if enough clues found
                if (currentGameState.storyCluesFound.length >= 5) {
                    toStorySuspectsBtn.disabled = false;
                }
            }
        });
    });
}

function addStoryNote(clue) {
    const emptyNotes = storyNotesList.querySelector('.empty-notes');
    if (emptyNotes) {
        emptyNotes.remove();
    }
    
    const noteItem = document.createElement('div');
    noteItem.className = 'story-note-item';
    noteItem.innerHTML = `
        <div class="note-content">${clue.text}</div>
        <div class="note-context">${clue.context}</div>
    `;
    
    storyNotesList.appendChild(noteItem);
}

function proceedToStorySuspects() {
    const story = gameData.storyLevels[currentGameState.storyLevel];
    
    // Generate story suspects
    generateStorySuspects(story);
    
    showPage('story-suspects-page');
}

function generateStorySuspects(story) {
    storySuspectsContent.innerHTML = '';
    
    story.suspects.forEach(suspect => {
        const suspectCard = document.createElement('div');
        suspectCard.className = 'story-suspect-card';
        suspectCard.dataset.id = suspect.id;
        
        suspectCard.innerHTML = `
            <div class="story-suspect-header">
                <i class="fas ${suspect.icon}"></i>
                <h3>${suspect.name} (${suspect.role})</h3>
            </div>
            <div class="statement">
                "${suspect.statement}"
            </div>
            <div class="suspect-info">
                <p><strong>Investigation Notes:</strong></p>
                <p>${suspect.info.replace(/\n/g, '<br>')}</p>
            </div>
        `;
        
        storySuspectsContent.appendChild(suspectCard);
    });
}

function proceedToStoryLogic() {
    const story = gameData.storyLevels[currentGameState.storyLevel];
    
    // Generate story questions
    generateStoryQuestions(story);
    
    showPage('story-logic-page');
}

function generateStoryQuestions(story) {
    storyQuestionsContent.innerHTML = '';
    
    story.questions.forEach((question, index) => {
        const questionElement = document.createElement('div');
        questionElement.className = 'question';
        questionElement.dataset.id = question.id;
        
        let optionsHTML = '';
        ['A', 'B', 'C', 'D'].forEach((letter, optIndex) => {
            if (question.options[optIndex]) {
                optionsHTML += `
                    <label>
                        <input type="radio" name="story-question-${question.id}" value="${letter}">
                        ${letter}. ${question.options[optIndex]}
                    </label>
                `;
            }
        });
        
        questionElement.innerHTML = `
            <h3><i class="fas fa-question-circle"></i> Question ${index + 1}</h3>
            <p>${question.text}</p>
            <div class="options">
                ${optionsHTML}
            </div>
        `;
        
        // Add event listeners
        questionElement.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                currentGameState.storyAnswers[question.id] = e.target.value;
                
                // Visual feedback
                questionElement.querySelectorAll('label').forEach(label => {
                    label.classList.remove('selected');
                });
                e.target.closest('label').classList.add('selected');
            });
        });
        
        storyQuestionsContent.appendChild(questionElement);
    });
}

function proceedToStoryVerdict() {
    const story = gameData.storyLevels[currentGameState.storyLevel];
    
    // Generate story verdict options
    generateStoryVerdictOptions(story);
    
    // Reset selection
    currentGameState.storySelectedSuspect = null;
    submitStoryVerdictBtn.disabled = true;
    
    showPage('story-verdict-page');
}

function generateStoryVerdictOptions(story) {
    storyVerdictContent.innerHTML = '';
    
    story.suspects.forEach(suspect => {
        const suspectCard = document.createElement('div');
        suspectCard.className = 'suspect-card suspect-option';
        suspectCard.dataset.id = suspect.id;
        
        suspectCard.innerHTML = `
            <div class="suspect-header">
                <i class="fas ${suspect.icon}"></i>
                <h3>${suspect.name}</h3>
            </div>
            <p><strong>Role:</strong> ${suspect.role}</p>
            <p><strong>Statement:</strong> "${suspect.statement.substring(0, 100)}..."</p>
            <div class="select-indicator">
                <i class="fas fa-hand-pointer"></i> Click to select as culprit
            </div>
        `;
        
        suspectCard.addEventListener('click', () => {
            // Deselect all
            document.querySelectorAll('.suspect-option').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Select this one
            suspectCard.classList.add('selected');
            currentGameState.storySelectedSuspect = suspect.id;
            submitStoryVerdictBtn.disabled = false;
        });
        
        storyVerdictContent.appendChild(suspectCard);
    });
}

function submitStoryVerdict() {
    const story = gameData.storyLevels[currentGameState.storyLevel];
    const selectedSuspectId = currentGameState.storySelectedSuspect;
    const isCorrect = selectedSuspectId === story.correctSuspect;
    
    // Calculate score
    let score = 0;
    let maxScore = 100;
    let breakdown = [];
    
    // Time bonus (max 20 points)
    const timeBonus = Math.max(0, 20 - Math.floor(currentGameState.storyElapsedTime / 60));
    score += timeBonus;
    breakdown.push(`Time bonus: +${timeBonus} points`);
    
    // Clues found (max 40 points)
    const cluePoints = Math.round((currentGameState.storyCluesFound.length / story.clues.length) * 40);
    score += cluePoints;
    breakdown.push(`Clues discovered: +${cluePoints} points`);
    
    // Questions answered (max 40 points)
    let questionPoints = 0;
    story.questions.forEach(q => {
        if (currentGameState.storyAnswers[q.id] === q.answer) {
            questionPoints += Math.floor(40 / story.questions.length);
        }
    });
    score += questionPoints;
    breakdown.push(`Story analysis: +${questionPoints} points`);
    
    // Correct accusation bonus
    if (isCorrect) {
        score = Math.min(score + 20, 100);
        breakdown.push(`Correct conclusion: +20 points`);
    }
    
    // Display results
    storyResultTitle.textContent = isCorrect ? "✓ Mystery Solved!" : "✗ Incorrect Conclusion";
    storyResultTitle.className = isCorrect ? 'correct' : 'incorrect';
    
    if (isCorrect) {
        const correctSuspect = story.suspects.find(s => s.id === story.correctSuspect);
        storyResultMessage.textContent = `Brilliant deduction! You correctly identified ${correctSuspect.name} as the culprit. Your attention to detail in the story paid off.`;
        
        // Mark story as completed if not already
        if (!gameData.completedStoryLevels.includes(currentGameState.storyLevel)) {
            gameData.completedStoryLevels.push(currentGameState.storyLevel);
            
            // UNLOCK NEXT STORY LEVEL - FIXED CODE
            const nextStoryLevel = currentGameState.storyLevel + 1;
            
            // Update UI for next story level
            if (nextStoryLevel === 2) {
                // Update status for story level 2
                const status2 = document.getElementById('story-level-2-status');
                if (status2) {
                    status2.classList.remove('locked');
                    status2.classList.add('unlocked');
                    status2.innerHTML = '<i class="fas fa-book"></i>';
                }
                
                // Update button for story level 2
                const btn2 = document.querySelector('.story-start-btn[data-story-level="2"]');
                if (btn2) {
                    btn2.disabled = false;
                    btn2.innerHTML = '<i class="fas fa-play"></i> Begin Story';
                }
            } else if (nextStoryLevel === 3) {
                // Update status for story level 3
                const status3 = document.getElementById('story-level-3-status');
                if (status3) {
                    status3.classList.remove('locked');
                    status3.classList.add('unlocked');
                    status3.innerHTML = '<i class="fas fa-book"></i>';
                }
                
                // Update button for story level 3
                const btn3 = document.querySelector('.story-start-btn[data-story-level="3"]');
                if (btn3) {
                    btn3.disabled = false;
                    btn3.innerHTML = '<i class="fas fa-play"></i> Begin Story';
                }
            }
        }
    } else {
        const correctSuspect = story.suspects.find(s => s.id === story.correctSuspect);
        storyResultMessage.textContent = `Your conclusion doesn't match the evidence. The actual culprit was ${correctSuspect.name}. Re-read the story carefully for hidden clues.`;
    }
    
    // Score breakdown
    storyScoreDetails.innerHTML = '';
    breakdown.forEach(item => {
        const scoreItem = document.createElement('div');
        scoreItem.className = 'score-item';
        scoreItem.innerHTML = `<span>${item.split(':')[0]}:</span><span>${item.split(':')[1]}</span>`;
        storyScoreDetails.appendChild(scoreItem);
    });
    
    // Final score
    storyScoreDisplay.textContent = `${score}/100`;
    
    // Story complete message
    if (isCorrect) {
        storyCompleteMessage.textContent = `Story ${currentGameState.storyLevel} Complete!`;
        
        // Show next story button if available
        if (gameData.storyLevels[currentGameState.storyLevel + 1]) {
            nextStoryBtn.classList.remove('hidden');
        } else {
            nextStoryBtn.classList.add('hidden');
        }
    } else {
        storyCompleteMessage.textContent = "Re-read the story to find all the clues!";
        nextStoryBtn.classList.add('hidden');
    }
    
    // Show result section
    storyResultSection.classList.remove('hidden');
}

// ============================================
// CASE CREATOR FUNCTIONS (UPDATED)
// ============================================

const caseCreator = {
    addClueField: function() {
        const container = document.getElementById('clues-container');
        const clueCount = container.children.length + 1;
        
        const clueDiv = document.createElement('div');
        clueDiv.className = 'clue-item-form';
        clueDiv.innerHTML = `
            <div class="clue-header">
                <h4>Clue ${clueCount}</h4>
                <button class="remove-clue-btn" onclick="caseCreator.removeClueField(this)"><i class="fas fa-times"></i></button>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Clue Name:</label>
                    <input type="text" class="clue-name" placeholder="e.g., Bloody Knife">
                </div>
                <div class="form-group">
                    <label>Icon (Font Awesome class):</label>
                    <input type="text" class="clue-icon" placeholder="fa-knife" value="fa-search">
                </div>
            </div>
            <div class="form-group">
                <label>Clue Description:</label>
                <textarea class="clue-text" placeholder="Describe what the detective finds when examining this clue..."></textarea>
            </div>
            <div class="form-group">
                <label>Investigation Hint (optional):</label>
                <textarea class="clue-hint" placeholder="A hint to help the detective understand the clue's significance..."></textarea>
            </div>
        `;
        
        container.appendChild(clueDiv);
    },
    
    removeClueField: function(button) {
        if (document.querySelectorAll('.clue-item-form').length > 1) {
            button.closest('.clue-item-form').remove();
            // Renumber remaining clues
            this.renumberClues();
        }
    },
    
    renumberClues: function() {
        const clues = document.querySelectorAll('.clue-item-form');
        clues.forEach((clue, index) => {
            clue.querySelector('h4').textContent = `Clue ${index + 1}`;
        });
    },
    
    addQuestionField: function() {
        const container = document.getElementById('questions-container');
        const questionCount = container.children.length + 1;
        const letters = ['A', 'B', 'C', 'D'];
        
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-form';
        questionDiv.innerHTML = `
            <div class="question-header">
                <h4>Question ${questionCount}</h4>
                <button class="remove-question-btn" onclick="caseCreator.removeQuestionField(this)"><i class="fas fa-times"></i></button>
            </div>
            <div class="form-group">
                <label>Question Text:</label>
                <textarea class="question-text" placeholder="Enter the question..."></textarea>
            </div>
            <div class="form-group">
                <label>Options:</label>
                <div class="option-group">
                    ${letters.map(letter => `
                        <div class="option-item">
                            <span class="option-letter">${letter}</span>
                            <input type="text" class="option" placeholder="Option ${letter}">
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="form-group">
                <label>Correct Answer:</label>
                <select class="correct-answer">
                    ${letters.map(letter => `
                        <option value="${letter}">${letter}</option>
                    `).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Explanation (shown after answering):</label>
                <textarea class="explanation" placeholder="Explain why this is the correct answer..."></textarea>
            </div>
        `;
        
        container.appendChild(questionDiv);
    },
    
    removeQuestionField: function(button) {
        if (document.querySelectorAll('.question-form').length > 1) {
            button.closest('.question-form').remove();
            this.renumberQuestions();
        }
    },
    
    renumberQuestions: function() {
        const questions = document.querySelectorAll('.question-form');
        questions.forEach((question, index) => {
            question.querySelector('h4').textContent = `Question ${index + 1}`;
        });
    },
    
    previewCase: function() {
        // Collect case data
        const caseData = this.collectCaseData();
        
        // Validate
        if (!this.validateCase(caseData)) {
            return;
        }
        
        // Generate preview HTML
        let previewHTML = `
            <div class="preview-case">
                <h3>${caseData.title}</h3>
                <div class="preview-meta">
                    <span class="preview-difficulty">${caseData.difficulty.toUpperCase()}</span>
                    <span class="preview-clues">${caseData.clues.length} Clues</span>
                    <span class="preview-questions">${caseData.questions.length} Questions</span>
                </div>
                <div class="preview-description">
                    <h4>Description</h4>
                    <p>${caseData.description}</p>
                </div>
                
                <div class="preview-clues-list">
                    <h4>Clues (${caseData.clues.length})</h4>
                    <div class="clues-grid">
                        ${caseData.clues.map(clue => `
                            <div class="preview-clue-item">
                                <i class="fas ${clue.icon}"></i>
                                <div>
                                    <strong>${clue.name}</strong>
                                    <p>${clue.text}</p>
                                    ${clue.hint ? `<small><i class="fas fa-lightbulb"></i> Hint: ${clue.hint}</small>` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="preview-suspects">
                    <h4>Suspects</h4>
                    <div class="suspects-grid">
                        ${caseData.suspects.map((suspect, index) => `
                            <div class="preview-suspect-card ${suspect.isCriminal ? 'criminal' : ''}">
                                <div class="suspect-header">
                                    <i class="fas ${suspect.icon}"></i>
                                    <div>
                                        <h5>${suspect.name}</h5>
                                        <span class="suspect-role">${suspect.role}</span>
                                    </div>
                                    ${suspect.isCriminal ? '<span class="criminal-tag">Criminal</span>' : ''}
                                </div>
                                <div class="suspect-statement">
                                    <p>"${suspect.statement.substring(0, 100)}..."</p>
                                </div>
                                <div class="suspect-info">
                                    <p><small>${suspect.info}</small></p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="preview-questions-list">
                    <h4>Logic Questions</h4>
                    ${caseData.questions.map((q, index) => `
                        <div class="preview-question">
                            <h5>Question ${index + 1}: ${q.text}</h5>
                            <div class="preview-options">
                                ${q.options.map((opt, optIndex) => `
                                    <div class="preview-option ${String.fromCharCode(65 + optIndex) === q.answer ? 'correct' : ''}">
                                        <span class="option-letter">${String.fromCharCode(65 + optIndex)}</span>
                                        <span>${opt}</span>
                                    </div>
                                `).join('')}
                            </div>
                            ${q.explanation ? `<p class="explanation"><small>Explanation: ${q.explanation}</small></p>` : ''}
                        </div>
                    `).join('')}
                </div>
                
                ${caseData.challenge.type !== 'none' ? `
                    <div class="preview-challenge">
                        <h4>Special Challenge: ${caseData.challenge.type}</h4>
                        <p><strong>Question:</strong> ${caseData.challenge.question || 'Complete the challenge'}</p>
                        ${caseData.challenge.hint ? `<p><strong>Hint:</strong> ${caseData.challenge.hint}</p>` : ''}
                        <p><strong>Answer:</strong> ${caseData.challenge.answer || 'Not specified'}</p>
                    </div>
                ` : ''}
            </div>
        `;
        
        previewContent.innerHTML = previewHTML;
        showModal('preview-modal');
    },
    
    collectCaseData: function() {
        // Basic info
        const title = document.getElementById('case-title-input').value.trim();
        const description = document.getElementById('case-description-input').value.trim();
        const difficulty = document.getElementById('case-difficulty').value;
        
        // Clues
        const clues = [];
        document.querySelectorAll('.clue-item-form').forEach(clueForm => {
            const name = clueForm.querySelector('.clue-name').value.trim();
            const icon = clueForm.querySelector('.clue-icon').value.trim() || 'fa-search';
            const text = clueForm.querySelector('.clue-text').value.trim();
            const hint = clueForm.querySelector('.clue-hint').value.trim();
            
            if (name && text) {
                clues.push({ name, icon, text, hint });
            }
        });
        
        // Suspects
        const suspects = [];
        document.querySelectorAll('.suspect-form-card').forEach((suspectForm, index) => {
            const name = suspectForm.querySelector('.suspect-name').value.trim();
            const role = suspectForm.querySelector('.suspect-role').value.trim() || `Suspect ${index + 1}`;
            const icon = suspectForm.querySelector('.suspect-icon').value.trim() || 'fa-user';
            const statement = suspectForm.querySelector('.suspect-statement').value.trim();
            const info = suspectForm.querySelector('.suspect-info').value.trim();
            const isCriminal = suspectForm.querySelector('input[name="criminal"]:checked')?.value == index;
            
            if (name && statement) {
                suspects.push({
                    name,
                    role,
                    icon,
                    statement,
                    info,
                    isCriminal
                });
            }
        });
        
        // Questions
        const questions = [];
        document.querySelectorAll('.question-form').forEach(qForm => {
            const text = qForm.querySelector('.question-text').value.trim();
            const options = Array.from(qForm.querySelectorAll('.option')).map(input => input.value.trim()).filter(opt => opt);
            const answer = qForm.querySelector('.correct-answer').value;
            const explanation = qForm.querySelector('.explanation')?.value.trim() || '';
            
            if (text && options.length >= 2) {
                questions.push({ text, options, answer, explanation });
            }
        });
        
        // Challenge
        const challengeType = document.getElementById('challenge-type').value;
        let challenge = { type: 'none' };
        
        if (challengeType !== 'none') {
            const challengeDetail = document.getElementById(`${challengeType}-challenge-details`);
            if (challengeDetail) {
                challenge.type = challengeType;
                
                switch (challengeType) {
                    case 'password':
                        challenge.hint = document.getElementById('password-hint-input')?.value.trim() || '';
                        challenge.answer = document.getElementById('password-answer-input')?.value.trim() || '';
                        challenge.question = "Decrypt the file using the password hint from the evidence";
                        break;
                    case 'chemical':
                        challenge.question = document.getElementById('chemical-question-input')?.value.trim() || "Identify the chemical compound";
                        challenge.answer = document.getElementById('chemical-answer-input')?.value.trim() || '';
                        const chemOptions = Array.from(document.querySelectorAll('.chemical-option')).map(input => input.value.trim()).filter(opt => opt);
                        if (chemOptions.length > 0) {
                            challenge.options = chemOptions;
                        }
                        break;
                    case 'cipher':
                        challenge.question = document.getElementById('cipher-question-input')?.value.trim() || "Decode the encrypted message";
                        challenge.message = document.getElementById('cipher-message-input')?.value.trim() || '';
                        challenge.shift = parseInt(document.getElementById('cipher-shift-input')?.value) || 3;
                        challenge.answer = document.getElementById('cipher-answer-input')?.value.trim() || '';
                        break;
                    case 'timeline':
                        challenge.question = document.getElementById('timeline-question-input')?.value.trim() || "What time discrepancy did you find?";
                        challenge.answer = parseInt(document.getElementById('timeline-answer-input')?.value) || 0;
                        challenge.data = document.getElementById('timeline-data-input')?.value.trim() || '';
                        break;
                }
            }
        }
        
        return {
            title,
            description,
            difficulty,
            clues,
            suspects,
            questions,
            challenge,
            totalClues: clues.length
        };
    },
    
    validateCase: function(caseData) {
        if (!caseData.title || caseData.title.length < 3) {
            alert('Please enter a case title (at least 3 characters)');
            return false;
        }
        
        if (!caseData.description || caseData.description.length < 10) {
            alert('Please enter a case description (at least 10 characters)');
            return false;
        }
        
        if (caseData.clues.length < 3) {
            alert('Please add at least 3 clues');
            return false;
        }
        
        if (caseData.clues.length > 10) {
            alert('Maximum 10 clues allowed');
            return false;
        }
        
        if (caseData.suspects.length !== 3) {
            alert('Please provide exactly 3 suspects');
            return false;
        }
        
        const criminalCount = caseData.suspects.filter(s => s.isCriminal).length;
        if (criminalCount !== 1) {
            alert('Exactly one suspect must be marked as the criminal');
            return false;
        }
        
        if (caseData.questions.length < 2) {
            alert('Please add at least 2 questions');
            return false;
        }
        
        if (caseData.questions.length > 5) {
            alert('Maximum 5 questions allowed');
            return false;
        }
        
        // Validate each question has at least 2 options
        for (const q of caseData.questions) {
            if (q.options.length < 2) {
                alert(`Question "${q.text.substring(0, 50)}..." needs at least 2 options`);
                return false;
            }
        }
        
        return true;
    },
    
    saveCase: function() {
        const caseData = this.collectCaseData();
        
        if (!this.validateCase(caseData)) {
            return;
        }
        
        // Add to user cases
        caseData.id = Date.now(); // Simple ID
        caseData.creator = "You";
        caseData.createdAt = new Date().toISOString();
        gameData.userCases.push(caseData);
        
        // Save to localStorage
        try {
            localStorage.setItem('vcsd_user_cases', JSON.stringify(gameData.userCases));
            alert('✅ Case saved successfully! You can now play it from the Case Library.');
            
            // Go to library
            showPage('library-page');
            displayUserCases();
        } catch (e) {
            alert('❌ Error saving case. Your browser might not support localStorage.');
        }
    }
};

// ============================================
// EVENT LISTENERS - CLASSIC MODE
// ============================================

// Home page
startBtn.addEventListener('click', () => {
    showPage('level-page');
    updateLevelSelection();
});

storyModeBtn.addEventListener('click', () => {
    showPage('story-mode-page');
    updateStoryLevelSelection();
});

tutorialBtn.addEventListener('click', () => {
    alert("Tutorial would play here. For now, start with Level 1 to learn the basics.");
});

caseLibraryBtn.addEventListener('click', () => {
    showPage('library-page');
    displayUserCases();
});

caseCreatorBtn.addEventListener('click', () => {
    showPage('creator-page');
});

// Level selection
backToHome2.addEventListener('click', () => showPage('home-page'));

levelSelectBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const level = parseInt(this.dataset.level);
        startLevel(level);
    });
});

// Scene page
backToLevels.addEventListener('click', () => showPage('level-page'));
toSuspectsBtn.addEventListener('click', proceedToSuspects);

// Suspects page
backToScene.addEventListener('click', () => showPage('scene-page'));
toLogicBtn.addEventListener('click', proceedToLogic);

// Logic page
backToSuspects.addEventListener('click', () => showPage('suspects-page'));
toVerdictBtn.addEventListener('click', proceedToVerdict);

// Verdict page
backToLogic.addEventListener('click', () => showPage('logic-page'));
submitVerdictBtn.addEventListener('click', submitVerdict);
nextLevelBtn.addEventListener('click', () => {
    const nextLevel = currentGameState.level + 1;
    startLevel(nextLevel);
});
restartLevelBtn.addEventListener('click', () => {
    startLevel(currentGameState.level);
});
backToLevels2.addEventListener('click', () => showPage('level-page'));

// ============================================
// EVENT LISTENERS - STORY MODE
// ============================================

// Story mode selection
backToHomeFromStory.addEventListener('click', () => showPage('home-page'));

storyStartBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        if (!this.disabled) {
            const storyLevel = parseInt(this.dataset.storyLevel);
            startStoryLevel(storyLevel);
        }
    });
});

// Story reading page
backToStoryMode.addEventListener('click', () => showPage('story-mode-page'));
continueStoryBtn.addEventListener('click', () => {
    // In a full implementation, this would load the next chapter
    alert("This would continue to the next chapter in a full implementation.");
});
toStorySuspectsBtn.addEventListener('click', proceedToStorySuspects);

addCustomNote.addEventListener('click', () => {
    customNoteText.value = '';
    showModal('custom-note-modal');
});

clearNotes.addEventListener('click', () => {
    if (confirm("Clear all your investigation notes?")) {
        storyNotesList.innerHTML = '<p class="empty-notes">No clues found yet. Click on suspicious parts of the story to collect clues.</p>';
        // Don't clear storyCluesFound as those are from the actual story
    }
});

// Story suspects page
backToStoryReading.addEventListener('click', () => showPage('story-reading-page'));
toStoryLogicBtn.addEventListener('click', proceedToStoryLogic);

// Story logic page
backToStorySuspects.addEventListener('click', () => showPage('story-suspects-page'));
toStoryVerdictBtn.addEventListener('click', proceedToStoryVerdict);

// Story verdict page
backToStoryLogic.addEventListener('click', () => showPage('story-logic-page'));
submitStoryVerdictBtn.addEventListener('click', submitStoryVerdict);
nextStoryBtn.addEventListener('click', () => {
    const nextStory = currentGameState.storyLevel + 1;
    startStoryLevel(nextStory);
});
restartStoryBtn.addEventListener('click', () => {
    startStoryLevel(currentGameState.storyLevel);
});
backToStorySelect.addEventListener('click', () => showPage('story-mode-page'));

// ============================================
// EVENT LISTENERS - CASE CREATOR
// ============================================

backToHomeCreator.addEventListener('click', () => showPage('home-page'));

addClueBtn.addEventListener('click', () => {
    caseCreator.addClueField();
});

addQuestionBtn.addEventListener('click', () => {
    caseCreator.addQuestionField();
});

previewCaseBtn.addEventListener('click', () => {
    caseCreator.previewCase();
});

saveCaseBtn.addEventListener('click', () => {
    caseCreator.saveCase();
});

// Challenge type change
challengeType.addEventListener('change', function() {
    const selectedType = this.value;
    
    // Hide all challenge detail sections
    document.querySelectorAll('.challenge-detail').forEach(detail => {
        detail.classList.add('hidden');
    });
    
    if (selectedType !== 'none') {
        challengeDetails.classList.remove('hidden');
        const detailSection = document.getElementById(`${selectedType}-challenge-details`);
        if (detailSection) {
            detailSection.classList.remove('hidden');
        }
    } else {
        challengeDetails.classList.add('hidden');
    }
});

// ============================================
// EVENT LISTENERS - LIBRARY
// ============================================

backToHomeLibrary.addEventListener('click', () => showPage('home-page'));

createNewCaseBtn.addEventListener('click', () => {
    showPage('creator-page');
});

loadSampleCasesBtn.addEventListener('click', () => {
    // Load sample cases (simulated)
    gameData.sampleCases = [
        {
            id: 1001,
            title: "The Missing Manuscript",
            creator: "MysteryWriter42",
            difficulty: "Intermediate",
            description: "A rare Shakespeare manuscript disappears from a university library.",
            clues: 6,
            questions: 3
        },
        {
            id: 1002,
            title: "Diamond Heist on the Express",
            creator: "TrainDetective",
            difficulty: "Advanced",
            description: "A priceless diamond is stolen on a moving luxury train.",
            clues: 8,
            questions: 4
        },
        {
            id: 1003,
            title: "The Cyber Blackmail",
            creator: "CodeSleuth",
            difficulty: "Expert",
            description: "A CEO is being blackmailed with stolen corporate secrets.",
            clues: 10,
            questions: 5
        }
    ];
    
    displaySampleCases();
});

// ============================================
// EVENT LISTENERS - MODALS
// ============================================

// Close buttons
closeModal.addEventListener('click', () => hideModal('clue-modal'));
closePasswordModal.addEventListener('click', () => hideModal('password-modal'));
closeLabModal.addEventListener('click', () => hideModal('lab-modal'));
closeSecurityModal.addEventListener('click', () => hideModal('security-modal'));
closePuzzleModal.addEventListener('click', () => hideModal('puzzle-modal'));
closePreviewModal.addEventListener('click', () => hideModal('preview-modal'));
closePreviewBtn.addEventListener('click', () => hideModal('preview-modal'));
closeCustomNoteModal.addEventListener('click', () => hideModal('custom-note-modal'));
cancelCustomNote.addEventListener('click', () => hideModal('custom-note-modal'));
closeStoryClueModal.addEventListener('click', () => hideModal('story-clue-modal'));

// Password challenge
document.getElementById('submit-password').addEventListener('click', function() {
    const input = document.getElementById('password-input').value;
    const level = gameData.levels[currentGameState.level];
    const feedback = document.getElementById('password-feedback');
    
    if (level.challenge && input === level.challenge.answer) {
        feedback.textContent = "✓ File decrypted successfully! Valuable information recovered.";
        feedback.style.color = "#27ae60";
        feedback.classList.remove('hidden');
        currentGameState.answers['password'] = true;
        
        setTimeout(() => {
            hideModal('password-modal');
        }, 1500);
    } else {
        feedback.textContent = "✗ Incorrect password. Try again.";
        feedback.style.color = "#e74c3c";
        feedback.classList.remove('hidden');
    }
});

// Custom note
saveCustomNote.addEventListener('click', function() {
    const noteText = customNoteText.value.trim();
    
    if (noteText) {
        const emptyNotes = storyNotesList.querySelector('.empty-notes');
        if (emptyNotes) {
            emptyNotes.remove();
        }
        
        const noteItem = document.createElement('div');
        noteItem.className = 'story-note-item custom-note';
        noteItem.innerHTML = `
            <div class="note-content">${noteText}</div>
            <div class="note-context">Your observation</div>
        `;
        
        storyNotesList.appendChild(noteItem);
        currentGameState.storyNotes.push(noteText);
        
        hideModal('custom-note-modal');
    }
});

// Play preview case
playPreviewCaseBtn.addEventListener('click', function() {
    // This would load and play the previewed case
    const caseData = caseCreator.collectCaseData();
    if (caseCreator.validateCase(caseData)) {
        alert("Now playing your created case!");
        hideModal('preview-modal');
        // Here you would integrate the case into the game
        // For now, just show a message
    }
});

// ============================================
// HELPER FUNCTIONS
// ============================================

function updateLevelSelection() {
    // Update level unlock status based on completed levels
    levelCards.forEach(card => {
        const level = parseInt(card.dataset.level);
        const isUnlocked = gameData.completedLevels.includes(level - 1) || level === 1;
        
        if (!isUnlocked && level > 1) {
            card.classList.add('locked');
            card.classList.remove('unlocked');
            
            const status = card.querySelector('.status');
            if (status) {
                status.classList.remove('unlocked');
                status.classList.add('locked');
                status.innerHTML = '<i class="fas fa-lock"></i>';
            }
            
            const btn = card.querySelector('.level-select-btn');
            if (btn) {
                btn.disabled = true;
                btn.innerHTML = '<i class="fas fa-lock"></i> Complete Previous Level First';
            }
        }
    });
}

function updateStoryLevelSelection() {
    document.querySelectorAll('.story-level-card').forEach(card => {
        const storyLevel = parseInt(card.dataset.storyLevel);
        
        // Story 1 is always unlocked, others unlock if previous is completed
        const isUnlocked = storyLevel === 1 || 
                          gameData.completedStoryLevels.includes(storyLevel - 1);
        
        if (isUnlocked) {
            // Ensure it shows as unlocked
            const status = card.querySelector('.story-status');
            if (status) {
                status.classList.remove('locked');
                status.classList.add('unlocked');
                status.innerHTML = '<i class="fas fa-book"></i>';
            }
            
            const btn = card.querySelector('.story-start-btn');
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-play"></i> Begin Story';
            }
        } else {
            // Ensure it shows as locked
            const status = card.querySelector('.story-status');
            if (status) {
                status.classList.remove('unlocked');
                status.classList.add('locked');
                status.innerHTML = '<i class="fas fa-lock"></i>';
            }
            
            const btn = card.querySelector('.story-start-btn');
            if (btn) {
                btn.disabled = true;
                btn.innerHTML = '<i class="fas fa-lock"></i> Complete Previous Story First';
            }
        }
    });
}

function displayUserCases() {
    userCasesContainer.innerHTML = '';
    
    if (gameData.userCases.length === 0) {
        noCasesMessage.classList.remove('hidden');
        return;
    }
    
    noCasesMessage.classList.add('hidden');
    
    gameData.userCases.forEach(caseItem => {
        const caseCard = document.createElement('div');
        caseCard.className = 'level-card';
        caseCard.innerHTML = `
            <div class="level-header">
                <span class="level-number">U</span>
                <h3>${caseItem.title}</h3>
                <span class="status unlocked"><i class="fas fa-user"></i></span>
            </div>
            <p><strong>Difficulty:</strong> ${caseItem.difficulty}</p>
            <p><strong>Creator:</strong> ${caseItem.creator}</p>
            <p><strong>Clues:</strong> ${caseItem.clues?.length || 0}</p>
            <p>${caseItem.description.substring(0, 100)}...</p>
            <button class="level-select-btn play-user-case" data-case-id="${caseItem.id}">
                <i class="fas fa-play-circle"></i> Play Case
            </button>
        `;
        
        userCasesContainer.appendChild(caseCard);
    });
    
    // Add event listeners to play buttons
    document.querySelectorAll('.play-user-case').forEach(btn => {
        btn.addEventListener('click', function() {
            const caseId = parseInt(this.dataset.caseId);
            alert(`Would play user case "${this.closest('.level-card').querySelector('h3').textContent}" in a full implementation.`);
        });
    });
}

function displaySampleCases() {
    sampleCasesContainer.innerHTML = '';
    
    gameData.sampleCases.forEach(caseItem => {
        const caseCard = document.createElement('div');
        caseCard.className = 'level-card';
        caseCard.innerHTML = `
            <div class="level-header">
                <span class="level-number">S</span>
                <h3>${caseItem.title}</h3>
                <span class="status unlocked"><i class="fas fa-users"></i></span>
            </div>
            <p><strong>Difficulty:</strong> ${caseItem.difficulty}</p>
            <p><strong>Creator:</strong> ${caseItem.creator}</p>
            <p><strong>Clues:</strong> ${caseItem.clues || 0}</p>
            <p><strong>Questions:</strong> ${caseItem.questions || 0}</p>
            <p>${caseItem.description.substring(0, 100)}...</p>
            <button class="level-select-btn play-sample-case" data-case-id="${caseItem.id}">
                <i class="fas fa-play-circle"></i> Play Case
            </button>
        `;
        
        sampleCasesContainer.appendChild(caseCard);
    });
    
    // Add event listeners
    document.querySelectorAll('.play-sample-case').forEach(btn => {
        btn.addEventListener('click', function() {
            const caseId = parseInt(this.dataset.caseId);
            alert(`Would play sample case "${this.closest('.level-card').querySelector('h3').textContent}" in a full implementation.`);
        });
    });
}

// ============================================
// INITIALIZATION
// ============================================

// Initialize the game when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Update progress
    updateGlobalProgress();
    
    // Load user cases from localStorage
    const savedCases = localStorage.getItem('vcsd_user_cases');
    if (savedCases) {
        try {
            gameData.userCases = JSON.parse(savedCases);
        } catch (e) {
            gameData.userCases = [];
            console.error("Error loading saved cases:", e);
        }
    }
    
    // Set up case creator button handlers
    addClueBtn.addEventListener('click', () => caseCreator.addClueField());
    addQuestionBtn.addEventListener('click', () => caseCreator.addQuestionField());
    
    // Initialize modals
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                hideModal(this.id);
            }
        });
    });
    
    // Keyboard support for modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && currentGameState.currentModal) {
            hideModal(currentGameState.currentModal);
        }
    });
    
    // Initialize story mode unlock status
    updateStoryLevelSelection();
    
    console.log("✅ Virtual Crime Scene Investigation game initialized!");
    console.log("🎮 Features:");
    console.log("   - 5 Classic Investigation Levels");
    console.log("   - 3 Story Mode Cases");
    console.log("   - Case Creator with Preview");
    console.log("   - Case Library with Local Storage");
    console.log("   - Progress Tracking");
    console.log("   - Score System with Detailed Breakdown");
});