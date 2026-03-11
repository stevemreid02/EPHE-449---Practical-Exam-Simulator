import { useState, useEffect, useRef } from "react";

const CASE_STUDIES = [
  {
    id: 1,
    scenario: `The client is 68 years old and is two weeks post left total knee replacement. They have been cleared by their surgeon for outpatient rehabilitation and report mild swelling and stiffness in the operative knee. They are ambulating with a cane and their pain is well-managed at 3/10. Introduce yourself and your role, then administer a Manual Muscle Test of the left Knee Extensors and Knee Flexors. Grade each movement bilaterally and document your findings.`,
    test: "Manual Muscle Test – Knee Extensors & Flexors",
    tags: ["Post-surgical", "Knee", "MMT"],
  },
  {
    id: 2,
    scenario: `The client is 82 years old and has been referred for a falls risk assessment following two unwitnessed falls at home in the past month. They live alone, use no assistive device, and their family reports increasing unsteadiness on stairs. Their physician has already administered the MoCA earlier today. Introduce yourself, explain what you will be doing, then administer the Timed Up and Go (TUG) test. Record the time and note any observable gait deviations.`,
    test: "Timed Up and Go (TUG)",
    tags: ["Falls Risk", "Balance", "TUG"],
  },
  {
    id: 3,
    scenario: `The client is 75 years old and is recovering from a right hip fracture repaired with an ORIF six weeks ago. They have been progressing well through inpatient rehabilitation and have just been transitioned to outpatient care. Their surgeon has cleared them for weight bearing as tolerated. Introduce yourself, orient the client to the session, and administer the 30-Second Chair Stand Test. Record the number of completed stands and note any compensatory strategies observed.`,
    test: "30-Second Chair Stand (Sit to Stand)",
    tags: ["Post-surgical", "Hip", "Functional Strength"],
  },
  {
    id: 4,
    scenario: `The client is 71 years old and has been referred to your program following a mild ischemic stroke three months ago. They present with mild left-sided weakness and some difficulty with fine motor tasks in the left hand. Their neurologist has noted no significant cognitive concerns. Introduce yourself, then administer a Grip Strength test bilaterally using a dynamometer. Record three trials per hand and calculate the mean for each side.`,
    test: "Grip Strength",
    tags: ["Neurological", "Stroke", "Upper Extremity"],
  },
  {
    id: 5,
    scenario: `The client is 79 years old and has a diagnosis of moderate Parkinson's disease. They report freezing episodes when initiating gait and difficulty turning. They have been enrolled in your exercise program for two months. Their regular occupational therapist, Sandra, has already completed cognitive screening with the client today. Introduce yourself and administer the Timed Up and Go (TUG) test. Note any freezing, festination, or postural instability observed during the task.`,
    test: "Timed Up and Go (TUG)",
    tags: ["Neurological", "Parkinson's", "Gait"],
  },
  {
    id: 6,
    scenario: `The client is 84 years old and presents with a history of generalised deconditioning following a prolonged hospital stay for pneumonia. They have been living in a residential aged care facility for one year and spend most of their day seated. They are alert, cooperative, and have no current musculoskeletal complaints. Introduce yourself and administer the 30-Second Chair Stand Test. Use a standard armchair without arms if possible, and record the total number of full stands completed in 30 seconds.`,
    test: "30-Second Chair Stand (Sit to Stand)",
    tags: ["Deconditioning", "Aged Care", "Functional Strength"],
  },
  {
    id: 7,
    scenario: `The client is 69 years old and is four weeks post surgical repair of a right ankle fracture (bimalleolar). They have been non-weight bearing and are now cleared for progressive weight bearing. They report significant weakness and stiffness in the ankle and foot. Introduce yourself, explain the assessment, and administer a Manual Muscle Test of the right Ankle Dorsiflexors and Plantarflexors. Grade each movement and compare to the unaffected left side.`,
    test: "Manual Muscle Test – Ankle Dorsiflexors & Plantarflexors",
    tags: ["Post-surgical", "Ankle", "MMT"],
  },
  {
    id: 8,
    scenario: `The client is 77 years old and has a long-standing diagnosis of right hip osteoarthritis. They report pain with prolonged walking and difficulty getting in and out of the car. They have declined surgical intervention and are seeking conservative management. Their GP has recently completed a cognitive assessment. Introduce yourself and administer a Manual Muscle Test of the right Hip Abductors and Hip Adductors. Grade each and note any pain provocation during testing.`,
    test: "Manual Muscle Test – Hip Abductors & Adductors",
    tags: ["Osteoarthritis", "Hip", "MMT"],
  },
  {
    id: 9,
    scenario: `The client is 85 years old and has a new referral for cognitive screening following family concerns about memory lapses and word-finding difficulties over the past six months. They live with their spouse, are independent with basic ADLs, and have no history of diagnosed neurological conditions. Introduce yourself and your role clearly, then administer the Montreal Cognitive Assessment (MoCA). Ensure the environment is quiet and free from distractions.`,
    test: "Montreal Cognitive Assessment (MoCA)",
    tags: ["Cognitive", "Screening", "MoCA"],
  },
  {
    id: 10,
    scenario: `The client is 66 years old and has undergone a left total hip replacement three weeks ago. They are attending their first outpatient physiotherapy session. They report feeling "wobbly" when walking and lack confidence on stairs. Your colleague, James, will escort the client back to the waiting area after your session. Introduce yourself and administer a Manual Muscle Test of the left Hip Flexors and Hip Extensors. Grade each movement and document any pain or compensation noted.`,
    test: "Manual Muscle Test – Hip Flexors & Extensors",
    tags: ["Post-surgical", "Hip", "MMT"],
  },
  {
    id: 11,
    scenario: `The client is 73 years old and has recently been diagnosed with early-stage Alzheimer's disease. They have been referred to your program to establish a baseline before commencing a structured exercise intervention. A family member is present and has consented to the assessment. Your co-worker has already conducted the TUG test with the client. Introduce yourself warmly, orient the client, and administer the Montreal Cognitive Assessment (MoCA). Document the total score and any subtest findings of note.`,
    test: "Montreal Cognitive Assessment (MoCA)",
    tags: ["Cognitive", "Alzheimer's", "MoCA"],
  },
  {
    id: 12,
    scenario: `The client is 70 years old and is a retired tradesperson presenting with bilateral grip weakness and fatigue in the hands. They have a diagnosis of rheumatoid arthritis affecting the wrists and metacarpophalangeal joints. They report difficulty opening jars and holding tools. Introduce yourself and administer a Grip Strength test bilaterally. Use a Jamar dynamometer set to handle position 2, complete three trials per hand, and document the mean of each side. Note any pain or joint deformity observed.`,
    test: "Grip Strength",
    tags: ["Rheumatoid Arthritis", "Upper Extremity", "Grip"],
  },
  {
    id: 13,
    scenario: `The client is 80 years old and has a diagnosis of lumbar spinal stenosis with referred symptoms down both legs. They report difficulty walking more than one block and experience heaviness and weakness in both lower limbs. They use a wheeled walker. Their treating physician has completed a full neurological screen. Introduce yourself and administer a Manual Muscle Test of the bilateral Knee Extensors (Quadriceps). Grade each side and document any differences in strength or symptom provocation.`,
    test: "Manual Muscle Test – Knee Extensors",
    tags: ["Neurological", "Spinal", "MMT"],
  },
  {
    id: 14,
    scenario: `The client is 58 years old and is recovering from a left ACL reconstruction performed eight weeks ago. They are a recreational runner aiming to return to sport. They have progressed through early rehabilitation and are now entering the strengthening phase. Your colleague, Dr. Pham, has reviewed their imaging today. Introduce yourself and administer a Manual Muscle Test of the left Knee Flexors (Hamstrings) and left Knee Extensors (Quadriceps). Grade each movement and compare to the uninvolved right side.`,
    test: "Manual Muscle Test – Knee Flexors & Extensors",
    tags: ["Post-surgical", "Knee", "Return to Sport", "MMT"],
  },
  {
    id: 15,
    scenario: `The client is 76 years old and presents with a history of recurrent falls and balance difficulties. They live in a retirement village and are keen to remain independent. They have no current musculoskeletal injuries and their cognition is intact per last month's MoCA. They do not use an assistive device at present. Introduce yourself, explain the assessment process, and administer the Timed Up and Go (TUG) test followed by the 30-Second Chair Stand Test. Record results for both assessments.`,
    test: "Timed Up and Go (TUG) & 30-Second Chair Stand",
    tags: ["Falls Risk", "Balance", "Functional Strength"],
  },
  {
    id: 16,
    scenario: `The client is 63 years old and is attending for a post-cardiac rehabilitation assessment following a myocardial infarction eight weeks ago. They have been cleared for moderate exercise and report improving energy levels. They work a desk job and were previously sedentary. Grip strength was identified as a baseline outcome measure by the referring cardiologist. Introduce yourself, explain the purpose of today's assessment, and administer the Grip Strength test bilaterally. Record three trials per hand using a standard dynamometer and calculate the mean.`,
    test: "Grip Strength",
    tags: ["Cardiac", "Rehabilitation", "Grip"],
  },
  {
    id: 17,
    scenario: `The client is 72 years old and has a diagnosis of Type 2 diabetes with peripheral neuropathy affecting both feet. They report weakness when pushing off the floor and difficulty walking on uneven ground. They have recently had a comprehensive foot examination from their podiatrist, who has flagged ankle weakness. Introduce yourself and administer a Manual Muscle Test of the bilateral Ankle Dorsiflexors, Plantarflexors, and Evertors. Grade each movement and document any sensory findings noted during positional changes.`,
    test: "Manual Muscle Test – Ankle Dorsiflexors, Plantarflexors & Evertors",
    tags: ["Neurological", "Diabetes", "Ankle", "MMT"],
  },
  {
    id: 18,
    scenario: `The client is 88 years old and resides in a memory care facility. Staff have noted a recent decline in mobility and increased reliance on staff for transfers. The client has a diagnosis of moderate vascular dementia. Their care team has asked for a functional mobility assessment. Introduce yourself clearly and simply, orient the client to what you will be doing, and administer the Timed Up and Go (TUG) test with a gait belt applied. Note the time, any unsafe movement patterns, and the level of assistance required.`,
    test: "Timed Up and Go (TUG)",
    tags: ["Dementia", "Aged Care", "Mobility", "TUG"],
  },
];

