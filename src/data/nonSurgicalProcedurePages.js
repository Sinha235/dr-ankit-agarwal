const h = (value) => ({ type: 'heading', value })
const s = (value) => ({ type: 'subhead', value })
const p = (value) => ({ type: 'para', value })
const bullets = (items) => ({ type: 'bullets', items })
const cards = (items) => ({ type: 'cards', items })
const flow = (value) => ({ type: 'flow', value })
const callout = (value) => ({ type: 'callout', value })
const steps = (steps) => ({ type: 'steps', steps })
const dodont = (doItems, dontItems) => ({ type: 'dodont', do: doItems, dont: dontItems })
const tbl = (headers, rows) => ({ type: 'table', headers, rows })
const faq = (items) => ({ type: 'faq', items })
const image = (src, alt) => ({ type: 'image', src, alt })

export const nonSurgicalProcedurePages = {
  'botox-fillers': {
    slug: 'botox-fillers',
    title: 'Botox & Fillers',
    intro:
      'Injectable treatments that soften expression lines and restore facial volume. The goal is never a frozen or overfilled face — it is a balanced, natural result planned around your anatomy.',
    heroImages: ['/BOTOX.png', '/BOTOX2.png'],
    treatments: [
      {
        id: 'botox',
        title: 'Botox',
        tagline: 'Soften the Lines. Keep the Expression.',
        cover: '/BOTOX.png',
        images: ['/BOTOX2.png'],
        intro: [
          'Botox is a minimally invasive injectable treatment used to temporarily relax selected facial muscles responsible for dynamic wrinkles — the lines that appear repeatedly when you smile, frown or raise your eyebrows. The aim is not to freeze the face, but to soften unwanted lines while preserving natural facial expression.',
        ],
        glance: [
          { label: 'Procedure Time', value: '10–20 minutes' },
          { label: 'Anaesthesia', value: 'Usually not required' },
          { label: 'Downtime', value: 'Minimal' },
          { label: 'Results Begin', value: 'Around 3–5 days' },
          { label: 'Peak Effect', value: 'Around 10–14 days' },
        ],
        blocks: [
          h('How does Botox work?'),
          p(
            'Every time you frown, smile or raise your eyebrows, specific facial muscles contract and fold the overlying skin. Over time, repeated movement can make these lines more noticeable. Botulinum toxin temporarily reduces the nerve signal reaching selected muscles.',
          ),
          flow('Less muscle contraction → Less skin folding → Softer expression lines'),
          p('The effect is temporary and gradually wears off as normal muscle activity returns.'),

          h('Where can Botox be used?'),
          image('/BOTOX2.png', 'Botox treatment areas'),
          cards([
            { title: 'Forehead Lines', text: 'Softens the horizontal lines that appear when raising the eyebrows.' },
            { title: 'Frown Lines', text: 'Treats the vertical lines between the eyebrows, commonly called "11 lines."' },
            { title: "Crow's Feet", text: 'Reduces fine lines appearing around the outer corners of the eyes during smiling.' },
            { title: 'Bunny Lines', text: 'Softens lines appearing along the sides of the nose.' },
            { title: 'Brow Positioning', text: 'Carefully placed injections may create a subtle improvement in eyebrow position in selected patients.' },
            { title: 'Gummy Smile', text: 'Small doses can reduce excessive elevation of the upper lip while smiling.' },
            { title: 'Chin Dimpling', text: 'Helps soften a prominent "orange-peel" appearance of the chin caused by an overactive mentalis muscle.' },
            { title: 'Masseter Reduction', text: 'Can reduce excessive masseter activity and may create a slimmer lower facial appearance in appropriately selected patients.' },
            { title: 'Platysmal Bands', text: 'Selected neck bands caused by active platysma muscle contraction can be softened.' },
          ]),

          h('Botox is not just for wrinkles'),
          p('Botulinum toxin may also be used for selected functional concerns.'),
          s('Excessive Sweating'),
          p('It can temporarily reduce excessive sweating in areas such as the:'),
          bullets(['Underarms', 'Palms', 'Soles']),
          p('Treatment suitability depends on the area and individual assessment.'),

          h('Dynamic vs static wrinkles'),
          cards([
            { title: 'Dynamic Wrinkles', text: 'Appear primarily during facial movement. Botox works particularly well for these.' },
            { title: 'Static Wrinkles', text: 'Remain visible even when the face is completely relaxed. Botox may soften their progression, but deeper static lines may require additional treatments aimed at improving the skin itself.' },
          ]),

          h('What happens during the procedure?'),
          steps([
            { title: 'Facial Assessment', text: 'Your facial expressions, muscle strength, eyebrow position and facial proportions are assessed.' },
            { title: 'Treatment Planning', text: 'Injection points and dosage are customised according to your anatomy and desired degree of movement.' },
            { title: 'Precise Injection', text: 'Very small amounts of botulinum toxin are injected into selected muscles using a fine needle.' },
            { title: 'Return to Routine', text: 'Most people can return to normal daily activities shortly afterwards.' },
          ]),

          h('When will I see the result?'),
          p('Botox does not work immediately.'),
          cards([
            { title: '3–5 Days', text: 'The treated muscles gradually begin to relax.' },
            { title: '10–14 Days', text: 'The effect becomes more established and is usually assessed around this stage.' },
            { title: '4–6 Months', text: 'Muscle activity gradually returns and the effect slowly decreases.' },
          ]),
          p('Duration can vary depending on the treatment area, muscle strength, dose and individual response.'),

          h('Recovery'),
          p('Botox generally requires very little downtime.'),
          s('You may occasionally notice:'),
          bullets(['Mild redness', 'Temporary swelling', 'Minor bruising', 'Mild tenderness']),
          p('These effects are generally short-lived.'),

          h('Botox vs fillers'),
          p('They treat different problems.'),
          cards([
            { title: 'Botox', text: 'Primarily reduces excessive muscle movement responsible for dynamic wrinkles.' },
            { title: 'Dermal Fillers', text: 'Primarily restore or modify volume, contour and structural support.' },
          ]),
          p('In some patients, the two treatments may complement each other — but they are not interchangeable.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Is Botox painful?', a: 'Most patients experience only brief pinprick-like discomfort. The injections are performed using a very fine needle.' },
            { q: 'How long does Botox last?', a: 'For many facial areas, the effect lasts approximately 4–6 months, although this varies between individuals.' },
            { q: 'When can I see the final result?', a: 'The effect develops gradually. Results are generally better assessed around 10–14 days after treatment.' },
            { q: 'Will I still be able to make expressions?', a: 'That depends on the treatment plan. Modern Botox treatment generally aims to reduce excessive movement without unnecessarily eliminating facial expression.' },
            { q: 'Is Botox permanent?', a: 'No. The effect is temporary. Normal muscle activity gradually returns over time.' },
            { q: 'How often will I need treatment?', a: 'Many patients repeat treatment once the effect has substantially worn off. The appropriate interval varies according to the area treated, muscle activity and individual preference.' },
          ]),

          h('Consultation'),
          p(
            'Botox treatment should begin with understanding your facial anatomy and the expressions you want to preserve — not simply counting wrinkles. A personalised treatment plan can then determine which muscles need treatment, which should be preserved, the appropriate dosage and the expected degree of correction.',
          ),
          callout('Because the best Botox should soften your lines — without taking away what makes your face yours.'),
        ],
      },
      {
        id: 'fillers',
        title: 'Fillers',
        tagline: 'Restore. Define. Refine.',
        cover: '/FILLERS.png',
        images: ['/FILLERS2.png'],
        intro: [
          'Dermal fillers are injectable treatments used to restore lost volume, enhance facial contours and improve selected facial proportions without surgery. Depending on the area being treated, fillers can be used to subtly enhance the lips, cheeks, chin and jawline, soften certain folds, or restore volume that has reduced with ageing.',
          'The goal should not be to make the face look "filled." It should still look like you — just more balanced.',
        ],
        glance: [
          { label: 'Procedure Time', value: '20–40 minutes' },
          { label: 'Anaesthesia', value: 'Usually not required' },
          { label: 'Downtime', value: 'Usually minimal' },
          { label: 'Results', value: 'Often visible immediately' },
        ],
        blocks: [
          h('How do fillers work?'),
          image('/FILLERS2.png', 'Dermal filler treatment'),
          p('Facial ageing is not only about wrinkles. Over time, changes can occur in:'),
          cards([
            { title: 'Bone support', text: '' },
            { title: 'Fat compartments', text: '' },
            { title: 'Skin & ligaments', text: '' },
            { title: 'Facial proportions', text: '' },
          ]),
          p('This may lead to hollowing, flattening of contours, deeper folds and loss of definition.'),
          flow('Volume • Support • Contour • Proportion'),
          p('Different areas require different amounts, products and injection planes.'),

          h('Not every filler is the same'),
          p('The term "filler" describes a group of injectable materials rather than one single product.'),
          s('01 — Hyaluronic Acid Fillers'),
          p(
            'Hyaluronic acid is a naturally occurring component of the skin. HA fillers are commonly used because different formulations can provide varying levels of softness, projection, support and hydration.',
          ),
          s('Structural Hyaluronic Acid Fillers'),
          callout('Shape. Support. Restore.'),
          p(
            'These are what most people traditionally mean when they say "dermal fillers." They contain cross-linked hyaluronic acid (HA) formulated into gels with different degrees of softness, flexibility and structural strength.',
          ),
          s('Skin Boosters / Hydration Injectables'),
          callout("Hydrate the Skin. Don't Change the Face."),
          p(
            'Skin boosters contain hyaluronic acid but are designed primarily to improve skin hydration, smoothness and texture, rather than create significant projection. They are usually placed as small amounts within or close to the dermis.',
          ),
          bullets(['Dry or dehydrated skin', 'Fine superficial lines', 'Early loss of elasticity', 'Dull skin quality']),
          s('HA Bioremodelling'),
          callout('Hydration Without Traditional Filling'),
          p(
            'It contains high- and low-molecular-weight hyaluronic acid combined into stabilised hybrid cooperative complexes. Its highly fluid characteristics allow the product to spread through tissues rather than remaining as a concentrated volumising implant.',
          ),
          bullets(['Skin hydration', 'Elasticity', 'Firmness', 'Tissue quality', 'Early skin laxity']),
          s('02 — Collagen Biostimulators'),
          callout('Instead of Filling More, Encourage the Skin to Build More.'),
          p(
            'Biostimulators work differently from conventional HA fillers. Their principal objective is to stimulate a biological response that encourages the production of new structural proteins such as collagen. The improvement therefore develops gradually rather than simply appearing as immediate filler volume.',
          ),
          callout('It contains PLLA — Poly-L-Lactic Acid microparticles.'),
          p(
            'After injection, the initial water used to prepare the product is gradually absorbed. The PLLA particles then stimulate a tissue response that encourages new collagen formation over time.',
          ),
          s('The concept'),
          flow('PLLA → Fibroblast stimulation → New collagen → Gradual structural improvement'),
          s('03 — Structural Biostimulator'),
          p('Contains calcium hydroxylapatite (CaHA) microspheres suspended within a gel carrier. This gives it an interesting dual action.'),
          s('Initially'),
          p('The gel provides immediate structural correction.'),
          s('Over Time'),
          p('CaHA microspheres interact with the surrounding tissue and stimulate fibroblast activity and extracellular-matrix regeneration.'),
          callout('Immediate support + Progressive biostimulation'),

          h('Understanding the difference'),
          image('/FILLERS3.png', 'Understanding dermal filler options'),
          p('There isn\u2019t one universally "best" product.'),
          s('If your concern is:'),
          bullets([
            'Thin or poorly defined lips → Structural HA filler may be considered',
            'Weak chin projection → Structural HA filler may be considered',
            'Loss of cheek volume → Structural HA filler or selected biostimulatory approaches may be considered',
            'Dry, dull or finely crepey skin → Skin booster may be considered',
            'Hydration + early laxity → Bioremodelling may be considered',
            'Generalised age-related collagen loss → Collagen biostimulator may be considered',
            'Skin quality with structural support → Selected CaHA treatments may be considered',
          ]),
          callout('But the treatment is chosen after assessing the anatomy — not from a product menu.'),

          h('Where can fillers be used?'),
          cards([
            { title: 'Lips', text: 'Fillers may improve volume, shape, definition, symmetry and lip proportions. The goal does not always have to be larger lips. Sometimes a small amount of strategically placed filler is enough to improve contour while maintaining a natural appearance and hydration.' },
            { title: 'Cheeks', text: 'Cheek filler may restore age-related volume loss or enhance projection in selected patients. Correct placement can also improve the transition between different areas of the midface.' },
            { title: 'Chin', text: 'A retruded or poorly projected chin can affect the balance of the entire facial profile. Filler can be used in selected patients to improve projection, length, contour and facial proportion.' },
            { title: 'Jawline', text: 'Strategically placed filler may improve jawline definition and the transition between the chin and mandibular border. However, not every poorly defined jawline needs filler — fat distribution, skin laxity and skeletal anatomy must first be assessed.' },
            { title: 'Temples', text: 'Age-related temporal hollowing can create a more skeletal or tired appearance. Carefully planned volume restoration may soften this transition.' },
            { title: 'Nasolabial Folds', text: 'Fillers may soften prominent folds extending from the nose toward the corners of the mouth. However, simply injecting the fold itself is not always the best approach. Underlying midface volume and facial structure should also be assessed.' },
            { title: 'Marionette Lines', text: 'Selected fillers may soften lines extending downward from the corners of the mouth. Treatment often needs to consider the surrounding cheek, jawline and chin rather than treating the line in isolation.' },
            { title: 'Tear Troughs', text: 'In carefully selected patients, filler can improve hollowing beneath the eyes. This is a technically demanding area — not every under-eye concern should be treated with filler.' },
            { title: 'Non-Surgical Nose Contouring', text: 'Selected irregularities of the nasal profile can sometimes be camouflaged using filler. However, filler adds volume — it does not make a large nose smaller. The nose is also a higher-risk injection area, so careful patient selection and detailed anatomical knowledge are particularly important.' },
          ]),
          image('/FILLERS4.png', 'Non-surgical nose contouring'),
          image('/FILLERS5.png', 'Non-surgical nose contouring results'),

          h('What happens during the procedure?'),
          steps([
            { title: 'Facial Assessment', text: 'Your facial proportions, skeletal structure, soft tissue volume, symmetry and skin quality are evaluated.' },
            { title: 'Treatment Planning', text: 'The appropriate area, filler characteristics, quantity and injection plane are selected according to your anatomy and desired outcome.' },
            { title: 'Precise Injection', text: 'The filler is carefully placed using a needle or cannula depending on the treatment area and technique.' },
            { title: 'Contour Assessment', text: 'The treated area is reassessed from different angles to evaluate proportion, symmetry and contour.' },
          ]),

          h('The goal is not "more filler"'),
          p('Overfilling can distort natural facial proportions.'),
          s('A well-planned treatment should consider:'),
          bullets([
            'Where volume has actually been lost',
            'Where structural support is needed',
            'Which areas should not be treated',
            'How neighbouring facial features interact',
          ]),
          callout('The best result may sometimes come from using less product — but placing it precisely.'),

          h('When will I see the result?'),
          p('Many fillers produce an immediate visible change. However, the appearance immediately after injection is not necessarily the final result because temporary swelling may be present.'),
          cards([
            { title: 'Immediately', text: 'Initial contour change is visible.' },
            { title: 'First Few Days', text: 'Mild swelling or bruising may occur.' },
            { title: 'Following Weeks', text: 'The treated area gradually settles and integrates with the surrounding tissues.' },
          ]),

          h('How long do fillers last?'),
          p('There is no single duration for every filler. Longevity depends on the type of filler, product characteristics, treatment area, quantity used, facial movement and individual metabolism.'),
          p(
            'Some hyaluronic acid fillers may last several months, while selected structural or collagen-stimulating products can persist considerably longer. Maintenance should therefore be individualised rather than performed according to a fixed schedule.',
          ),

          h('Fillers vs Botox'),
          cards([
            { title: 'Botox', text: 'Primarily reduces selected muscle activity responsible for dynamic expression lines.' },
            { title: 'Dermal Fillers', text: 'Primarily provide volume, contour or structural support.' },
          ]),
          callout('Botox treats movement. Fillers treat volume and proportion.'),
          p('Some patients may benefit from a combination of treatments, but one cannot simply substitute for the other.'),

          h('Can fillers be dissolved?'),
          s('Hyaluronic Acid Fillers'),
          p('Many HA fillers can be broken down using an enzyme called hyaluronidase when clinically indicated. However, dissolving filler is itself a medical procedure and should not be considered completely risk-free.'),
          s('Other Fillers'),
          p('Non-hyaluronic acid fillers cannot necessarily be dissolved in the same manner. This is one reason why understanding exactly which product is being injected is important.'),

          h('Risks & possible side effects'),
          p(
            'In a properly selected patient, fillers injected by a qualified plastic surgeon in an accredited facility carry a low rate of significant complications. Possible complications include:',
          ),
          bullets([
            'Swelling',
            'Bruising',
            'Tenderness',
            'Infection',
            'Lumps or irregularities',
            'Asymmetry',
            'Product migration',
            'Inflammatory reactions',
          ]),
          p(
            'A rare but particularly important complication is inadvertent injection into or compression of a blood vessel, which can compromise the blood supply to the skin. For this reason, detailed anatomical knowledge, appropriate technique and the ability to recognise and manage complications are essential.',
          ),

          h('When should you seek urgent review?'),
          p('After filler treatment, contact your treating doctor urgently if you develop symptoms such as:'),
          bullets(['Increasing severe pain', 'Unusual blanching or dusky skin colour', 'Progressive mottling', 'Sudden visual disturbance']),
          p('These symptoms require prompt assessment.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Will fillers make my face look puffy?', a: 'They should not have to. An unnatural or overfilled appearance is often related to inappropriate product selection, excessive volume or poor treatment planning. The objective should be strategic correction rather than indiscriminate volume addition.' },
            { q: 'Are fillers painful?', a: 'Discomfort is usually brief. Depending on the area, topical anaesthetic, local anaesthesia or fillers containing local anaesthetic may be used.' },
            { q: 'Will the result be immediate?', a: 'Many fillers create an immediate change, but temporary swelling means the final contour should be assessed after the area has settled.' },
            { q: 'How much filler will I need?', a: 'There is no universal amount. Treatment should be planned in millimetres of change — not simply millilitres of filler.' },
            { q: 'Which filler is best?', a: 'There is no single "best" filler for every part of the face. Product selection should be based on the area, tissue depth and treatment objective.' },
            { q: 'Is filler permanent?', a: 'Most commonly used dermal fillers are not permanent. Their longevity varies considerably depending on the material and treatment area.' },
          ]),

          h('Consultation'),
          p('Successful filler treatment begins by asking — what actually needs correction?'),
          bullets([
            'Not every hollow needs filling.',
            'Not every line needs injecting.',
            'And not every facial feature needs more volume.',
          ]),
          callout('Because beautiful filler should enhance facial proportion — not announce that filler has been done.'),
          tbl(
            ['Type', 'Main Ingredient', 'Primary Goal', 'Result', 'Examples*'],
            [
              ['Structural Fillers', 'Hyaluronic Acid', 'Volume & contour', 'Usually immediate', 'Juvéderm®, Restylane®, Belotero®'],
              ['Skin Boosters', 'Hyaluronic Acid', 'Hydration & skin quality', 'Progressive', 'SKINVIVE™, Restylane® Skinboosters, Belotero® Revive'],
              ['HA Bioremodelling', 'Hybrid HA complexes', 'Hydration, elasticity & tissue quality', 'Progressive', 'Profhilo®'],
              ['Collagen Biostimulator', 'PLLA', 'Stimulate collagen', 'Gradual', 'Sculptra®'],
              ['Structural Biostimulator', 'CaHA', 'Support + collagen stimulation', 'Immediate + progressive', 'RADIESSE®'],
            ],
          ),
        ],
      },
    ],
  },

  'chemical-peels-microneedling-mesotherapy': {
    slug: 'chemical-peels-microneedling-mesotherapy',
    title: 'Chemical Peels, Microneedling & Mesotherapy',
    intro:
      'Layered skin treatments that reveal fresher, smoother skin — from controlled chemical exfoliation to collagen-stimulating channels and targeted micro-injections.',
    heroImages: ['/CHEMICAL PEELS.png'],
    treatments: [
      {
        id: 'chemical-peels',
        title: 'Chemical Peels',
        tagline: 'Reveal Fresher, Smoother & More Even-Looking Skin',
        cover: '/CHEMICAL PEELS.png',
        images: ['/CHEMICAL PEELS2.png', '/CHEMICAL PEELS3.png'],
        intro: [
          'Chemical peels use carefully selected solutions to exfoliate specific layers of the skin, encouraging the removal of damaged surface cells and revealing fresher skin underneath.',
          'Depending on the peel used, treatment may help improve pigmentation, acne, uneven skin tone, fine lines, dull skin and texture.',
        ],
        glance: [
          { label: 'Treatment Time', value: '15–30 minutes' },
          { label: 'Anaesthesia', value: 'Usually not required' },
          { label: 'Downtime', value: 'Minimal to few days' },
          { label: 'Results', value: 'Develop gradually as the skin renews' },
        ],
        blocks: [
          h('Not all peels are the same'),
          image('/CHEMICAL PEELS2.png', 'Chemical peel treatment options'),
          p('The right peel depends on your skin type, concern, peel depth and desired downtime.'),
          cards([
            { title: 'Superficial Peels', text: 'Work mainly within the outermost layers of the skin. Commonly used for dullness, mild pigmentation, acne and uneven texture. Include glycolic acid, lactic acid, mandelic acid and salicylic acid. Usually associated with relatively little downtime.' },
            { title: 'Medium-Depth Peels', text: 'Penetrate deeper into the skin and create a more noticeable resurfacing effect. Used for pigmentation, fine lines, photoageing and textural irregularities. TCA-based peels are commonly used for selected medium-depth treatments.' },
            { title: 'Deep Peels', text: 'Reach deeper layers of the skin and produce more intensive resurfacing. Reserved for carefully selected patients because they involve greater downtime, more intensive aftercare and a higher risk of complications.' },
          ]),

          h('Your treatment'),
          steps([
            { title: 'Skin Assessment', text: 'Your skin type, pigmentation pattern, acne activity and treatment goals are assessed.' },
            { title: 'Peel Selection', text: 'The appropriate peeling agent, strength and depth are chosen specifically for your skin.' },
            { title: 'Skin Preparation & Peel Application', text: 'The treatment area is cleansed and prepared. The solution is applied in a controlled manner and monitored carefully.' },
            { title: 'Aftercare', text: 'Moisturiser, sun protection and a personalised skincare routine are advised.' },
          ]),

          h('Chemical peels & Indian skin'),
          p('Chemical peels can be performed safely in darker skin types, but peel selection and depth are especially important.'),
          s('Aggressive treatment may increase the risk of:'),
          bullets(['Post-inflammatory pigmentation', 'Uneven pigmentation', 'Prolonged redness']),
          p('A conservative, skin-type-specific approach is therefore essential.'),

          h('After your chemical peel'),
          image('/CHEMICAL PEELS3.png', 'Chemical peel aftercare'),
          dodont(
            [
              'Use the prescribed moisturiser',
              'Apply broad-spectrum sunscreen regularly',
              'Keep the skin well hydrated',
              'Follow your recommended skincare routine',
            ],
            [
              'Picking or peeling loose skin',
              'Scrubs and exfoliating products',
              'Retinoids or strong active ingredients until advised',
              'Excessive sun exposure',
              'Unnecessary heat or friction during early recovery',
            ],
          ),

          h('Possible risks'),
          p('Chemical peels are generally well tolerated when appropriately selected, but potential risks include redness, irritation, prolonged peeling, post-inflammatory pigmentation, hypopigmentation, infection, herpes reactivation and scarring.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Will my skin actually peel?', a: 'Not necessarily. Some superficial peels cause little or no visible peeling. The effectiveness of a peel should not be judged only by how much skin flakes afterwards.' },
            { q: 'Is a chemical peel painful?', a: 'Superficial peels usually produce mild tingling, warmth or stinging during treatment. Stronger peels can cause greater discomfort and may require additional pain-control measures.' },
            { q: 'How many sessions will I need?', a: 'It depends on the skin concern and peel being used. Superficial peels are often performed as a series, while deeper peels are performed less frequently.' },
            { q: 'Can chemical peels remove pigmentation permanently?', a: 'Peels can improve selected pigmentation, but recurrence is possible — particularly when pigmentation is influenced by sun exposure, hormones or conditions such as melasma. Long-term sun protection and skincare remain important.' },
          ]),

          h('The right peel is not the strongest peel'),
          p('Successful chemical peeling is about choosing the appropriate depth for your skin and concern — not simply using the strongest acid available.'),
          callout('Better Skin Begins With the Right Diagnosis.'),
        ],
      },
      {
        id: 'microneedling',
        title: 'Microneedling',
        tagline: 'Stimulate. Repair. Renew.',
        cover: '/MICRONEEDLING.png',
        images: ['/MICRONEEDLING2.png', '/MICRONEEDLING3.png', '/MICRONEEDLING4.png'],
        intro: [
          'Microneedling uses multiple fine, controlled needles to create microscopic channels in the skin. These controlled micro-injuries stimulate the skin’s natural repair response, encouraging collagen and elastin remodelling and helping improve acne scars, skin texture, fine lines, enlarged pores, uneven skin quality and stretch marks.',
        ],
        glance: [
          { label: 'Treatment Time', value: '30 minutes' },
          { label: 'Anaesthesia', value: 'Topical numbing cream' },
          { label: 'Downtime', value: 'Minimal' },
          { label: 'Results', value: 'Develop progressively' },
        ],
        blocks: [
          h('How does microneedling work?'),
          flow('Fine needles create microscopic, controlled channels in the skin → Activates the natural repair response → Collagen & elastin remodelling begins → Smoother, more even and refined skin quality'),

          h('Dermapen microneedling'),
          image('/MICRONEEDLING2.png', 'Dermapen microneedling'),
          p(
            'Modern microneedling is commonly performed using an automated device such as a Dermapen-type system. The device contains multiple fine needles that move rapidly and vertically into the skin, allowing controlled depth, uniform treatment and precise coverage. Needle depth can be adjusted for different areas of the face and different skin concerns.',
          ),

          h('Microneedling + skin boosting solutions'),
          p('Microneedling creates temporary microchannels in the skin and can be combined with appropriately selected topical formulations to support skin hydration and conditioning — sometimes referred to as microneedling-assisted mesotherapy. The microneedling device creates the channels, while the formulation is delivered through or across the treated skin.'),

          h('Your treatment'),
          steps([
            { title: 'Skin Assessment', text: 'Your skin type, scars, texture and treatment goals are evaluated.' },
            { title: 'Preparation', text: 'The skin is cleansed and topical anaesthetic is applied.' },
            { title: 'Microneedling', text: 'The device is passed systematically over the treatment area at a controlled depth.' },
            { title: 'Targeted Treatment', text: 'Different depths may be used across different areas depending on the indication.' },
            { title: 'Aftercare', text: 'Soothing skincare and sun protection are advised following the procedure.' },
          ]),

          h('What will my skin look like afterwards?'),
          cards([
            { title: 'Immediately After', text: 'Mild to moderate redness is common.' },
            { title: 'First 24–48 Hours', text: 'The skin may feel warm, tight, sensitive and slightly dry.' },
            { title: 'Day 2–3 Onwards', text: 'Collagen remodelling continues gradually beneath the skin.' },
          ]),

          h('Microneedling for acne scars'),
          image('/MICRONEEDLING3.png', 'Microneedling for acne scars'),
          p('Microneedling is particularly useful for selected atrophic acne scars, especially when collagen stimulation is required. However, not all acne scars are treated in the same way.'),
          cards([
            { title: 'Rolling Scars', text: 'May benefit from microneedling, with or without subcision.' },
            { title: 'Boxcar Scars', text: 'May require microneedling, RF microneedling or laser depending on depth.' },
            { title: 'Ice-Pick Scars', text: 'Often respond better to treatments such as TCA CROSS.' },
          ]),
          callout('Scar treatment should be based on scar type — not simply on the presence of acne scars.'),

          h('After your microneedling'),
          image('/MICRONEEDLING4.png', 'After microneedling care'),
          dodont(
            ['Use gentle moisturiser', 'Apply broad-spectrum sunscreen', 'Keep the skin hydrated', 'Follow the advised skincare routine'],
            [
              'Scrubs and exfoliation',
              'Retinoids and strong actives until advised',
              'Excessive sun exposure',
              'Sauna, steam and intense heat immediately after treatment',
              'Picking or rubbing the treated skin',
            ],
          ),

          h('Possible risks'),
          p('Microneedling is generally well tolerated when appropriately performed. Possible effects include redness, swelling, dryness, flaking, tenderness, mild bruising and post-inflammatory pigmentation.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Is microneedling painful?', a: 'Topical numbing cream is generally used. Most patients describe pressure, vibration or mild prickling rather than significant pain.' },
            { q: 'How many sessions do I need?', a: 'This depends on the concern. Mild texture concerns may require fewer sessions, while acne scars often require a series of treatments.' },
            { q: 'Can microneedling remove acne scars completely?', a: 'It can significantly improve selected scars, but complete removal should not be expected. The goal is usually to make scars shallower, smoother and less noticeable.' },
            { q: 'Can microneedling be combined with other treatments?', a: 'Yes. Depending on the indication, it may be combined or sequenced with subcision, chemical peels, PRP/GFC, RF microneedling or laser treatments. The combination should be chosen according to the underlying skin concern.' },
          ]),

          h('Collagen takes time'),
          p('Microneedling does not simply polish the skin surface. It works by stimulating a controlled healing response beneath the skin, which is why improvement develops gradually.'),
          callout('Better Texture. Better Skin Quality. Naturally Stimulated.'),
        ],
      },
      {
        id: 'mesotherapy',
        title: 'Mesotherapy',
        tagline: 'Targeted Skin Treatments. Delivered Where They’re Needed.',
        cover: '/Mesotherapy.png',
        images: ['/Mesotherapy2.png', '/Mesotherapy3.png', '/Mesotherapy4.png'],
        intro: [
          'Mesotherapy involves placing multiple small injections into the superficial layers of the skin, so the active ingredients are placed directly within the skin rather than being applied only to the skin surface.',
          'Depending on the formulation used, treatments are designed to improve hydration, skin texture, dullness, fine lines and overall skin quality. Mesotherapy is not one single product — the treatment depends on what is being injected and why.',
        ],
        glance: [
          { label: 'Treatment Time', value: '20–30 minutes' },
          { label: 'Anaesthesia', value: 'Topical numbing cream may be used' },
          { label: 'Downtime', value: 'Usually minimal' },
          { label: 'Results', value: 'Develop gradually' },
        ],
        blocks: [
          h('What can mesotherapy help with?'),
          image('/Mesotherapy2.png', 'Mesotherapy skin treatment'),
          bullets(['Dull & tired-looking skin', 'Dehydrated skin', 'Fine superficial lines', 'Uneven skin texture', 'Early signs of skin ageing']),

          h('What can be used in mesotherapy?'),
          cards([
            { title: 'Hyaluronic Acid', text: 'Primarily used to improve hydration, skin quality and skin texture.' },
            { title: 'Amino Acids & Vitamin-Based Formulations', text: 'Used in selected products designed to support overall skin conditioning.' },
            { title: 'Peptide-Based Formulations', text: 'May be incorporated into certain injectable formulations aimed at improving skin quality.' },
          ]),

          h('How is mesotherapy delivered?'),
          image('/Mesotherapy3.png', 'Mesotherapy delivery techniques'),
          cards([
            { title: 'Microinjections', text: 'Small quantities of the formulation are placed directly into the superficial skin using a fine needle or specialised mesotherapy injector.' },
            { title: 'Microneedling / Dermapen-Assisted Delivery', text: 'A Dermapen creates multiple controlled microchannels, allowing selected topical mesotherapy formulations to penetrate more effectively while also stimulating the skin’s natural repair response.' },
          ]),

          h('Your treatment'),
          steps([
            { title: 'Skin Assessment', text: 'Your skin type, concerns and treatment goals are evaluated.' },
            { title: 'Product Selection', text: 'The formulation is selected according to the desired outcome.' },
            { title: 'Preparation & Micro-Injections', text: 'The skin is cleansed and topical anaesthesia may be applied. Small amounts of product are injected superficially across the treatment area.' },
            { title: 'Aftercare', text: 'Simple post-treatment instructions are provided to minimise irritation and swelling.' },
          ]),

          h('When will I see results?'),
          p('Results are usually subtle and progressive rather than dramatic. Patients may notice improved hydration, smoother texture and a fresher appearance. A series of sessions may be recommended before the full effect becomes apparent.'),

          h('After your mesotherapy'),
          image('/Mesotherapy4.png', 'Mesotherapy aftercare'),
          dodont(
            ['Keep the skin clean', 'Use gentle skincare', 'Apply sunscreen regularly', 'Follow the prescribed aftercare'],
            [
              'Rubbing or massaging the treated area unless advised',
              'Heavy exercise immediately after treatment',
              'Excessive heat or sauna for the first day',
              'Strong exfoliating or irritating skincare until the skin settles',
            ],
          ),

          h('Possible risks'),
          p('Possible side effects include redness, swelling, tenderness, bruising, small papules, itching, irritation, pigmentary changes and allergic or inflammatory reactions. Risks vary significantly depending on the product injected, injection depth, treatment technique and individual patient factors.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Is mesotherapy the same as a facial?', a: 'No. A facial works primarily on the skin surface, whereas mesotherapy involves multiple injections directly into the skin.' },
            { q: 'Is mesotherapy painful?', a: 'Most patients describe mild pricking or stinging. A topical anaesthetic can be used when required.' },
            { q: 'Will I look different immediately afterwards?', a: 'You may notice temporary redness, tiny bumps or mild swelling. Mesotherapy is generally intended to create gradual improvement in skin quality rather than an immediate transformation.' },
          ]),

          h('The product matters'),
          p('Mesotherapy is not simply about making multiple injections. A safe and effective treatment begins with understanding what is being injected, why it is being injected and where it should be placed.'),
          callout('Better Skin Begins With the Right Treatment Plan.'),
        ],
      },
    ],
  },

  'growth-factor-collagen-stimulation': {
    slug: 'growth-factor-collagen-stimulation',
    title: 'Growth Factor & Collagen Stimulation Therapies',
    intro:
      'Regenerative treatments that work with your own biology — blood-derived growth factors, biostimulators and collagen-stimulating injectables that rebuild skin quality gradually, instead of simply adding volume.',
    heroImages: ['/Growth factor THERAPIES.png'],
    treatments: [
      {
        id: 'growth-factor',
        title: 'Growth Factor Therapies',
        tagline: 'Support Repair. Improve Skin Quality. Stimulate Renewal.',
        cover: '/Growth factor THERAPIES.png',
        images: [
          '/Growth factor THERAPIES2.png',
          '/Growth factor THERAPIES3.png',
          '/Growth factor THERAPIES4.png',
          '/Growth factor THERAPIES5.png',
          '/Growth factor THERAPIES6.png',
          '/Growth factor THERAPIES7.png',
          '/COLLAGEN STIMULATION THERAPIES.png',
        ],
        intro: [
          'Modern regenerative aesthetics aims to improve the biological quality of the skin and scalp. Depending on the concern, treatment may use your own blood-derived growth factors or other bioactive preparations designed to support cellular signalling, tissue repair and remodelling.',
          'PRP, GFC, polynucleotides, exosomes and peptides — different therapies work through different biological pathways, and they should not be considered interchangeable.',
        ],
        glance: [
          { label: 'Anaesthesia', value: 'Topical' },
          { label: 'Downtime', value: 'Usually minimal' },
          { label: 'Results', value: 'Usually progressive' },
        ],
        blocks: [
          h('What are regenerative therapies?'),
          p('Our skin continuously communicates through a complex network of growth factors, cytokines, peptides, extracellular signals and cellular messengers.'),
          p('With ageing and environmental exposure, collagen production, repair mechanisms and tissue quality gradually decline. Regenerative aesthetic treatments aim to influence this biological environment and may help support:'),
          cards([
            { title: 'Collagen & Extracellular Matrix Remodelling', text: '' },
            { title: 'Skin Hydration & Elasticity', text: '' },
            { title: 'Tissue Repair', text: '' },
            { title: 'Scalp & Hair-Follicle Support', text: '' },
            { title: 'Overall Skin Quality', text: '' },
          ]),

          h('Which regenerative therapies are available?'),
          image('/Growth factor THERAPIES2.png', 'Growth factor therapy options'),
          s('01 — PRP (Platelet-Rich Plasma)'),
          p('PRP is prepared from a small sample of your own blood. The blood is centrifuged to obtain plasma containing an increased concentration of platelets. Once activated, these platelets release multiple signalling proteins and growth factors involved in tissue repair and remodelling.'),
          p('PRP contains growth factors including PDGF, VEGF, TGF-β, EGF and IGF. Because PRP is prepared from your own blood, there is no donor-derived biological material.'),
          s('02 — GFC (Growth Factor Concentrate)'),
          p('GFC is also prepared from the patient’s own blood, but its processing differs from conventional PRP. The technique is designed to obtain a preparation enriched in platelet-released growth factors, with fewer cellular components depending on the system being used.'),
          tbl(
            ['PRP', 'GFC'],
            [
              ['Prepared from your own blood', 'Prepared from your own blood'],
              ['Contains concentrated platelets', 'Designed to concentrate platelet-derived growth factors'],
              ['Platelets subsequently release signalling molecules', 'Growth factors are released during preparation'],
              ['Widely studied across several regenerative applications', 'Increasingly used, particularly in hair-restoration protocols'],
            ],
          ),
          s('03 — Polynucleotides'),
          p('Polynucleotides are purified chains of nucleotides used as injectable biostimulatory preparations. Rather than behaving like conventional dermal fillers, they are primarily used to support the skin environment, hydration and tissue remodelling.'),
          s('04 — Exosomes'),
          p('Exosomes are tiny extracellular vesicles released by cells that carry biological signalling molecules such as proteins, lipids and nucleic acids. They are used to improve skin or scalp quality.'),
          callout('Exosomes are not stem cells. Any use should therefore be based on careful assessment of the product, available evidence, manufacturing quality and applicable regulatory requirements.'),
          s('05 — Peptides'),
          p('Peptides are short chains of amino acids that can act as signalling molecules within biological systems.'),

          h('Which treatment does what?'),
          image('/Growth factor THERAPIES3.png', 'Growth factor treatment comparison'),
          tbl(
            ['Treatment', 'Primary Principle', 'Goal'],
            [
              ['PRP', 'Platelet-derived biological signalling', 'Skin & hair regeneration'],
              ['GFC', 'Concentrated platelet-released growth factors', 'Primarily scalp & hair support'],
              ['Polynucleotides', 'Tissue biostimulation & hydration', 'Skin quality & elasticity'],
              ['Exosomes', 'Extracellular cellular signalling', 'Regenerative applications'],
              ['Peptides', 'Targeted molecular signalling', 'Skin or scalp support'],
            ],
          ),

          h('What can these treatments help with?'),
          bullets(['Skin quality', 'Under-eye skin quality', 'Hair growth & scalp quality', 'Acne scars & skin resurfacing']),

          h('How is the treatment performed?'),
          image('/Growth factor THERAPIES4.png', 'Growth factor therapy procedure'),
          steps([
            { title: 'Assessment', text: 'Your skin, scalp or specific concern is examined to determine whether regenerative therapy is appropriate.' },
            { title: 'Treatment Selection', text: 'The treatment is selected according to the biological problem being addressed.' },
            { title: 'Preparation', text: 'For PRP or GFC, a small quantity of blood is collected and processed using the appropriate system. Other treatments are prepared according to their specific formulation and manufacturer protocol.' },
            { title: 'Delivery', text: 'Depending on the indication, treatment may be delivered through microinjections, microneedling-assisted protocols or targeted scalp injections.' },
            { title: 'Regenerative Response', text: 'Rather than creating an immediate artificial change, regenerative treatments generally rely on biological processes that develop gradually over the following weeks.' },
          ]),

          h('When will I see results?'),
          p('Regenerative treatments generally produce progressive changes. Depending on the treatment and indication, improvement may develop gradually over several weeks as tissue remodelling occurs. A series of sessions may be recommended before assessing the overall response.'),
          callout('The aim is progressive improvement — not instant transformation.'),

          h('Aftercare'),
          image('/Growth factor THERAPIES5.png', 'Growth factor therapy aftercare'),
          dodont(
            [
              'Follow the specific aftercare advised for your treatment',
              'Keep treated areas clean',
              'Use broad-spectrum sunscreen when treating exposed skin',
              'Maintain gentle skincare during early recovery',
              'Contact the clinic if you experience persistent or unusual symptoms',
            ],
            [
              'Pressing or manipulating freshly treated areas unless advised',
              'Strenuous exercise immediately after treatment',
              'Sauna or excessive heat during early recovery',
              'Irritating skincare over fresh injection sites',
              'Additional procedures until advised',
            ],
          ),

          h('Possible risks'),
          p('Depending on the treatment, temporary effects can include redness, swelling, tenderness, bruising, pinpoint bleeding, temporary discomfort, infection, and inflammatory or hypersensitivity reactions with certain non-autologous products. Individual products may have additional treatment-specific risks.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Are PRP and GFC the same?', a: 'No. Both are prepared from your own blood and involve platelet-derived biological mediators, but the method of processing and final preparation differ.' },
            { q: 'Which is better — PRP or GFC?', a: 'Neither is universally superior. The appropriate treatment depends on the indication, preparation system and treatment protocol.' },
            { q: 'Are exosomes stem cells?', a: 'No. Exosomes are extracellular vesicles involved in cellular communication. They do not contain living stem cells.' },
            { q: 'Are polynucleotides fillers?', a: 'Not in the conventional sense. Polynucleotides are primarily used as biostimulatory treatments aimed at improving skin quality rather than creating structural volume.' },
            { q: 'Can they replace a hair transplant?', a: 'No. Regenerative therapies may support existing miniaturised follicles in appropriately selected patients, whereas hair transplantation physically relocates follicles to areas where greater coverage is required.' },
          ]),

          h('The right treatment starts with the right diagnosis'),
          p('The aim should not be to choose the newest treatment. It should be to choose the right treatment for the right tissue, for the right reason.'),
        ],
      },
      {
        id: 'collagen-stimulation',
        title: 'Collagen Stimulation Therapies',
        tagline: 'Stimulate. Remodel. Rejuvenate — Gradually.',
        cover: '/COLLAGEN STIMULATION THERAPIES.png',
        images: ['/COLLAGEN STIMULATION THERAPIES2.png', '/Growth factor THERAPIES7.png'],
        intro: [
          'Collagen stimulation therapies are injectable treatments designed to encourage the skin to produce and remodel its own collagen, rather than simply providing immediate volume.',
          'They are commonly used to improve skin firmness, fine lines, early laxity, facial support and overall skin quality.',
        ],
        glance: [
          { label: 'Common Options', value: 'PLLA, CaHA, Polynucleotides' },
          { label: 'Anaesthesia', value: 'Topical or local' },
          { label: 'Treatment Time', value: 'Approx 30–45 minutes' },
          { label: 'Downtime', value: 'Usually minimal' },
        ],
        blocks: [
          h('Collagen-stimulating options'),
          image('/COLLAGEN STIMULATION THERAPIES2.png', 'Collagen stimulation therapies'),
          s('PLLA — Poly-L-Lactic Acid'),
          p('PLLA is a biodegradable injectable biostimulator designed to encourage gradual collagen production within the treated tissues. Rather than creating an immediately visible gel-like correction, the treatment is generally used to produce progressive improvement in tissue support and skin firmness.'),
          s('CaHA — Calcium Hydroxylapatite'),
          p('Calcium hydroxylapatite contains microscopic CaHA particles suspended within a carrier gel. Hyperdiluted CaHA is used to stimulate collagen and improve skin firmness without the objective of creating significant additional volume.'),
          s('Polynucleotides'),
          p('Polynucleotide-based injectables are increasingly used as skin-quality treatments. They are designed to support the local tissue environment and may promote fibroblast activity, hydration and extracellular-matrix remodelling.'),

          h('Which collagen stimulator does what?'),
          tbl(
            ['Treatment', 'Primary Goal', 'Best Suited For'],
            [
              ['PLLA', 'Progressive collagen stimulation', 'Diffuse facial ageing and volume loss'],
              ['CaHA', 'Biostimulation', 'Firmness, laxity and contour concerns'],
              ['Polynucleotides', 'Skin-quality improvement', 'Thin, crepey or delicate skin'],
            ],
          ),
          callout('These treatments are not interchangeable. The appropriate product depends on the depth of treatment, anatomy and desired result.'),

          h('What can collagen stimulation help with?'),
          bullets(['Early facial laxity', 'Crepey skin', 'Fine lines', 'Facial volume & support', 'Under-eye skin quality', 'Neck & décolletage skin quality']),

          h('Your treatment journey'),
          image('/Growth factor THERAPIES7.png', 'Collagen stimulation treatment journey'),
          steps([
            { title: 'Facial & Skin Assessment', text: 'We evaluate skin quality, degree of laxity, facial volume, tissue thickness, previous fillers or injectables and treatment expectations.' },
            { title: 'Treatment Planning', text: 'The injection depth, concentration, dilution and amount vary according to the product, anatomy, treatment area and desired effect. A collagen stimulator should not simply be injected in the same manner as a conventional filler.' },
            { title: 'Treatment', text: 'The skin is cleansed and the selected product is carefully placed using a needle or cannula according to the treatment plan.' },
            { title: 'Recovery', text: 'Mild swelling, redness or bruising may occur around injection sites. Most patients can return to routine activities relatively quickly.' },
          ]),

          h('Collagen stimulators vs skin boosters'),
          tbl(
            ['Collagen Stimulators', 'Skin Boosters'],
            [
              ['Primarily stimulate tissue remodelling', 'Primarily improve hydration and superficial skin quality'],
              ['Results develop progressively', 'Hydration effects may appear relatively earlier'],
              ['May improve firmness and support', 'Mainly improve smoothness and hydration'],
              ['Examples include PLLA and CaHA', 'Commonly based on injectable hyaluronic acid'],
            ],
          ),
          callout('The treatment should be selected according to what the skin actually needs.'),

          h('After your treatment'),
          dodont(
            [
              'Follow the specific aftercare advised for the product used',
              'Keep the injection sites clean',
              'Use broad-spectrum sunscreen regularly',
              'Maintain a gentle skincare routine',
              'Contact the clinic if you experience persistent or unusual symptoms',
            ],
            [
              'Pressing or manipulating treated areas unless specifically advised',
              'Intense exercise immediately after treatment',
              'Excessive heat or sauna during early recovery',
              'Unnecessary facial treatments immediately afterwards',
              'Applying irritating active skincare over fresh injection sites',
            ],
          ),

          h('Possible side effects & risks'),
          p('Temporary effects may include redness, swelling, tenderness, bruising, nodules or lumps, and product-related complications. Rare but serious injectable complications can occur if material inadvertently enters or compresses a blood vessel. Appropriate anatomical knowledge, product selection and injection technique are therefore essential.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Are collagen stimulators the same as fillers?', a: 'Not exactly. Conventional fillers primarily add volume using an injectable material such as hyaluronic acid. Collagen stimulators are designed primarily to encourage gradual tissue remodelling and collagen formation, although some can also provide structural support.' },
            { q: 'Will I look different immediately?', a: 'Usually not dramatically. Some swelling or temporary fullness may be present initially, but the biological effect develops gradually over the following weeks and months.' },
          ]),

          h('Not every face needs more filler'),
          p('For selected patients, stimulating the tissue to gradually remodel can provide a subtler approach than simply adding more volume.'),
          callout('The goal is not to fill every line — it is to improve the quality and support of the tissues creating them.'),
        ],
      },
    ],
  },

  'laser-mnrf-skin-resurfacing-hifu': {
    slug: 'laser-mnrf-skin-resurfacing-hifu',
    title: 'Laser Hair Reduction, MNRF, Skin Resurfacing & HIFU',
    intro:
      'Energy-based treatments — lasers, microneedling radiofrequency and focused ultrasound — that target hair, scars, texture and laxity with settings selected for your skin type.',
    heroImages: ['/LASER HAIR REDUCTION.png', '/SKIN RESURFACING.png'],
    treatments: [
      {
        id: 'laser-hair-reduction',
        title: 'Laser Hair Reduction',
        tagline: 'Smooth Skin. Less Hair. Long-Term Reduction.',
        cover: '/LASER HAIR REDUCTION.png',
        images: ['/LASER HAIR REDUCTION2.png', '/LASER HAIR REDUCTION3.png'],
        intro: [
          'Laser Hair Reduction is designed to progressively reduce unwanted hair by targeting the hair follicle with controlled laser energy. Over a series of sessions, treated hair typically becomes finer, lighter, slower growing and less dense.',
        ],
        glance: [
          { label: 'Treatment Time', value: 'Approximately 15–60 minutes, depending on the area' },
          { label: 'Anaesthesia', value: 'Usually not required; cooling or topical numbing may be used for sensitive areas' },
          { label: 'Downtime', value: 'Minimal' },
          { label: 'Results', value: 'Progressive reduction in hair density and thickness' },
        ],
        blocks: [
          h('How does laser hair reduction work?'),
          image('/LASER HAIR REDUCTION2.png', 'Laser hair reduction treatment'),
          p('Laser energy is selectively absorbed by melanin within the hair follicle. This energy is converted into heat, which damages the structures responsible for future hair growth while attempting to minimise injury to the surrounding skin.'),
          flow('Laser Energy → Absorbed by Hair Pigment → Heat Reaches the Hair Follicle → Follicular Damage → Progressive Reduction in Hair Growth'),

          h('Why are multiple sessions required?'),
          p('Hair grows in different phases. Laser treatment works most effectively during the active growth phase — the anagen phase — when the hair remains closely connected to its follicle. Since only a proportion of hairs are in this phase at any given time, treatments are performed over multiple sessions.'),

          h('Who is a good candidate?'),
          bullets([
            'Unwanted coarse or dark hair',
            'Frequent shaving or waxing requirements',
            'Recurrent razor bumps',
            'Ingrown hairs',
            'Pseudofolliculitis after shaving',
            'Hair growth causing cosmetic concern',
            'A desire to reduce long-term dependence on temporary hair-removal methods',
          ]),

          h('Laser hair reduction in Indian skin'),
          p('Darker skin contains more epidermal melanin, which can also absorb laser energy. Treatment parameters must be selected carefully to reduce the risk of burns, blistering and post-inflammatory pigmentation.'),
          p('For darker skin types, longer-wavelength laser systems such as Nd:YAG are frequently considered because they allow deeper penetration with relatively less absorption by epidermal melanin.'),

          h('What happens during the procedure?'),
          steps([
            { title: 'Consultation', text: 'Your skin type, hair characteristics and treatment area are assessed.' },
            { title: 'Preparation', text: 'Hair in the treatment area is usually trimmed or shaved. The skin is cleaned and protective eyewear is provided.' },
            { title: 'Laser Delivery', text: 'Controlled pulses of laser energy are delivered across the treatment area. Cooling systems may be used to improve comfort and protect the skin surface.' },
            { title: 'Post-Treatment Care', text: 'Temporary redness or mild follicular swelling may occur. Cooling and soothing skincare may be recommended when necessary.' },
          ]),

          h('When will I see results?'),
          p('Hair reduction develops progressively. After treatment, some treated hairs may appear to continue growing temporarily before gradually shedding over the following days to weeks. With repeated sessions, patients may notice reduced hair density, slower regrowth, finer hair and longer intervals between hair growth.'),

          h('Before your session'),
          dodont(
            [
              'Shave the treatment area when instructed',
              'Inform your doctor about medications',
              'Mention recent tanning or sun exposure',
              'Use sun protection',
            ],
            [
              'Waxing',
              'Threading',
              'Plucking or epilation',
              'Excessive tanning',
              'Self-tanning products before treatment',
            ],
          ),
          p('Waxing and plucking remove the follicular hair that the laser needs to target.'),

          h('After your session'),
          image('/LASER HAIR REDUCTION3.png', 'Laser hair reduction aftercare'),
          dodont(
            ['Use sunscreen on exposed treated areas', 'Keep the skin moisturised', 'Use gentle skincare', 'Follow the recommended treatment schedule'],
            ['Scrubbing the treated skin', 'Picking or scratching', 'Excessive heat immediately after treatment', 'Strong active skincare until irritation settles', 'Excessive sun exposure'],
          ),

          h('Possible side effects'),
          p('Laser Hair Reduction is generally well tolerated when appropriate technology and treatment settings are used. Temporary effects may include redness, mild swelling around hair follicles, warmth or sensitivity, temporary itching, and hyper- or hypopigmentation. Careful patient selection and appropriate laser parameters are important, particularly in darker skin types.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Is laser hair reduction permanent?', a: 'Laser treatment can produce long-term reduction in hair growth, but complete permanent removal of every hair cannot be guaranteed. Some hair may eventually regrow, particularly because of hormonal changes or activation of previously dormant follicles.' },
            { q: 'Can I shave between sessions?', a: 'Yes. Shaving is generally preferred because it cuts the hair above the skin while leaving the follicle available for laser treatment. Waxing, threading and plucking are usually avoided during the treatment programme.' },
            { q: 'Can laser hair reduction be done on the face?', a: 'Yes. However, facial hair requires careful assessment because fine hair and hormonally influenced hair may respond differently from coarse body hair.' },
            { q: 'Can darker Indian skin be treated?', a: 'Yes. Laser Hair Reduction can be performed in darker skin types when suitable laser technology (Nd:YAG) and appropriately selected treatment parameters are used.' },
            { q: 'Does laser work on white hair?', a: 'Usually not effectively. White and grey hairs contain very little melanin, so conventional hair-removal lasers have little pigment to target.' },
          ]),

          h('Ready to reduce unwanted hair?'),
          p('A personalised assessment helps determine the most appropriate laser system, treatment parameters and session schedule based on your skin type, hair type, treatment area and hair-growth pattern.'),
        ],
      },
      {
        id: 'skin-resurfacing',
        title: 'Skin Resurfacing',
        tagline: 'Renew Texture. Soften Scars. Reveal Healthier-Looking Skin.',
        cover: '/SKIN RESURFACING.png',
        images: ['/SKIN RESURFACING2.png'],
        intro: [
          'Skin resurfacing uses controlled laser energy to stimulate skin renewal and collagen remodelling. Depending on your skin concern, skin type and acceptable downtime, treatment may range from gentle non-ablative resurfacing with Er:Glass to more intensive fractional CO₂ laser resurfacing.',
          'Fractional CO₂ laser offers deeper resurfacing and collagen remodelling; Er:Glass offers gentler resurfacing with less downtime.',
        ],
        glance: [
          { label: 'Treatment', value: 'Fractional laser skin resurfacing' },
          { label: 'Anaesthesia', value: 'Usually topical anaesthetic' },
          { label: 'Treatment Time', value: '30–40 mins' },
          { label: 'Downtime', value: 'Minimal to 2–3 days' },
        ],
        blocks: [
          h('Two approaches to skin resurfacing'),
          image('/SKIN RESURFACING2.png', 'Laser skin resurfacing approaches'),
          cards([
            { title: 'Fractional CO₂ Laser', text: 'Uses a 10,600 nm wavelength strongly absorbed by water within the skin. It creates microscopic columns of ablation and thermal injury, stimulating a significant wound-healing and collagen-remodelling response.' },
            { title: 'Fractional Er:Glass Laser', text: 'Operates around 1540–1550 nm and is non-ablative. It delivers controlled heat into microscopic columns within the skin while largely preserving the outer surface — triggering collagen remodelling without removing the skin surface to the same degree as an ablative laser.' },
          ]),
          s('Fractional CO₂ laser is best suited for selected patients with:'),
          bullets(['Acne scars', 'More significant textural irregularity', 'Fine to moderate wrinkles', 'Photoaged skin', 'Selected scars']),
          p('Because treatment is more intensive, redness, swelling, crusting or peeling and downtime are more.'),
          s('Fractional Er:Glass laser is best suited for selected patients with:'),
          bullets(['Mild to moderate acne scars', 'Fine lines', 'Uneven texture', 'Early photoageing', 'Selected scars', 'Patients preferring less downtime']),
          p('Treatment is generally more comfortable to recover from, although multiple sessions are commonly required.'),

          h('Your treatment journey'),
          steps([
            { title: 'Skin Assessment', text: 'We assess your primary skin concern, Fitzpatrick skin type, pigmentation tendency, and current skincare and medications.' },
            { title: 'Choosing the Laser', text: 'Your treatment is customised based on the balance between desired improvement, treatment intensity and recovery time. Some patients benefit from Er:Glass, while others may require the more intensive remodelling achieved with fractional CO₂.' },
            { title: 'Preparation', text: 'The skin is cleansed and a topical anaesthetic is usually applied before treatment. Eye protection is used throughout the laser procedure.' },
            { title: 'Laser Treatment', text: 'The laser is passed systematically across the treatment area.' },
            { title: 'Recovery', text: 'A prescribed post-laser skincare routine is followed to protect the healing skin.' },
          ]),

          h('After your laser treatment'),
          image('/SKIN RESURFACING2.png', 'Skin resurfacing aftercare'),
          dodont(
            [
              'Use the prescribed gentle cleanser and moisturiser',
              'Apply broad-spectrum sunscreen regularly',
              'Keep the skin adequately moisturised',
              'Follow the recommended post-treatment skincare routine',
              'Allow peeling or crusting to settle naturally',
            ],
            [
              'Picking, peeling or scratching treated skin',
              'Scrubs and exfoliating products',
              'Retinoids or strong active ingredients until advised',
              'Excessive sun exposure',
              'Unnecessary heat, friction or aggressive facial treatments during early recovery',
            ],
          ),

          h('Is laser resurfacing safe for Indian skin?'),
          p('Laser resurfacing can be performed in darker skin types, but appropriate patient selection and conservative treatment planning are particularly important. Darker skin contains more active melanin and can have a greater tendency to develop post-inflammatory hyperpigmentation (PIH) following inflammation or aggressive laser treatment.'),
          p('For this reason, treatment intensity, laser selection, pre-treatment skincare and strict sun protection may need to be modified according to your skin type. In some patients, a gentler non-ablative approach such as Er:Glass may be preferred over aggressive ablative resurfacing.'),

          h('Possible side effects & risks'),
          p('Temporary effects may include redness, swelling, burning or sensitivity, dryness, peeling or crusting, temporary darkening or bronzing, and post-inflammatory hyperpigmentation.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Is CO₂ laser better than Er:Glass?', a: 'Not necessarily. CO₂ provides more intensive resurfacing and may be appropriate for deeper textural concerns, but it also involves greater downtime and post-treatment care. Er:Glass produces gentler non-ablative fractional treatment with shorter recovery, although several sessions may be required. The correct choice depends on your skin and treatment goal.' },
            { q: 'How many sessions will I need?', a: 'It depends on the concern and technology used. Non-ablative Er:Glass treatments generally require a series of sessions, while more intensive fractional CO₂ resurfacing may require fewer sessions.' },
            { q: 'Does laser resurfacing hurt?', a: 'A topical anaesthetic is usually applied before treatment. Patients commonly describe warmth, prickling or a burning sensation. More intensive CO₂ treatments may require additional anaesthesia depending on the area and depth being treated.' },
            { q: 'Can I go back to work after treatment?', a: 'After gentle Er:Glass treatment, downtime may be relatively short. Fractional CO₂ generally produces more visible redness, swelling and peeling, and patients should plan their schedule accordingly.' },
          ]),

          h('The right depth. The right laser. The right plan.'),
          p('Skin resurfacing is not simply about choosing the strongest machine. It is about selecting the right wavelength, treatment depth and intensity for your skin.'),
        ],
      },
      {
        id: 'mnrf',
        title: 'MNRF — Microneedling Radiofrequency',
        tagline: 'Collagen Remodelling. From Within.',
        cover: '/MNRF — MICRONEEDLING RADIOFREQUENCY.png',
        images: ['/MNRF — MICRONEEDLING RADIOFREQUENCY2.png', '/MNRF — MICRONEEDLING RADIOFREQUENCY3.png'],
        intro: [
          'During MNRF, an applicator containing multiple fine needles enters the skin to a precisely selected depth. Once the needles are positioned, radiofrequency energy is delivered into the surrounding tissue, creating controlled thermal zones within the dermis. This stimulates the body’s natural repair response and encourages new collagen formation, collagen remodelling, dermal tightening and improvement in skin texture.',
        ],
        glance: [
          { label: 'Anaesthesia', value: 'Usually topical anaesthetic' },
          { label: 'Treatment Time', value: 'Approximately 30–60 minutes' },
          { label: 'Downtime', value: 'Usually 2–3 days' },
          { label: 'Results', value: 'Develop gradually' },
        ],
        blocks: [
          h('Where is MNRF used?'),
          image('/MNRF — MICRONEEDLING RADIOFREQUENCY2.png', 'MNRF treatment areas'),
          p('Acne scars, enlarged pores, uneven texture, fine lines, mild skin laxity and selected scars.'),

          h('The needle depth matters'),
          p('MNRF is not performed at the same depth everywhere. The treatment depth may be modified according to scar depth, facial area, skin thickness and treatment goal. For example, thicker cheek skin may tolerate a different treatment depth than areas closer to bony prominences or thinner facial skin. The treatment should therefore be customised rather than performed with the same setting over the entire face.'),

          h('Your MNRF treatment journey'),
          steps([
            { title: 'Skin & Scar Assessment', text: 'We assess your primary skin concern, Fitzpatrick skin type, pigmentation tendency, and current skincare and medications.' },
            { title: 'Treatment Planning', text: 'The treatment is customised by adjusting parameters such as needle depth, RF energy, number of passes and treatment density. Different areas may require different settings.' },
            { title: 'Preparation', text: 'The skin is thoroughly cleansed. A topical anaesthetic is usually applied before treatment to improve comfort.' },
            { title: 'MNRF Treatment', text: 'The applicator is systematically placed over the treatment area. Fine needles enter the skin and RF energy is delivered at selected depths. Multiple passes or different depths may be used depending on the indication.' },
            { title: 'Recovery & Skin Care', text: 'A gentle post-treatment skincare routine is advised while the skin settles.' },
          ]),

          h('After your MNRF treatment'),
          image('/MNRF — MICRONEEDLING RADIOFREQUENCY3.png', 'MNRF aftercare'),
          dodont(
            [
              'Use the recommended gentle cleanser',
              'Keep the skin adequately moisturised',
              'Apply broad-spectrum sunscreen regularly',
              'Follow the prescribed skincare routine',
              'Allow tiny crusts to settle naturally',
            ],
            [
              'Picking or scratching the skin',
              'Scrubs and exfoliating products',
              'Retinoids and strong active ingredients until advised',
              'Excessive sun exposure',
              'Sauna, steam or unnecessary heat during early recovery',
              'Aggressive facial treatments until the skin has recovered',
            ],
          ),

          h('Is MNRF suitable for Indian skin?'),
          p('MNRF is commonly considered for darker skin types because radiofrequency energy is not dependent on targeting melanin in the same way as many light-based devices. However, this does not mean there is zero risk of pigmentation. Any procedure that creates inflammation can potentially cause post-inflammatory hyperpigmentation, particularly in pigment-prone skin. Appropriate settings, careful technique, sun protection and post-treatment care remain important.'),

          h('Possible side effects & risks'),
          p('Expected temporary effects may include redness, swelling, tenderness, dryness and hyperpigmentation.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Is MNRF the same as microneedling?', a: 'No. Both use microneedles, but MNRF also delivers radiofrequency energy into the skin, producing controlled thermal stimulation in addition to the mechanical effect of needling.' },
            { q: 'Is MNRF used for skin resurfacing?', a: 'Yes, but it is more accurately described as fractional dermal remodelling rather than traditional ablative resurfacing. Unlike CO₂ laser, MNRF does not primarily remove the skin surface. Instead, it creates controlled zones of thermal injury within the deeper skin to stimulate collagen remodelling.' },
            { q: 'How many sessions will I need?', a: 'The number of sessions depends on the scar severity, treatment area, energy settings and desired improvement. MNRF is commonly performed as a series of treatments rather than a single procedure.' },
            { q: 'Does MNRF tighten the skin?', a: 'RF-induced dermal heating can produce collagen contraction and remodelling, which may improve mild skin laxity. It cannot reproduce the degree of correction achieved with surgical lifting when significant loose skin is present.' },
            { q: 'Can I go to work after MNRF?', a: 'Many patients are comfortable returning to routine activities relatively quickly, although visible redness or mild swelling may remain for 2–3 days. If you have an important social event, it is sensible to allow adequate recovery time.' },
          ]),

          h('Not every scar needs the same treatment'),
          p('MNRF allows treatment to be customised according to skin depth, scar morphology and treatment goal. The objective is not simply to create more heat or use greater energy.'),
          callout('It is to deliver the right amount of energy at the right depth.'),
        ],
      },
      {
        id: 'hifu',
        title: 'HIFU / Ultrasound Skin Tightening',
        tagline: 'Lift. Tighten. Remodel.',
        cover: '/ULTRASOUND SKIN TIGHTENING.png',
        images: ['/ULTRASOUND SKIN TIGHTENING2.png', '/ULTRASOUND SKIN TIGHTENING3.png'],
        intro: [
          'HIFU, or High-Intensity Focused Ultrasound, is a non-surgical treatment designed to improve mild to moderate skin laxity by delivering focused ultrasound energy into selected layers beneath the skin. The treatment creates controlled thermal points at specific depths, stimulating the body’s natural collagen-remodelling response.',
          'It may help improve jawline definition, mild jowls, lower-face laxity, neck laxity, submental skin and mild brow laxity.',
        ],
        glance: [
          { label: 'Anaesthesia', value: 'Usually none or topical' },
          { label: 'Treatment Time', value: 'Approx 30–60 minutes' },
          { label: 'Downtime', value: 'Usually minimal' },
          { label: 'Results', value: 'Develop gradually' },
        ],
        blocks: [
          h('How does HIFU work?'),
          image('/ULTRASOUND SKIN TIGHTENING2.png', 'HIFU ultrasound skin tightening'),
          flow('Focused ultrasound energy is delivered beneath the skin surface → Small zones of heat are generated within the target tissue → Existing collagen fibres contract and the healing response is activated → New collagen develops and remodelling gradually occurs → The treated area progressively appears tighter and better supported'),

          h('HIFU is a tightening treatment — not a facelift'),
          p('HIFU can improve mild to moderate laxity, but it does not remove excess skin or reposition facial tissues in the same way as surgery.'),
          s('HIFU may be suitable for:'),
          bullets(['Early facial ageing', 'Mild jowling', 'Mild neck laxity', 'Patients seeking little downtime', 'Patients who are not yet ready for surgery']),
          s('Surgery may be more appropriate for:'),
          bullets(['Significant loose skin', 'Advanced jowling', 'Marked neck laxity', 'Significant platysmal banding', 'Major facial tissue descent']),
          callout('The treatment should match the degree of ageing — not simply the patient’s age.'),

          h('Your HIFU treatment journey'),
          steps([
            { title: 'Facial Assessment', text: 'Before treatment, we assess your skin laxity, jawline definition, neck laxity, submental fat, skin thickness, facial volume, and overall facial ageing pattern.' },
            { title: 'Treatment Planning', text: 'The treatment zones are selected according to your anatomy. The goal is to target areas where tightening is likely to provide meaningful improvement.' },
            { title: 'Skin Preparation', text: 'The treatment area is cleansed. Ultrasound gel is applied to allow effective transmission of energy.' },
            { title: 'Ultrasound Energy Delivery', text: 'The handpiece is placed over the skin and focused ultrasound pulses are delivered systematically. Different treatment depths may be used in different areas.' },
            { title: 'Return to Routine', text: 'Because the skin surface is not removed, most patients can return to normal activities relatively quickly.' },
          ]),

          h('What does HIFU feel like?'),
          p('Patients commonly describe warmth, tingling, deep pricking and brief pulses of heat. Certain areas, particularly close to bone or the jawline, may feel more sensitive. Treatment comfort varies between individuals and between devices.'),

          h('When will I see results?'),
          p('HIFU results are gradual rather than immediate. Some patients may notice early tightening after treatment, but the main improvement occurs as collagen continues to remodel.'),
          cards([
            { title: 'First Few Weeks', text: 'Early tightening may become noticeable.' },
            { title: 'Following 2–3 Months', text: 'Collagen remodelling becomes more established.' },
            { title: 'Following Months', text: 'Improvement may continue to evolve.' },
          ]),

          h('How many sessions are required?'),
          p('Many patients undergo a single treatment session followed by reassessment. However, treatment requirements vary according to age, skin laxity, tissue thickness, treatment area, device used, energy delivered and individual response. Repeat or maintenance treatments may be considered as skin ageing continues.'),

          h('Possible side effects & risks'),
          p('Temporary effects may include redness, swelling, tenderness, tingling, temporary numbness and temporary nerve irritation. Correct treatment planning, anatomy awareness and appropriate device settings are important.'),

          h('After your HIFU treatment'),
          image('/ULTRASOUND SKIN TIGHTENING3.png', 'HIFU aftercare'),
          dodont(
            ['Follow your recommended skincare routine', 'Use broad-spectrum sunscreen', 'Keep the skin adequately moisturised', 'Contact the clinic if you develop persistent or unusual symptoms'],
            [
              'Excessive heat immediately after treatment if the skin feels sensitive',
              'Aggressive massage over tender areas',
              'Unnecessary irritation of treated skin',
              'Additional energy-based procedures until advised',
            ],
          ),

          h('Frequently asked questions'),
          faq([
            { q: 'Is HIFU painful?', a: 'Most patients tolerate the procedure, although brief pulses of heat, tingling or deep tenderness may be felt during treatment. Certain areas can be more sensitive than others.' },
            { q: 'Does HIFU give an instant facelift?', a: 'No. HIFU produces gradual collagen remodelling and subtle tightening. It should not be marketed or considered equivalent to a surgical facelift.' },
            { q: 'Can HIFU remove jowls?', a: 'It may improve mild jowling, particularly when laxity is early. Significant jowls usually result from a combination of tissue descent, volume redistribution and skin laxity and may require other procedures.' },
            { q: 'Does HIFU work for loose neck skin?', a: 'It may improve mild to moderate early neck laxity. Advanced loose skin or significant platysmal changes generally require different treatment approaches.' },
          ]),

          h('The right treatment depends on what is ageing'),
          p('Not every ageing face needs more volume. Not every loose jawline needs surgery. And not every patient will benefit from aggressive tightening. The ideal treatment starts by identifying whether the concern is due to skin laxity, tissue descent, volume loss, excess fat, muscle activity — or a combination.'),
          callout('HIFU is most effective when tightening is actually the problem being treated.'),
        ],
      },
    ],
  },

  'skin-boosters-micro-nano-fat': {
    slug: 'skin-boosters-micro-nano-fat',
    title: 'Skin Boosters & Micro/Nano Fat',
    intro:
      'Treatments centred on skin quality — injectable hydration that refines texture without changing shape, and fat grafting that restores volume and regeneration using your own tissue.',
    heroImages: ['/skinboosters.png'],
    treatments: [
      {
        id: 'skin-boosters',
        title: 'Skin Boosters',
        tagline: 'Hydrate the Skin. Refine the Texture. Keep Your Natural Shape.',
        cover: '/skinboosters.png',
        images: ['/skinboosters2.png'],
        intro: [
          'Skin boosters are injectable treatments designed primarily to improve skin hydration, smoothness and overall skin quality. Most skin boosters are based on hyaluronic acid (HA) — a substance naturally present in the skin that has a strong ability to bind water.',
          'Unlike structural dermal fillers, they are not primarily used to enlarge the lips, project the chin or sculpt the jawline. Instead, small amounts of hyaluronic acid are placed within or close to the skin to improve the quality of the skin itself.',
        ],
        glance: [
          { label: 'Procedure Time', value: '20–30 minutes' },
          { label: 'Anaesthesia', value: 'Topical anaesthesia may be used' },
          { label: 'Downtime', value: 'Usually minimal' },
        ],
        blocks: [
          h('How do skin boosters work?'),
          p('As skin ages, it may gradually lose hydration, elasticity, smoothness and radiance. Fine lines and a crepey texture can become increasingly noticeable. Skin boosters place small quantities of hyaluronic acid within the skin.'),
          flow('Hyaluronic Acid → Attracts Water → Improves Hydration → Smoother Skin'),

          h('What can skin boosters improve?'),
          bullets(['Dehydrated skin', 'Fine superficial lines', 'Crepey skin', 'Rough skin texture', 'Loss of elasticity']),

          h('What happens during the procedure?'),
          steps([
            { title: 'Skin Assessment', text: 'We evaluate hydration, fine lines, texture, skin thickness, elasticity and the treatment area.' },
            { title: 'Product Selection', text: 'The appropriate injectable is chosen according to your skin quality and treatment objective.' },
            { title: 'Treatment Planning', text: 'Small treatment points are planned across the selected area. Different products require different injection techniques and depths.' },
            { title: 'Injection', text: 'Small quantities of the product are placed within or close to the dermis using a fine needle or other appropriate injection technique.' },
            { title: 'Gradual Integration', text: 'The product integrates with the surrounding tissue and progressively improves hydration and skin quality.' },
          ]),

          h('When will I see the result?'),
          p('Skin boosters are not intended to create dramatic instant facial transformation.'),
          cards([
            { title: 'Early Phase', text: 'Skin may initially appear slightly swollen from the injections.' },
            { title: 'Following Weeks', text: 'Hydration, smoothness and overall skin quality gradually become more noticeable.' },
            { title: 'Treatment Course', text: 'Some products are used as a series of sessions, followed by maintenance treatments when appropriate.' },
          ]),

          h('Risks & possible side effects'),
          p('Skin boosters are injectable medical treatments. Potential complications may include:'),
          bullets([
            'Bruising',
            'Swelling',
            'Infection',
            'Persistent lumps or irregularities',
            'Asymmetry',
            'Allergic or hypersensitivity reactions',
          ]),
          p('Because hyaluronic-acid products are injected into facial tissues, vascular complications are also possible, although uncommon.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Are skin boosters fillers?', a: 'They are injectable HA treatments and may technically fall within the broader filler category, but their clinical purpose is different from conventional structural fillers. They primarily improve skin quality rather than facial shape.' },
            { q: 'Will a skin booster make my cheeks bigger?', a: 'That is not its primary purpose. Skin boosters generally produce little structural projection compared with conventional volumising fillers.' },
            { q: 'Are skin boosters the same as mesotherapy?', a: 'No. Mesotherapy is a broad technique involving superficial injections of different substances. Skin boosters refer more specifically to injectable products — commonly HA-based — designed to improve skin quality.' },
            { q: 'Can I combine skin boosters with Botox?', a: 'Yes, selected patients may benefit from both because they address different components of ageing — Botox targets excessive muscle movement while skin boosters target skin hydration and quality.' },
            { q: 'Can skin boosters be combined with fillers?', a: 'Yes. A patient may simultaneously have loss of facial structure and reduced skin quality. In that situation, structural filler may address the deeper contour while a skin booster addresses the overlying skin.' },
            { q: 'How many sessions will I need?', a: 'This depends strongly on the particular product, treatment area and skin condition. Some products are designed around an initial treatment series followed by maintenance.' },
          ]),

          h('Consultation'),
          p('Skin ageing does not always require more facial volume. Sometimes what the skin actually needs is more hydration, smoother texture, better elasticity and improved skin quality.'),
        ],
      },
      {
        id: 'micro-nano-fat',
        title: 'Microfat & Nanofat Grafting',
        tagline: 'Restore Volume. Improve Skin. Using Your Own Tissue.',
        cover: '/MICROFAT & NANOFAT GRAFTING.png',
        images: ['/MICROFAT & NANOFAT GRAFTING2.png', '/MICROFAT & NANOFAT GRAFTING3.png'],
        intro: [
          'Fat grafting involves transferring fat from one part of the body to another. Fat cells are associated with stromal tissue and signalling factors which have regenerative potential, helping in improving the overall quality of skin. Depending on how the harvested fat is processed, it can be prepared in different forms for different purposes.',
          'Microfat is used for volume and structural restoration; nanofat is used for skin quality and regeneration.',
        ],
        glance: [
          { label: 'Procedure Time', value: '45–60 mins' },
          { label: 'Anaesthesia', value: 'Local anaesthesia' },
          { label: 'Fat Harvest', value: 'Usually abdomen, flanks or thighs' },
          { label: 'Recovery', value: '2–3 days' },
        ],
        blocks: [
          h('Your fat — two different purposes'),
          p('Autologous fat contains mature fat cells together with supporting stromal and vascular components. After harvesting, it can be processed differently according to what we are trying to achieve.'),
          s('Microfat'),
          p('Preserves small parcels of viable adipose tissue. Primarily used to restore volume, fill hollows and improve facial contour.'),
          s('Used in:'),
          bullets([
            'Temples — to restore age-related temporal hollowing',
            'Midface — to restore lost midface volume and improve cheek contour',
            'Under-eye area — to correct the tear-trough deformity',
            'Nasolabial folds and marionette lines',
            'Chin & jawline contouring',
          ]),
          s('Nanofat'),
          p('The harvested fat is further mechanically processed into a much finer preparation that can be injected through small cannulas and needles. During this process, much of the original adipose architecture is disrupted, although the regenerative components remain retained within the processed tissue. It is primarily used to improve:'),
          bullets(['Skin quality', 'Fine lines', 'Skin texture', 'Scars']),

          h('Microfat vs nanofat'),
          tbl(
            ['', 'Microfat', 'Nanofat'],
            [
              ['Main purpose', 'Volume restoration', 'Skin-quality improvement'],
              ['Contains intact fat parcels', 'Yes', 'Largely disrupted during processing'],
              ['Adds noticeable volume', 'Yes', 'Minimal'],
              ['Typical injection level', 'Deeper tissues', 'More superficial'],
              ['Common use', 'Temples, cheeks, facial hollows', 'Fine lines, periorbital skin, scars'],
              ['Result', 'Structural + volumetric', 'Primarily regenerative'],
              ['Onset', 'Volume visible early', 'Develops progressively'],
            ],
          ),

          h('How is the fat obtained?'),
          p('The required amount of fat is usually harvested from an area such as the abdomen, flanks, inner thighs or outer thighs, through very small access points. Only a relatively small quantity is needed for facial procedures.'),

          h('What happens during the procedure?'),
          steps([
            { title: 'Facial Assessment', text: 'We first determine whether your concern is primarily volume loss, skin-quality change, or both.' },
            { title: 'Donor-Site Planning', text: 'An appropriate area containing sufficient fat is selected.' },
            { title: 'Gentle Fat Harvesting', text: 'Fat is carefully removed using small cannulas.' },
            { title: 'Fat Processing', text: 'The harvested tissue is purified and prepared according to its intended use. For microfat, the goal is to preserve viable small fat parcels. For nanofat, the tissue undergoes further mechanical refinement and emulsification.' },
            { title: 'Precise Placement', text: 'The prepared fat is placed into selected tissue planes using fine cannulas or needles. Different facial areas require different parcel sizes, injection depths, volumes and techniques.' },
          ]),

          h('Facial fat grafting vs fillers'),
          tbl(
            ['Feature', 'Facial Fat Grafting', 'Dermal Fillers'],
            [
              ['What is used', 'Your own body fat', 'Injectable gel, usually hyaluronic acid'],
              ['How it is performed', 'Fat is harvested through a small incision, carefully processed, and injected', 'The filler is injected directly into the desired areas'],
              ['Results', 'Natural-looking and potentially long-lasting', 'Immediate but temporary'],
              ['Downtime', 'Mild swelling for 2–3 days', 'Minimal downtime'],
              ['Sessions', 'Sometimes requires a touch-up', 'Requires maintenance treatments'],
              ['Longevity', 'Provides long-lasting volume', 'Temporary'],
              ['Allergy risk', 'Unlikely because your own tissue is used', 'Reactions are uncommon but depend on the product used'],
            ],
          ),

          h('How long does fat grafting last?'),
          p('Fat grafting behaves differently from temporary injectable fillers. Once transferred fat successfully establishes a blood supply and survives, it can behave like living fat elsewhere in the body.'),
          p('However, not all transferred fat survives. Some resorption is expected during healing, and the amount retained varies between patients and treatment areas. Further treatment may occasionally be required to achieve the desired correction.'),

          h('Risks & possible complications'),
          p('Fat grafting is a surgical procedure and carries potential risks. These can include:'),
          bullets([
            'Bruising',
            'Swelling',
            'Infection',
            'Under- or over-correction',
            'Asymmetry',
            'Fat resorption',
            'Oil cysts or fat necrosis',
          ]),
          p('Rare vascular complications can be serious, particularly when injections are performed in certain facial regions. Detailed anatomical knowledge and careful injection technique are therefore essential.'),

          h('Frequently asked questions'),
          faq([
            { q: 'Is nanofat actually fat?', a: 'It originates from your own fat. However, extensive mechanical processing disrupts much of the mature fat-cell architecture, which is why nanofat behaves differently from conventional fat grafts.' },
            { q: 'Does nanofat add volume?', a: 'Very little. Nanofat is primarily used for skin-quality and regenerative purposes, not structural facial augmentation.' },
            { q: 'Is fat grafting permanent?', a: 'A proportion of successfully incorporated microfat may persist long term. However, some fat is naturally resorbed, and graft survival varies between individuals.' },
            { q: 'Where does the fat come from?', a: 'Common donor areas include the abdomen, flanks and thighs. The donor site is selected according to the amount required and your anatomy.' },
            { q: 'Can nanofat improve dark circles?', a: 'It may help selected patients where thin skin and skin quality contribute to the under-eye appearance. In such patients, nanofat grafting improves the dark circles.' },
          ]),

          h('Consultation'),
          p('A personalised assessment helps determine whether your concern requires microfat for volume, nanofat for skin quality, or a combination of both.'),
          callout('Because facial rejuvenation is not about adding more — it is about restoring the right tissue, in the right layer, for the right reason.'),
        ],
      },
    ],
  },
}
