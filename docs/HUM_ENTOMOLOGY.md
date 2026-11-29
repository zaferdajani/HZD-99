# THE HUM: an entomologist's review of the bug kingdom

The creatures of zone F (the hive), read in the code and checked against the real animals.
Written 2026-11-29 against the repository as it stands today.

**Tags used on every finding**
- **[observed]**: read in the code or the art files, with the file and the state or number named.
- **[sourced]**: a real-life claim backed by the linked source.
- **[inferred]**: my own reasoning from anatomy, physics or the code. It is not a citation.
- **[unsourced]**: standard natural history that I could not pin to a source in this session. Treat it as likely, not proven.

---

## Overall verdict

The Hum is better grounded in real animal behaviour than most games' bug levels. The gaits are right (a tripod for the six-legged insects, an alternating tetrapod for the eight-legged ones). The legless larva is right. The widow is drawn hanging head-down, and the scorpion's whip-arc sting is modelled on high-speed film.

The weak points are elsewhere. The scorpion's skeleton is wrong in ways a knowledgeable player will notice at once: its legs come out of the whole length of its body, it has one tail segment too many, and its venom is green. Several "real" behaviours named in the comments are invented or belong to other animals: guard bees plugging the entrance with their heads (that is ants), a larva that spits wax, a wasp whose sting gets stuck, a nurse that revives the dead. The two spiders' fights invert what widows actually do (they wrap first, then bite) and leave out their best real defences (flinging silk, playing dead).

None of this needs a new fight. Almost every fix is a change of pose, colour or wording, or a swap of one invented tell for a real one with the same timing.

---

## Biologically impossible or embarrassing, as it stands