const TEST_REFERENCES = {
  "Grip Strength": {
    purpose: "Measures isometric hand grip force as an indicator of overall upper limb strength and general health.",
    procedure: [
      "Seat client with elbow at 90°, forearm neutral, wrist in slight extension.",
      "Set dynamometer to handle position 2 (standard).",
      "Administer 3 trials per hand with 30–60 second rest between trials.",
      "Record each trial; calculate the mean for each hand.",
      "Compare to normative values by age and sex.",
    ],
    grading: "Reported in kilograms (kg) or pounds (lbs). Normative values vary by age/sex — consult reference chart. Low grip strength (<26 kg men / <16 kg women) may indicate sarcopenia.",
  },
  "30-Second Chair Stand (Sit to Stand)": {
    purpose: "Assesses lower extremity muscle strength and endurance relevant to functional mobility.",
    procedure: [
      "Use a standard chair (seat height ~43 cm) against a wall.",
      "Client starts seated, arms crossed over chest.",
      "On 'Go', client stands fully and returns to seated position repeatedly for 30 seconds.",
      "Count total number of full stands completed.",
      "Stop if client loses balance or cannot safely continue.",
    ],
    grading: "Count full stands only. Compare to normative values by age/sex. E.g., average for 75–79 year olds: 11–14 stands (women) / 12–15 stands (men).",
  },
  "Timed Up and Go (TUG)": {
    purpose: "Assesses functional mobility, dynamic balance, and fall risk in older adults.",
    procedure: [
      "Client starts seated in a standard chair with back resting against back of chair.",
      "On 'Go', client stands, walks 3 metres to a marked line, turns, walks back, and sits down.",
      "Timing starts on 'Go' and stops when client's back contacts the chair.",
      "Client uses their regular footwear and any usual assistive device.",
      "Administer one practice trial followed by two timed trials.",
    ],
    grading: "<10 sec: freely mobile. 10–19 sec: mostly independent. 20–29 sec: variable mobility. ≥30 sec: impaired mobility, high fall risk.",
  },
  "Manual Muscle Test – Knee Extensors & Flexors": {
    purpose: "Assesses strength of the quadriceps (extensors) and hamstrings (flexors) for knee function.",
    procedure: [
      "Extensors (Quads): Client seated at edge of plinth. Stabilise thigh. Ask client to straighten knee fully.",
      "Flexors (Hamstrings): Client prone or seated. Ask client to bend knee toward buttock.",
      "Apply resistance progressively at the distal leg.",
      "Test bilaterally and document grade for each side.",
    ],
    grading: "0 – No contraction | 1 – Flicker/trace | 2 – Full ROM gravity-eliminated | 3 – Full ROM against gravity | 4 – Full ROM against moderate resistance | 5 – Full ROM against full resistance (normal)",
  },
  "Manual Muscle Test – Knee Extensors": {
    purpose: "Assesses quadriceps strength essential for standing, stair climbing, and gait.",
    procedure: [
      "Client seated at edge of plinth, thigh supported.",
      "Stabilise thigh proximally.",
      "Ask client to extend the knee to full range.",
      "Apply resistance at the distal anterior leg.",
      "Test bilaterally and document grade.",
    ],
    grading: "0 – No contraction | 1 – Flicker/trace | 2 – Full ROM gravity-eliminated | 3 – Full ROM against gravity | 4 – Full ROM against moderate resistance | 5 – Normal",
  },
  "Manual Muscle Test – Knee Flexors & Extensors": {
    purpose: "Assesses hamstring and quadriceps strength for knee stability and functional movement.",
    procedure: [
      "Extensors (Quads): Client seated, stabilise thigh, resist knee extension at distal leg.",
      "Flexors (Hamstrings): Client prone, stabilise pelvis, resist knee flexion at posterior distal leg.",
      "Grade each movement separately.",
      "Test bilaterally — compare involved vs. uninvolved limb.",
    ],
    grading: "0 – No contraction | 1 – Flicker | 2 – Active movement, gravity-eliminated | 3 – Movement against gravity | 4 – Movement against moderate resistance | 5 – Normal strength",
  },
  "Manual Muscle Test – Ankle Dorsiflexors & Plantarflexors": {
    purpose: "Assesses strength of tibialis anterior (dorsiflexion) and gastrocnemius/soleus (plantarflexion).",
    procedure: [
      "Dorsiflexion: Client supine or long sitting. Stabilise the leg above the ankle. Ask client to pull toes up toward the shin. Resist at dorsum of foot.",
      "Plantarflexion: Client supine. Stabilise leg. Ask client to point foot downward. Resist at plantar surface of foot.",
      "Assess bilaterally. Note any pain or crepitus.",
    ],
    grading: "0 – No contraction | 1 – Visible/palpable flicker | 2 – Full ROM gravity-eliminated | 3 – Full ROM against gravity | 4 – Against moderate resistance | 5 – Normal",
  },
  "Manual Muscle Test – Ankle Dorsiflexors, Plantarflexors & Evertors": {
    purpose: "Comprehensive ankle assessment covering TA, gastroc/soleus, and peroneals.",
    procedure: [
      "Dorsiflexion: Supine, resist at dorsum of foot as client pulls toes up.",
      "Plantarflexion: Supine, resist at plantar foot as client points toes.",
      "Eversion: Supine, foot over edge. Ask client to turn sole outward. Resist at lateral border of foot.",
      "Grade each movement bilaterally.",
    ],
    grading: "0 – No contraction | 1 – Flicker | 2 – Full ROM gravity-eliminated | 3 – Full ROM against gravity | 4 – Against moderate resistance | 5 – Normal",
  },
  "Manual Muscle Test – Hip Abductors & Adductors": {
    purpose: "Assesses gluteus medius (abductors) and hip adductors for pelvic stability and gait.",
    procedure: [
      "Abductors: Client side-lying, tested leg uppermost. Stabilise pelvis. Ask client to lift leg toward ceiling. Resist at lateral thigh.",
      "Adductors: Client side-lying, tested leg lower. Support upper leg. Ask client to lift lower leg up. Resist at medial thigh.",
      "Grade each direction bilaterally.",
    ],
    grading: "0 – No contraction | 1 – Flicker | 2 – Full ROM gravity-eliminated | 3 – Full ROM against gravity | 4 – Against moderate resistance | 5 – Normal",
  },
  "Manual Muscle Test – Hip Flexors & Extensors": {
    purpose: "Assesses iliopsoas (flexion) and gluteus maximus (extension) for gait and functional mobility.",
    procedure: [
      "Flexors: Client seated or supine. Ask client to lift thigh toward abdomen. Resist at anterior distal thigh.",
      "Extensors: Client prone. Ask client to lift thigh off the table. Resist at posterior distal thigh.",
      "Grade each movement. Note pain or compensation (e.g., lumbar extension).",
    ],
    grading: "0 – No contraction | 1 – Flicker | 2 – Full ROM gravity-eliminated | 3 – Full ROM against gravity | 4 – Against moderate resistance | 5 – Normal",
  },
  "Montreal Cognitive Assessment (MoCA)": {
    purpose: "Screens for mild cognitive impairment (MCI) and early dementia across multiple cognitive domains.",
    procedure: [
      "Use the official MoCA form (version 8.1 or current licensed version).",
      "Ensure a quiet, private environment.",
      "Administer all subtests in order: visuospatial/executive, naming, memory, attention, language, abstraction, delayed recall, orientation.",
      "Score each subtest according to the standardised instructions.",
      "Add 1 point if client has ≤12 years of formal education.",
    ],
    grading: "Total /30. ≥26: Normal cognition. 18–25: Mild cognitive impairment. 10–17: Moderate impairment. <10: Severe impairment. Certification required to administer — ensure you are MoCA-certified.",
  },
  "Timed Up and Go (TUG) & 30-Second Chair Stand": {
    purpose: "Combined assessment of functional mobility, fall risk, and lower limb strength.",
    procedure: [
      "Administer TUG first: client stands from chair, walks 3m, turns, returns, sits. Record time.",
      "Allow 2–3 minutes rest.",
      "Administer Chair Stand: client completes as many full stands as possible in 30 seconds, arms crossed.",
      "Use the same standard chair for both tests.",
    ],
    grading: "TUG: <10 sec normal mobility; ≥12 sec elevated fall risk. Chair Stand: compare total stands to age/sex normative values.",
  },
};

