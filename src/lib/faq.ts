export interface RelatedLink {
  label: string;
  href: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  category: string;
  relatedLinks: RelatedLink[];
}

export const faqCategories = [
  "Gun Laws",
  "Buying Your First Firearm",
  "Safety & Storage",
  "Concealed Carry",
  "Self-Defense Insurance",
  "Hunting",
  "Travel & Transport",
  "Training & Instruction",
] as const;

export type FaqCategory = (typeof faqCategories)[number];

export const faqData: FaqEntry[] = [
  // ── Gun Laws ──────────────────────────────────────────────
  {
    id: "landlord-gun-ban",
    question: "Can my landlord ban guns in my apartment?",
    answer: "It depends on your state and on who the landlord is. Most states have no statute on point, so a no-firearms clause in a private lease is treated like other lease terms. Texas (Property Code 92.026) and Minnesota (624.714, subd. 17(f)) bar landlords from prohibiting tenants' lawful firearm possession, and Tennessee's Public Chapter 606 does the same for leases signed or renewed on or after January 1, 2027, while letting landlords require concealment or a case in common areas. Public housing raises separate constitutional questions: Virginia bars public housing leases from restricting lawful possession in the unit, and a 2022 Tennessee appeals court decision struck down a housing authority's ban. See our [guide to landlord gun bans](/blog/can-landlord-ban-guns-rental).",
    keywords: ["landlord", "lease", "apartment", "rental", "tenant", "renter", "public housing", "condo"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Can a Landlord Ban Guns?", href: "/blog/can-landlord-ban-guns-rental" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "permit-to-buy",
    question: "Do I need a permit to buy a firearm?",
    answer:
      "It depends on your state. Some states require a purchase permit for handguns, long guns, or both, while others have no permit requirement for purchases. Federal law requires all purchases from licensed dealers to include a NICS background check regardless of state. Check your state's specific requirements on our state law pages.",
    keywords: ["permit", "purchase", "buy", "license", "requirement"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "concealed-carry-permit",
    question: "What is a concealed carry permit and how do I get one?",
    answer:
      "A concealed carry permit (also called a CCW, CHL, or LTC depending on the state) authorizes you to carry a concealed handgun in public. Requirements vary significantly by state — some require training courses and live-fire qualification, others are \"constitutional carry\" states with no permit needed. Most permits involve a background check, fees, and an application with your local sheriff or state agency.",
    keywords: ["concealed carry", "permit", "CCW", "CHL", "LTC", "license", "constitutional carry"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "State Carry Laws", href: "/carry-laws" },
      { label: "Video: Concealed Carry Essentials", href: "/resources/videos#concealed-carry-essentials" },
    ],
  },
  {
    id: "constitutional-carry",
    question: "What are \"constitutional carry\" states?",
    answer:
      "Constitutional carry (also called permitless carry) means the state allows adults who can legally possess a firearm to carry it concealed without a government-issued permit. The number of constitutional carry states has grown significantly in recent years. Even in these states, federal prohibited-person laws still apply, and some locations remain off-limits. Many people in constitutional carry states still choose to obtain a permit for reciprocity when traveling to other states.",
    keywords: ["constitutional carry", "permitless", "unrestricted", "open carry", "permit not required"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "State Carry Laws", href: "/carry-laws" },
      { label: "All 50 States Index", href: "/states" },
    ],
  },
  {
    id: "carry-another-state",
    question: "Can I carry my firearm in another state?",
    answer:
      "Carrying across state lines depends on reciprocity agreements between states. Your home state's carry permit may or may not be recognized in the state you're visiting. Some states honor all other states' permits, some honor only specific states, and some don't recognize any out-of-state permits. Always verify reciprocity before traveling with a concealed firearm. Federal law (FOPA) provides limited protection for transporting firearms through states where you're not licensed, provided the firearm is unloaded and inaccessible.",
    keywords: ["reciprocity", "travel", "carry", "other state", "transport", "FOPA", "interstate"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Interstate Reciprocity Guide", href: "/reciprocity" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "background-check",
    question: "What happens during a background check when I buy a gun?",
    answer:
      "When you purchase a firearm from a licensed dealer (FFL), you fill out ATF Form 4473 and present government-issued ID. The dealer contacts the FBI's National Instant Criminal Background Check System (NICS), which checks your information against databases of prohibited persons. Results come back as Proceed, Delayed, or Denied. Form 4473 also asks whether you are an unlawful user of, or addicted to, marijuana or other controlled substances, and a false answer is a separate federal offense. See our article on [marijuana use and gun ownership](/blog/marijuana-users-gun-ownership-hemani-2026). A Delayed response is not a denial: if three business days pass with no answer (up to 10 for some buyers under 21), federal law allows, but does not require, the dealer to transfer. See our guide to [delayed background checks](/blog/nics-background-check-delayed-what-happens-2026). Private sales between individuals may or may not require a background check depending on state law.",
    keywords: ["background check", "NICS", "4473", "form", "FBI", "dealer", "FFL", "private sale"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Background Check Delayed? Proceed, Delayed and the Three-Day Rule", href: "/blog/nics-background-check-delayed-what-happens-2026" },
      { label: "Marijuana Use and Gun Ownership After Hemani", href: "/blog/marijuana-users-gun-ownership-hemani-2026" },
      { label: "The Third Circuit Splits the Felon Gun Ban", href: "/blog/third-circuit-felon-gun-ban-ruling-2026" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "brandishing-definition",
    question: "What does \"brandishing\" a firearm actually mean?",
    answer:
      "Brandishing typically means displaying a firearm in a rude, angry, threatening, or intimidating manner. Only five states (Louisiana, Michigan, Mississippi, Virginia, West Virginia) use the term \"brandishing\" explicitly in their statutes\u2014most states criminalize the same behavior under laws like menacing, improper exhibition, or unlawful display. Key elements: displaying or exhibiting the firearm (even partially), in a threatening manner, with intent to intimidate. The gun doesn't need to be pointed at anyone or even loaded. For detailed legal definitions and penalties, see our article on [what brandishing means legally](/blog/what-brandishing-firearm-means-felony).",
    keywords: ["brandishing", "display", "threaten", "menacing", "unlawful display", "improper exhibition"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "What Brandishing Actually Means", href: "/blog/what-brandishing-firearm-means-felony" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },
  {
    id: "defensive-display-legal",
    question: "Can I show my gun to deter someone without getting charged?",
    answer:
      "It depends on your state and the specific circumstances. Some states recognize \"defensive display\" as lawful when you reasonably believe you face an unlawful threat\u2014but it's an affirmative defense, meaning you admit to displaying the weapon and must prove it was justified. In states without defensive display laws, any exhibition of a firearm during a confrontation is presumptively criminal unless you meet the full standard for lawful use of deadly force. The legally safest response to confrontations while armed is to leave rather than reveal you're carrying. For the full breakdown, see our article on [brandishing and defensive display](/blog/what-brandishing-firearm-means-felony).",
    keywords: ["defensive display", "deter", "show gun", "self-defense", "brandishing", "affirmative defense"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "What Brandishing Actually Means", href: "/blog/what-brandishing-firearm-means-felony" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },
  {
    id: "brandishing-misdemeanor-felony",
    question: "Is brandishing a misdemeanor or felony?",
    answer:
      "Typically a misdemeanor for first offenses under ordinary circumstances (30 days to 1 year in jail). Circumstances that elevate to felony include: brandishing at a daycare during operating hours, brandishing in the presence of law enforcement, brandishing a loaded firearm in certain locations, or brandishing during commission of another crime. \"Wobbler\" offenses give prosecutors discretion to charge either misdemeanor or felony based on circumstances and your criminal history. See our [detailed brandishing penalties guide](/blog/what-brandishing-firearm-means-felony) for state-specific information.",
    keywords: ["brandishing", "misdemeanor", "felony", "penalty", "wobbler", "sentencing"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "What Brandishing Actually Means", href: "/blog/what-brandishing-firearm-means-felony" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "restricted-locations",
    question: "Where can't I legally carry a firearm?",
    answer:
      "Federal law prohibits firearms in certain locations regardless of state law, including federal buildings and courthouses, and school zones (with limited exceptions). The post office ban is enjoined only for the plaintiffs in a 2025 Texas case and members of the Firearms Policy Coalition and Second Amendment Foundation; for everyone else it is still on the books. Most states add their own restricted locations such as courthouses, bars, polling places, hospitals, and places of worship. Private business owners can also exclude people who are carrying, and how a \"no guns\" sign is treated varies by state. In June 2026 the Supreme Court struck down Hawaii's rule that barred permit holders from carrying onto private property open to the public without the owner's permission, but that ruling left owners' right to prohibit carry and states' sensitive-place lists in place. Penalties for carrying in restricted areas can range from misdemeanors to felonies. Always know the specific prohibited locations in your state. For more, see our articles on [federal gun-free places](/blog/where-guns-are-banned-federal-law-post-offices-parks-schools) and [Wolford v. Lopez and private property](/blog/wolford-v-lopez-carry-private-property-2026).",
    keywords: ["prohibited", "restricted", "carry", "location", "school", "federal building", "church", "bar", "private property", "no guns sign"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Where Federal Law Bans Guns", href: "/blog/where-guns-are-banned-federal-law-post-offices-parks-schools" },
      { label: "After Wolford: Carrying Into Stores and Restaurants", href: "/blog/wolford-v-lopez-carry-private-property-2026" },
      { label: "State Gun Law Guides", href: "/states" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },

  // ── Buying Your First Firearm ─────────────────────────────
  {
    id: "first-firearm",
    question: "What should I look for when buying my first firearm?",
    answer:
      "Start by identifying your primary purpose — home defense, concealed carry, target shooting, or hunting — as this determines the type and size of firearm that's appropriate. Handle multiple models at a gun store to find one that fits your hand comfortably, paying attention to grip angle, trigger reach, and how naturally the sights align for you. As reviewer Honest Outlaw emphasizes after testing hundreds of handguns, 'feels good in my hand' doesn't always translate to shooting well — ergonomics under recoil matter more than static comfort. For caliber, 9mm remains the most practical choice for first-time handgun buyers: Lucky Gunner's testing of over 117 defensive loads demonstrates that modern 9mm ammunition achieves comparable terminal performance to larger calibers while offering lower recoil, higher capacity, and significantly cheaper practice ammunition. Consider also the total cost of ownership — a reliable pistol ($350–$600), quality holster ($50–$150), and at least 500 rounds of practice ammunition to build basic proficiency. Renting firearms at a range before buying is one of the best ways to make an informed decision.",
    keywords: ["first gun", "buying", "new shooter", "beginner", "what gun", "recommend", "starter"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Video: Choosing a Carry Pistol", href: "/resources/videos#choosing-carry-pistol" },
      { label: "Video: 9mm Home Defense Pistols", href: "/resources/videos#9mm-home-defense" },
      { label: "Blog: First-Time Buyer's Guide", href: "/blog/first-time-gun-buyer-guide" },
    ],
  },
  {
    id: "revolver-vs-semi-auto",
    question: "Should I buy a revolver or a semi-automatic pistol?",
    answer:
      "Both are proven designs with meaningful engineering differences. Modern semi-automatic pistols use a short recoil operating system — as explained in Forgotten Weapons' detailed mechanical breakdown — where the barrel and slide travel rearward together before unlocking, a design pioneered by John Browning that powers nearly every modern self-loading handgun from Glocks to SIGs. This gives semi-autos higher capacity (typically 10–17 rounds), faster reloads, slimmer profiles for concealed carry, and generally less felt recoil for comparable calibers. Revolvers are mechanically simpler with fewer points of failure, require no external safety manipulation, and are inherently less sensitive to ammunition variations and grip technique — they'll fire reliably regardless of limp-wristing or underpowered loads. Hickok45's head-to-head comparison of the Colt Python and S&W 686 demonstrates the kind of trigger quality and precision that high-end revolvers deliver, particularly in single action. For a first handgun, the practical answer is whichever platform you shoot more accurately and are willing to train with consistently.",
    keywords: ["revolver", "semi-automatic", "pistol", "auto", "difference", "which is better"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Video: How Short Recoil Works", href: "/resources/videos#short-recoil" },
      { label: "Video: Python vs S&W 686", href: "/resources/videos#python-vs-686" },
    ],
  },
  {
    id: "handgun-cost",
    question: "How much does a good handgun cost?",
    answer:
      "Reliable, quality handguns from reputable manufacturers typically range from $350 to $700 for most purposes. Honest Outlaw's extensive testing of budget 9mm pistols demonstrates that several models under $500 — from manufacturers like Canik, Smith & Wesson, Glock, and Walther — deliver reliability comparable to pistols costing twice as much, with thousands of rounds fired without significant malfunctions. Mid-range options generally fall between $400–$600, while premium handguns from Sig Sauer, HK, and others run $700–$1,200+. The meaningful question isn't just the sticker price but total cost of ownership: factor in a quality holster ($50–$150), at least 500 rounds of practice ammunition to build basic competence ($150–$250 at current 9mm prices), cleaning supplies, and ideally a training course. As Hickok45's Python vs 686 comparison illustrates, a $900 revolver does deliver tangibly better fit and trigger quality than a $700 one — but the law of diminishing returns applies, and the $300 you save may be better spent on ammunition and range time.",
    keywords: ["cost", "price", "how much", "expensive", "budget", "affordable", "cheap"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Video: 9mm Home Defense Pistols Under $500", href: "/resources/videos#9mm-home-defense" },
      { label: "Find Local Dealers", href: "/dealers" },
    ],
  },
  {
    id: "training-before-buying",
    question: "Do I need to take a class before buying a gun?",
    answer:
      "While most states don't require training before purchasing a firearm (some states do — check your state's laws), completing a firearms safety course is strongly recommended for all new gun owners. John Correia of Active Self Protection, who has analyzed tens of thousands of documented defensive encounters, makes a compelling case that most gun owners train for scenarios that rarely occur while neglecting the skills that real-world data shows matter most — drawing under stress, making shoot/don't-shoot decisions in fractions of a second, and understanding the legal framework that governs use of force. A quality course covers safe handling, storage, basic marksmanship, legal responsibilities, and ideally introduces force-on-force or scenario-based decision making. Many ranges offer beginner courses at reasonable prices, and more advanced courses from qualified instructors address the practical and legal realities of defensive firearm use.",
    keywords: ["class", "training", "course", "learn", "instruction", "first shots", "safety class", "required"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Video: Self-Defense Misconceptions", href: "/resources/videos#self-defense-misconceptions" },
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },

  // ── Safety & Storage ──────────────────────────────────────
  {
    id: "report-lost-stolen-gun",
    question: "Do I have to report a lost or stolen gun?",
    answer: "It depends on your state. Federal law requires licensed dealers to report within 48 hours but puts no reporting duty on private owners. Sixteen states and D.C. do: D.C. and Ohio require an immediate report; Hawaii, New York, Rhode Island and Washington 24 hours; New Jersey 36 hours; Illinois and Virginia 48 hours; Connecticut, Maryland (regulated firearms) and Oregon 72 hours; California, Colorado and Michigan (theft only) five days; Delaware and Massachusetts seven days. Even where it isn't required, a police report gets the serial number into the national stolen-gun database. See our [state-by-state guide](/blog/lost-stolen-firearm-reporting-laws-by-state).",
    keywords: ["lost", "stolen", "theft", "report", "police", "missing", "serial number", "burglary"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "Lost or Stolen Gun Reporting Laws by State", href: "/blog/lost-stolen-firearm-reporting-laws-by-state" },
      { label: "Firearm Storage Laws by State", href: "/blog/firearm-storage-laws-state-2026" },
    ],
  },
  {
    id: "basic-safety-rules",
    question: "What are the basic rules of firearm safety?",
    answer:
      "The universally accepted rules are: (1) Always treat every firearm as if it's loaded. (2) Never point a firearm at anything you don't intend to shoot. (3) Keep your finger off the trigger until you're ready to fire. (4) Be certain of your target and what's beyond it. These four rules are redundant by design — even if one is violated, the others prevent an accident. Paul Harrell extends this framework with a practical insight often overlooked: understanding what is beyond your target is especially critical in a home defense context, where common handgun and shotgun loads can penetrate multiple interior walls and endanger other occupants. Safety isn't just about handling discipline — it includes ammunition selection, secure storage, and knowing how your specific firearm and load combination performs in your specific environment.",
    keywords: ["rules", "safety", "basic", "fundamental", "four rules", "NRA rules", "safe handling"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "Video: Home Defense Guns", href: "/resources/videos#home-defense-guns" },
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },
  {
    id: "safe-storage",
    question: "What is the safest way to store firearms at home?",
    answer:
      "The safest storage uses a dedicated gun safe or lockbox that prevents unauthorized access while allowing reasonably quick access for the owner in an emergency. Options range from bedside biometric lockboxes ($100–$300) to full-size safes ($500–$2,000+). At minimum, use a cable lock or trigger lock (often provided free with new firearms or from Project ChildSafe). Ammunition should be stored separately from firearms when children are present. No storage method is effective if the combination, key, or code is accessible to unauthorized users.",
    keywords: ["storage", "safe", "lockbox", "secure", "lock", "child", "children", "access", "home"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "Video: Home Defense Guns", href: "/resources/videos#home-defense-guns" },
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },
  {
    id: "home-defense-storage",
    question: "I'm thinking about buying a gun for home defense. What should I know about safe storage?",
    answer:
      "Home defense firearms require balancing immediate accessibility with secure storage — and as Paul Harrell emphasizes in his home defense analysis, a firearm that its owner can't quickly access from secure storage or operate reliably in the dark with an elevated heart rate is a liability, not an asset. Biometric (fingerprint) safes or push-button lockboxes mounted to furniture or inside nightstands provide rapid access for authorized users while keeping the firearm secure from children and unauthorized adults. Practice opening your safe or lockbox regularly so you can do it reliably under stress, including in the dark. Ammunition selection matters as much as the firearm itself for home defense — Harrell demonstrates that certain common handgun and shotgun loads produce more dangerous overpenetration through interior walls than appropriately loaded AR-platform rifles, a counterintuitive finding that should inform both your firearm and ammunition choices. Never leave a home defense firearm unsecured, even momentarily.",
    keywords: ["home defense", "safe storage", "quick access", "bedside", "biometric", "child safe", "protect"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "Video: Home Defense Guns", href: "/resources/videos#home-defense-guns" },
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },
  {
    id: "state-storage-laws",
    question: "Does my state require me to lock up my guns?",
    answer:
      "Twenty-six states have secure storage or child access prevention (CAP) laws, and Giffords Law Center also counts DC. Six states (California, Connecticut, Hawaii, Massachusetts, Oregon, and Rhode Island) require firearms to be locked whenever they are not being carried or under your immediate control. Others require secure storage when a child or prohibited person is likely to be able to reach the firearm, and the rest impose liability only after a child actually gets access. Maryland and Vermont are classified differently by the two national trackers; the article explains why. Twenty-four states have no general statewide storage statute. For how each group works, see our article on [storage laws by state](/blog/firearm-storage-laws-state-2026).",
    keywords: ["storage", "lock", "state law", "CAP", "child access prevention", "secure storage", "required"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "State Storage Laws That Trigger Liability in 2026", href: "/blog/firearm-storage-laws-state-2026" },
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },
  {
    id: "secure-storage-definition",
    question: "What counts as \"secure storage\" under state law?",
    answer:
      "Common requirements include locked containers (gun safes, lockboxes), trigger locks or cable locks, and sometimes storing firearms unloaded with ammunition kept separately. Some states specify minimum lock standards; others accept any lock. Quick-access keypad, combination, or biometric safes are designed to preserve rapid access, but whether a particular device satisfies your state's rule depends on that state's wording (California, for example, requires a DOJ-certified device). The specific definition varies by state. See our [storage laws guide](/blog/firearm-storage-laws-state-2026) for details.",
    keywords: ["secure storage", "locked container", "trigger lock", "cable lock", "biometric safe", "gun safe"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "State Storage Laws That Trigger Liability in 2026", href: "/blog/firearm-storage-laws-state-2026" },
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },
  {
    id: "child-age-storage-law",
    question: "At what age does a child trigger storage requirements?",
    answer:
      "It varies. Many storage laws define a child as anyone under 18, including California, Illinois (under its 2026 law), Maryland, and Michigan. Texas uses under 17; Florida, Maine, New Hampshire, and New Jersey use under 16; and Iowa and Wisconsin use under 14. The age threshold determines when secure storage laws apply and affects liability if a minor accesses an unsecured firearm. For state-specific age thresholds, see our [storage laws article](/blog/firearm-storage-laws-state-2026).",
    keywords: ["child", "minor", "age", "storage", "CAP", "threshold", "teenager"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "State Storage Laws That Trigger Liability in 2026", href: "/blog/firearm-storage-laws-state-2026" },
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },
  {
    id: "cleaning-frequency",
    question: "How often should I clean my firearm?",
    answer:
      "Clean your firearm after every range session or whenever it's been exposed to moisture, dust, or debris. Firearms that are carried daily should be cleaned every 1–2 weeks even if not fired, as lint, sweat, and body oils can affect function. A basic cleaning involves field-stripping, running a bore brush and solvent through the barrel, wiping down internal surfaces, and applying a light coat of lubricant to moving parts. Refer to your firearm's owner's manual for model-specific instructions.",
    keywords: ["clean", "cleaning", "maintenance", "how often", "lube", "lubricate", "oil", "solvent"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },
  {
    id: "range-what-to-bring",
    question: "What should I bring to a shooting range?",
    answer:
      "Essential items: your firearm (unloaded, in a case), ammunition, eye protection (shooting glasses), ear protection (earmuffs or plugs — electronic muffs are ideal), and a valid ID. Most ranges require you to sign a waiver. Useful additions: a range bag, extra magazines, targets (or purchase at the range), a small flashlight for checking chambers, and a basic cleaning kit. Wear a high-collared shirt and closed-toe shoes — hot brass can eject unpredictably. Leave your ego at the door and don't hesitate to ask range staff for help.",
    keywords: ["range", "bring", "what to bring", "first time", "shooting range", "gear", "equipment", "eye", "ear"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "Find Local Ranges", href: "/dealers" },
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },

  // ── Concealed Carry ───────────────────────────────────────
  {
    id: "start-carrying-concealed",
    question: "What do I need to know before I start carrying concealed?",
    answer:
      "Before carrying, understand your state's legal requirements (permit/permitless status, restricted locations, duty to inform law enforcement). Paul Harrell, drawing on decades of daily carry experience, identifies five non-negotiable essentials: a quality holster with consistent retention and positioning, a reliable belt that supports the weight of a loaded handgun, spare ammunition in a reloadable format, a good flashlight, and — most critically — an accurate understanding of the legal and ethical framework governing lethal force in your jurisdiction. John Correia of Active Self Protection adds empirical weight to this: his analysis of thousands of real defensive encounters reveals that most occur at conversational distance, that drawing from concealment is slower than people expect, and that the legal and emotional aftermath of a defensive shooting deserves as much preparation as the encounter itself. Invest in training that goes beyond static marksmanship — scenario-based decision making, draw-from-concealment practice, and understanding when you legally can and cannot use force. Consider carrying insurance or a legal defense plan. Carrying a firearm is a serious responsibility that requires ongoing training and situational awareness.",
    keywords: ["concealed carry", "start carrying", "begin", "new", "CCW", "first time carry", "everyday carry", "EDC"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Video: Concealed Carry Essentials", href: "/resources/videos#concealed-carry-essentials" },
      { label: "Video: Choosing a Carry Pistol", href: "/resources/videos#choosing-carry-pistol" },
      { label: "Video: Self-Defense Misconceptions", href: "/resources/videos#self-defense-misconceptions" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },
  {
    id: "holster-type",
    question: "What type of holster should I use for concealed carry?",
    answer:
      "The best holster depends on your body type, clothing, and carry position — and as Honest Outlaw emphasizes in his carry pistol guide, holster selection is inseparable from pistol selection because the two must work together as a system. Inside-the-waistband (IWB) holsters at the 3–5 o'clock position are the most common for concealed carry. Appendix carry (AIWB) offers fast draw times but requires careful safety practice and a pistol appropriately sized for your body type. Pocket holsters work well for small firearms. Key requirements for any holster: it must fully cover the trigger guard, retain the firearm securely, allow a full firing grip on the draw, and be made from rigid material (Kydex or quality leather — never use fabric or universal-fit holsters). Paul Harrell considers a quality holster one of the five non-negotiable essentials for concealed carry, noting that consistent positioning is critical because your draw stroke must be automatic under stress. Expect to try several holsters before finding the right one — this is normal, not a sign you chose the wrong firearm.",
    keywords: ["holster", "IWB", "OWB", "appendix", "AIWB", "pocket", "carry position", "kydex", "leather"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Video: Choosing a Carry Pistol", href: "/resources/videos#choosing-carry-pistol" },
      { label: "Video: Concealed Carry Essentials", href: "/resources/videos#concealed-carry-essentials" },
    ],
  },
  {
    id: "caliber-concealed-carry",
    question: "What caliber should I choose for concealed carry?",
    answer:
      "9mm is the most widely recommended caliber for concealed carry, and the data supports this consensus. Lucky Gunner's testing of over 117 self-defense loads in calibrated ballistic gelatin demonstrates that the terminal performance differences between 9mm, .40 S&W, and .45 ACP are far smaller than most gun owners believe when quality defensive ammunition is used — the variation between individual loads within the same caliber is often greater than the variation between calibers. Paul Harrell's empirical meat target comparisons of 9mm versus .357 Magnum reach a similar conclusion: while the .357 Magnum delivers meaningfully more energy per round, this advantage comes at the cost of greater recoil, reduced capacity, slower follow-up shots, and increased muzzle blast — all of which directly affect accuracy under stress. The .380 ACP is popular in smaller pocket-sized pistols but offers less terminal performance. As both Harrell and Lucky Gunner's Chris Baker emphasize, shot placement is more important than caliber — if the terminal performance differences between major calibers are marginal, then recoil management, capacity, and how much you actually practice should drive the decision.",
    keywords: ["caliber", "concealed carry", "9mm", "380", "45", "best caliber", "self defense", "ammunition", "round"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Video: 9mm vs .357 Magnum", href: "/resources/videos#9mm-vs-357" },
      { label: "Video: Why Ballistics Gel Works", href: "/resources/videos#ballistics-gel" },
    ],
  },
  {
    id: "open-vs-concealed-legal-difference",
    question: "What's the legal difference between open carry and concealed carry?",
    answer:
      "Open carry means carrying a firearm in a manner that's wholly or partially visible to others (typically in an outside-the-waistband holster). Concealed carry means carrying hidden from ordinary observation (inside waistband, ankle holster, off-body carry). The legal implications differ dramatically: 47 states permit some form of open carry, but only 3 states (California, Illinois, New York) prohibit it entirely. Some states require permits for concealed carry but allow permitless open carry, while others require permits for both. For state-by-state details, see our article on [open carry vs concealed carry laws](/blog/open-carry-vs-concealed-carry-laws).",
    keywords: ["open carry", "concealed carry", "legal difference", "visible", "hidden", "permit"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Open Carry vs Concealed Carry", href: "/blog/open-carry-vs-concealed-carry-laws" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },
  {
    id: "printing-concealed-carry",
    question: "What is \"printing\" and can I be charged for it?",
    answer:
      "Printing refers to the outline of a concealed firearm showing through clothing. Different states define \"concealed\" differently\u2014some require that the firearm not be \"readily visible,\" while others specify it must not be \"discernible.\" Whether a visible gun outline violates concealment requirements depends on your state's specific language. To avoid issues, carry in a manner that eliminates any visible outline. For more detail, see our [open carry vs concealed carry guide](/blog/open-carry-vs-concealed-carry-laws).",
    keywords: ["printing", "concealed", "outline", "visible", "discernible", "concealment"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Open Carry vs Concealed Carry", href: "/blog/open-carry-vs-concealed-carry-laws" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },
  {
    id: "local-laws-restrict-open-carry",
    question: "Can local laws restrict open carry even if my state allows it?",
    answer:
      "Yes. State law sets the baseline, but municipalities often add restrictions. Virginia allows statewide open carry but permits localities to ban firearms in public buildings and parks. North Carolina permits local governments to prohibit display of firearms on public property. Texas allows businesses to post signage (30.07 signs) prohibiting open carry while still allowing concealed carry. Always verify local ordinances before open carrying in a new city or county. See our [open carry vs concealed carry guide](/blog/open-carry-vs-concealed-carry-laws) for examples.",
    keywords: ["local laws", "municipal", "ordinance", "open carry", "restriction", "city", "county"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Open Carry vs Concealed Carry", href: "/blog/open-carry-vs-concealed-carry-laws" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },
  {
    id: "duty-to-inform",
    question: "Do I have to tell a police officer I'm carrying a firearm?",
    answer:
      "\"Duty to inform\" laws vary by state. Some states require you to immediately inform a law enforcement officer during any interaction that you are carrying a concealed firearm. Other states only require you to inform if asked. Some states have no duty to inform at all. Regardless of legal requirements, many firearms instructors and attorneys recommend calmly and politely informing officers, as it tends to result in more positive interactions. Always keep your hands visible and follow the officer's instructions.",
    keywords: ["duty to inform", "police", "officer", "traffic stop", "tell", "disclose", "pulled over", "law enforcement"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "State Carry Laws", href: "/carry-laws" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },

  // ── Hunting ──────────────────────────────────────────────
  {
    id: "hunting-license-need",
    question: "What licenses do I need to go hunting?",
    answer:
      "At minimum, you need a base hunting license from the state where you plan to hunt. Most states also require species-specific tags (deer tag, elk tag, turkey tag) purchased separately. Waterfowl hunters need a federal duck stamp ($25) in addition to state licenses. Many states also require a habitat stamp or conservation stamp. Check your state's wildlife agency website for the complete list — requirements vary significantly from state to state.",
    keywords: ["license", "permit", "tag", "stamp", "hunting license", "requirements"],
    category: "Hunting",
    relatedLinks: [
      { label: "Hunting Licenses Guide 2025–2026", href: "/blog/hunting-license-guide-2025-2026" },
      { label: "How to Plan Your First Hunt", href: "/blog/how-to-plan-your-first-hunt" },
    ],
  },
  {
    id: "hunting-draw-tags",
    question: "What is a draw tag and how do I apply?",
    answer:
      "A draw tag (also called limited entry or controlled hunt) is a hunting license allocated through a lottery drawing rather than sold over the counter. States use draws for species or areas where demand exceeds what the wildlife population can sustain — most elk rifle tags in Colorado, all pronghorn tags in Wyoming, and bear permits in Wisconsin are examples. Applications are typically due months before the season (January through May for fall hunts). If you are not drawn, some states give you a preference or bonus point that improves your odds in future years.",
    keywords: ["draw", "lottery", "controlled hunt", "preference point", "bonus point", "application", "tag"],
    category: "Hunting",
    relatedLinks: [
      { label: "Hunting Licenses Guide 2025–2026", href: "/blog/hunting-license-guide-2025-2026" },
      { label: "Hunting Seasons by State", href: "/hunting" },
    ],
  },
  {
    id: "hunter-education",
    question: "Do I need to take a hunter education course?",
    answer:
      "Nearly every state requires completion of a hunter education course before you can purchase a hunting license, regardless of age. Most states accept certificates from other states, so you only need to complete the course once. Courses cover firearms safety, wildlife conservation, regulations, field dressing, and ethics. Many are available online with a required in-person field day. Complete your hunter education well before you plan to hunt — do not wait until the week before the season, because field-day slots fill up months in advance.",
    keywords: ["hunter education", "hunter safety", "course", "certificate", "training", "requirement"],
    category: "Hunting",
    relatedLinks: [
      { label: "How to Plan Your First Hunt", href: "/blog/how-to-plan-your-first-hunt" },
      { label: "Hunter Safety Essentials", href: "/blog/hunter-safety-essentials" },
    ],
  },
  {
    id: "hunter-safety-essentials",
    question: "What are the most important hunter safety habits?",
    answer:
      "The four firearms safety rules — treat every firearm as loaded, never point the muzzle at anything you are not willing to destroy, keep your finger off the trigger until you are ready to shoot, and be sure of your target and what is beyond it — are the foundation. Beyond those, the highest-stakes habits are positive target identification (never shooting at sound or movement), wearing blaze orange whenever possible, and using a full-body harness with a lifeline anytime you hunt from an elevated stand. Tree stand falls are the leading cause of serious hunting injury, and most are preventable with proper equipment used correctly.",
    keywords: ["safety", "hunter safety", "tree stand", "harness", "blaze orange", "target identification", "four rules", "muzzle"],
    category: "Hunting",
    relatedLinks: [
      { label: "Hunter Safety Essentials", href: "/blog/hunter-safety-essentials" },
      { label: "Hunting Etiquette and Ethics", href: "/blog/hunting-etiquette-and-ethics" },
    ],
  },
  {
    id: "public-land-hunting",
    question: "Where can I hunt if I don't own land?",
    answer:
      "The United States has hundreds of millions of acres of public land open to hunting. National Forests (193 million acres) and BLM land (245 million acres) are generally open to hunting under state regulations. Every state also manages Wildlife Management Areas, Game Lands, or Conservation Areas specifically for public hunting access. The onX Hunt app is the best tool for identifying public vs. private land boundaries. Many states also operate walk-in hunting access programs that open private land to public hunting during certain seasons.",
    keywords: ["public land", "where to hunt", "access", "WMA", "game lands", "BLM", "national forest"],
    category: "Hunting",
    relatedLinks: [
      { label: "Public Land Hunting Guide", href: "/blog/public-land-hunting-beginners-guide" },
      { label: "How to Plan Your First Hunt", href: "/blog/how-to-plan-your-first-hunt" },
    ],
  },
  {
    id: "hunting-season-dates",
    question: "When is hunting season in my state?",
    answer:
      "Season dates vary by state, species, and weapon type (archery, rifle, muzzleloader). Most deer seasons run from September through January, with archery seasons typically opening first and rifle seasons in November. Turkey spring seasons generally run April through May. Waterfowl seasons are set annually under federal frameworks and vary by flyway. We have detailed season date breakdowns for every state in our hunting section. Always verify dates with your state wildlife agency before hunting — dates can change from year to year.",
    keywords: ["season dates", "when", "hunting season", "deer season", "elk season", "turkey season"],
    category: "Hunting",
    relatedLinks: [
      { label: "Hunting Seasons by State", href: "/hunting" },
      { label: "Hunting Licenses Guide 2025–2026", href: "/blog/hunting-license-guide-2025-2026" },
    ],
  },
  {
    id: "harvest-reporting",
    question: "Do I have to report my harvest?",
    answer:
      "Most states require mandatory harvest reporting for big game (deer, elk, bear) and turkey. Reporting deadlines range from immediately upon harvest to within a few days, depending on the state. Many states now use electronic reporting through apps or websites — gone are the days of physical check stations for most species. Failure to report is a violation that can result in fines and loss of hunting privileges. In states with Chronic Wasting Disease (CWD) management zones, additional mandatory testing may be required for deer and elk.",
    keywords: ["harvest report", "reporting", "check station", "CWD", "mandatory", "telecheck"],
    category: "Hunting",
    relatedLinks: [
      { label: "How to Plan Your First Hunt", href: "/blog/how-to-plan-your-first-hunt" },
      { label: "Hunting Seasons by State", href: "/hunting" },
    ],
  },

  // ── State Laws (CCW Travel) ─────────────────────────────
  {
    id: "arrested-ny-out-of-state-permit",
    question: "Can I be arrested in New York for carrying on a valid out-of-state concealed carry permit?",
    answer:
      "Yes. New York does not recognize any out-of-state concealed carry permit. Carrying concealed in New York on a permit issued by another state is treated under New York law as carrying without a license, a felony with significant penalties. The state has prosecuted visitors in this situation, including travelers who voluntarily disclosed the firearm to law enforcement. For a full breakdown of non-recognition states and partial-recognition traps, see our guide on states that don't honor concealed carry permits.",
    keywords: ["new york", "arrest", "out-of-state", "permit", "non-recognition", "felony", "CCW"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "States That Don't Honor CCW Permits", href: "/blog/states-that-dont-honor-concealed-carry-permits" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "federal-safe-passage-non-recognition",
    question: "Does federal safe-passage law protect me when driving through a non-recognition state?",
    answer:
      "Only under narrow conditions. 18 U.S.C. § 926A protects the transport of an unloaded firearm in a locked container, stored separately from ammunition, through a state where possession would otherwise be unlawful — and only when traveling between two places where possession is legal. Carrying the firearm on your person, keeping it loaded, or making an overnight stop can void the protection. Read our full travel guidance in our reciprocity breakdown.",
    keywords: ["safe passage", "FOPA", "926A", "transport", "drive through", "non-recognition", "federal"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "States That Don't Honor CCW Permits", href: "/blog/states-that-dont-honor-concealed-carry-permits" },
      { label: "Interstate Reciprocity Guide", href: "/reciprocity" },
      { label: "Driving to an Out-of-State Hunt", href: "/blog/out-of-state-hunt-rifle-transport-cwd-carcass-rules" },
    ],
  },
  {
    id: "constitutional-carry-visitor-no-permit",
    question: "Can I carry without a permit as a visitor to a constitutional carry state?",
    answer:
      "Sometimes, not always. Twenty-nine states allow some form of permitless concealed carry, but several limit the right to their own residents. Age requirements, citizenship requirements, and location restrictions also vary. See our 2026 constitutional carry guide for non-residents for a state-by-state breakdown.",
    keywords: ["constitutional carry", "visitor", "non-resident", "permitless", "travel", "no permit"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Constitutional Carry for Non-Residents 2026", href: "/blog/constitutional-carry-states-for-non-residents-2026" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },

  // ── Buying (First-Time Handgun) ────────────────────────────
  {
    id: "fair-price-first-handgun-2026",
    question: "What's a fair all-in price for a first-time handgun purchase in 2026?",
    answer:
      "Quality striker-fired 9mm handguns from major manufacturers fall in the $450–$700 range at retail. Budget options from a few reputable manufacturers run $300–$450. If your out-the-door total is pushing past $900 for a standard first handgun, walk through the receipt item-by-item — bundled holsters, \"range starter packs,\" and aftermarket triggers are the most common ways first-time buyers quietly overpay. Our first-time buyer question checklist covers what to ask and what to decline.",
    keywords: ["price", "cost", "first handgun", "fair price", "2026", "out the door", "how much"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "7 Questions to Ask When Buying", href: "/blog/what-to-ask-when-buying-your-first-handgun" },
      { label: "Find Local Dealers", href: "/dealers" },
    ],
  },
  {
    id: "holster-light-safe-day-one",
    question: "Do I need a holster, light, and safe on day one?",
    answer:
      "A secure storage container is not optional — at minimum, a basic pistol safe or lockbox. A holster is optional unless you plan to carry immediately; choose it separately from the firearm purchase rather than accepting a bundled one at point-of-sale markup. A weapon light is useful but not required for the first purchase. Read the full breakdown in our first-time buyer guide.",
    keywords: ["holster", "light", "safe", "day one", "first purchase", "accessories", "bundle"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "7 Questions to Ask When Buying", href: "/blog/what-to-ask-when-buying-your-first-handgun" },
      { label: "Safety & Storage Guide", href: "/safety" },
    ],
  },
  // ── Concealed Carry (new entries from 2026-04-27 cycle) ──
  {
    id: "ccw-reciprocity-other-states",
    question: "Does my concealed carry permit work in other states?",
    answer: "It depends on which states. There is no federal concealed carry license. Each state decides whether to honor permits issued by other states. Roughly half the states have constitutional carry (no permit required at all). Others recognize permits from defined lists of partner states. A small number recognize no out-of-state permits. Always verify on the destination state's attorney general or state police website before traveling.",
    keywords: ["reciprocity", "concealed carry", "permit", "travel", "other states", "honor"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Concealed Carry Reciprocity Guide", href: "/blog/concealed-carry-reciprocity-states" },
      { label: "State-by-State Gun Laws", href: "/laws" },
    ],
  },
  {
    id: "non-resident-permit-honored",
    question: "Are non-resident permits honored the same way as resident permits?",
    answer: "Often not. Many states honor only resident permits from their reciprocity partners. A Florida non-resident permit, for example, has historically been less broadly recognized than a Florida resident permit issued to a Florida resident. If you're carrying on a non-resident permit, verify the destination state's specific recognition rule — look for \"resident permits only\" language.",
    keywords: ["non-resident", "permit", "reciprocity", "Florida", "recognition"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Concealed Carry Reciprocity Guide", href: "/blog/concealed-carry-reciprocity-states" },
    ],
  },
  {
    id: "syg-vs-castle-doctrine",
    question: "What's the difference between Stand Your Ground and Castle Doctrine?",
    answer: "The Castle Doctrine, present in nearly every U.S. state, removes the duty to retreat when defending against an unlawful intruder in your home (and often vehicle, business, or curtilage). Stand-your-ground laws extend the no-retreat rule to any place the defender has a legal right to be. Castle Doctrine is older, narrower, and nearly universal. SYG is broader, more recent, and adopted by a majority of states.",
    keywords: ["stand your ground", "castle doctrine", "self-defense", "duty to retreat", "SYG"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Stand Your Ground vs Duty to Retreat", href: "/blog/stand-your-ground-vs-duty-to-retreat" },
      { label: "Castle Doctrine: Full Guide", href: "/blog/castle-doctrine-stand-your-ground" },
    ],
  },
  {
    id: "syg-travel-other-state",
    question: "Does Stand Your Ground apply to me when I travel to another state?",
    answer: "No. Self-defense law is governed by the law of the place where the use of force occurred, not your state of residence. A traveler from a stand-your-ground state who uses force in a duty-to-retreat state is evaluated under the duty-to-retreat rule. This is one of the more dangerous gaps in carry knowledge — assumptions formed in one state's legal environment do not travel with you.",
    keywords: ["stand your ground", "travel", "duty to retreat", "self-defense", "state law"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Stand Your Ground vs Duty to Retreat", href: "/blog/stand-your-ground-vs-duty-to-retreat" },
      { label: "Castle Doctrine: Full Guide", href: "/blog/castle-doctrine-stand-your-ground" },
      { label: "State-by-State Gun Laws", href: "/laws" },
    ],
  },
  {
    id: "first-handgun-caliber",
    question: "What caliber should my first handgun be?",
    answer: "For most users, 9mm is the defensive answer. Modern 9mm self-defense ammunition meets FBI ballistic standards, recoil is manageable, capacity in equivalent frames is the highest among centerfire defensive calibers, and practice ammunition is the cheapest. The FBI returned to 9mm as its issued service caliber after extensive testing. For a first handgun used primarily for skill development, .22 LR is excellent for learning fundamentals before stepping up.",
    keywords: ["caliber", "9mm", "first handgun", ".22", ".45", ".380", "defensive"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "First Handgun Guide", href: "/blog/first-handgun-guide" },
    ],
  },
  {
    id: "full-size-vs-compact",
    question: "Should I buy a full-size or compact handgun first?",
    answer: "Depends on the use. For home defense, full-size 9mm — easier to shoot accurately, absorbs recoil better, holds more rounds. For concealed carry, compact 9mm in the size of a Glock 19, Sig P365XL, or M&P 2.0 Compact — large enough to be shootable, small enough to conceal. For pure range practice, full-size. The buyer trying to solve all three with one gun usually compromises all three.",
    keywords: ["full-size", "compact", "handgun", "concealed carry", "home defense", "Glock 19"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "First Handgun Guide", href: "/blog/first-handgun-guide" },
    ],
  },
  {
    id: "permit-before-buying",
    question: "Do I need a permit before I can buy a handgun?",
    answer: "Not under federal law, but some states require one. Federally, a licensed dealer will run a background check and check your ID; ATF's published minimum age for buying a handgun from a dealer is 21, and an unlicensed private seller may not transfer a handgun to anyone under 18. (In September 2026 the Justice Department said it will not criminally enforce the dealer age-21 limit for law-abiding 18- to 20-year-olds, but ATF's guidance still says 21 and many states set 21 themselves.) Several states require a permit, license or certificate before you can buy a handgun, for example Maryland's Handgun Qualification License, and Washington adds a permit-to-purchase requirement in 2027. A purchase permit is separate from a carry permit; check your state's gun law page for both.",
    keywords: ["permit", "buy", "handgun", "background check", "purchase", "age requirement"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "First Handgun Guide", href: "/blog/first-handgun-guide" },
      { label: "Can 18- to 20-Year-Olds Buy a Handgun in 2026?", href: "/blog/can-18-20-year-olds-buy-handgun-2026" },
    ],
  },
  {
    id: "fopa-transport-rule",
    question: "What's the FOPA federal transport rule?",
    answer: "The Firearms Owners Protection Act allows a person legally entitled to possess a firearm in their state of origin and state of destination to transport that firearm through any state, provided the firearm is unloaded and locked in a container separate from ammunition. FOPA does not authorize carry — only transport. It is a defense against state prosecution, not a permit substitute.",
    keywords: ["FOPA", "transport", "federal", "interstate", "travel", "unloaded", "locked"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Concealed Carry Reciprocity Guide", href: "/blog/concealed-carry-reciprocity-states" },
      { label: "Reciprocity & Interstate Travel", href: "/reciprocity" },
      { label: "Flying with Firearms: TSA Rules", href: "/blog/flying-with-firearms-tsa-rules" },
    ],
  },
  {
    id: "deadly-force-requirements",
    question: "What does the law require before I can use deadly force in self-defense?",
    answer: "Every U.S. state requires the same baseline elements: an imminent threat of death or great bodily harm, a reasonable belief that the threat is real, force proportionate to the threat, and that the defender was not the initial aggressor. Stand-your-ground vs. duty-to-retreat governs only one additional question — whether the defender must attempt safe retreat before using deadly force. The threshold elements above must be met in either jurisdiction.",
    keywords: ["deadly force", "self-defense", "imminent threat", "proportionate", "legal requirements"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Stand Your Ground vs Duty to Retreat", href: "/blog/stand-your-ground-vs-duty-to-retreat" },
      { label: "Castle Doctrine: Full Guide", href: "/blog/castle-doctrine-stand-your-ground" },
    ],
  },

  // ── Travel & Transport ──────────────────────────────────────
  {
    id: "fly-with-firearm",
    question: "Can I fly with a firearm?",
    answer:
      "Yes. Flying with a firearm is legal under federal law with four requirements: the firearm must be unloaded, packed in a hard-sided container, secured with locks only you control (no TSA master-key locks), and transported as checked baggage only. You must declare the firearm at the airline check-in counter — not at the TSA security checkpoint. Penalties for violations start at $1,500 for a carry-on incident and can exceed $17,000 per violation.",
    keywords: ["fly", "flying", "airport", "TSA", "airline", "checked baggage", "travel", "air travel"],
    category: "Travel & Transport",
    relatedLinks: [
      { label: "Flying with Firearms: Full Guide", href: "/blog/flying-with-firearms-tsa-rules" },
      { label: "Reciprocity & Interstate Travel", href: "/reciprocity" },
    ],
  },
  {
    id: "tsa-locks-firearm-case",
    question: "Do I need to use TSA-approved locks on my firearm case?",
    answer:
      "No — and this is one of the most common mistakes. TSA-accessible locks (the kind with master keys TSA agents can use) are explicitly prohibited for firearm containers. Use only standard locks that you control. If TSA needs to inspect the container, they will call you back to the checkpoint to unlock it yourself.",
    keywords: ["TSA", "locks", "case", "container", "master key", "firearm case", "approved locks"],
    category: "Travel & Transport",
    relatedLinks: [
      { label: "Flying with Firearms: Full Guide", href: "/blog/flying-with-firearms-tsa-rules" },
    ],
  },
  {
    id: "flight-diversion-firearm",
    question: "What happens to my firearm if my flight is diverted?",
    answer:
      "If your flight diverts involuntarily and you must exit the airport and retrieve checked baggage, you may be in legal jeopardy if the diversion state has laws prohibiting your firearm or magazine configuration. Immediately notify airline staff that you have a declared firearm in your bag and ask for their procedure. Contact law enforcement at the diversion airport to explain the situation proactively. Demonstrate you're acting in good faith immediately — don't wait to be discovered with the firearm.",
    keywords: ["diversion", "diverted", "flight", "layover", "state law", "airport", "travel"],
    category: "Travel & Transport",
    relatedLinks: [
      { label: "Flying with Firearms: Full Guide", href: "/blog/flying-with-firearms-tsa-rules" },
      { label: "FOPA Transport Rule", href: "/reciprocity" },
    ],
  },

  // ── Buying Your First Firearm (gun show additions) ──────────
  {
    id: "gun-show-loophole",
    question: "Do gun shows have a background check loophole?",
    answer:
      "The \"gun show loophole\" is a misleading label. Background check requirements depend on who is selling, not where the sale happens. Licensed dealers (FFLs) must run NICS background checks at gun shows, just as they would in their retail store. Private individuals selling from their personal collection are not required to conduct background checks in most states — and that exemption applies anywhere, not just at gun shows. Several states have enacted universal background check laws requiring checks for all transfers, including private party sales.",
    keywords: ["gun show", "loophole", "background check", "private sale", "FFL", "NICS"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Buying at a Gun Show: Full Guide", href: "/blog/buying-gun-at-gun-show" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "private-seller-background-check",
    question: "Are background check rules different for private sellers at gun shows?",
    answer:
      "In states without universal background check laws, private sellers at gun shows operate under the same rules as private sellers anywhere else — no NICS check required. In universal background check states (California, Colorado, Illinois, New York, and others), all transfers including private party sales must go through a licensed dealer for a background check, regardless of venue. Know your state's rules before completing any private sale.",
    keywords: ["private seller", "background check", "universal", "gun show", "transfer", "FFL"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Buying at a Gun Show: Full Guide", href: "/blog/buying-gun-at-gun-show" },
      { label: "Buying a Gun as a Gift: Straw Purchases and Form 4473", href: "/blog/buying-gun-as-gift-legal-2026" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },

  // ── Training & Instruction ──────────────────────────────────
  {
    id: "instructor-credentials",
    question: "What credentials should I look for in a firearms instructor?",
    answer:
      "Look for instructors certified by recognized organizations: NRA Certified Instructor (multiple discipline options), USCCA Certified Instructor (emphasis on defensive context and legal framework), or Rangemaster Certified Instructor (strong practical shooting background). Credentials establish a baseline but don't guarantee quality — ask specifically about years of experience, student-to-instructor ratio, and emergency medical kit availability at the range.",
    keywords: ["instructor", "credentials", "NRA", "USCCA", "Rangemaster", "certification", "training"],
    category: "Training & Instruction",
    relatedLinks: [
      { label: "Choosing an Instructor: Full Guide", href: "/blog/how-to-choose-firearms-instructor" },
    ],
  },
  {
    id: "instructor-red-flags",
    question: "What are the warning signs of a poor firearms instructor?",
    answer:
      "Red flags: inability or unwillingness to demonstrate the techniques being taught; rigid insistence on one \"correct\" method with no acknowledgment of individual variation; casual attitude toward safety rules; credentials that can't be independently verified; pressure to purchase gear during the course; student-to-instructor ratio above 10:1 without additional range officers. Good instruction prioritizes repetition and corrective feedback on fundamental skills before advancing to complex techniques.",
    keywords: ["instructor", "red flags", "warning signs", "bad instructor", "safety", "training"],
    category: "Training & Instruction",
    relatedLinks: [
      { label: "Choosing an Instructor: Full Guide", href: "/blog/how-to-choose-firearms-instructor" },
    ],
  },
  {
    id: "instructor-student-ratio",
    question: "What student-to-instructor ratio is safe for a live-fire course?",
    answer:
      "For live-fire instruction, the general safe standard is no more than 10 students per instructor. Below 8:1 allows for meaningful individual feedback. Courses running 15+ students per instructor without additional range safety officers present can create conditions where safety issues go unobserved. Ask about ratio before booking — it's a direct safety question and any competent instructor will answer without hesitation.",
    keywords: ["ratio", "students", "instructor", "live fire", "range", "safety", "class size"],
    category: "Training & Instruction",
    relatedLinks: [
      { label: "Choosing an Instructor: Full Guide", href: "/blog/how-to-choose-firearms-instructor" },
    ],
  },

  // ── Gun Laws (2026-06-30 additions) ────────────────────────
  {
    id: "castle-doctrine-vs-syg",
    question: "What's the difference between castle doctrine and stand your ground?",
    answer:
      "Castle doctrine removes the legal duty to retreat when you're in your own home. Stand your ground goes further — it removes the duty to retreat anywhere you have a legal right to be, not just your home. About 38 states have some form of stand your ground protection, while more states have castle doctrine. Both doctrines still require that you have a reasonable belief of imminent death or serious bodily harm, and neither applies if you were the initial aggressor.",
    keywords: ["castle doctrine", "stand your ground", "duty to retreat", "home defense", "self-defense law"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Castle Doctrine: Full Guide", href: "/blog/castle-doctrine-stand-your-ground" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "syg-deadly-force-misconception",
    question: "Does stand your ground mean I can use deadly force in any confrontation?",
    answer:
      "No — this is one of the most common misunderstandings. Stand your ground removes the duty to retreat, but you still must have a reasonable belief that deadly force is necessary to prevent death or serious bodily harm. It doesn't authorize force based on feeling uncomfortable or threatened in a general sense. And if you were the initial aggressor, stand your ground protections generally don't apply.",
    keywords: ["stand your ground", "deadly force", "misconception", "self-defense", "reasonable belief"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Castle Doctrine: Full Guide", href: "/blog/castle-doctrine-stand-your-ground" },
      { label: "What Does the Law Require Before Using Deadly Force?", href: "/resources/faq#deadly-force-requirements" },
    ],
  },
  {
    id: "self-defense-laws-by-state",
    question: "Are self-defense laws the same in every state?",
    answer:
      "No — they vary significantly. Some states still have meaningful duty-to-retreat requirements in public settings. Castle doctrine extensions vary: some states include your occupied vehicle, curtilage, and workplace; others cover only the interior of your home. If you carry in multiple states, you need to understand the law in each state where you carry. Consulting a firearms attorney in your state is the most reliable way to get current, jurisdiction-specific guidance.",
    keywords: ["self-defense", "state law", "variation", "duty to retreat", "castle doctrine", "stand your ground"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Castle Doctrine: Full Guide", href: "/blog/castle-doctrine-stand-your-ground" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },

  // ── Gun Laws (2026-08-09 additions) ────────────────────────────
  {
    id: "initial-aggressor-rule",
    question: "If I start a fight, can I still claim self-defense later in the encounter?",
    answer:
      "Generally no — initial aggressors typically forfeit self-defense rights, and neither stand-your-ground nor castle doctrine changes this. A narrow exception exists: if the initial aggressor withdraws from the confrontation in good faith and clearly communicates that withdrawal, and the other party then escalates to deadly force, the former aggressor may regain self-defense rights. This exception is narrow, fact-specific, and evaluated by juries. The practical takeaway: if you're the one who started it, no self-defense doctrine protects you. For the full legal framework, see our guide to castle doctrine and stand your ground.",
    keywords: ["initial aggressor", "self-defense", "stand your ground", "castle doctrine", "start fight"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Castle Doctrine: Full Guide", href: "/blog/castle-doctrine-stand-your-ground" },
    ],
  },
  // ── Self-Defense Insurance ──────────────────────────────────
  {
    id: "ccw-insurance-coverage",
    question: "What does self-defense legal insurance actually cover?",
    answer:
      "Most plans cover criminal defense attorney fees, civil defense costs if you're sued after a self-defense incident, and bail bond assistance. Higher-tier plans typically also cover expert witness fees, lost wages, and firearm replacement. Coverage varies significantly — some plans pay attorney fees upfront while others reimburse you after the fact, which matters because many criminal defense attorneys require retainers in advance.",
    keywords: ["self-defense insurance", "CCW insurance", "legal protection", "coverage", "USCCA", "CCW Safe"],
    category: "Self-Defense Insurance",
    relatedLinks: [
      { label: "Self-Defense Insurance in 2026: What These Policies Cover", href: "/blog/self-defense-insurance-comparison-2026" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },
  {
    id: "ccw-insurance-permit-required",
    question: "Do I need a carry permit for self-defense legal insurance coverage?",
    answer:
      "It depends on the plan. Some base-tier plans require a valid carry permit. If you carry under your state's constitutional carry law without a permit, verify explicitly that your plan covers you. Most major providers have added constitutional carry coverage at equal or near-equal tiers in recent years, but confirm this in your actual contract.",
    keywords: ["CCW insurance", "carry permit", "constitutional carry", "permitless carry", "coverage requirement"],
    category: "Self-Defense Insurance",
    relatedLinks: [
      { label: "Self-Defense Insurance in 2026: What These Policies Cover", href: "/blog/self-defense-insurance-comparison-2026" },
      { label: "Constitutional Carry States", href: "/carry-laws" },
    ],
  },

  // ── Gun Laws / Buying / Concealed Carry (2026-07-07 additions) ──
  {
    id: "obbba-suppressor-changes",
    question: "Did the One Big Beautiful Bill Act change suppressor laws?",
    answer:
      "Yes. The OBBBA reduced the $200 making and transfer tax on suppressors to $0, effective January 1, 2026. After an August 2026 court ruling, ATF announced on October 9, 2026 that it will no longer enforce NFA approval or registration for suppressors, so a dealer sale now requires a Form 4473 and background check. State laws are unaffected: suppressors remain banned in approximately 8 states, and some states tie legality to federal registration. Check your state's law before buying.",
    keywords: ["OBBBA", "suppressor", "silencer", "NFA", "transfer tax", "ATF", "One Big Beautiful Bill Act"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Suppressors After the OBBBA: Full Article", href: "/blog/suppressors-obbba-changes" },
      { label: "The NFA Ruling and ATF's October 2026 Guidance", href: "/blog/nfa-ruling-august-2026-what-it-means" },
    ],
  },
  {
    id: "colorado-semi-auto-permit",
    question: "Does Colorado's new law mean I need a special permit to buy a handgun?",
    answer:
      "Starting August 1, 2026, Colorado requires a Firearms Safety Course Eligibility Card to purchase covered semi-automatic firearms, including certain semi-automatic handguns with detachable magazines. Getting the card requires passing a background check and completing a state-approved firearms safety course. The standard NICS background check at point of purchase still applies separately. Bolt-action, lever-action, and revolvers are not covered by the new requirement.",
    keywords: ["Colorado", "semi-automatic", "permit to purchase", "eligibility card", "safety course", "2026"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Colorado's 2026 Gun Purchase Requirements", href: "/blog/colorado-gun-laws-2026" },
      { label: "Colorado Gun Laws", href: "/colorado/gun-laws" },
      { label: "Colorado's Permit-to-Purchase Eligibility Card, Explained", href: "/blog/colorado-permit-to-purchase-semiauto-2026" },
    ],
  },
  {
    id: "red-flag-laws-erpo",
    question: "What is a red flag law and does my state have one?",
    answer:
      "Red flag laws — formally called Extreme Risk Protection Orders (ERPOs) — allow courts to temporarily remove firearms from individuals who are determined to pose a significant risk of harm to themselves or others. The order is typically filed by law enforcement or, in some states, family members. The person's firearms can be removed pending a hearing where they have an opportunity to contest the order. About 21 states plus DC have enacted red flag/ERPO laws as of mid-2026, including Maine (approved by voters in November 2025). Constitutional challenges to these laws are ongoing in federal courts.",
    keywords: ["red flag law", "ERPO", "extreme risk", "protection order", "firearm removal", "state law"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Red Flag Laws by State", href: "/red-flag-laws" },
    ],
  },
  {
    id: "guns-for-smaller-hands",
    question: "What guns are best suited for women with smaller hands?",
    answer:
      "Trigger reach is the most important ergonomic factor — you want a gun where your index finger can press the trigger without shifting your grip. Guns with adjustable backstraps (Glock Gen5, S&W M&P, SIG P320) let you customize fit. Slim-frame 9mm options like the SIG P365, Springfield Hellcat, S&W Shield Plus, and Walther CCP M2 tend to fit smaller hands well. The best way to determine fit is handling several guns at a store or range before buying — don't commit based on reviews alone.",
    keywords: ["smaller hands", "women", "trigger reach", "grip", "slim frame", "compact", "9mm", "ergonomics"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Women and Firearms: Practical Buying Guide", href: "/blog/women-firearms-guide" },
    ],
  },
  {
    id: "women-carry-options",
    question: "Are there women-specific carry options?",
    answer:
      "Yes, and the selection has expanded significantly. Common options include IWB holsters designed for female body geometry and curved midsections, AIWB holsters with angled designs for female torso, belly bands for athletic wear and dresses, and purpose-built bra holsters. Each requires practice for a clean, safe draw. Purse carry is common but carries specific risks (access by children, purse theft) and requires a purpose-built firearm purse with a dedicated compartment, not a gun in a regular handbag.",
    keywords: ["women carry", "IWB", "AIWB", "belly band", "bra holster", "purse carry", "holster", "female carry"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Women and Firearms: Carry Guide", href: "/blog/women-firearms-guide" },
    ],
  },
  {
    id: "ccw-training-requirements",
    question: "Do I need any special training before getting a concealed carry permit?",
    answer:
      "Most states require a safety course for CCW permit issuance. The content and length vary widely — some states accept online-only courses; others require live fire demonstration. A few states (constitutional carry states) don't require a permit to carry at all, though a permit is still worth getting for reciprocity with other states. Beyond legal minimums, a structured course covering safe handling, draw from concealment, and decision-making under stress is strongly recommended regardless of what your state requires.",
    keywords: ["CCW training", "concealed carry course", "safety training", "permit requirement", "live fire", "constitutional carry"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "State Carry Laws", href: "/carry-laws" },
      { label: "Find Local Firearms Instructors", href: "/dealers" },
    ],
  },
  {
    id: "ccw-reciprocity-explained",
    question: "What is concealed carry reciprocity?",
    answer:
      "Reciprocity is when one state agrees to honor another state's CCW permit. If your home state's permit is honored in a state you're visiting, you can carry under your home state's permit while following that state's carry laws (not your home state's). Reciprocity agreements vary widely — some states honor most other states' permits; others honor very few. Always verify current reciprocity status before traveling, as agreements change. Carrying in a state that doesn't honor your permit can result in serious criminal charges.",
    keywords: ["reciprocity", "CCW", "concealed carry", "travel", "interstate carry", "permit honored"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Interstate Carry Reciprocity Guide", href: "/reciprocity" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },
  {
    id: "minimum-age-buy-handgun",
    question: "What's the minimum age to buy a handgun?",
    answer:
      "Federal law sets the minimum age for purchasing a handgun from a licensed dealer (FFL) at 21. For private sales, federal law sets the minimum at 18, though many states have raised this. Rifles and shotguns can be purchased from an FFL at 18. Some states — including Colorado starting July 1, 2026 — have raised the ammunition purchase age to 21 as well. Always check your state's specific requirements, which may be stricter than the federal floor.",
    keywords: ["minimum age", "handgun", "18", "21", "age requirement", "buy", "purchase", "federal law"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "State Gun Law Guides", href: "/states" },
      { label: "Colorado's 2026 Gun Purchase Requirements", href: "/blog/colorado-gun-laws-2026" },
      { label: "Can 18- to 20-Year-Olds Buy a Handgun in 2026?", href: "/blog/can-18-20-year-olds-buy-handgun-2026" },
      { label: "Massachusetts' Age-21 Carry Ruling (Commonwealth v. Thomson)", href: "/blog/massachusetts-gun-law-2026-question-9-age-21-ruling" },
    ],
  },

  // ── Buying Your First Firearm (2026-08-09 additions) ──────────
  {
    id: "women-first-handgun",
    question: "What's the most important thing women should know when buying a first handgun?",
    answer:
      "Trigger reach — the distance from the back of the grip to the trigger face — is the most important ergonomic factor. If you have to shift your grip to reach the trigger, you'll sacrifice accuracy and control. Test multiple pistols before buying: hold each one with a proper two-handed grip and check whether your index finger naturally contacts the trigger at the pad without curling or stretching. Pistols with adjustable backstraps (Glock Gen5, S&W M&P, SIG P320) let you customize the fit. Slim-frame 9mm options like the SIG P365, Springfield Hellcat, and S&W Shield Plus tend to fit smaller hands. Don't let a gun shop steer you toward a smaller or lighter caliber just because you're a woman — a manageable 9mm beats an uncomfortable .380 in every practical respect.",
    keywords: ["women", "handgun", "first gun", "trigger reach", "ergonomics", "smaller hands", "grip"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Women and Firearms: Practical Buying Guide", href: "/blog/women-firearms-guide" },
      { label: "First Handgun Guide", href: "/blog/first-handgun-guide" },
    ],
  },
  {
    id: "women-concealed-carry",
    question: "What carry methods work for women who can't use a standard IWB holster?",
    answer:
      "Standard IWB holsters designed for male body geometry often don't work for female anatomy. Practical alternatives include: AIWB holsters with angled clips designed for curved midsections, belly bands worn under clothing for gym wear and dresses, purpose-built bra holsters (require diligent practice for a safe draw), and high-ride OWB holsters under a cover garment. Purse carry is widely practiced but carries specific risks — children accessing the bag, purse theft, and draw speed. If you carry off-body, it must be in a purpose-built firearm purse with a dedicated locked compartment, not a gun floating in a regular handbag.",
    keywords: ["women carry", "IWB", "belly band", "bra holster", "purse carry", "appendix", "concealed carry women"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Women and Firearms: Carry Guide", href: "/blog/women-firearms-guide" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },
  // ── Buying Your First Firearm (2026-06-30 rifle additions) ──
  {
    id: "first-rifle-home-defense",
    question: "What's the best first rifle for home defense?",
    answer:
      "For home defense specifically, a semi-automatic platform provides faster follow-up shots than a manually cycled action. An AR-15 in 5.56 NATO with hollow-point or frangible ammunition is an effective choice where legal — but check your state's laws on magazine capacity and semi-automatic features. For those in states with semi-auto restrictions, a lever-action rifle in a pistol caliber like .357 Magnum or .44 Magnum is a capable alternative with good maneuverability.",
    keywords: ["first rifle", "home defense", "AR-15", "lever action", "semi-automatic", "rifle recommendation"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "First Rifle Guide: AR-15 vs. Bolt-Action vs. Lever-Action", href: "/blog/first-rifle-guide" },
      { label: "The Supreme Court's AR-15 Ban Case", href: "/blog/supreme-court-ar15-ban-case-2026" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "bolt-action-vs-ar15",
    question: "What's the advantage of a bolt-action rifle over an AR-15?",
    answer:
      "Bolt-actions typically offer better inherent accuracy, are legal in all states with no semi-automatic restrictions, and are available in a wider range of hunting calibers — including heavy-hitting options for large game that aren't practical in AR-15-format rifles. The tradeoff is slower follow-up shots. Bolt-actions are the most common choice for hunters and precision-focused shooters.",
    keywords: ["bolt action", "AR-15", "rifle comparison", "accuracy", "hunting", "semi-automatic"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "First Rifle Guide: AR-15 vs. Bolt-Action vs. Lever-Action", href: "/blog/first-rifle-guide" },
      { label: "The Supreme Court's AR-15 Ban Case", href: "/blog/supreme-court-ar15-ban-case-2026" },
    ],
  },
  {
    id: "first-rifle-what-to-look-for",
    question: "What should I look for when buying my first rifle?",
    answer:
      "Start with your primary intended use — this determines the platform and caliber. Physically handle the rifle before buying if possible; fit and ergonomics matter. Buy from a licensed FFL dealer rather than private sale for documentation and legal protections. Consider starting with a caliber that has affordable, widely available ammunition, and build your skills before moving to specialized or expensive ammunition.",
    keywords: ["first rifle", "buying", "beginner", "what to look for", "FFL", "caliber", "ergonomics"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "First Rifle Guide: AR-15 vs. Bolt-Action vs. Lever-Action", href: "/blog/first-rifle-guide" },
      { label: "Blog: First-Time Buyer's Guide", href: "/blog/first-time-gun-buyer-guide" },
    ],
  },

  // ── Gun Laws (2026-08-25 addition) ──
  {
    id: "usps-handgun-shipping",
    question: "Can I ship a handgun through USPS?",
    answer:
      "Not yet, as of November 2026. Federal law and USPS regulations have long banned mailing handguns, and that ban is still formally in effect. In January 2026, the DOJ's Office of Legal Counsel concluded the ban is unconstitutional as applied to law-abiding citizens shipping handguns for lawful purposes, but that opinion doesn't change the law by itself. USPS published a proposed rule on April 2, 2026 to allow lawful handguns to be mailed like rifles and shotguns; as of November 2026 it had not been finalized, and the current Publication 52 still treats handguns as nonmailable except between the parties it lists. Until USPS publishes a final rule, use a private carrier like UPS or FedEx for handgun shipments, following their firearms policies and all applicable federal and state transfer requirements.",
    keywords: ["USPS", "mail", "shipping", "handgun", "postal service", "DOJ", "OLC"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "USPS Handgun Shipping: What the DOJ's Reversal Means", href: "/blog/usps-handgun-shipping-2026" },
    ],
  },

  // ── Gun Laws (2026-09-08 additions) ──
  {
    id: "federal-firearms-rights-restoration",
    question: "Can I get my federal firearms rights restored if I have a felony conviction?",
    answer:
      "There is a federal pathway again. The Justice Department's final rule under 18 U.S.C. § 925(c) took effect September 21, 2026, and the program is launching in stages: invited candidates from September 25, 2026, the general public from November 4, 2026 (the first 5,000 candidates; that window filled the same day), and 500 more from January 4, 2027, when the application fee begins. The program addresses federal firearms disabilities, which can arise from a state or a federal conviction, but it does not lift prohibitions that state law imposes, and state restoration is a separate process that varies widely. Relief is discretionary, and the rule lists presumptive disqualifiers. Our [full guide](/blog/federal-firearms-rights-restoration-program-2026) covers the rollout, and our [Third Circuit explainer](/blog/third-circuit-felon-gun-ban-ruling-2026) covers the court rulings on the felon-in-possession ban.",
    keywords: ["rights restoration", "felony", "firearms rights", "DOJ", "federal conviction", "restore rights", "2026"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "The Federal Firearms Rights Restoration Program: Full Guide", href: "/blog/federal-firearms-rights-restoration-program-2026" },
      { label: "The Third Circuit Splits the Felon Gun Ban", href: "/blog/third-circuit-felon-gun-ban-ruling-2026" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "virginia-semi-auto-sales-ban",
    question: "What does Virginia's semi-automatic firearms ban actually prohibit?",
    answer:
      "Virginia's law, enacted with a July 1, 2026 effective date, prohibits the sale, transfer, and manufacture of semi-automatic center-fire rifles and pistols that accept detachable magazines and have one or more specified features, such as threaded barrels, folding/telescoping stocks, or pistol grips on rifles. It does not ban possession — Virginians who already own an affected firearm may keep it. A rifle with a fixed magazine, or one with none of the specified features, is not covered. As of November 22, 2026, a statewide state-court injunction (extended statewide by a July 7, 2026 Washington County Circuit Court letter opinion, in effect since July 21, 2026) bars enforcement of the sales and large-capacity magazine provisions, and a separate Lancaster County injunction in Crump v. Katz was extended on November 2, 2026 to the Commonwealth and its agencies. It is preliminary, and the statute remains on the books. A separate carry and transport provision was delayed to July 1, 2027.",
    keywords: ["Virginia", "semi-automatic ban", "AR-15", "sales ban", "assault weapon", "2026", "commonwealth's attorney"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Virginia's Semi-Auto Sales Ban: Full Guide", href: "/blog/virginia-ar15-sales-ban-2026" },
      { label: "The Supreme Court's AR-15 Ban Case", href: "/blog/supreme-court-ar15-ban-case-2026" },
      { label: "Virginia Gun Laws", href: "/virginia/gun-laws" },
    ],
  },

  // ── Gun Laws / State Laws (weekly cycle 2026-09-14 additions) ──
  {
    id: "inherit-firearm-ffl-out-of-state",
    question: "Do I need an FFL to inherit my father's rifle if he lived out of state?",
    answer:
      "Federal law permits direct interstate inheritance transfers without an FFL, but state law can require one. Some states impose their own requirements on any firearm entering the state, regardless of whether it's inherited. The safest default: route the transfer through an FFL in your state. It's $25–$75, generates the paperwork, and eliminates ambiguity. See our [inheritance guide](/blog/how-to-inherit-a-firearm-legally-2026) for the full state-level breakdown.",
    keywords: ["inheritance", "FFL", "estate", "out of state", "interstate transfer", "executor", "beneficiary"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "How to Inherit a Firearm Legally: Full Guide", href: "/blog/how-to-inherit-a-firearm-legally-2026" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "nfa-item-death-form5",
    question: "What happens to a suppressor or short-barreled rifle when the owner dies?",
    answer:
      "For machine guns and destructive devices, the item stays in the estate until the ATF approves a Form 5 tax-exempt transfer to the lawful heir, and the inheritor cannot legally take possession before approval. As of October 9, 2026, ATF no longer enforces NFA approval or registration for suppressors, short-barreled rifles, short-barreled shotguns, and AOWs, though state law may still require registration, and ATF has said enforcement could resume. Check your state's law and consult an attorney before transferring an item.",
    keywords: ["NFA", "suppressor", "short-barreled rifle", "Form 5", "inheritance", "estate", "tax exempt"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "How to Inherit a Firearm Legally: Full Guide", href: "/blog/how-to-inherit-a-firearm-legally-2026" },
      { label: "The NFA Ruling and ATF's October 2026 Guidance", href: "/blog/nfa-ruling-august-2026-what-it-means" },
    ],
  },
  {
    id: "magazine-capacity-states-2026",
    question: "Which states restrict magazine capacity in 2026?",
    answer:
      "Thirteen states plus DC: California, Colorado (some categories), Connecticut, Delaware, DC, Hawaii, Illinois, Maryland (certain categories), Massachusetts, New Jersey, New York, Rhode Island, Vermont (long guns only), and Washington. Most set the limit at 10 rounds. Oregon's 10-round limit (Measure 114) was upheld by the Oregon Supreme Court on December 3, 2026 but does not apply until January 1, 2028. In December 2026 the Supreme Court agreed to review New Jersey's 10-round limit in Davenport v. ANJRPC; New Jersey's law stays in effect while the case is pending. Laws and active court injunctions change frequently — always verify the current statute. Our [full magazine capacity guide](/blog/magazine-capacity-limits-by-state-2026) covers grandfather rules and transport specifics.",
    keywords: ["magazine capacity", "state laws", "restricted states", "2026", "10 round limit", "grandfathered"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Magazine Capacity Limits by State: Full Guide", href: "/blog/magazine-capacity-limits-by-state-2026" },
      { label: "The Supreme Court's Magazine Ban Case", href: "/blog/supreme-court-magazine-ban-davenport-2027" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "federal-safe-passage-magazines",
    question: "Does federal safe-passage law cover magazines the way it covers firearms?",
    answer:
      "Only partially, and less than most travelers assume. 18 U.S.C. § 926A protects transportation of unloaded firearms in locked containers separate from ammunition through restrictive states — but courts have been more restrictive in extending that protection to magazines specifically. Transport prohibited-capacity magazines the same way as the firearm (locked, empty, separate) and minimize stops.",
    keywords: ["safe passage", "926A", "FOPA", "magazine", "transport", "restrictive state", "travel"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Magazine Capacity Limits by State: Full Guide", href: "/blog/magazine-capacity-limits-by-state-2026" },
      { label: "Reciprocity & Interstate Travel", href: "/reciprocity" },
    ],
  },

  // ── Buying Your First Firearm (weekly cycle 2026-09-14 additions) ──
  {
    id: "gunsmith-red-dot-install",
    question: "Do I need a gunsmith to install a red dot sight on my pistol?",
    answer:
      "Usually no, if the pistol has a factory optics cut. Installation requires only a Torx driver, correct thread locker, and a torque specification available from the manufacturer. A gunsmith is needed if the pistol lacks a factory optics cut and needs slide milling. Our [gunsmith guide](/blog/how-to-find-a-good-gunsmith) covers what actually requires a gunsmith versus owner-level work.",
    keywords: ["gunsmith", "red dot", "optics", "pistol", "install", "slide milling"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "How to Find a Good Gunsmith: Full Guide", href: "/blog/how-to-find-a-good-gunsmith" },
    ],
  },
  {
    id: "gunsmith-service-costs-2026",
    question: "How much should basic gunsmith services cost in 2026?",
    answer:
      "Rough guidance: sight installation, $40–$80; 1911 trigger job, $150–$400; barrel threading, $150–$300; Cerakote finish, $200–$500; headspacing, $40–$80. Prices well below these ranges warrant explanation.",
    keywords: ["gunsmith", "cost", "price", "2026", "trigger job", "cerakote", "headspacing"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "How to Find a Good Gunsmith: Full Guide", href: "/blog/how-to-find-a-good-gunsmith" },
      { label: "Find Local Dealers", href: "/dealers" },
    ],
  },
  {
    id: "marijuana-use-gun-ownership",
    question: "Can I own or buy a gun if I use marijuana?",
    answer:
      "Federal law bars an \"unlawful user\" of a controlled substance from possessing firearms, and marijuana is still a controlled substance under federal law even where a state has legalized it. In June 2026 the Supreme Court held in United States v. Hemani that the ban could not be applied to one regular marijuana user who was not shown to be dangerous, but it did not strike the law down. Form 4473 still asks about marijuana use, and a false answer is a separate crime. This is general information, not legal advice; talk to a lawyer licensed in your state before you buy. See our article on [Hemani and marijuana users](/blog/marijuana-users-gun-ownership-hemani-2026).",
    keywords: ["marijuana", "cannabis", "unlawful user", "Hemani", "4473", "922(g)(3)", "medical marijuana", "drug"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Marijuana Use and Gun Ownership After Hemani", href: "/blog/marijuana-users-gun-ownership-hemani-2026" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "private-property-no-guns-signs",
    question: "Can I carry into a store or restaurant that has a \"no guns\" sign?",
    answer:
      "It depends on your state. Property owners can generally exclude people who are carrying, and in some states, such as Texas, a sign meeting statutory requirements carries criminal penalties. In others, a sign is not a crime by itself, but refusing to leave after being asked can be criminal trespass. If an owner or employee asks you to leave, leave. The Supreme Court's June 2026 decision in Wolford v. Lopez struck down Hawaii's rule requiring owners' express permission for permit holders to carry onto property open to the public; it did not remove owners' right to exclude. See our article on [Wolford v. Lopez](/blog/wolford-v-lopez-carry-private-property-2026).",
    keywords: ["no guns sign", "private property", "Wolford", "store", "restaurant", "trespass", "30.06", "posted"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "After Wolford: Carrying Into Stores and Restaurants", href: "/blog/wolford-v-lopez-carry-private-property-2026" },
      { label: "State Carry Laws", href: "/carry-laws" },
    ],
  },

  // ── Legal Update / Buying (weekly cycle 2026-10-19 additions) ──
  {
    id: "buy-gun-as-gift",
    question: "Can I buy a gun as a gift for someone else?",
    answer:
      "Federal law allows a bona fide gift, but not a straw purchase. On ATF Form 4473, question 21.a asks whether you are the actual buyer. Per the form's instructions, you may answer yes when buying a firearm as a gift for another person, but a gift is not bona fide if the recipient gave you money or other items of value to buy it, or if the recipient is prohibited from having the firearm. If the recipient lives in another state, federal law generally requires the gift to go through a licensed dealer in the recipient's state (18 U.S.C. § 922(a)(5)). Age limits and state law can also change the answer. See the full guide for how these rules interact.",
    keywords: ["gift", "straw purchase", "Form 4473", "21.a", "buying for someone else", "holiday", "actual buyer"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Buying a Gun as a Gift: Straw Purchases and Form 4473", href: "/blog/buying-gun-as-gift-legal-2026" },
      { label: "Interstate Firearm Purchases: FFL Transfers", href: "/blog/interstate-firearm-purchases-ffl-transfer-2026" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "supreme-court-ar15-case",
    question: "Is the Supreme Court deciding whether AR-15 bans are constitutional?",
    answer:
      "Yes. The Court heard argument on December 2, 2026, in Khaya v. Cook County (No. 25-238, filed as Viramontes v. Cook County) and Grant v. Higgins (No. 25-566), consolidated challenges to bans on AR-15-style rifles. The Court deferred Cook County's request to dismiss the Illinois case as moot until argument; Grant v. Higgins presents the same question either way. The Court has not ruled, and laws currently in force remain in force unless a court has separately blocked them. The Court usually issues opinions by the end of its term in late June or early July. On December 16, 2026, it also agreed to hear New Jersey's magazine-limit case, Davenport v. ANJRPC (No. 26-452).",
    keywords: ["Supreme Court", "AR-15", "assault weapons ban", "Viramontes", "Khaya", "Grant v. Higgins", "oral argument", "December 2"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "The Supreme Court's AR-15 Ban Case", href: "/blog/supreme-court-ar15-ban-case-2026" },
      { label: "Virginia's Semi-Auto Sales Ban: Full Guide", href: "/blog/virginia-ar15-sales-ban-2026" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  // ── Legal Update / Buying (weekly cycle 2026-11-02 additions) ──
  {
    id: "new-york-body-armor-ruling",
    question: "Can I buy body armor in New York after the October 2026 court ruling?",
    answer:
      "No, as of November 22, 2026. On October 21, 2026, a federal judge in Heeter v. James (W.D.N.Y. No. 1:24-cv-623) held that New York's ban on body armor sales and purchases by people outside an \"eligible profession\" violates the Second Amendment and permanently enjoined enforcement of Penal Law §§ 270.21 and 270.22 and General Business Law § 396-eee as to sale and purchase. The state appealed on October 30, 2026, and on November 4 the court approved the parties' agreement to keep the ruling stayed while the appeal proceeds, tied to an expedited schedule in the Second Circuit. The Second Circuit granted that schedule on November 13, so the stay continues through the appeal. As of November 22, 2026, the law can still be enforced as written. See our [full explainer](/blog/new-york-body-armor-ban-struck-down-2026).",
    keywords: ["body armor", "bulletproof vest", "New York", "Heeter", "plate carrier", "270.21", "eligible profession"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "New York's Body Armor Ban Struck Down: What It Means", href: "/blog/new-york-body-armor-ban-struck-down-2026" },
      { label: "New York Gun Laws", href: "/new-york/gun-laws" },
    ],
  },
  {
    id: "body-armor-federal-law",
    question: "Does federal law restrict who can own body armor?",
    answer:
      "Yes, for one group. Under 18 U.S.C. § 931, a person convicted of a felony that is a crime of violence may not buy, own or possess body armor. There is an affirmative defense if the person's employer certified in writing, in advance, that the armor was necessary for lawful business activity and its use stayed within that work. State laws differ. New York restricted purchases to eligible professions in 2022, a law a federal court struck down in October 2026, subject to a short stay and any appeal. New York also separately makes it a crime to wear body armor while committing a violent felony with a firearm (Penal Law § 270.20(1)), which the ruling left in place.",
    keywords: ["body armor", "federal law", "931", "violent felony", "vest", "own"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "New York's Body Armor Ban Struck Down: What It Means", href: "/blog/new-york-body-armor-ban-struck-down-2026" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "nics-delayed-three-day-rule",
    question: "My background check came back \"delayed.\" When can the dealer transfer the gun?",
    answer:
      "A delay means NICS needs more time to research a possible match; it is not a denial. Under 18 U.S.C. § 922(t)(1)(B)(ii), if 3 business days (days your state's offices are open) pass without a denial, the dealer may transfer. ATF's regulation, 27 CFR 478.102, says the dealer \"may proceed,\" so the dealer is allowed to transfer but not required to, and some wait for a final answer. For buyers under 21, the wait can run to 10 business days if NICS flags a possible juvenile record. A check is good for 30 calendar days, after which the dealer must run a new one. State waiting periods and permits are separate. See our [guide to delayed checks](/blog/nics-background-check-delayed-what-happens-2026).",
    keywords: ["delayed", "NICS", "three day", "3 business days", "default proceed", "background check", "under 21", "30 days"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Background Check Delayed? Proceed, Delayed and the Three-Day Rule", href: "/blog/nics-background-check-delayed-what-happens-2026" },
      { label: "Firearm Waiting Periods by State", href: "/blog/firearm-waiting-periods" },
      { label: "Blog: First-Time Buyer's Guide", href: "/blog/first-time-gun-buyer-guide" },
    ],
  },
  {
    id: "nics-denial-appeal",
    question: "How do I find out why I was denied and challenge a NICS denial?",
    answer:
      "Get your NICS Transaction Number (NTN), or State Transaction Number if your state ran the check, from the dealer. Through the FBI's eDO portal (edo.cjis.gov) or by mail, you can request the reason for the denial, which the FBI says it must answer within five business days, and you can file a challenge with supporting documents and, ideally, fingerprints, which it must answer within 60 calendar days. Only denials can be challenged, not delays. If a state agency issued the denial, the FBI suggests contacting that agency first. A civil action under 18 U.S.C. § 925A is also available. If you are delayed or wrongly denied repeatedly, the FBI's Voluntary Appeal File (VAF) gives approved applicants a number (VPIN) to enter on Form 4473; it does not skip the background check. See our [guide to delays and denials](/blog/nics-background-check-delayed-what-happens-2026).",
    keywords: ["denied", "NICS", "appeal", "challenge", "VAF", "VPIN", "Voluntary Appeal File", "NTN", "925A"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Background Check Delayed? Proceed, Delayed and the Three-Day Rule", href: "/blog/nics-background-check-delayed-what-happens-2026" },
      { label: "The Federal Firearms Rights Restoration Program", href: "/blog/federal-firearms-rights-restoration-program-2026" },
    ],
  },
  {
    id: "washington-permit-to-purchase",
    question: "Do I need a permit to buy a gun in Washington?",
    answer:
      "Starting May 1, 2027, yes. Under HB 1163 (Chapter 370, Laws of 2025), a Washington dealer may not deliver any firearm until the buyer shows a valid permit to purchase firearms from the Washington State Patrol. Applicants submit fingerprints taken by their local law enforcement agency and proof of certified firearms safety training with live fire within the last five years (or an exemption). WSP must decide within 30 days, or 60 days for applicants without a Washington license or ID or recent residency. Permits last five years and are renewable. WSP expects to open applications in early 2027.",
    keywords: ["Washington", "permit to purchase", "P2P", "HB 1163", "WSP", "2027", "training", "fingerprints"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Washington's Permit to Purchase Starts May 1, 2027", href: "/blog/washington-permit-to-purchase-2027" },
      { label: "Washington Gun Laws", href: "/washington/gun-laws" },
    ],
  },
  {
    id: "cwd-carcass-out-of-state",
    question: "Can I bring a deer or elk home from a hunt in another state?",
    answer:
      "Usually only certain parts. Because of chronic wasting disease, many states ban importing whole cervid carcasses or high-risk parts such as the head and spinal cord. Minnesota, for example, bars whole deer, elk, moose and caribou carcasses from anywhere outside the state and allows deboned or cut-and-wrapped meat, quarters without spine or head, hides, teeth, clean skull plates with antlers, and finished mounts. The state where you hunted may have its own movement rules too. Check both before you leave, and plan to debone or quarter the animal before crossing state lines.",
    keywords: ["CWD", "chronic wasting disease", "carcass", "import", "deer", "elk", "out of state", "hunting trip"],
    category: "Hunting",
    relatedLinks: [
      { label: "Driving to an Out-of-State Hunt: Your Rifle and CWD Carcass Rules", href: "/blog/out-of-state-hunt-rifle-transport-cwd-carcass-rules" },
      { label: "Hunting License Guide", href: "/blog/hunting-license-guide-2025-2026" },
    ],
  },
  // ── Gun Laws / Hunting (weekly cycle 2026-11-17 additions) ──
  {
    id: "massachusetts-question-9",
    question: "Did Massachusetts repeal its 2024 gun law?",
    answer:
      "No. Question 9 on the November 3, 2026 ballot asked whether to keep Chapter 135 of the Acts of 2024. A yes vote kept it, and voters approved it, roughly two-thirds yes according to the Associated Press. The law has been in effect since October 2, 2024 and stays in force. Separately, on October 20, 2026 the Supreme Judicial Court upheld the rule that you must be 21 to get a license to carry in Commonwealth v. Thomson.",
    keywords: ["Massachusetts", "Question 9", "Chapter 135", "referendum", "age 21", "license to carry", "Thomson", "SJC"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Massachusetts Kept Its 2024 Gun Law: Question 9 and the Age-21 Ruling", href: "/blog/massachusetts-gun-law-2026-question-9-age-21-ruling" },
      { label: "Massachusetts Gun Laws", href: "/massachusetts/gun-laws" },
    ],
  },
  {
    id: "unserialized-ghost-gun-laws-2027",
    question: "Is it legal to own a homemade gun without a serial number?",
    answer:
      "Federal law generally allows an unlicensed person to make a firearm for personal use, but a growing number of states ban unserialized firearms. Two more start January 1, 2027. Maine bans possessing, importing or transferring an unserialized firearm, frame or receiver, with a route to have a dealer serialize it. Virginia bans making, buying, selling or transferring unserialized firearms on January 1, 2027, and bans possessing them starting July 1, 2027. Check your state's law, and if it requires serialization, contact a licensed dealer before the deadline.",
    keywords: ["ghost gun", "unserialized", "serial number", "homemade", "privately made firearm", "80% lower", "Maine", "Virginia", "2027"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "New Gun Laws Taking Effect January 1, 2027", href: "/blog/new-gun-laws-january-1-2027" },
      { label: "State Gun Law Guides", href: "/states" },
    ],
  },
  {
    id: "california-ccw-three-years",
    question: "How long is a California concealed carry license valid?",
    answer:
      "Starting January 1, 2027, a standard California CCW license may be valid for up to three years instead of two, under AB 1948 (Chapter 44, Statutes of 2026). The 90-day employment-based license is unchanged. A license issued before then keeps its existing expiration date.",
    keywords: ["California", "CCW", "concealed carry license", "AB 1948", "three years", "renewal", "2027"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "New Gun Laws Taking Effect January 1, 2027", href: "/blog/new-gun-laws-january-1-2027" },
      { label: "California Gun Laws", href: "/california/gun-laws" },
    ],
  },
  {
    id: "california-archery-deer-firearm",
    question: "Can I carry a handgun while bowhunting deer in California?",
    answer:
      "Starting January 1, 2027, the archery-season ban on possessing a firearm while hunting deer is gone. AB 1912 (Chapter 132, Statutes of 2026) amended Fish and Game Code section 4370. Deer must still be taken with a bow during archery season, and the firearm can't be used to take deer. You still need to be lawfully allowed to carry the firearm under California's carry and transport rules.",
    keywords: ["California", "archery", "bowhunting", "deer", "AB 1912", "handgun", "carry", "4370"],
    category: "Hunting",
    relatedLinks: [
      { label: "New Gun Laws Taking Effect January 1, 2027", href: "/blog/new-gun-laws-january-1-2027" },
      { label: "Hunting", href: "/hunting" },
    ],
  },
  {
    id: "buy-handgun-out-of-state-fifth-circuit",
    question: "Can I buy a handgun directly from a dealer in another state now?",
    answer: "Generally no. Federal law still bars a dealer from selling a handgun to a resident of another state, so the purchase goes through a dealer in your home state. On September 18, 2026, the Fifth Circuit held those restrictions unconstitutional in Elite Precision Customs v. ATF, but the ruling binds only federal courts in Texas, Louisiana and Mississippi, the judgment is in favor of the four plaintiffs, and who else it covers is unsettled as of November 22, 2026. Rifles and shotguns are different: a dealer may sell one in person to a resident of any state if the sale complies with both states' laws. See our [explainer](/blog/fifth-circuit-interstate-handgun-purchase-ban-2026).",
    keywords: ["out of state", "interstate", "handgun", "Elite Precision", "922(b)(3)", "FFL transfer", "Fifth Circuit"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "The Fifth Circuit's Interstate Handgun Ruling", href: "/blog/fifth-circuit-interstate-handgun-purchase-ban-2026" },
      { label: "Interstate Purchases and FFL Transfers", href: "/blog/interstate-firearm-purchases-ffl-transfer-2026" },
    ],
  },
  {
    id: "ammunition-background-check-states",
    question: "Do I need a background check or license to buy ammunition?",
    answer: "Not under federal law, which has age limits for dealer sales (18 for rifle and shotgun ammunition, 21 for other ammunition) and bars prohibited persons from possessing ammunition, but no background check. Some states add their own rules: California requires a state eligibility check for every purchase, New York requires sellers to run a state background check, and Illinois (FOID card), Massachusetts (FID or LTC), New Jersey (for handgun ammunition) and Connecticut require a license or certificate to buy. California's check is being challenged in Rhode v. Bonta; as of November 22, 2026 it remains in effect. See our [state guide](/blog/ammunition-laws-by-state-2026).",
    keywords: ["ammunition", "ammo", "background check", "FOID", "Rhode v. Bonta", "buy ammo online", "age"],
    category: "Buying Your First Firearm",
    relatedLinks: [
      { label: "Ammunition Laws by State (2026)", href: "/blog/ammunition-laws-by-state-2026" },
    ],
  },
  {
    id: "ghost-gun-80-percent-lower-legal",
    question: "Is it legal to buy an 80% lower or build a gun at home?",
    answer: "Under federal law, a person who isn't prohibited from having guns may build a firearm for personal use without a license or serial number, but ATF's 2022 rule treats many unfinished frames, receivers and parts kits as firearms, so they are sold through licensed dealers with a serial number and a background check. The Supreme Court upheld that rule on its face in 2025 (Bondi v. VanDerStok). A Texas federal court blocked it in August 2026 for Defense Distributed, the Second Amendment Foundation and its members, and the government has appealed. Many states, including California, New York, New Jersey and Washington, ban or restrict unserialized firearms, and Maine and Virginia add bans in 2027. Check your state's law first. See our [ghost gun explainer](/blog/ghost-guns-80-percent-lowers-vanderstok-state-laws-2026).",
    keywords: ["ghost gun", "80% lower", "unfinished receiver", "build kit", "VanDerStok", "privately made firearm", "serial number", "3D printed"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Ghost Guns After VanDerStok", href: "/blog/ghost-guns-80-percent-lowers-vanderstok-state-laws-2026" },
      { label: "New Gun Laws on January 1, 2027", href: "/blog/new-gun-laws-january-1-2027" },
    ],
  },
  {
    id: "restraining-order-gun-ban",
    question: "Can I keep my guns if I'm served with a restraining order?",
    answer: "It depends on the order. Federal law (18 U.S.C. 922(g)(8)) bars possessing firearms or ammunition while you are subject to an order issued after a hearing you had notice of, that protects an intimate partner (a spouse, ex-spouse, co-parent or current or former cohabitant) or a child, and that includes a credible-threat finding or explicitly bars the use of force. The Supreme Court upheld that ban in United States v. Rahimi (2024). Temporary ex parte orders don't trigger the federal ban, but many state laws reach them, cover dating partners, and set surrender deadlines; California's is within 24 hours of service. Read the order and talk to a lawyer. See our [guide](/blog/domestic-violence-restraining-order-gun-ban-rahimi).",
    keywords: ["restraining order", "protective order", "Rahimi", "922(g)(8)", "domestic violence", "surrender firearms", "922(g)(9)"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Restraining Orders and Guns After Rahimi", href: "/blog/domestic-violence-restraining-order-gun-ban-rahimi" },
      { label: "Red Flag Laws (ERPOs)", href: "/blog/red-flag-laws-erpos" },
    ],
  },
  {
    id: "gun-in-car",
    question: "Can I keep a handgun in my car without a permit?",
    answer: "It depends on the state. Many permitless-carry states allow it, sometimes with conditions; Texas, for example, requires a handgun in plain view in a vehicle to be holstered. Some states let anyone who may legally have a handgun keep it in a closed container or compartment, as Virginia does. Pennsylvania requires a license to carry a firearm in a vehicle, and California generally requires a handgun to be unloaded and locked in the trunk or a locked container unless you hold a California license. When you drive through a state that doesn't honor your permit, federal law (18 U.S.C. 926A) protects transport if the gun is unloaded and not accessible from the passenger compartment. See our [guide to carrying in your car](/blog/carrying-a-gun-in-your-car-state-laws).",
    keywords: ["car", "vehicle", "glove box", "console", "transport", "926A", "FOPA", "road trip", "trunk"],
    category: "Travel & Transport",
    relatedLinks: [
      { label: "Carrying a Gun in Your Car", href: "/blog/carrying-a-gun-in-your-car-state-laws" },
      { label: "Concealed Carry Reciprocity", href: "/blog/concealed-carry-reciprocity-states" },
    ],
  },
  {
    id: "celebratory-gunfire",
    question: "Is it illegal to fire a gun into the air on New Year's Eve?",
    answer: "Often, yes. There is no single federal law, but many states and cities prohibit it. Arizona's Shannon's Law (A.R.S. 13-3107) makes negligently discharging a firearm within or into city limits a class 6 felony, Texas makes reckless discharge in cities of 100,000 or more a Class A misdemeanor (Penal Code 42.12), and Florida bans discharge in public places and reckless discharge on residential property (Fla. Stat. 790.15). Elsewhere it can be charged as reckless endangerment, unlawful discharge or under a city ordinance, and as assault or homicide if a falling bullet hurts someone. See our [guide to celebratory gunfire laws](/blog/celebratory-gunfire-new-years-laws).",
    keywords: ["celebratory gunfire", "New Year's Eve", "Fourth of July", "Shannon's Law", "discharge", "firing into the air", "falling bullet"],
    category: "Safety & Storage",
    relatedLinks: [
      { label: "Celebratory Gunfire Laws", href: "/blog/celebratory-gunfire-new-years-laws" },
      { label: "Firearm Storage Laws by State", href: "/blog/firearm-storage-laws-state-2026" },
    ],
  },
  {
    id: "virginia-recognizes-out-of-state-permit",
    question: "Does Virginia still honor my out-of-state concealed carry permit?",
    answer: "Yes, through June 30, 2027. Virginia ended its 14 written reciprocity agreements in December 2026, but Va. Code § 18.2-308.014 still recognizes a valid permit from any state if you are at least 21, carry government photo ID, show both on request and have never had a Virginia permit revoked. From July 1, 2027, Virginia will honor only permits from states the Attorney General lists as substantially similar, and the list was not yet published as of December 27, 2026. Virginia permit holders should check each destination state, because some states honored Virginia permits only by agreement. See our [explainer](/blog/virginia-concealed-carry-reciprocity-2027).",
    keywords: ["Virginia", "reciprocity", "recognition", "out-of-state permit", "July 1, 2027", "SB 115", "Pennsylvania"],
    category: "Concealed Carry",
    relatedLinks: [
      { label: "Virginia's Reciprocity Changes", href: "/blog/virginia-concealed-carry-reciprocity-2027" },
      { label: "Virginia Gun Laws", href: "/virginia/gun-laws" },
      { label: "Concealed Carry Reciprocity Guide", href: "/blog/concealed-carry-reciprocity-states" },
    ],
  },
  {
    id: "oregon-measure-114-in-effect",
    question: "Is Oregon's Measure 114 in effect?",
    answer: "Not yet. On December 3, 2026 the Oregon Supreme Court upheld most of Measure 114 under the state constitution, including the permit to purchase and the 10-round magazine limit (narrowed to magazines that currently hold more than 10 rounds), and struck the training course and proficiency test. HB 4145 (Oregon Laws 2026, chapter 120) makes the permit and magazine provisions apply only from January 1, 2028. Until then, no permit to purchase or magazine limit applies in Oregon. See our [explainer](/blog/oregon-measure-114-supreme-court-ruling-2026).",
    keywords: ["Oregon", "Measure 114", "permit to purchase", "magazine", "10 rounds", "HB 4145", "2028"],
    category: "Gun Laws",
    relatedLinks: [
      { label: "Oregon's Measure 114 Ruling", href: "/blog/oregon-measure-114-supreme-court-ruling-2026" },
      { label: "Oregon Gun Laws", href: "/oregon/gun-laws" },
      { label: "Magazine Capacity Limits by State", href: "/blog/magazine-capacity-limits-by-state-2026" },
    ],
  },
];

export function getFaqsByCategory(category: string): FaqEntry[] {
  return faqData.filter((faq) => faq.category === category);
}

export function getFaqById(id: string): FaqEntry | undefined {
  return faqData.find((faq) => faq.id === id);
}