1. **VENOMSPIRE's legs come out of the whole body, from behind the head to the root of the tail** [observed: `js/venomspire.js` `VS_LEGS`, hips at body-x `42, 1, -39, -83`, while the carapace is centred near +50 and the tail root sits at -96]. In a scorpion, all four pairs of walking legs attach to the prosoma (the cephalothorax under the carapace), together with the chelicerae and pedipalps ([sourced: Britannica, scorpion anatomy](https://eb.com/animal/scorpion/Internal-features); [Animal Diversity Web, Scorpionidae](https://animaldiversity.org/accounts/Scorpionidae)). The mesosoma behind it carries no legs. The current layout reads as a centipede or a millipede wearing claws. The code comment says this spacing was taken from the owner's plate (`assets/source/hum/gpt/venomspire_plate.png`), so the error sits in the reference art, not only in the code.
2. **The reference plate shows nine feet on the ground** [observed: I counted the feet in `venomspire_plate.png`]. The code now draws eight (four hips × two sides in `VS_LEGS`, one leg kit per `R.legs` in `vsDrawArt`) [observed], and eight is correct for the walking legs ([sourced: Britannica](https://www.britannica.com/animal/scorpion/Ecology-and-habitats)). The plate should no longer be used as a pose or anatomy reference.
3. **Six tail links plus the telson** [observed: `js/venomspire.js` around lines 576–582 and 792: "the sim's five segments, drawn as six links"]. A scorpion's metasoma has **five** segments plus the telson, which carries the vesicle and the aculeus ([sourced: Britannica](https://www.britannica.com/animal/scorpion/Ecology-and-habitats); [ADW](https://animaldiversity.org/accounts/Scorpionidae)). The simulation has five, which is right. The drawing has six, which is wrong. The plate is worse: it shows about nine links.
4. **Green venom** [observed: `js/venom.js` `VENOM.green '#8fe04a'`; the stab's `burst(... '#9fd04a' ...)` in `tailstab`; a green drop on the plate]. Scorpion venom is not green. The first droplet (the "prevenom") is a clear, salty liquid, and the main venom that follows is cloudy and milky white ([sourced: Inceoglu et al. 2003, PNAS](https://pmc.ncbi.nlm.nih.gov/articles/PMC298702); [UC Davis summary](https://www.ucdavis.edu/news/scorpions-found-produce-chemically-distinct-prevenom)). Green venom is a comic-book convention.
5. **"Real guard bees ... plug it with their own heads"** [observed: the comment above `WX` in `js/hum-bosses.js`; also in `docs/INSECT_KINGDOMS.md`]. Honeybees do not do this. Blocking a nest entrance with the head is phragmosis, a behaviour of ants such as *Cephalotes* and *Colobopsis* ([sourced: AntWiki, Phragmosis](https://antwiki.org/wiki/Phragmosis); [Wikipedia, Phragmosis](https://en.wikipedia.org/wiki/Phragmosis)). Honeybee guards inspect incomers and defend; they do not plug the hole with their bodies ([sourced: Nouvian et al. review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5497986)).
6. **A larva that spits wax** [observed: `humGrubStep`, `HumGlob`, "spits a glob of wax"]. Wax comes only from the wax glands on the underside of adult workers' abdominal plates (sternites 4–7), and those glands are active in young adults ([sourced: Bee Culture, wax glands](https://beeculture.com/?p=10571); [Honeybee anatomy, wax glands](https://honeybee.drawwing.org/book/wax-glands)). A larva has no wax glands. What a larva *does* make is silk: it spins its cocoon from glands near its mouth ([sourced: HBRC, stages of bee growth](https://hbrc.ca/stages-of-bee-growth/); [Honey Bee Suite, cocoons](https://www.honeybeesuite.com/do-honey-bee-cocoons-really-exist/)).
7. **A nurse that heals and revives** [observed: `humNurseStep` `mend` adds 40% hp; `mendDown` revives a downed one up to 3 times]. No insect heals another's wounds, and none brings back the dead. Nurse bees feed larvae with gland secretions, and adults share food mouth to mouth (trophallaxis) ([sourced: Apidologie / Springer studies](https://link.springer.com/10.1007/s13592-016-0459-1); [Bee Culture, nursing behaviour](https://beeculture.com/?p=14881)). This is acceptable as a game liberty but should not be described as real behaviour.
8. **A wasp whose sting gets stuck in the floor** [observed: `humLancerStep` `stuck`, "the sting goes into the floor"]. Yellowjacket stings are smooth (unbarbed) and are used again and again ([sourced: Ohio State BYGL](https://bygl.osu.edu/index.php/node/2052)). Only the barbed sting of the honeybee worker lodges, and it lodges in elastic mammal skin, not in stone ([sourced: PBS NewsHour](https://www.pbs.org/newshour/science/honeybee-sting-kill-bee)). The code has given a honeybee trait to the wasp and attached it to the wrong material.
9. **The spiderling is as big as or bigger than the adult spider** [observed: `humSpiderPose`, draw scale `s = e.h/20` for the spiderling (30/20 = 1.5) against `e.h/34*1.25` for the dangler (1.25); body radii 9.75 against 9.4]. A spiderling is a juvenile. On screen it reads as the same species and the same size as the adult.
10. **The dangler hangs level, with its thread entering the middle of its back** [observed: `humSpiderPose` `thread: {... bx: cx, by: e.y + 2}`, the body tipped only by the swing]. A dragline comes from the spinnerets at the tip of the abdomen ([sourced: Australian Museum, spinnerets](https://australian.museum/image/a-spiders-front-spinneret)). A spider hanging on one therefore hangs from its rear end, normally head down [inferred from that anatomy]. WIDOWLOOM is already drawn this way (`hangs ... head toward her prey and the abdomen up toward the thread`) [observed], so the two spiders now contradict each other.
11. **Superseded design text still in `docs/INSECT_KINGDOMS.md`**: DRONEMASS, "one enemy made of a hundred drones", and HUSHQUEEN's drones pouring out to defend her. Drones are male bees. They have no sting (the sting is a modified egg-laying organ, which males lack) and they do not defend the colony ([sourced: Wikipedia, Drone (bee)](https://en.wikipedia.org/wiki/Drone_(bee)); [APINZ, why drones don't sting](https://apinz.org.nz/?p=39833)). The text is marked superseded, but anyone reading the doc will see it.
12. **Smaller points**:
    - The scorpion head in the parts kit has four eyes in a row facing forward [observed: `venomspire_articulated_parts.png`]. A real scorpion has one pair of median eyes on top of the carapace and small groups of lateral eyes at its front corners [unsourced]. Four headlamp-like eyes read as a robot, which is a defensible style choice, but they also read as a spider.
    - WIDOWLOOM's leg IV is drawn as her longest leg [observed: `WD_LEGS` l1+l2 = 118, 98, 94, 122]. In *Latrodectus*, leg I is usually the longest [unsourced: I could not confirm the leg formula in this session].

---

## The ten changes that matter most (most visible to a player first)

1. **VENOMSPIRE: move all eight hips under the carapace.** Cluster them in the front third of the body (prosoma), with the feet fanning out: legs I forward, IV reaching back so its foot lands under the middle of the mesosoma. Leave the gait, the sim's foot plants and the hit boxes as they are. Change `VS_LEGS` hips to roughly `[52, 42, 32, 22]` and lengthen the reach on legs III and IV.
2. **VENOMSPIRE: five tail links plus the telson, not six.** Draw one link per sim segment. The cable stretch can stay as a robot liberty.
3. **Venom: milky, not green.** Use a clear, glassy droplet for the first dose and an opaque milky white for the doses after it (prevenom, then venom). Apply this in `venom.js`, in the `tailstab` burst and on the plate. Keep green out of the scorpion entirely.
4. **Dangler: hang it head-down from the tip of the abdomen,** the way WIDOWLOOM already hangs. The thread should end at the spinnerets, and the legs should spread forward and down toward her.
5. **Spiderling: half the dangler's size, and pale orange and white.** Young widows are orange and white and darken as they grow ([sourced: A-Z Animals](https://a-z-animals.com/animals/spider/spider-facts/why-that-white-spiderling-in-your-garage-might-be-a-black-widow/); [Orkin, life cycle](https://www.orkin.com/pests/spiders/black-widow-spiders/whats-the-life-cycle-of-a-black-widow)). Before its pounce, let it touch its abdomen to the floor to fix a safety line, as jumping spiders do ([sourced: Missouri Dept. of Conservation](https://mdc.mo.gov/node/295080)).
6. **WIDOWLOOM: wrap first, then bite; fling silk instead of kicking; play dead instead of kicking.**
   - Wrap, then bite: when she reaches someone held in her web, the wrap comes first and the bite follows it.
   - Silk fling: the `flick` should throw sticky silk with her hind legs, which slows the player, instead of a kick.
   - Death-feigning: in `winded`, her legs should be drawn in tight and motionless, not kicking.

   All three are documented widow behaviour (sources in her section).
7. **LANCER: no stuck sting.** Make its opening a *missed pounce*: it lands on the floor, legs scrabbling and mandibles working, wings buzzing, then lifts off. Keep the same 1.1 s window. Wasps hunt by hovering, shifting and pouncing ([sourced: Thiéry et al. 2014, INRAE](https://sante-agroecologie-vignoble.bordeaux-aquitaine.hub.inrae.fr/media/publications/act/2014-act/2014-act-thiery-afpp)).
8. **GRUB: it spits silk, not wax.** Keep the same arc and the same slow effect, but draw a pale sticky strand rather than an amber glob.
9. **WAXWARD:**
   - Use the real guard stance as the tell for the butt: forelegs raised, mandibles open, wings held out.
   - Show a venom droplet on the extended sting, with the abdomen raised and the wings fanning, before the sting.
   - Make its walls dark **propolis** (plant resin), which is what bees actually narrow their entrances with.
   - Delete the "plug with heads" line.
10. **VENOMSPIRE underground: let it track her by her footsteps.** While she moves, the ripple follows her. If she stands still, it slows and loses her. Sand scorpions find prey from the vibrations their footfalls send through sand ([sourced: Brownell 1977, *Science*; review in ICB](https://academic.oup.com/icb/article/41/5/1133/343039)). This is the most interesting real behaviour in the kingdom, and it gives the player a readable counter.

---

## The creatures, one by one

### 1. WORKER (honeybee)

**What the game has it do** [observed, `js/hum-foes.js`]
- **Flock:** up to three workers form a flight (`humFlightJoin`), holding slots around a moving centre (`humSlot`, `HUM.worker.slot 30`). One at a time is handed the attack, after a first wait of 0.8 s and a gap of 0.9 s between attacks.
- **Tell (`peel`, 0.5 s):** it drops out of line toward her and tilts its head; the buzz climbs (`hum_peel`).
- **Attack (`dart`, 0.55 s at 360 px/s):** a straight line at where she was. It hurts with its body box; there is no sting.
- **Opening (`wheel`, 0.75 s):** it hangs in place for 0.4 s, then climbs back to its slot.
- **Armour:** a blow does 60% damage while it is in formation (`armForm 0.6`) and full damage in `peel` and `wheel`.
- **Body:** six legs dangling in flight, two wing plates beating as a blur (26–34 Hz drawn), and an abdomen that pumps.
- **Size:** 34×30, 26 hp, speed 130.

**What the real animal does**
- Honeybees hover with a short, fast wingstroke, about 230 Hz over roughly 90° ([sourced: Altshuler et al. 2005, PNAS](https://pmc.ncbi.nlm.nih.gov/articles/PMC1312389)). No game can draw 230 Hz, so the blur is the honest way to show it.
- Defending bees do not fly in formation. Defence is triggered and spread chemically. A disturbed guard raises its abdomen and fans its wings to spread alarm pheromone (mainly isopentyl acetate, from the sting chamber). Alarm pheromone left at a sting site draws other workers to sting the same spot ([sourced: Bristol, molecule of the month](https://www.chm.bris.ac.uk/motm/ethylacetate/bee.htm); [Wikipedia, Koschevnikov gland](https://en.wikipedia.org/wiki/Koschevnikov_gland); [Nouvian et al. review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5497986)).
- A worker's sting is barbed. In mammal skin it stays behind, torn from the bee with the venom sac, which keeps pumping, and the bee dies ([sourced: PBS](https://www.pbs.org/newshour/science/honeybee-sting-kill-bee)).

**Match, error and recommendations**
- *Matches:* six legs, legs hanging in flight, wing blur, a darting attack, a short exhausted pause after it. These are all reasonable [inferred].
- *Invented:* the formation of three, and the polite one-at-a-time rotation. This is a fair game liberty, because it makes the fight readable. It is not bee-like, though: real bees pile on.
- **Recommendation A (real and fair): alarm marking.** When a worker's dart lands, it leaves a "sting" on her (a small mark on her body for about 3 s). While she carries it, the next worker's tell starts 0.1 s sooner, but **no tell is ever shorter than the current 0.5 s minimum**. Visually, a worker that is about to peel first lifts its abdomen and fans. This is the real alarm posture, and it is a better tell than a head tilt.
- **Recommendation B (optional): sting autotomy.** A worker whose dart hits leaves its sting and drops out of the fight (it can still be purified where it falls). The fight gets shorter as the player is hit, which may not be wanted. If it is too costly, keep the worker alive but show the sting left in her body.

### 2. LANCER (wasp)

**What the game has it do** [observed]
- **Approach:** it hovers above and to the side of her (`side 130`, `up 140`).
- **Tell (`aim`, 0.6 s):** it stops dead and its abdomen curls under. It tracks her for 0.36 s and is then locked.
- **Attack (`dive`, up to 1.0 s at 520 px/s):** a straight line along the locked direction.
- **Opening:** if the dive hits the floor, it goes to `stuck` for 1.1 s, "the sting goes into the floor", with its wings thrashing. Otherwise it goes to `rise`.
- **Armour:** a blow in the air does 60% damage (`armAir`).
- **Colours:** yellowjacket yellow and black.

**What the real animal does**
- Social wasps and hornets hunt by **hawking**: hovering in front of where prey will pass, shifting a few centimetres, then pouncing. *Vespa velutina* does this facing a hive entrance and takes returning bees with its front legs ([sourced: Thiéry et al. 2014](https://sante-agroecologie-vignoble.bordeaux-aquitaine.hub.inrae.fr/media/publications/act/2014-act/2014-act-thiery-afpp); [Monceau et al. 2013, PLoS ONE (DOAJ record)](https://doaj.org/article/d89cc418699a4c2f8416e0aa900f3efa)).
- Yellowjackets subdue prey with their mandibles and sting repeatedly; the sting is smooth and does not lodge ([sourced: OSU BYGL](https://bygl.osu.edu/index.php/node/2052); [Canadian Encyclopedia](https://thecanadianencyclopedia.ca/en/article/yellow-jacket)).
- Curling the gaster forward and under to bring the sting to bear is the visible sting posture of bees and wasps [unsourced, widely observed].

**Match, error and recommendations**
- *Matches:* hover, a still aim, then a straight committed strike. This is the best match among the regular foes. The curl-under tell is real.
- *Wrong:* the stuck sting (see impossible item 8). A player who knows wasps will notice, because "wasps can sting many times" is common knowledge.
- **Recommendation: the landed pounce.** On `col.d`, the lancer *lands* on the floor and scrabbles on its legs, mandibles opening and closing, wings buzzing, as a wasp does when it pounces and wrestles prey on the ground. Keep the 1.1 s and the full-damage window, and rename the state from `stuck` to `landed`. Stop pitching it sting-first into the floor (`pitch -0.55` in `humInsectPose`); draw it level on its six legs instead.
- **Optional ecology:** a real hornet hunts bees at the hive. In a room with both, a lancer could peel off to hawk a worker. This would be a striking "it's alive" moment, but it is not needed.

### 3. GRUB (bee larva)

**What the game has it do** [observed]
- **Body:** a seven-segment legless body lying curled in a wax cup on the floor. It breathes (a 6% pulse).
- **Tell (`rear`, 0.55 s; the aim locks 0.2 s before the end):** the front third rises 30 units with the head back.
- **Attack:** a glob of "wax" thrown on a ballistic arc (0.7 s flight, gravity 700). It slows her for 1.3 s and can be cut out of the air.
- **Opening (`sag`, 0.8 s):** it slumps over the lip of the cell.
- **Size:** 56×40, 40 hp.

**What the real animal does**
- Honeybee larvae are legless white grubs, curled in their cells and fed by nurse bees. After the cell is capped, the larva stretches out and spins a silk cocoon from glands near its mouth, turning as it spins ([sourced: HBRC](https://hbrc.ca/stages-of-bee-growth/); [Honey Bee Suite](https://www.honeybeesuite.com/do-honey-bee-cocoons-really-exist/); [SARE](https://www.sare.org/publications/managing-alternative-pollinators/chapter-three-a-brief-natural-history-of-bees/development-and-reproduction-of-bees/)).
- Larvae make no wax and do not spit [sourced: as for item 6 above].
- Honeybee comb cells lie close to horizontal in vertical combs, not open to the sky on a floor [unsourced].

**Match, error and recommendations**
- *Matches:* legless, segmented, curled, lying in a cell. The anatomy is right.
- *Wrong:* wax.
- *Invented:* the rearing and spitting. As a game creature that sits in place, this is an acceptable liberty.
- **Recommendation:** make the projectile **silk**: a pale, sticky strand that wraps her feet (the same slow and the same arc). It is real material from a real gland, and it ties the grub to the webs of the same kingdom. For the tell, use the spinning movement: the head swings round in a loop before it lets go, which is closer to the real somersault than a head-back rear.
- *Optional:* a grub in a **capped** cell (a wax lid) is armoured until something breaks the cap. This is a real stage, and it gives a reason for the cell to exist.

### 4. NURSE (bee)

**What the game has it do** [observed]
- **Distance:** it never fights. It flees when she is within 170 px, keeps at least 230 px away, and bolts away at once when she comes close.
- **Mend:** it flies to the most hurt sister and `mend`s it for 1.2 s, restoring 40% hp.
- **Revive:** it can revive a downed one in 2.0 s, at 50% hp, up to 3 times.
- **Interruption:** a blow, or her coming near, breaks the mend.

**What the real animal does**
- Nurse bees are young workers whose hypopharyngeal glands make protein-rich brood food. They pass protein around the colony by trophallaxis: one bee feeding another mouth to mouth, with antennae touching ([sourced: Springer, Apidologie](https://link.springer.com/10.1007/s13592-016-0459-1); [Springer, Behav Ecol Sociobiol](https://link.springer.com/10.1007/s00265-014-1811-y)).
- No healing, and no revival.

**Match, error and recommendations**
- *Matches:* keeping clear of danger, and being a support role.
- *Invented:* healing and revival.
- **Recommendation: show the mend as trophallaxis.** The nurse *lands against* its ward, head to head, tongue (proboscis) out, antennae touching. Both of them hold still for the 1.2 s. That gives a bigger and more readable opening (two still targets), and it looks like something bees really do.
- **Recommendation: drop revival, or change what it means.** In a real hive, dead bees are carried *out* by undertaker bees [unsourced]. A nurse that tries to drag a downed sister off the screen before she can purify it is truer, and it is still a reason to cut the nurse down first.

### 5. DANGLER (spider that drops from the roof)

**What the game has it do** [observed]
- **Perch:** it waits in the roof and drops when she passes within 170 px (`drop`, 0.45 s) to her chest height.
- **Hang:** it hangs for 0.5–0.9 s.
- **Tell (`windprep`, 0.5 s):** it pulls back up its arc with its fangs raised.
- **Attack (`swing`, 0.45 s):** it swings through her as a pendulum (θ = 0.95 rad), twice, then climbs back (0.8 s).
- **Weak point:** striking the thread above its body cuts it. It falls, lands on its back with its legs kicking (`flipped`, 1.4 s), then hunts on the floor like a spiderling.
- **Armour:** a blow to its hanging body does 50% damage (`armHang`).
- **Drawing:** the body hangs **level**, and the thread enters the middle of its back.

**What the real animal does**
- Spiders pay out dragline silk from the major ampullate glands through the spinnerets. The duct has a valve that can brake a fall ([sourced: Australian Museum](https://australian.museum/learn/animals/spiders/silk-the-spiders-success-story/)).
- Dragline silk damps twisting, so a hanging spider does not spin ([sourced: QMUL 2017](https://www.qmul.ac.uk/news/latest-news/2017/se/why-abseiling-spiders-dont-spin-out-of-control--new-research.html)).
- A spider's legs are extended by blood pressure (hemolymph). When the pressure is gone, the flexor muscles curl the legs in. This is why dead or limp spiders curl up ([sourced: Brown 1959 / Parry & Brown, cited in Springer refs](https://link.springer.com/article/10.1007/BF00376004)).
- Dropping on a line and climbing back is real escape behaviour.
- A pendulum swing used as an attack is not a spider behaviour I know of. A spider on a single line has nothing to push against, so it cannot pump a swing [inferred from the physics; unsourced as behaviour].

**Match, error and recommendations**
- *Matches:* the drop on a line, the climb back, and cutting the line as the weak point. The fall is good, and the counterplay is good.
- *Wrong:* the hanging orientation (impossible item 10), and the kicking legs while it lies on its back. A stunned spider curls its legs **in** and holds still (the hydraulics above; widows feign death, see WIDOWLOOM).
- **Recommendations:**
  1. Hang it head-down from its spinnerets, legs spread forward and down. Its tell becomes legs I and II opening wide (the "basket") with the fangs spreading.
  2. Replace the pendulum with a **lunge on the line**: the dangler lets out a sudden extra length of line (a 0.45 s drop of about 40 px) through her position, fangs first, then reels back up. Keep `windprep` at 0.5 s and keep "two lunges, then climb". It reads as a spider; the swing reads as a stunt rope.
  3. In `flipped`, draw the legs tucked tight and still for the first second, then a sudden twist upright. That is a real spider. The fast `sin(anim*18)` wiggle is not.

### 6. SPIDERLING

**What the game has it do** [observed]
- **Roam:** it walks in stops and starts (walks 1.0–2.4 s, pauses 0.5–1.2 s), sees her and scuttles at 1.7× chase speed.
- **Tell (`crouch`, 0.4 s):** front pair up, the others pressed out.
- **Attack (`pounce`, about 0.38 s):** a jump at 320 px/s forward and 240 px/s up.
- **Opening (`recover`, 0.6 s):** it lands splayed.
- **Turn-taking:** only one crouches at a time within 240 px.
- **Gait:** an alternating tetrapod (L1 R2 L3 R4, then the other set) with duty factor 0.6.
- **Size and colour:** drawn the same size as the adult dangler (impossible item 9), in dark brown.

**What the real animal does**
- Spiders mostly walk in an alternating tetrapod gait, in sets of four, though wolf spiders vary and some switch to wave gaits when running fast ([sourced: Spagna et al. / Ward & Humphreys 1981](https://library.museum.wa.gov.au/internaldocs/49467/WardHumphreys1981SpiderLocoJexpBiol.pdf); [Biswas et al. 2018, J Exp Biol](https://cob.silverchair.com/jeb/article-pdf/doi/10.1242/jeb.174268/1904648/jeb174268.pdf)).
- Pouncing from a crouch is what jumping spiders do. They fix a safety line before the jump and use it to steer and to land the right way up ([sourced: MDC](https://mdc.mo.gov/node/295080); [IEEE Spectrum on Hasarius](https://spectrum.ieee.org/jumping-spider-robot-uses-tether-for-controlled-jumps)).
- Widow spiderlings are orange and white. They cannibalise their siblings and leave by ballooning on silk ([sourced: A-Z Animals](https://a-z-animals.com/animals/spider/spider-facts/why-that-white-spiderling-in-your-garage-might-be-a-black-widow/); [Orkin](https://www.orkin.com/pests/spiders/black-widow-spiders/whats-the-life-cycle-of-a-black-widow); [UWM field station](https://uwm.edu/field-station/bug-of-the-week/speed-dating-the-spiders-black-widows/)). They do not hunt in packs.

**Match, error and recommendations**
- *Matches:* the gait, which is correct and correctly phased, and the walk-freeze-walk rhythm, which is real spider behaviour [unsourced but widely observed].
- *Invented:* hunting in turns, as a pack. This is a fair game liberty.
- *Wrong:* the size.
- **Recommendations:**
  1. Draw it at half the dangler's size. Raise its hp per size if the fight needs it.
  2. Use juvenile widow colours (orange and cream, darkening as it grows).
  3. Add a 0.1 s abdomen touch to the floor at the start of `crouch` (the safety line), and draw a fine thread trailing behind the pounce.
  4. *Optional:* if two spiderlings collide, one bites the other (sibling cannibalism). This is a cheap touch that makes them read as alive.

### 7. WAXWARD (mini-boss 1: the guard bee, F3)

**What the game has it do** [observed, `js/hum-bosses.js`]
- **Size and gait:** about 250 px long, walking on six legs in a correct tripod (`WX_LEGS` groups 0/1: near front + near hind + far middle).
- **Signature, THE SEALING:**
  - `ramwarn` 0.75 s: head down, forelegs dug in, wings thrown up and roaring.
  - `ram` at 600 px/s, then `skid` 0.32 s.
  - `seal` 1.75 s: its back to her while a wax wall rises.
  - Three walls, each taking 17% of the floor.
- **Weak point:** the four pale wax glands on the underside of the abdomen, open during `seal`, `stuck` and `stingspent` (full damage from behind).
- **Armour:** the head takes 5%, the back plates 15%.
- **Punishing greed:** a sting backwards (`stingwarn` 0.48 s, the abdomen curling under; `sting` 0.18 s; open for 0.62 s afterwards).
- **Other moves:** a head butt (`buttwarn` 0.5 s), and a wing blast (`buzz`) if she stands on top of it.
- **Phase two:** it lifts and hovers (0.55 s), drops in a `slam`, and throws a wax wave along the floor both ways.

**What the real animal does**
- **Guards:** honeybee guards check incomers at the entrance. An excited bee holds its mandibles open and its wings away from its body, ready to fly; activated guards raise their front legs and track movement with their heads ([sourced: Nouvian, Reinhard & Giurfa review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5497986); [Scientific Beekeeping](https://scientificbeekeeping.com/9158-2/)).
- **Wax:** made by four pairs of glands on sternites 4–7 in young workers, roughly 10–18 days old. The glands have degenerated by the time a bee leaves to forage, around day 21 ([sourced: Bee Culture](https://beeculture.com/?p=10571); [PMC 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933454)). A guard is past its wax-making age. That is a nuance few players will catch, but the comment claims it as real.
- **Entrances:** bees narrow their entrances and seal weak points with **propolis** (plant resin), not wax ([sourced: Wikipedia, Propolis](https://en.wikipedia.com/wiki/Propolis); [PMC review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7280041)).
- **Alarm:** a guard that is disturbed raises its abdomen, extrudes the sting with a droplet of alarm pheromone, and fans ([sourced: Bristol](https://www.chm.bris.ac.uk/motm/ethylacetate/bee.htm)).
- **Smoke:** it dulls the bees' sense of smell, including for the alarm pheromone ([sourced: Visscher et al. 1995](https://acnpsearch.tweb-dev.unibo.it/singlejournalindex/26667035)). This bears on SMOKER, below.
- **Heat-balling:** against hornets, honeybees mob the intruder and cook it in a ball of bodies at about 46–47 °C ([sourced: Ono et al. 1995, Nature](https://www.nature.com/articles/377334a0)).

**Match, error and recommendations**
- *Matches:*
  - A tripod-gait walker with the legs on the thorax.
  - Four wax glands on the underside, the right count.
  - A sting telegraphed by curling the abdomen.
  - A guard that refuses to let her past. The *spirit* (it shrinks the entrance) is real.
- *Wrong or invented:*
  - "plugs with heads" (impossible item 5).
  - Wax walls built by a guard (it should be propolis).
  - A body-slam from the air (pure game).
  - Stinging straight backwards without first grasping the target is not typical [inferred]. It is defensible, because the sting's natural direction is rearward.
- **Recommendations:**
  1. **Walls of propolis:** dark amber-brown resin, glossy, set with debris. Keep the hex comb texture only on the wall faces, or drop it. The fight does not change.
  2. **The real guard stance as the `buttwarn` tell** (0.5 s): forelegs lifted off the floor, mandibles wide, wings held out to the sides. This is a better and more famous tell than "head up".
  3. **`stingwarn`:** the abdomen rises, the sting comes out with a visible droplet on its tip, and the wings fan. These are three readable signals in the same 0.48 s.
  4. **Phase two (optional and ambitious):** replace the hover-slam with a **heat ball**. Workers stream in and cling round her, and she must cut her way out before a 1.5–2 s timer runs out, while WAXWARD stands open with its glands bare. This is a real and extraordinary bee behaviour, and it fits the "no place to hide" rule. If the slam stays, it is a game liberty that will not offend anyone.

### 8. WIDOWLOOM (mini-boss 2: the black widow, F5), and THE WEBS

**What the game has it do** [observed, `js/widowloom.js`, `js/webs.js`]
- **Walking:** she walks upside down along the roof (230 px/s) in an alternating tetrapod gait, with eight legs (`WD_LEGS`, groups L1 R2 L3 R4).
- **Signature drop:**
  - `dropwarn` 0.75 s: she turns head-down and her spinnerets and fangs warm.
  - `drop` 0.36 s: a bite on the way down.
  - `hang` up to 2.4 s at bite height, swinging toward her and biting (`bitewarn` 0.5 s, `bite` 0.2 s).
  - A hind-leg `flick` up the line if she attacks from above.
  - `climb` back up.
- **Weak point:** her dragline. Cut it and she falls onto her back: `winded` 1.35 s, open everywhere, with the legs on her back kicking (`sin(t*11)`).
- **Her silk:**
  - She strings threads from roof to floor (`string`) that block the player until cut.
  - She lays sticky floor sheets (`lay`, 15 s life) that hold the player for 2 s (mashing frees her sooner).
  - If the player is held longer than 1.1 s, she comes down and `wrap`s her (it costs a core and adds 1.3 s of hold).
- **Phase two:** she fights on the floor with a foreleg `stab` (0.55 s tell, reach 150) and a bite, then climbs back up a fresh line.
- **Drawing:** a glossy black globe abdomen, the red hourglass on the belly, three red eyes, fangs.

**What the real animal does**
- **Web:** widows build a three-dimensional tangle web (a cobweb) with **gumfoot lines**: vertical threads held taut to the ground with sticky droplets at their feet. When a walking insect touches one, the line breaks from the ground and the stored tension springs the prey up into the air ([sourced: Blackledge lab, gumfoot lines](https://ideaexchange.uakron.edu/biology_ideas/137); [SICB, kinematics of gumfoot capture](https://sicb.org/?p=33925); [Blackledge & Zevenbergen 2007](https://ideaexchange.uakron.edu/biology_ideas/122)). Gumfoot lines lift prey of about 10 mg and smaller ([sourced: SICB](https://sicb.org/?p=37044)).
- **Capture:** theridiids ("comb-footed spiders") have a comb of serrated bristles on leg IV. They use it to fling sticky silk onto prey, **wrapping it before biting** ([sourced: Barrantes & Eberhard 2007, J Nat Hist](https://stri-apps.si.edu/docs/publications/pdfs/09_2007_Barrantes_Eberhard_J_Nat_Hist.pdf); [Britannica, comb-footed spider](https://www.britannica.com:443/animal/comb-footed-spider)).
- **Defence:** when threatened, western black widows mostly retreat or pull their legs in. Under persistent prodding about half flick silk at the attacker, some feign death, and they almost never bite unless pinched. When they do bite, more than half the bites are dry ([sourced: Nelsen, Kelln & Hayes 2014, Animal Behaviour](https://experts.llu.edu/en/publications/poke-but-dont-pinch-risk-assessment-and-venom-metering-in-the-wes-2/); [Scientific American blog](https://www.scientificamerican.com/blog/not-bad-science/black-widows-have-more-control-over-their-attacks-than-you-think/)).
- **Body:** females hang upside down in the web with the hourglass on the underside of the abdomen. Males are about a third of the female's size ([sourced: USU Extension](https://extension.usu.edu/pests/ipm/notes_nuisance/black-widow)).
- **Senses:** widows rely on web vibrations rather than eyesight ([sourced: Western University 2018](https://news.westernu.ca/2018/12/black-widow-spiders-rely-posture-body-dynamics-survival-sex/)).
- **Off the web:** widows are poor walkers away from their web [unsourced; I could not find a source in this session].

**Match, error and recommendations**
- *Matches:*
  - Eight legs in the right gait, upside down under the roof.
  - The hourglass on the belly.
  - Head-down on the line.
  - Dropping and climbing on the dragline.
  - Catching the player in sticky silk, then coming down to wrap.
  - The roof-to-floor threads, which are very close to real gumfoot lines (the owner's idea happens to be right).
- *Wrong:*
  - **The order**: bite first, wrap only as a punishment. Theridiids wrap, then bite.
  - **The kick:** her `flick` is a kick, but the real equivalent is a silk fling.
  - **The legs on her back:** they kick. Widows feign death, still and curled.
  - **The foreleg stab** in phase two: no spider fights by stabbing with its front legs [inferred].
  - **The floor sheets** that "fall from under her": invented. A widow's sheet is part of the tangle, not dropped.
- **Recommendations (each keeps the timing it replaces):**
  1. **Gumfoot threads.** Give her strung threads a sticky foot (a bead of glue at the floor anchor). If the player walks into the foot, the line snaps loose and **hoists** her a short way off the floor for about 1 s, unless she cuts it, which takes one blow, as now. This is the most authentic web mechanic available, and it uses objects that already exist in `webs.js`.
  2. **Wrap, then bite.** When she reaches a held player, run `wrap` (0.9 s), then a `bitewarn`/`bite`, which is the core damage. The hold and the total cost stay the same; only the order changes.
  3. **`flick` becomes a silk fling:** her hind legs comb sticky silk toward someone attacking from above. The hit slows the player (like the grub's glob) instead of doing damage, or does both. Keep the 0.42 s tell, with leg IV's comb visibly working.
  4. **`winded` becomes death-feigning:** legs pulled in tight over the body, completely still, then a sudden right-and-run in `right`. Keep 1.35 s open. This is documented widow behaviour, and it reads more strongly than kicking.
  5. **Phase two without a stab:** replace it with a **lunge-bite** (a short forward rush, fangs spread, then she is spent with her head low: the same 0.55 s tell and the same opening) or a **silk throw** along the floor that lays a sheet where it lands. Both are spider behaviour; spears made of legs are not.
  6. Draw eight eyes in two rows, dark rather than red [unsourced detail]. Minor.

### 9. VENOMSPIRE (sage, the scorpion, F7)

**What the game has it do** [observed, `js/venomspire.js`]
- **Size and gait:** about 560 px from claw to stinger. It walks on eight legs in an alternating tetrapod with a hind-to-front wave inside each set (`wave 0.3`, `humGaitStep`).
- **Stage 1:**
  - **Tail strike** (signature): `tailwarn` 0.8 s, the tail raised and swaying as it tracks her, still for the last 0.25 s. `tailstab` 0.22 s is a whip arc over the head onto the locked point, two cores, with venom thrown in a 95 px radius. The stinger is then `stuck` for 1.15 s, and the tail's base joint and back are open.
  - **Pincer grab:** `grabwarn` 0.6 s; `held` up to 1.6 s, with mashing to escape; otherwise `heldsting`.
  - **Claw sweep** along the floor.
  - **Rear lash** behind it.
- **Stage 2:** it rears and hisses, then **burrows**. It digs with its front three leg pairs raking and sand thrown back (`burrowwarn` 0.9 s), travels under the floor as a ripple at 280 px/s toward her (`under` 2.4 s), the ground bulges (`emergewarn` 0.65 s), and it bursts up. It is open while `surfaced` (1.05 s).
- **Stage 3:** three chained stabs (only the third sticks) and a sand wave thrown both ways.
- **Tail:** five simulated segments plus the telson, drawn as six links on a "cable" that stretches 1.34–1.42× and tapers.
- **Hips:** spread along the whole body (impossible item 1).
- **Weak point:** only the tail's base joint and the back, in its spent states. The claws and the carapace take nothing.

**What the real animal does**
- **Body plan:** prosoma, a mesosoma of 7 segments, a metasoma of 5 segments plus the telson. The walking legs and pedipalps all arise from the prosoma ([sourced: Britannica](https://www.britannica.com/animal/scorpion/Ecology-and-habitats); [ADW](https://animaldiversity.org/accounts/Scorpionidae); [SciELO review, "Armed stem to stinger"](https://www.scielo.br/j/jvatitd/a/FLP7CFgqGhK788Fz5ygcsfw/?lang=en)).
- **Gait:** scorpions walk in an alternating tetrapod pattern, the dominant pattern among eight-legged arthropods. The standard reference is Bowerman 1975 ([sourced, via Ward & Humphreys 1981](https://library.museum.wa.gov.au/internaldocs/49467/WardHumphreys1981SpiderLocoJexpBiol.pdf); [Bowerman 1975 record](https://doi.org/10.1007/bf00614529)).
- **Defensive strikes, filmed at 500 fps:**
  - **Open** trajectories (straight at the target) are the fastest, up to about 1.3 m/s in the deathstalker; the spitting scorpion's strike is about 0.66 m/s.
  - **Closed** trajectories bring the stinger back to its starting point, ready for another strike ([sourced: Coelho et al. 2017, Functional Ecology](https://ui.adsabs.harvard.edu/abs/2017FuEco..31.1390C); [BES press release](https://britishecologicalsociety.org/press-sting-tail-high-speed-video-captures-death-stalker-scorpions-strike)).

  For a scorpion of 6–8 cm, 0.66–1.3 m/s means a strike crosses a body length in roughly 0.05–0.1 s [inferred]. The game's 0.22 s strike after a 0.8 s tell is slowed 2–4×, which is a fair liberty.
- **Claws versus sting:** species with massive, strong claws rely on pinching and sting less; slender-clawed species have the more potent venom and sting more ([sourced: Forde et al. 2022, Toxins](https://pubmed.ncbi.nlm.nih.gov/35324715/); [van der Meijden et al. 2010](https://repository.uantwerpen.be/link/irua/82444); [JVATiTD 2022 behaviour study](https://scielo.br/j/jvatitd/a/3PXsMgmRdwtQxk3Sk4bLtzL)).
- **Grab, then sting if it struggles:** scorpions hold prey in the pedipalps and sting larger or struggling prey, up to 100% of the time for prey longer than the pedipalp patella ([sourced: Edmunds & Sibly 2010, J Arachnology](https://complete.bioone.org/journals/the-journal-of-arachnology/volume-38/issue-1/Hi09-38.1/Optimal-sting-use-in-the-feeding-behavior-of-the-scorpion/10.1636/Hi09-38.1.full); [Evans et al. 2019 review](https://www.frontiersin.org/articles/10.3389/fevo.2019.00196/full)).
- **Venom metering:** a clear, painful "prevenom" comes first, then a milky venom, and the reload takes days ([sourced: Inceoglu 2003](https://pmc.ncbi.nlm.nih.gov/articles/PMC298702)).
- **Spraying:** some *Parabuthus* spray venom when the tail is touched ([sourced: Nisani & Hayes 2015](https://experts.llu.edu/en/publications/venom-spraying-behavior-of-the-scorpion-parabuthus-transvaalicus--2/)).
- **Sound:** *Parabuthus transvaalicus* makes a warning sound by scraping its sting across ridges on its own tail ([sourced: SANBI](https://www.sanbi.org/animal-of-the-week/transvaal-fat-tailed-scorpion/)).
- **Digging:** in arid sandy soil, a scorpion digs by rapidly moving its first three pairs of legs and throwing sediment behind the body. In some species the pedipalps act as spades ([sourced: Ohio University, Houser](https://ohio.edu/news/2022/11/skyler-houser-studies-burrowing-scorpions-learn-more-about-fossil-record); [Williams / Harington via archive.org](https://dn720004.ca.archive.org/0/items/biostor-207757/biostor-207757.pdf)). Scorpions dig burrows and wait at the mouth. They do not swim through sand [inferred from the burrowing literature].
- **Hunting by vibration:** sand scorpions locate prey from surface waves in sand, read by slit sensilla on each leg, over a few decimetres ([sourced: Brownell & van Hemmen, ICB review](https://academic.oup.com/icb/article/41/5/1133/343039); [SICB abstract](https://sicb.org/?p=37262)).

**Match, error and recommendations**
- *Matches:* this is the best-researched creature in the kingdom.
  - The rest pose with the tail arched over the back.
  - The sway, the lock and the whip arc of the strike.
  - The pincer grab followed by a sting if the prey struggles.
  - Digging with the front legs and throwing sand behind (this matches Houser's observations closely).
  - Rearing with claws open and raised as a stage threat.
  - A sound in that display (real scorpions stridulate).
- *Wrong:*
  - The hip layout, the six links and the green venom (impossible items 1, 3 and 4).
  - A stinger that gets stuck in stone (invented).
  - Travelling under the floor (invented).
  - The claw sweep (invented, but harmless).
- *Mixed signals:* an animal with huge crushing claws *and* a deadly, much-used sting combines the two ends of a real trade-off. Most players will not care. A knowledgeable one will see the claws of an emperor scorpion on an animal that stings like a deathstalker. Since the game is about the stinger, consider **slimmer chelae and a thicker tail** in the next art pass: the look of a dangerous buthid.
- **Recommendations:**
  1. **Hips under the carapace** (top change 1). Keep the foot plants, the stride and the box.
  2. **Five links, not six** (top change 2).
  3. **The opening from real strike kinematics, not a stuck sting.** In the fury chain, stabs 1 and 2 are **closed** strikes (the tail snaps back to the raised pose, so there is no opening). The third is an **open** strike that overreaches: the tail is left flat along the ground, fully extended, and the base joint is exposed for the same 1.3 s. Same timing, same gameplay, and it follows Coelho et al. 2017. The single tail strike in stage 1 can use the same overreach. Keep the stone-chip burst for the impact, but do not say the stinger is stuck.
  4. **The underground stage hunts by her footsteps.** While she moves on the ground, the ripple homes on her at 280 px/s. While she stands still (or is in the air), it slows to about 40% and drifts toward where it last felt her. The `emergewarn` bulge stays. This puts a real behaviour on screen that players can learn and use, and it closes no hiding place, because standing still only delays it.
  5. **The `vs_hiss`/`tell_venomspire` cue:** replace or layer the hiss with a dry **rasp** (stridulation). Visually, the stinger draws across the top of the tail during `breakwarn`/`furywarn`.
  6. **The venom splash (`venomR 95`)** is justified by real venom spraying. Draw it as a fine clear or milky spray, never green.
  7. **The claw sweep:** keep it if the fight needs a low move, but make it a **pinch-and-pull** low along the floor (claws open, then snap shut while drawn back), which is closer to how chelae are used [inferred].
  8. **Rear lash:** a scorpion can swing its tail sideways [unsourced]. A lash straight back along the floor is a stretch, but it is acceptable for a boss.

### 10. THE VENOM (the player's blade, `js/venom.js`)

**What the game does** [observed]
- **Dose:** each blow adds a dose (up to 3), which lasts 4 s and bites every 0.5 s for 6% of the blow per dose per tick.
- **Bosses:** they take 40% of it and are never taken below 5% hp.
- **Look:** green droplets.

**Is it plausible?**
- **Mostly, yes, as a metaphor.** Scorpion neurotoxins hold sodium channels open, so nerves keep firing. In humans, symptoms start within minutes and build to a peak over about five hours ([sourced: SAEM curriculum](https://saem.org/cdem/education/online-education/m4-curriculum/group-m4-environmental/scorpion-stings); [EMRA](https://emra.org/emresident/article/scorpions-sting)). An effect that keeps working after the blow, and builds with repeated doses, is a fair game reading.
- **The colour is wrong** (impossible item 4).
- **What would make it truer:**
  1. **The first dose is "prevenom":** clear, causing pain, a brief flinch or stagger on a regular foe. Doses 2 and 3 are the "venom": milky, the damage over time. This fits the real two-stage delivery ([Inceoglu 2003](https://pmc.ncbi.nlm.nih.gov/articles/PMC298702)) and the existing stack of 3.
  2. **Show the effect as nerve overfiring:** a machine's joints **twitch and stutter** (small, irregular jitters) rather than "drip". That is what an open-channel neurotoxin does, and it reads on a robot. No light or glow is needed.

### 11. SMOKER (the agent), briefly

A robed machine, not an animal, so it is out of scope. One note: the premise is real. Smoke reduces the bees' ability to smell, including the alarm pheromone that triggers mass defence ([sourced: Visscher et al. 1995](https://acnpsearch.tweb-dev.unibo.it/singlejournalindex/26667035)). "Smoke keeps the hive dull and obedient" is a good story built on a true fact.

---

## Two kingdom-level notes

- **Who lives in a beehive.** A honeybee hive full of black widows and a giant scorpion is ecologically odd. Widows do catch bees near hives, but scorpions are not hive dwellers. The arachnid that truly lives in hives is the **Varroa mite**, a parasite that devastates colonies ([sourced: Wikipedia, Varroa destructor](https://EN.wikipedia.com/wiki/Varroa_mite); [PMC review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7326341)). If the story ever needs a reason for the spiders and the scorpion to be there, "the Eye brought the hive's enemies in" is stronger than pretending they belong. A small Varroa-like foe (eight legs, a flat red-brown shield, riding on the workers) would be the most knowing touch an insect fan could ask for.
- **Gaits:** all six walking bodies use the right pattern for their leg count. The six-legged ones use a tripod. The eight-legged ones use an alternating tetrapod (`WX_LEGS`, `WD_LEGS`, `VS_LEGS`, `humSpiderPose`) [observed]. Keep this. It is the single most important "motion looks like the real animal" fact, and it is already right.

---

## Source list (everything linked above)

**Bees**
- Altshuler et al. 2005, honeybee wingbeat: https://pmc.ncbi.nlm.nih.gov/articles/PMC1312389
- Nouvian, Reinhard & Giurfa, honeybee defence review: https://pmc.ncbi.nlm.nih.gov/articles/PMC5497986
- Scientific Beekeeping, guard stance: https://scientificbeekeeping.com/9158-2/
- PBS, sting autotomy: https://www.pbs.org/newshour/science/honeybee-sting-kill-bee
- Ono et al. 1995, heat balling: https://www.nature.com/articles/377334a0
- Bee Culture, wax glands: https://beeculture.com/?p=10571
- Honeybee anatomy, wax glands: https://honeybee.drawwing.org/book/wax-glands
- PMC 2023, wax-secreting age: https://pmc.ncbi.nlm.nih.gov/articles/PMC10933454
- Propolis: https://en.wikipedia.com/wiki/Propolis
- Propolis review: https://pmc.ncbi.nlm.nih.gov/articles/PMC7280041
- Visscher et al. 1995, smoke: https://acnpsearch.tweb-dev.unibo.it/singlejournalindex/26667035
- Alarm pheromone (Bristol): https://www.chm.bris.ac.uk/motm/ethylacetate/bee.htm
- Koschevnikov gland: https://en.wikipedia.org/wiki/Koschevnikov_gland
- Larvae and cocoons: https://hbrc.ca/stages-of-bee-growth/
- Honey bee cocoons: https://www.honeybeesuite.com/do-honey-bee-cocoons-really-exist/
- Bee development (SARE): https://www.sare.org/publications/managing-alternative-pollinators/chapter-three-a-brief-natural-history-of-bees/development-and-reproduction-of-bees/
- Nurses and trophallaxis: https://link.springer.com/10.1007/s13592-016-0459-1
- Brood food sharing: https://link.springer.com/10.1007/s00265-014-1811-y
- Bee Culture, nursing behaviour: https://beeculture.com/?p=14881
- Drones: https://en.wikipedia.org/wiki/Drone_(bee)
- APINZ, why drones don't sting: https://apinz.org.nz/?p=39833
- Varroa: https://EN.wikipedia.com/wiki/Varroa_mite
- Varroa review: https://pmc.ncbi.nlm.nih.gov/articles/PMC7326341

**Ants**
- Phragmosis (AntWiki): https://antwiki.org/wiki/Phragmosis
- Phragmosis (Wikipedia): https://en.wikipedia.org/wiki/Phragmosis

**Wasps**
- Yellowjackets (OSU BYGL): https://bygl.osu.edu/index.php/node/2052
- Yellow jacket (Canadian Encyclopedia): https://thecanadianencyclopedia.ca/en/article/yellow-jacket
- Hornet hawking (Thiéry et al. 2014): https://sante-agroecologie-vignoble.bordeaux-aquitaine.hub.inrae.fr/media/publications/act/2014-act/2014-act-thiery-afpp
- Monceau et al. 2013 (DOAJ record): https://doaj.org/article/d89cc418699a4c2f8416e0aa900f3efa

**Spiders**
- Australian Museum, spinnerets: https://australian.museum/image/a-spiders-front-spinneret
- Australian Museum, silk: https://australian.museum/learn/animals/spiders/silk-the-spiders-success-story/
- QMUL 2017, abseiling spiders: https://www.qmul.ac.uk/news/latest-news/2017/se/why-abseiling-spiders-dont-spin-out-of-control--new-research.html
- Hydraulic legs (Springer refs): https://link.springer.com/article/10.1007/BF00376004
- Spider gait (Ward & Humphreys 1981): https://library.museum.wa.gov.au/internaldocs/49467/WardHumphreys1981SpiderLocoJexpBiol.pdf
- Spider gait (J Exp Biol 2018): https://cob.silverchair.com/jeb/article-pdf/doi/10.1242/jeb.174268/1904648/jeb174268.pdf
- Jumping spider safety line (MDC): https://mdc.mo.gov/node/295080
- Dragline steering (IEEE Spectrum): https://spectrum.ieee.org/jumping-spider-robot-uses-tether-for-controlled-jumps
- Widow spiderlings (A-Z Animals): https://a-z-animals.com/animals/spider/spider-facts/why-that-white-spiderling-in-your-garage-might-be-a-black-widow/
- Widow life cycle (Orkin): https://www.orkin.com/pests/spiders/black-widow-spiders/whats-the-life-cycle-of-a-black-widow
- Widows (UWM field station): https://uwm.edu/field-station/bug-of-the-week/speed-dating-the-spiders-black-widows/
- Gumfoot lines: https://ideaexchange.uakron.edu/biology_ideas/137
- Gumfoot capture kinematics: https://sicb.org/?p=33925
- Gumfoot lifting limits: https://sicb.org/?p=37044
- Blackledge & Zevenbergen 2007: https://ideaexchange.uakron.edu/biology_ideas/122
- Barrantes & Eberhard 2007, prey wrapping: https://stri-apps.si.edu/docs/publications/pdfs/09_2007_Barrantes_Eberhard_J_Nat_Hist.pdf
- Comb-footed spider (Britannica): https://www.britannica.com:443/animal/comb-footed-spider
- Nelsen et al. 2014: https://experts.llu.edu/en/publications/poke-but-dont-pinch-risk-assessment-and-venom-metering-in-the-wes-2/
- Scientific American on Nelsen et al.: https://www.scientificamerican.com/blog/not-bad-science/black-widows-have-more-control-over-their-attacks-than-you-think/
- USU Extension, black widow: https://extension.usu.edu/pests/ipm/notes_nuisance/black-widow
- Western University 2018, widow posture and vibration: https://news.westernu.ca/2018/12/black-widow-spiders-rely-posture-body-dynamics-survival-sex/

**Scorpions**
- Britannica, scorpion: https://www.britannica.com/animal/scorpion/Ecology-and-habitats
- Britannica, internal features: https://eb.com/animal/scorpion/Internal-features
- ADW, Scorpionidae: https://animaldiversity.org/accounts/Scorpionidae
- "Armed stem to stinger" review: https://www.scielo.br/j/jvatitd/a/FLP7CFgqGhK788Fz5ygcsfw/?lang=en
- Bowerman 1975: https://doi.org/10.1007/bf00614529
- Coelho et al. 2017: https://ui.adsabs.harvard.edu/abs/2017FuEco..31.1390C
- BES press release: https://britishecologicalsociety.org/press-sting-tail-high-speed-video-captures-death-stalker-scorpions-strike
- Forde et al. 2022: https://pubmed.ncbi.nlm.nih.gov/35324715/
- van der Meijden et al. 2010: https://repository.uantwerpen.be/link/irua/82444
- JVATiTD 2022, sting use and chela form: https://scielo.br/j/jvatitd/a/3PXsMgmRdwtQxk3Sk4bLtzL
- Edmunds & Sibly 2010: https://complete.bioone.org/journals/the-journal-of-arachnology/volume-38/issue-1/Hi09-38.1/Optimal-sting-use-in-the-feeding-behavior-of-the-scorpion/10.1636/Hi09-38.1.full
- Evans et al. 2019: https://www.frontiersin.org/articles/10.3389/fevo.2019.00196/full
- Inceoglu et al. 2003: https://pmc.ncbi.nlm.nih.gov/articles/PMC298702
- UC Davis on prevenom: https://www.ucdavis.edu/news/scorpions-found-produce-chemically-distinct-prevenom
- Nisani & Hayes 2015, venom spraying: https://experts.llu.edu/en/publications/venom-spraying-behavior-of-the-scorpion-parabuthus-transvaalicus--2/
- SANBI, Parabuthus: https://www.sanbi.org/animal-of-the-week/transvaal-fat-tailed-scorpion/
- Houser, burrowing (Ohio University): https://ohio.edu/news/2022/11/skyler-houser-studies-burrowing-scorpions-learn-more-about-fossil-record
- Burrowing studies (archive.org): https://dn720004.ca.archive.org/0/items/biostor-207757/biostor-207757.pdf
- Brownell & van Hemmen, ICB review: https://academic.oup.com/icb/article/41/5/1133/343039
- Sand scorpion vibration (SICB): https://sicb.org/?p=37262
- Scorpion stings (SAEM): https://saem.org/cdem/education/online-education/m4-curriculum/group-m4-environmental/scorpion-stings
- Scorpion stings (EMRA): https://emra.org/emresident/article/scorpions-sting

**Not confirmed in this session (marked [unsourced] where used)**
- Widow leg formula.
- Widows walking poorly off the web.
- Bee comb cell orientation.
- Undertaker bees.
- Scorpion eye arrangement.
- Scorpions swinging the tail sideways.
- The gaster-curl sting posture in wasps and bees.