const tagColors = {
  "Post-surgical": "#2a7d6b",
  Knee: "#3b6fa0",
  Ankle: "#6b4fa0",
  Hip: "#a05f2a",
  MMT: "#2a5a7d",
  "Falls Risk": "#c0392b",
  Balance: "#16a085",
  TUG: "#7d3b6f",
  Deconditioning: "#7f8c8d",
  "Aged Care": "#6c757d",
  "Functional Strength": "#27ae60",
  Neurological: "#8e44ad",
  Stroke: "#c0392b",
  "Upper Extremity": "#2980b9",
  "Parkinson's": "#8e44ad",
  Gait: "#16a085",
  Cognitive: "#d35400",
  Screening: "#e67e22",
  MoCA: "#d35400",
  "Alzheimer's": "#c0392b",
  Osteoarthritis: "#7f8c8d",
  Cardiac: "#c0392b",
  Rehabilitation: "#27ae60",
  Grip: "#2980b9",
  "Rheumatoid Arthritis": "#8e44ad",
  Spinal: "#6c757d",
  "Return to Sport": "#27ae60",
  Diabetes: "#e67e22",
  Dementia: "#c0392b",
  Mobility: "#16a085",
};

export default function App() {
  const [currentCase, setCurrentCase] = useState(null);
  const [showReference, setShowReference] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [history, setHistory] = useState([]);
  const cardRef = useRef(null);

  const getRandomCase = () => {
    const available = CASE_STUDIES.filter(
      (c) => !history.includes(c.id) || history.length >= CASE_STUDIES.length
    );
    const pool =
      available.length > 0
        ? available
        : CASE_STUDIES.filter((c) => c.id !== currentCase?.id);
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const loadNewCase = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setShowReference(false);
    setTimeout(() => {
      const next = getRandomCase();
      setCurrentCase(next);
      setHistory((prev) => {
        const updated = [...prev, next.id];
        return updated.length > CASE_STUDIES.length - 1
          ? updated.slice(-CASE_STUDIES.length + 1)
          : updated;
      });
      setIsAnimating(false);
    }, 350);
  };

  useEffect(() => {
    const first = CASE_STUDIES[Math.floor(Math.random() * CASE_STUDIES.length)];
    setCurrentCase(first);
    setHistory([first.id]);
  }, []);

  const ref = TEST_REFERENCES[currentCase?.test];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Source+Sans+3:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f5f2ed; font-family: 'Source Sans 3', sans-serif; }
        .app { min-height: 100vh; background: #f5f2ed; color: #1a1a2e; }
        .header { background: #1a2744; color: #f5f2ed; padding: 28px 40px 24px; display: flex; align-items: center; justify-content: space-between; border-bottom: 3px solid #c8a45e; }
        .header h1 { font-family: 'Playfair Display', serif; font-size: 1.7rem; font-weight: 700; color: #f5f2ed; }
        .header p { font-size: 0.82rem; font-weight: 300; color: #a0b4cc; margin-top: 3px; letter-spacing: 1px; text-transform: uppercase; }
        .header-badge { background: #c8a45e; color: #1a2744; font-size: 0.72rem; font-weight: 600; padding: 5px 12px; border-radius: 20px; letter-spacing: 0.8px; text-transform: uppercase; white-space: nowrap; }
        .main { max-width: 860px; margin: 0 auto; padding: 36px 24px 60px; }
        .controls { display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; flex-wrap: wrap; gap: 12px; }
        .section-label { font-size: 0.7rem; letter-spacing: 2px; text-transform: uppercase; color: #6b7a99; font-weight: 600; }
        .new-case-btn { background: #1a2744; color: #f5f2ed; border: none; padding: 12px 28px; font-family: 'Source Sans 3', sans-serif; font-size: 0.9rem; font-weight: 500; cursor: pointer; border-radius: 3px; letter-spacing: 0.5px; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
        .new-case-btn:hover { background: #2a3d6e; transform: translateY(-1px); }
        .new-case-btn:active { transform: translateY(0); }
        .card { background: #ffffff; border-radius: 4px; box-shadow: 0 2px 20px rgba(26,39,68,0.08), 0 1px 4px rgba(26,39,68,0.06); overflow: hidden; transition: opacity 0.35s, transform 0.35s; }
        .card.hidden { opacity: 0; transform: translateY(8px); }
        .card.visible { opacity: 1; transform: translateY(0); }
        .card-header { background: #1a2744; padding: 20px 32px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
        .case-number { font-size: 0.68rem; letter-spacing: 2px; color: #a0b4cc; text-transform: uppercase; }
        .tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .tag { font-size: 0.67rem; padding: 3px 9px; border-radius: 20px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; color: white; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.2); }
        .scenario-body { padding: 36px 36px 28px; }
        .scenario-label { font-size: 0.65rem; letter-spacing: 2.5px; text-transform: uppercase; color: #c8a45e; font-weight: 600; margin-bottom: 14px; }
        .scenario-text { font-family: 'Georgia', serif; font-size: 1.05rem; line-height: 1.85; color: #1a1a2e; }
        .divider { height: 1px; background: linear-gradient(to right, #e8e3da, transparent); margin: 0 36px; }
        .test-section { padding: 20px 36px 28px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
        .test-label { font-size: 0.65rem; letter-spacing: 2px; text-transform: uppercase; color: #6b7a99; font-weight: 600; margin-bottom: 4px; }
        .test-name { font-family: 'Playfair Display', serif; font-size: 1.15rem; color: #1a2744; font-weight: 600; }
        .ref-btn { background: transparent; border: 1.5px solid #1a2744; color: #1a2744; padding: 9px 20px; font-family: 'Source Sans 3', sans-serif; font-size: 0.82rem; font-weight: 500; cursor: pointer; border-radius: 3px; transition: all 0.2s; }
        .ref-btn:hover { background: #1a2744; color: #f5f2ed; }
        .reference-panel { border-top: 1px solid #e8e3da; background: #f9f7f4; padding: 28px 36px 32px; }
        .ref-panel-title { font-family: 'Playfair Display', serif; font-size: 1rem; color: #1a2744; margin-bottom: 18px; font-weight: 600; }
        .ref-section { margin-bottom: 18px; }
        .ref-section-label { font-size: 0.65rem; letter-spacing: 2px; text-transform: uppercase; color: #c8a45e; font-weight: 600; margin-bottom: 6px; }
        .ref-purpose { font-family: 'Georgia', serif; font-size: 0.92rem; color: #2a2a3e; line-height: 1.65; }
        .ref-steps { list-style: none; padding: 0; }
        .ref-steps li { display: flex; gap: 10px; font-size: 0.88rem; color: #2a2a3e; line-height: 1.6; padding: 5px 0; border-bottom: 1px solid #ede9e2; }
        .ref-steps li:last-child { border-bottom: none; }
        .step-num { color: #c8a45e; font-weight: 700; font-size: 0.8rem; min-width: 18px; padding-top: 1px; }
        .ref-grading { font-size: 0.87rem; color: #2a2a3e; line-height: 1.7; font-family: 'Georgia', serif; background: #fff; border-left: 3px solid #c8a45e; padding: 10px 14px; border-radius: 0 3px 3px 0; }
        .footer-note { text-align: center; margin-top: 32px; font-size: 0.75rem; color: #9aa0b0; letter-spacing: 0.5px; }
        @media (max-width: 600px) {
          .header { padding: 20px; }
          .header h1 { font-size: 1.3rem; }
          .scenario-body, .test-section, .reference-panel { padding-left: 20px; padding-right: 20px; }
          .divider { margin: 0 20px; }
          .card-header { padding: 16px 20px; }
        }
      `}</style>

      <div className="app">
        <header className="header">
          <div>
            <h1>Clinical Assessment Trainer</h1>
            <p>Exercise &amp; Allied Health Practice Scenarios</p>
          </div>
          <span className="header-badge">Simulation</span>
        </header>

        <main className="main">
          <div className="controls">
            <span className="section-label">Case Study Presentation</span>
            <button className="new-case-btn" onClick={loadNewCase}>
              <span style={{ fontSize: "1.1rem" }}>↻</span> New Case Study
            </button>
          </div>

          {currentCase && (
            <div ref={cardRef} className={`card ${isAnimating ? "hidden" : "visible"}`}>
              <div className="card-header">
                <span className="case-number">
                  Case #{String(currentCase.id).padStart(2, "0")} of {CASE_STUDIES.length}
                </span>
                <div className="tags">
                  {currentCase.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="scenario-body">
                <div className="scenario-label">Scenario</div>
                <p className="scenario-text">{currentCase.scenario}</p>
              </div>

              <div className="divider" />

              <div className="test-section">
                <div>
                  <div className="test-label">Assigned Assessment</div>
                  <div className="test-name">{currentCase.test}</div>
                </div>
                <button className="ref-btn" onClick={() => setShowReference((v) => !v)}>
                  {showReference ? "Hide Reference" : "Show Test Reference"}
                </button>
              </div>

              {showReference && ref && (
                <div className="reference-panel">
                  <div className="ref-panel-title">Test Administration Reference</div>

                  <div className="ref-section">
                    <div className="ref-section-label">Purpose</div>
                    <p className="ref-purpose">{ref.purpose}</p>
                  </div>

                  <div className="ref-section">
                    <div className="ref-section-label">Procedure</div>
                    <ol className="ref-steps">
                      {ref.procedure.map((step, i) => (
                        <li key={i}>
                          <span className="step-num">{i + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="ref-section" style={{ marginBottom: 0 }}>
                    <div className="ref-section-label">Grading / Interpretation</div>
                    <div className="ref-grading">{ref.grading}</div>
                  </div>
                </div>
              )}
            </div>
          )}

          <p className="footer-note">
            {CASE_STUDIES.length} unique case studies · For educational and training use only · Always follow current clinical guidelines
          </p>
        </main>
      </div>
    </>
  );
}
