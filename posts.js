/* =====================================================================
   GAME OF FORCES — YOUR SERIES AND POSTS LIVE HERE
   ---------------------------------------------------------------------
   To publish a new post: copy one { ... } block below, paste it at the
   TOP of the POSTS list, change the fields, save, and push to GitHub.
   Vercel redeploys automatically.

   Post fields:
     section     which series it belongs to (a key from SECTIONS below)
     slug        unique id used in the URL (lowercase, dashes, no spaces)
     title       headline
     season      e.g. 2026
     round       optional: round number (shown as a badge, e.g. R21)
     badge       optional: badge text instead of the round, e.g. "Issue 1"
     sport       optional: the sport (shown on the card, used as a filter)
     gp          optional: event name (e.g. Grand Prix), used as the card heading
     circuit     optional: venue name
     date        YYYY-MM-DD (posts are sorted newest first by this)
     summary     one or two sentences for the card on the home page
     cover       optional image shown on the card and at the top of the post
     tags        optional list of short words
     facts       optional info strip under the title, e.g.
                   [["Read time", "4 min"], ["Topic", "Physics"], ["Level", "Beginner"]]
     upgrades    optional (LAPTHESIS): the upgrade table, one row per part
                   team, component, reason ("Performance",
                   "Circuit specific", "Reliability" or anything else),
                   detail
     noUpgrades  optional list of teams that brought nothing this round
     body        the article itself, written in Markdown inside backticks
                 (## headings, **bold**, - lists, > quotes, links, images)

   Images: keep EVERY file at the top level of the site folder (no
   subfolders: Vercel Drop skips them). Name post images like
   img-2026-qatar-map.png and reference them as  ![caption](img-2026-qatar-map.png)
   ===================================================================== */

/* Your series. To start a new one (say, football):
     1. add an entry here, e.g.  football: { name: "...", sport: "Football", ... }
     2. copy lapthesis.html, name the copy after the same key (football.html),
        change data-section="lapthesis" to data-section="football" in it,
        edit the hero text, and set  path: "football.html"  below.
     3. give your posts  section: "football"                                 */
/* The author box shown at the bottom of every article.
   To add links later, fill in the list, for example:
     links: [ { label: "LinkedIn", url: "https://www.linkedin.com/in/..." },
              { label: "Email", url: "mailto:you@example.com" } ]          */
window.AUTHOR = {
  name: "Ananya Vinod",
  bio: "A Grade 9 student at NAFL, Bangalore, and the creator of Game of Forces. Ananya writes every LAPTHESIS upgrade breakdown and Winning Formula explainer, and built this site to explain the physics of sport in plain language.",
  links: [
    { label: "Email", url: "mailto:ananyasvinod@gmail.com" }
  ]
};

window.SECTIONS = {
  lapthesis: {
    name: "LAPTHESIS",
    sport: "Formula 1",
    badge: { icon: "flag", label: "Technical", detail: "F1 aero & mechanics" },
    tagline: "The technical upgrades every team brings, broken down before each Grand Prix.",
    accent: "#e10600",
    onAccent: "#ffffff",
    path: "lapthesis.html"
  },
  "winning-formula": {
    name: "The Winning Formula",
    sport: "Multi-sport newsletter",
    badge: { icon: "bulb", label: "Simplified", detail: "Visual & beginner-friendly" },
    tagline: "Where sports meet science: the science behind every game, made simple and fun for students.",
    accent: "#4f7bff",
    onAccent: "#ffffff",
    cover: "img-winning-formula-issue-1-issue1-cover.png",
    coverFit: "contain",      // newsletter banners are text-heavy: show them whole, never cropped
    coverBg: "#f6f3ee",       // cream behind the banner, matching the newsletter paper
    brightCover: true,        // extra-dark overlay on the series card so the title stays readable
    path: "winning-formula.html"
  }
};

window.TEAM_COLORS = {
  "McLaren": "#ff8000",
  "Ferrari": "#e8002d",
  "Red Bull": "#3671c6",
  "Mercedes": "#27f4d2",
  "Aston Martin": "#229971",
  "Alpine": "#ff87bc",
  "Williams": "#64c4ff",
  "Racing Bulls": "#6692ff",
  "Haas": "#b6babd",
  "Audi": "#c0c0c0",
  "Cadillac": "#d4af37"
};

window.POSTS = [
  /* ---------------- THE WINNING FORMULA ------------------------------ */
  {
    section: "winning-formula",
    slug: "the-angle-game",
    title: "The Angle Game",
    badge: "Issue 2",
    sport: "Badminton",
    season: 2026,
    date: "2026-06-01",
    summary: "Badminton looks fast and chaotic, but every winning shuttle comes down to one thing: angles. Smashes, net shots and cross-courts, broken down.",
    cover: "img-winning-formula-issue-1-badminton-banner.png",
    tags: ["angles", "smash", "geometry"],
    body: `
Badminton looks fast and chaotic, but every shuttle that lands in the right spot comes down to one thing: angles.

![Badminton player jumping for a smash](img-winning-formula-issue-1-badminton-player.png)

Whether it's a sharp smash from PV Sindhu, a deceptive net shot from Lin Dan, or a cross-court flick from Lakshya Sen, players are constantly using angles to make the shuttle land where their opponent can't reach.

Players use angles in three main ways: smash angles, net angles, and court coverage angles. Each one creates a different problem for the opponent.

*Seems difficult to understand, right? Let's break it down!*

## Smash angles

Smash angles are the steepest and most powerful shots in badminton. The steeper the angle, the harder it is for the opponent to return.

**How it works:**

- The shuttle travels fastest when hit downward from a high contact point.
- Taller players, or players who jump high (like Viktor Axelsen), can hit smashes at sharper angles, giving opponents less time to react.
- The angle of the racket head at the moment of contact decides where the shuttle goes. Even a small tilt can send it sharply left, right or straight down the line.

Good smashers also aim for the body of the opponent. A smash angled at the chest or shoulder is hard to return because the player has to move the racket out of the way before swinging.

When the smash is too flat, opponents have more time and can lift it back. So players train for years to get the steep, sharp angle that makes the shot unreturnable.

## Net angles

Net angles are very different from smashes. Instead of using power, players use precision and a soft touch to drop the shuttle just over the net.

**How a good net shot works:**

- A good net shot uses a very small angle. The racket is tilted gently so the shuttle barely crosses the net before falling.
- The lower the shuttle drops on the opponent's side, the harder it is for them to lift it back. This forces them into a weak return that can be smashed.
- Players like Marcus Fernaldi Gideon and Kevin Sanjaya are famous for their net angles because they can disguise the shot until the last second.

Net kills happen when the opponent lifts the shuttle too high and a player slices it down at a sharp angle right at the net. The smaller the angle, the more skill it takes. Net shots are won and lost by millimetres.

## Cross-court angles

Cross-court angles stretch the opponent to the far corners of the court. The wider the angle, the longer the distance they have to run.

**How cross-court shots work:**

- A cross-court shot is hit diagonally instead of straight down the line, so the shuttle travels a longer path through the air.
- This gives the opponent more time to react but also forces them to cover more ground. If they are already out of position, a wide cross-court shot can win the point instantly.
- Double corners are a clever trick. Players hit one shot to the front corner, then a cross-court shot to the back corner, making the opponent run diagonally across the entire court.

> **Did you know?** A badminton smash has been clocked at over 565 km/h, making the shuttlecock the fastest projectile in any racket sport.

In the end, badminton is so interesting because the same shot can win or lose a point depending on just a few degrees of angle.

## Glossary

- **Net shot:** a delicate shot played just over the net to make the opponent lift the shuttle.
- **Double corners:** hitting front then back corners to force the opponent into diagonal running.
- **Disguise:** hiding the shot's intent until the last second to fool the opponent.
- **Net kill:** a sharp downward shot played right at the net when the opponent lifts the shuttle too high.
`
  },
  {
    section: "winning-formula",
    slug: "twists-turns-and-wickets",
    title: "Twists, Turns & Wickets",
    badge: "Issue 1",
    sport: "Cricket",
    season: 2026,
    date: "2026-05-01",
    summary: "How a stitched leather ball can curve, jag and dip its way past the world's best batters: swing, seam and spin, explained.",
    cover: "img-winning-formula-issue-1-cricket-banner.png",
    tags: ["swing", "seam", "spin", "aerodynamics"],
    facts: [["Read time", "4 min"], ["Topic", "Physics & biomechanics"], ["Level", "Beginner"]],
    body: `
If you've ever watched a batter get beaten by a ball that curved, jagged or dipped at the last moment, you've seen one of cricket's great mysteries.

Whether it's a Jasprit Bumrah inswinger, a Mohammed Shami delivery that nips off the seam, or a Ravichandran Ashwin off-spinner turning sharply, each comes down to physics and biomechanics working together.

Bowlers make the ball move in three ways: swing, seam and spin. Each challenges batters differently, and scientists are still learning how bowlers achieve them.

*Seems difficult to understand, right? Let's break it down!*

## Swing bowling: curve in the air

Swing bowling is when the ball curves in the air before reaching the batter. Fast bowlers use it to surprise batters and make the ball move at the last moment.

**How it works:** air moves differently on each side of the ball.

With a new shiny ball, bowlers keep the seam slightly tilted so the ball swings in one direction. Bhuvneshwar Kumar is famous for this.

As the ball ages, one side becomes rough while the other stays shiny. This changes the airflow and makes it swing differently.

When the ball is very old and rough, it can suddenly swing the opposite way. This is called *reverse swing*. Jasprit Bumrah and Mohammed Shami are masters of it.

![Reverse swing: air flows faster over the shiny side, and the ball reverses toward the shine instead of away from it](img-winning-formula-issue-1-reverse-swing.png)

Bowlers also try to keep the seam straight and steady on release. A wobbling seam means a weaker swing.

> A wobbling seam means a weaker swing. Bowlers train for years to release the seam dead steady.

## Seam bowling: movement off the pitch

Seam bowling is different from swing bowling because the ball changes direction after it hits the pitch. This happens when the seam grips the ground and moves slightly sideways.

**How it works:**

- Fast bowlers release the ball with the seam angled or slightly wobbling instead of perfectly straight.
- When the seam hits the pitch, the ball can suddenly move left or right, making it tough for the batter to predict.
- Some pitches help more than others. Green or slightly wet pitches give the ball more grip. Dry and flat pitches give less movement.

For batters, seam movement is brutal because they often decide their shot before the ball bounces. Even a tiny change in direction can cause an edge, a miss, or an LBW.

## Spin bowling: rotation and friction

Spin bowling works differently. Instead of using speed, spinners make the ball rotate very fast so it drifts in the air and turns after bouncing.

**How it works:**

- Finger spinners like Ravichandran Ashwin spin the ball using their fingers.
- Wrist spinners like Kuldeep Yadav use wrist movement to create extra turn.
- Spin can also make the ball dip suddenly before reaching the batter. When the spinning ball lands on the pitch, friction helps it turn sideways.

Pitch conditions matter a lot. Dry, dusty Indian pitches help spinners because the ball grips the surface more.

In the end, cricket is so interesting because small things (the angle of the seam, the shine of the ball, or a flick of the wrist) can completely change where the ball goes.

## Glossary

- **Nips the seam:** when the ball changes direction slightly after pitching because the seam hits the ground at an angle.
- **Inswinger:** a delivery that curves in toward the batter through the air.
- **Reverse swing:** when a very old, rough ball swings the opposite way to a new ball.
- **LBW (Leg Before Wicket):** a method of dismissal where the batter's body blocks a ball that would have hit the stumps.
- **Finger spin:** spin created mainly by the fingers, used to turn the ball one way.
- **Wrist spin:** spin created by the wrist, often producing sharper turn.
`
  },

  /* ---------------- LAPTHESIS ---------------------------------------- */
  {
    section: "lapthesis",
    slug: "2026-russell-antonelli-telemetry",
    title: "Reading the Race: A Telemetry Comparison of George Russell and Kimi Antonelli",
    badge: "Telemetry",
    season: 2026,
    circuit: "Canadian Grand Prix",
    date: "2026-12-30",
    summary: "Six graphs, two Mercedes drivers, one qualifying run. What speed, delta, throttle, braking, RPM and gear traces from Canada tell us about how Russell and Antonelli drive a lap.",
    cover: "img-2026-telemetry-speed.png",
    coverOnPost: false,       // the cover is also the first graph in the article, so don't show it twice
    teams: ["Mercedes"],
    chartKey: [["George Russell", "#6fcfb0"], ["Kimi Antonelli", "#ffffff"]],   // line colours, shown above every graph
    tags: ["telemetry", "qualifying", "data"],
    facts: [["Drivers", "Russell vs Antonelli"], ["Race", "2026 Canadian Grand Prix"], ["Session", "Q3, run 2"]],
    body: `
Telemetry is the collection and analysis of data from a Formula 1 car while it is on track. It allows teams to monitor different aspects of the car's performance, including speed, throttle, braking, engine RPM and gear selection. By studying this data, engineers can understand how a driver is handling the car, identify differences between drivers and see where time is being gained or lost.

For this article, I'll be comparing George Russell and Kimi Antonelli using six telemetry graphs from run 2 of Q3 of the 2026 Canadian Grand Prix.

## Speed

![Speed graph in km/h for both drivers, by corner](img-2026-telemetry-speed.png)

The speed graph shows how quickly each car is travelling at different points around the circuit. The sharp drops in the traces represent the drivers slowing down for corners, while the increases show them accelerating out of those corners and onto the straights.

Both drivers follow a fairly similar overall pattern, but there are small differences in their speeds through certain sections. Around Turn 2, for example, both cars slow down to approximately 75–80 km/h. Turn 6 also shows a significant reduction in speed. These changes are closely linked to cornering: as the car travels through a bend, the tyres must provide enough grip to keep it following the intended path. Drivers therefore have to manage their speed carefully, balancing the need to maintain momentum with the available grip.

## Delta

![Delta graph showing the time difference in seconds around the lap](img-2026-telemetry-delta.png)

While the speed graph shows how fast the cars are travelling, the delta graph helps us understand how their progress compares over the lap. It shows how the time difference between the two drivers changes as they move around the circuit.

One of the more noticeable variations appears around Turn 6, where the delta trace changes significantly. This suggests that the difference between the drivers develops through this section rather than remaining constant throughout the lap. There are also smaller variations around other corners, including Turn 8.

A useful thing to understand here is that a driver can lose time in one section and recover it later. Therefore, a change in the delta at a particular corner should not automatically be treated as the final gap between the two drivers. It is the overall change across the lap that matters.

## Throttle

![Throttle graph in percent for both drivers, by corner](img-2026-telemetry-throttle.png)

The throttle graph shows how much accelerator input each driver is applying. A reading close to 100% represents full throttle, while lower values indicate that the driver has reduced the input.

On the straights, both drivers spend much of their time close to full throttle. As they approach corners, however, the throttle drops as they prepare to slow down and change direction. It then increases again as they exit the corner.

The differences between the two traces are particularly interesting around corner exits. Applying the throttle earlier can help a driver accelerate sooner, but doing so requires careful control. If too much power is applied before the car has enough grip, the tyres may struggle to transfer that power to the track. This makes throttle application an important part of finding a quick and controlled exit from a corner.

## Braking

![Brake graph showing on and off for both drivers, by corner](img-2026-telemetry-brake.png)

The braking graph identifies the points at which the drivers apply their brakes. Unlike the speed graph, which shows the resulting change in velocity, this graph shows when braking is taking place.

There are several clear braking zones around the circuit, particularly at Turn 10 and the final sequence of Turns 13 and 14. In these sections, the drivers must reduce their speed before entering the corners.

Braking is also an important example of energy conversion in a Formula 1 car. As the car slows down, its kinetic energy is converted mainly into heat through the braking system. The tyres must simultaneously maintain enough grip to control the car's deceleration.

The two traces can help us compare when each driver starts and finishes braking. However, this particular graph only displays braking as an ON/OFF signal. It does not show the exact brake pressure, so it cannot tell us directly who is braking harder.

## RPM

![Engine RPM graph for both drivers, by corner](img-2026-telemetry-rpm.png)

RPM stands for revolutions per minute and measures how quickly the engine is rotating. The RPM graph shows how this changes as the drivers accelerate, brake and shift gears.

As the cars accelerate, the RPM generally increases. When the drivers slow down and shift into lower gears for corners, the RPM changes accordingly. These repeated rises and drops reflect the changing demands placed on the power unit throughout the lap.

RPM becomes particularly useful when studied alongside the gear selection graph. A gear change usually produces a corresponding change in engine RPM. Looking at both graphs together helps us understand how the car's power delivery changes as it moves between slower corners and faster sections of the circuit.

## Gear

![Gear selection graph for both drivers, by corner](img-2026-telemetry-gear.png)

The gear graph shows which gear each driver is using at different points around the circuit. The changes are particularly noticeable when the drivers approach slower corners and then accelerate away from them.

As the cars slow down, the drivers shift into lower gears. Once they exit the corners and begin accelerating, they move back up through the gears. On the faster sections of the circuit, the cars use higher gears to operate effectively at higher speeds.

Gear selection is closely connected to both speed and RPM. The selected gear affects how the engine's rotational speed relates to the car's road speed, and it also influences how the available power is delivered. This is why the gear graph is much more useful when compared with the other telemetry channels rather than studied on its own.

*Telemetry graphs: GP Tempo.*
`
  },
  {
    section: "lapthesis",
    slug: "2026-abu-dhabi-upgrades",
    title: "Last-race wings and test parts",
    season: 2026,
    round: 23,
    gp: "Abu Dhabi Grand Prix",
    circuit: "Yas Marina Circuit",
    date: "2026-12-04",
    summary: "Only three teams bring anything to the finale: a Straight Mode rear wing from Mercedes, a test dive-plane from Red Bull and Audi's next brake duct step, with Red Bull and McLaren level on points in the fight for P3.",
    cover: "img-2026-abu-dhabi-cover.jpg",
    tags: ["rear-wing", "straight-mode", "season-finale"],
    upgrades: [
      { team: "Mercedes", component: "Rear wing", reason: "Performance", detail: "Reprofiled endplate with the flap-tip winglets removed, letting the flap invert in Straight Mode for a bigger drag and downforce change from Corner Mode." },
      { team: "Red Bull", component: "Front wing endplate dive-plane", reason: "Performance", detail: "Test item: dive-plane mounted higher up the endplate, following Las Vegas, to stabilise flow around the outer front wing and downstream." },
      { team: "Audi", component: "Front brake duct deflector", reason: "Performance", detail: "Evolution of the Qatar lower deflector, one step further towards cleaner flow for the rest of the car." }
    ],
    noUpgrades: ["McLaren", "Ferrari", "Williams", "Racing Bulls", "Aston Martin", "Haas", "Alpine", "Cadillac"],
    body: `
The Yas Marina Circuit, located on Yas Island in Abu Dhabi, United Arab Emirates, is home to the 23rd and final round of the 2026 Formula 1 World Championship.

## The Circuit

![Yas Marina Circuit layout](img-2026-abu-dhabi-map.png)

The Yas Marina Circuit is one of the most recognisable venues on the Formula 1 calendar, famous for its day-to-night race that starts at sunset and finishes under floodlights. This 5.281 km circuit consists of 16 corners and combines a fast, flowing first sector with two long straights and a tight, technical final section that winds around the marina and underneath the W Hotel.

Because the race starts in the evening, track temperatures drop as the race goes on, changing how the tyres behave and giving the teams one more variable to manage in their strategy. The long straights in the middle of the lap give drivers their best chances to overtake, so how efficiently a car cuts through the air in Straight Mode matters a lot here.

Abu Dhabi first hosted a Grand Prix in 2009, and the layout was reprofiled in 2021 to create faster corners and better racing. The lap record stands at 1:26.103, set by Max Verstappen in 2021. The race lasts 58 laps, covering a total distance of 306.183 km. Lewis Hamilton holds the record for the most victories at this circuit, with five wins. Last year, Max Verstappen took victory, with Oscar Piastri and Lando Norris completing the podium as Norris was crowned World Champion.

## Championship Standings

![Constructors' standings](img-2026-abu-dhabi-constructors.png)

The Constructors' Championship has already been decided, with Mercedes securing their first title in over four years and Ferrari set to finish as runners-up. The fight that is still alive is the battle for third between Red Bull and McLaren, and it goes all the way to the final race of the season: the two teams head into Abu Dhabi level on points, with a maximum of 43 points available to each team. Further down the order, Racing Bulls look set to finish fifth, while Haas and Audi are separated by just three points heading into Abu Dhabi in their battle for seventh.

![Drivers' standings](img-2026-abu-dhabi-drivers.png)

The Drivers' Championship was settled in Mexico City, where Kimi Antonelli became the youngest World Champion in Formula 1 history. He arrives in Abu Dhabi on 427 points. Behind him, though, the fight for third place is still on: George Russell sits third on 282 points, with Lando Norris and Lewis Hamilton still in contention.

## Mercedes-AMG Petronas Formula 1 Team

![Mercedes upgrades](img-2026-abu-dhabi-mercedes.png)

Mercedes have brought a reprofiled rear wing to the season finale. Under the 2026 rules, the wings switch between Corner Mode, which creates downforce for the corners, and Straight Mode, which opens the wing up to cut drag on the straights. Mercedes have reshaped the rear wing endplate and removed the small winglets from the tips of the flap, which allows the flap to sit in an inverted position when the car switches into Straight Mode. This increases the change in drag and downforce when the car goes from Corner Mode to Straight Mode, which should help Mercedes on the long straights at Yas Marina.

## Oracle Red Bull Racing

![Red Bull upgrades](img-2026-abu-dhabi-redbull.png)

Oracle Red Bull Racing have brought another change to the front wing endplate dive-plane. After lowering the dive-plane in Las Vegas, the team will now test a version mounted higher up the endplate, building on what they learned there. The aim is to make the airflow around the outer part of the front wing more stable, which also helps the surfaces further down the car work more consistently. As this part is being tested, it will be interesting to see whether it stays on the car for qualifying and the race.

## Audi Revolut F1 Team

![Audi upgrades](img-2026-abu-dhabi-audi.png)

Audi Revolut F1 Team have brought an updated front brake duct deflector for the final round. It is an evolution of the lower deflector they introduced in Qatar, taking the design one step further to guide the airflow more cleanly towards the rest of the car. Like the Qatar update, the aim is flow conditioning: tidying up the air coming off the front wheels so the aerodynamic parts further back can work more efficiently.
`
  },
  {
    section: "lapthesis",
    slug: "2026-qatar-upgrades",
    title: "One upgrade on the whole grid",
    season: 2026,
    round: 22,
    gp: "Qatar Grand Prix",
    circuit: "Lusail International Circuit",
    date: "2026-11-27",
    summary: "Ten of eleven teams bring nothing new to Lusail. Only Audi touches its car, with a front brake duct tweak, while Red Bull and McLaren are split by nine points in the fight for P3.",
    cover: "img-2026-qatar-image5.png",
    tags: ["brake-duct", "tyres", "high-speed"],
    upgrades: [
      { team: "Audi", component: "Front brake duct", reason: "Performance", detail: "Guides air more effectively around the front wheels and towards the rest of the car, reducing unwanted disturbance so the aero surfaces work more efficiently." }
    ],
    noUpgrades: ["McLaren", "Mercedes", "Red Bull", "Ferrari", "Williams", "Racing Bulls", "Aston Martin", "Haas", "Alpine", "Cadillac"],
    body: `
The Lusail International Circuit, located in Doha, Qatar, is home to the 22nd round of the Formula 1 World Championship.

## The Circuit

![Lusail International Circuit layout](img-2026-qatar-image2.png)

The Lusail International Circuit is a 5.419-kilometre circuit featuring a combination of high-speed corners and long, flowing sequences. Its layout places considerable emphasis on aerodynamic stability, as cars must maintain consistent downforce while carrying high speeds through the corners.

The circuit is particularly demanding on tyres, with sustained lateral loading placing significant stress on the rubber. Managing tyre temperatures and degradation is therefore an important part of a team's weekend strategy.

From an aerodynamic perspective, teams must find a balance between generating sufficient downforce for the high-speed sections and minimising drag on the straights. A car that produces strong downforce but suffers from excessive drag could lose valuable time over a full lap.

These characteristics make Lusail an interesting circuit for examining how teams manage airflow around the car, particularly around the front wheels and brake assemblies.

## Championship Standings

![Constructors' standings](img-2026-qatar-image4.png)

Mercedes has already secured the 2026 Constructors' Championship, leading the standings with 666 points. Ferrari sits second with 517 points, while the battle for third is considerably closer.

Red Bull currently holds third place with 440 points, just nine points ahead of McLaren on 431. With both teams looking to finish the season as high as possible, the final two rounds could prove crucial.

Further down the standings, Racing Bulls occupies fifth with 114 points, followed by Alpine on 87. Haas and Audi are separated by just three points, making their battle for seventh another one to watch.

![Drivers' standings](img-2026-qatar-image1.png)

The 2026 Drivers' Championship has already been decided, with Mercedes' Kimi Antonelli securing his first World Championship. He currently leads the standings with 402 points, 98 ahead of Max Verstappen in second place.

However, the battle behind him remains interesting. Lewis Hamilton occupies third with 267 points, while George Russell and Lando Norris are tied on 264 points. Charles Leclerc follows in sixth with 250 points.

With only two rounds remaining, the fight for second and third place is still very much alive.

## Audi Revolut Formula 1 Team

![Audi upgrades](img-2026-qatar-image3.png)

Audi has introduced a small change to the front brake duct for the Qatar Grand Prix. The updated part is designed to guide air more effectively around the front wheels and towards the rest of the car. This helps reduce unwanted air disturbance and allows the car's aerodynamic parts to work more efficiently. In simple terms, Audi is trying to improve how air flows around its car to gain better overall performance.
`
  },

  {
    section: "lapthesis",
    slug: "2026-las-vegas-upgrades",
    title: "Trimming drag for the Strip",
    season: 2026,
    round: 21,
    gp: "Las Vegas Grand Prix",
    circuit: "Las Vegas Strip Circuit",
    date: "2026-11-20",
    summary: "Cold track, long straights and the fight for P3 in the constructors'. Mercedes lead a grid-wide push to cut drag, while McLaren keep developing the floor.",
    cover: "img-2026-las-vegas-image6.png",
    tags: ["low-drag", "floor", "rear-wing"],
    upgrades: [
      { team: "McLaren", component: "Floor board & floor edge", reason: "Performance", detail: "New design developed alongside the diffuser to improve airflow management and increase aerodynamic load." },
      { team: "McLaren", component: "Rear floor furniture", reason: "Performance", detail: "Manipulates airflow around the rear corner and diffuser to improve overall aerodynamic efficiency." },
      { team: "Mercedes", component: "Rear wing winglets", reason: "Circuit specific", detail: "Several winglet elements removed, reducing local downforce and drag." },
      { team: "Mercedes", component: "Mirror rear stay trim", reason: "Circuit specific", detail: "Modified to reduce its aerodynamic loading." },
      { team: "Mercedes", component: "Rear corner winglets", reason: "Circuit specific", detail: "Position and span optimised for a better balance between downforce and drag." },
      { team: "Mercedes", component: "Engine cover rear exit", reason: "Circuit specific", detail: "Narrower exit for a cooling configuration suited to the lower cooling needs in Las Vegas." },
      { team: "Red Bull", component: "Front wing endplate dive-plane", reason: "Performance", detail: "Lowered with a shorter chord to stabilise airflow around the endplate footplate and downstream surfaces." },
      { team: "Ferrari", component: "Front floor board elements", reason: "Circuit specific", detail: "Includes a single vertical element. Trades downforce for lower drag and a better efficiency ratio for the circuit." },
      { team: "Racing Bulls", component: "Floor board elements", reason: "Circuit specific", detail: "Shortened to reduce the load generated by the floor board." },
      { team: "Racing Bulls", component: "Rear brake drum winglets", reason: "Circuit specific", detail: "Modified for a more efficient reduction in aerodynamic load." },
      { team: "Racing Bulls", component: "Front wing flap", reason: "Circuit specific", detail: "Lower-balance flap with reduced chord and incidence, for less front wing load and a wider balance range." },
      { team: "Haas", component: "Rear wing (Straight Mode)", reason: "Performance", detail: "Tests an alternative rear wing deployment configuration to find a different way of cutting drag on the straights." },
      { team: "Audi", component: "Rear brake duct deflector", reason: "Circuit specific", detail: "Geometry changed for the circuit's efficiency needs, aiming to reduce drag." }
    ],
    noUpgrades: ["Williams", "Aston Martin", "Alpine", "Cadillac"],
    body: `
The Las Vegas Strip Circuit, located in Las Vegas, Nevada, is home to the 21st round of the Formula 1 World Championship.

## The Circuit

![Las Vegas Strip Circuit layout](img-2026-las-vegas-image3.png)

The Las Vegas Strip Circuit, located in the middle of the bustling city of Las Vegas, is home to one of the most incredible backdrops in all of racing. This 6.201 km circuit consists of 17 corners and 3 straights, one of them along the famous Las Vegas Strip. The very cold conditions pose a challenge to drivers and teams alike, so keep an eye on tyre warm-up this weekend, as it is about to play a major role.

Las Vegas first hosted an F1 Grand Prix in 2023, so this is only its 4th ever edition. The track has plenty of overtaking opportunities, which has led many teams to give their drivers new engine parts, since penalties are manageable here. Since Mercedes brought a new turbo under their ADUO allowance, plenty of their customer teams, and Mercedes themselves, have taken this new part, leading to many drivers taking these penalties.

Last year, despite not taking pole in a wet qualifying, Max Verstappen took victory by over 23 seconds, with the Mercedes drivers taking the other two spots on the rostrum. The standout moment was that both McLarens were disqualified for excessive plank wear, i.e. they ran their cars too close to the ground.

## Championship Standings

![Championship standings](img-2026-las-vegas-image1.png)

The Constructors' Championship was wrapped up in São Paulo, with Mercedes winning their first title in over 4 years, and Ferrari seem to have cemented their spot in second. The fight for third looks like it is going to the end. The pace of the Red Bulls and the McLarens at their strong circuits seems matched, and neither team seems willing to slip up, so keep a lookout for that too.

![Championship standings](img-2026-las-vegas-image2.png)

The reigning Formula 1 World Champion is Kimi Antonelli, who wrapped up the title in Mexico. The fight for P2 in the championship, though, is still very much on, with everyone from Max to Lando in outright contention for the spot. The gap between those two is roughly 33 points.

## McLaren Mastercard Formula 1 Team

![McLaren upgrades](img-2026-las-vegas-image7.png)

McLaren have introduced two updates to their floor furniture. The first is a new floor board and floor edge design, developed alongside the diffuser to improve airflow management and increase aerodynamic load. The second is a modification to the rear floor furniture, which aims to manipulate airflow around the rear corner and diffuser, improving overall aerodynamic efficiency.

## Mercedes-AMG Petronas Formula 1 Team

![Mercedes upgrades](img-2026-las-vegas-image4.png)

Mercedes have introduced four updates, primarily focused on reducing drag to suit the Las Vegas circuit. The team have removed several winglet elements from the rear wing, reducing local downforce and drag. They have also modified the mirror rear stay trim to reduce its aerodynamic loading. Additionally, the position and span of the rear corner winglets have been optimised to achieve a more suitable balance between downforce and drag. Finally, Mercedes have introduced a narrower engine cover rear exit, allowing for a different cooling configuration suited to the lower cooling requirements in Las Vegas.

## Oracle Red Bull Racing

![Red Bull upgrades](img-2026-las-vegas-image11.png)

Red Bull have introduced a modification to the front wing endplate dive-plane. The dive-plane has been lowered and its chord length reduced to improve the stability of airflow around the front wing endplate footplate and the aerodynamic surfaces further downstream. This is intended to maintain more consistent airflow and improve overall aerodynamic performance.

## Scuderia Ferrari HP

![Ferrari upgrades](img-2026-las-vegas-image8.png)

Ferrari have modified the front floor board elements, including a single vertical element, to better suit the aerodynamic requirements of the Las Vegas circuit. The main objective is to reduce aerodynamic drag while accepting a corresponding reduction in downforce. This trade-off is designed to provide a more favourable aerodynamic efficiency ratio for the circuit.

## Visa Cash App Racing Bulls

![Racing Bulls upgrades](img-2026-las-vegas-image9.png)

Racing Bulls have introduced three circuit-specific updates, all aimed at improving efficiency and reducing aerodynamic load. The floor board elements have been shortened to reduce the load generated by the floor board. The team have also modified the rear brake drum winglets to achieve a more efficient reduction in aerodynamic load. Finally, a lower-balance front wing flap with reduced chord and incidence is available to decrease front wing load and provide a wider range of aerodynamic balance.

## TGR Haas F1 Team

![Haas upgrades](img-2026-las-vegas-image5.png)

Haas have introduced a revised rear wing arrangement associated with the Straight Mode mechanism. This update is intended to evaluate an alternative rear wing deployment configuration, with minor accompanying modifications to accommodate the revised design. The main objective is to explore a different approach to reducing drag on the straights.

## Audi Revolut Formula 1 Team

![Audi upgrades](img-2026-las-vegas-image10.png)

Audi have introduced an updated rear brake duct deflector. Its geometry has been modified to meet the specific aerodynamic efficiency requirements of the Las Vegas circuit, with the aim of achieving a more suitable aerodynamic configuration and reducing drag.
`
  },

  /* ------------------------------------------------------------------ */
  {
    section: "lapthesis",
    slug: "2026-mexico-city-upgrades",
    title: "Cooling at 2,200 metres",
    season: 2026,
    round: 19,
    gp: "Mexico City Grand Prix",
    circuit: "Autódromo Hermanos Rodríguez",
    date: "2026-10-30",
    summary: "Thin air means bigger cooling louvres up and down the pit lane, while Antonelli needs just two points to become the youngest world champion in F1 history.",
    cover: "img-2026-mexico-city-image10.png",
    tags: ["cooling", "altitude", "power-unit"],
    upgrades: [
      { team: "McLaren", component: "Cooling louvre", reason: "Circuit specific", detail: "Larger louvre to cope with the circuit's power unit cooling requirements." },
      { team: "Red Bull", component: "Cooling louvre", reason: "Circuit specific", detail: "Enlarged for better power unit cooling, which also improves reliability." },
      { team: "Red Bull", component: "Sidepod", reason: "Performance", detail: "New design to help with local load distribution, i.e. downforce generation." },
      { team: "Ferrari", component: "Engine cover & cooling louvres", reason: "Circuit specific", detail: "Changed to handle the circuit-specific power unit cooling requirements." },
      { team: "Racing Bulls", component: "Engine cover (coke) & cooling louvres", reason: "Circuit specific", detail: "Modified cover and larger louvres for power unit cooling in the high-altitude conditions." },
      { team: "Audi", component: "Rear brake duct deflector", reason: "Performance", detail: "Increases aerodynamic load around the rear corner of the car." },
      { team: "Alpine", component: "Exhaust tailpipe vane", reason: "Circuit specific", detail: "Reprofiled to suit the high altitude and the circuit's aerodynamic requirements." }
    ],
    noUpgrades: ["Mercedes", "Williams", "Aston Martin", "Haas", "Cadillac"],
    body: `
The Autódromo Hermanos Rodríguez, located in Mexico City, Mexico, hosts the 19th round of the Formula 1 Championship.

## The Circuit

![Autódromo Hermanos Rodríguez layout](img-2026-mexico-city-image7.png)

The Autódromo Hermanos Rodríguez, located in the heart of Mexico City, is one of the most unique circuits on the Formula 1 calendar. This 4.304 km circuit consists of 17 corners and sits approximately 2,200 metres above sea level, making it the highest-altitude circuit on the calendar. The thin air creates its own challenges for the teams, affecting aerodynamic downforce, engine performance and cooling.

The circuit is famous for its long start-finish straight leading into Turn 1, which provides one of the best overtaking opportunities on the track. The stadium section, where the drivers race through the old Foro Sol baseball stadium, is another iconic feature of this circuit. Mexico City first hosted a Grand Prix in 1963 and has since become a favourite among drivers and fans.

The lap record currently stands at 1:17.774, set by Valtteri Bottas in 2021. The race lasts 71 laps, covering a total distance of 305.354 km. Max Verstappen holds the record for the most victories at this circuit, with five wins. Last year, Lando Norris took a dominant victory, with Charles Leclerc and Max Verstappen completing the podium.

## Championship Standings

![Constructors' standings](img-2026-mexico-city-image9.png)

In the teams' battle, Red Bull have now moved ahead of McLaren into 3rd place, with both teams currently tied on 355 points. Ferrari have also been closing the gap to Mercedes after a strong run of performances, although Mercedes still hold a 133-point advantage at the top. Racing Bulls have consolidated their position in 5th with 102 points, while Alpine sit 6th with 69 points, leaving a 33-point gap between the two teams with only five rounds remaining after Mexico.

![Drivers' standings](img-2026-mexico-city-image8.png)

The Drivers' Championship could be wrapped up in Mexico City, with Kimi Antonelli needing just 2 more points to secure his first World Championship. Following his victory in Austin, Antonelli leads George Russell by 123 points and Lewis Hamilton by 124 points. A ninth-place finish or better will guarantee him the championship, making him the youngest World Champion in Formula 1 history.

It's also extremely close between 2nd and 5th, with George Russell, Lewis Hamilton, Max Verstappen and Charles Leclerc separated by just 9 points. Charles Leclerc has started the weekend strongly, topping both Friday practice sessions, with Lando Norris and George Russell also showing impressive pace. Verstappen, however, has an additional challenge after receiving a one-place grid penalty following his collision with Liam Lawson in FP2.

## McLaren Mastercard Formula 1 Team

![McLaren upgrades](img-2026-mexico-city-image4.png)

McLaren have brought a minor tweak to their car for the Mexico City Grand Prix: a larger cooling louvre, which is responsible for cooling the power unit, to help cope with the circuit-specific requirements for the power unit.

## Oracle Red Bull Racing

![Red Bull upgrades](img-2026-mexico-city-image6.png)

Oracle Red Bull Racing have made similar changes to the cooling louvre, enlarging it for better power unit cooling, which in turn also improves reliability. They have also brought a new sidepod design to help with local load distribution, i.e. downforce generation.

## Scuderia Ferrari HP

![Ferrari upgrades](img-2026-mexico-city-image2.png)

Scuderia Ferrari HP have also brought changes to their engine cover and cooling louvres for the same reason as the teams above: to handle the circuit-specific power unit cooling requirements.

## Visa Cash App Racing Bulls

![Racing Bulls upgrades](img-2026-mexico-city-image5.png)

Visa Cash App Racing Bulls have also brought a modified coke/engine cover and larger cooling louvres to help with power unit cooling in the high-altitude conditions and elevation changes of the Mexico City Grand Prix.

## Audi Revolut F1 Team

![Audi upgrades](img-2026-mexico-city-image1.png)

Audi Revolut F1 Team have brought an updated rear brake duct deflector for the Mexico City Grand Prix. This update increases the aerodynamic load around the rear corner of the car, helping improve overall aerodynamic performance.

## BWT Alpine Formula 1 Team

![Alpine upgrades](img-2026-mexico-city-image3.png)

Alpine have introduced a reprofiled exhaust tailpipe vane for this weekend. The shape of the vane has been modified to suit the unique conditions in Mexico, taking into account the high altitude and the circuit's aerodynamic requirements.
`
  },

  /* ------------------------------------------------------------------ */
  {
    section: "lapthesis",
    slug: "2026-austin-upgrades",
    title: "COTA upgrades, simplified",
    season: 2026,
    round: 18,
    gp: "United States Grand Prix",
    circuit: "Circuit of The Americas",
    date: "2026-10-23",
    summary: "McLaren bring test items to the corners and diffuser, Ferrari chase floor downforce, and Racing Bulls throw everything at holding P5, as Antonelli eyes the title.",
    cover: "img-2026-austin-image5.png",
    tags: ["floor", "diffuser", "corner-furniture"],
    upgrades: [
      { team: "McLaren", component: "Front corner furniture", reason: "Performance", detail: "Test item. Improves flow conditioning, working with last round's front suspension changes." },
      { team: "McLaren", component: "Rear corner furniture", reason: "Performance", detail: "Test item. Aims for better local load distribution to help downforce generation." },
      { team: "McLaren", component: "Diffuser", reason: "Performance", detail: "New spec. Revised geometry to improve downforce across the speed range." },
      { team: "Red Bull", component: "Front floor endplate", reason: "Performance", detail: "Extra vane for better tyre temperature measurement while keeping similar flow and local load." },
      { team: "Red Bull", component: "Front corner", reason: "Reliability", detail: "Smaller elastomeric gaiter periphery to reduce the chance of it tearing mid-race." },
      { team: "Ferrari", component: "Sidepod inlet", reason: "Performance", detail: "Reduced inlet volume for better airflow." },
      { team: "Ferrari", component: "Floor", reason: "Performance", detail: "More floor downforce and more stability at the rear of the car." },
      { team: "Ferrari", component: "Diffuser", reason: "Performance", detail: "Optimises aerodynamic flow more efficiently." },
      { team: "Racing Bulls", component: "Front wing endplate", reason: "Performance", detail: "New endplate for better aerodynamic flow." },
      { team: "Racing Bulls", component: "Rear wing flaps", reason: "Performance", detail: "New flap elements for increased local load distribution." },
      { team: "Racing Bulls", component: "Floor board & leading edge", reason: "Performance", detail: "Changed to generate more load and downforce." },
      { team: "Racing Bulls", component: "Engine cover (coke region)", reason: "Performance", detail: "Better airflow, working with the new floor upgrades." },
      { team: "Audi", component: "Front brake duct", reason: "Performance", detail: "Better aerodynamic efficiency, with increased cooling." },
      { team: "Audi", component: "Floor board", reason: "Performance", detail: "New board for aerodynamic efficiency." },
      { team: "Audi", component: "Mirror stay", reason: "Performance", detail: "Reconfigured to complement the updated corner geometry." },
      { team: "Alpine", component: "Floor corner", reason: "Performance", detail: "Redesigned for local airflow and local load distribution." },
      { team: "Alpine", component: "Rear wing (2nd & 3rd flaps)", reason: "Performance", detail: "Modified for stability and overall load delivery." },
      { team: "Cadillac", component: "Floor fences", reason: "Performance", detail: "Improves flow conditioning and the MAC-26's aerodynamic efficiency." },
      { team: "Cadillac", component: "Cooling louvre", reason: "Reliability", detail: "Redesigned to improve power unit cooling with minimal effect on airflow." }
    ],
    noUpgrades: ["Mercedes", "Williams", "Aston Martin", "Haas"],
    body: `
The Circuit of The Americas, located in Austin, Texas, hosts the 18th round of the Formula 1 Championship.

## The Circuit

![Circuit of The Americas layout](img-2026-austin-image6.png)

COTA has 2 Straight Mode zones and 20 corners. As one of the most flowing, high-speed circuits on the calendar, it brings its own unique set of challenges to both the teams and the drivers. This 5.5 km circuit is famous for its sector 1, with the uphill run into Turn 1 being one of the most unique aspects of the track. A driver favourite, COTA hosted its first Grand Prix all the way back in 2012, and the fastest lap ever on this circuit belongs to Ferrari's Charles Leclerc, a 1:36.169 set in 2019.

The race lasts 56 laps, covering 308.432 km, and is filled with overtaking opportunities. It is also known for being heavily influenced by tyre strategy. Turn 12 remains one of the best overtaking spots, as the drivers come down the straight and brake hard into the corner. Turn 1 also offers a chance thanks to its uphill approach and the fact that it's a tight left-hander. Because of all these overtaking opportunities, the pole-to-win conversion rate at COTA is only around 46%, so pole isn't a huge advantage. Last year, Max Verstappen had a dominant lights-to-flag victory, with Lando Norris and Charles Leclerc completing the podium.

## Championship Standings

![Constructors' standings](img-2026-austin-image1.png)

In the teams' battle, the only two teams close enough to matter are Red Bull and McLaren. If Red Bull outscore McLaren by 8 or more points, they will move up to 3rd in the constructors', and looking at recent history it seems likely to happen sooner or later. VCARB seem to have consolidated their position in 5th: after a few bad weekends, Alpine have fallen 32 points back, which will be hard to overturn with only 6 races left this season.

![Drivers' standings](img-2026-austin-image10.png)

The Drivers' Championship can be wrapped up in Austin. Kimi Antonelli will claim the title if he wins this round, but he also depends on a few other results: George Russell needs to finish below 9th and Lewis Hamilton needs to finish outside the top 5. If all the stars align, Kimi can become the youngest world champion this sport has ever seen. It's also still tight between 2nd and 6th, with all of them within touching distance, even within a race win, of each other.

## McLaren Mastercard Formula 1 Team

![McLaren upgrades](img-2026-austin-image8.png)

![McLaren upgrades](img-2026-austin-image12.png)

McLaren have brought 3 major physical upgrades to Texas this time around, but bear in mind that Technical Director Rob Marshall has said most of them are test items. The majority of these new parts revise the corner furniture, with both the front and rear corners undergoing changes. They have also brought a new-spec diffuser to Round 18 of the Formula 1 calendar.

The corner furniture upgrades are intended to improve flow conditioning around the car, and the front corner changes work in tandem with the front suspension changes made last round. With the rear corner furniture changes, they are also hoping to see better local load distribution, which aids downforce generation. The changes to the diffuser geometry are also meant to help local load distribution, while focusing on improving downforce across the speed range.

## Oracle Red Bull Racing

![Red Bull upgrades](img-2026-austin-image4.png)

![Red Bull upgrades](img-2026-austin-image7.png)

Oracle Red Bull Racing have also brought a few subtle changes to their car this race, mainly at the front end, to the front corner and the front floor endplate. They have added an extra vane to the front floor (a relatively thin surface mounted on an axis) to allow better tyre temperature measurement while maintaining similar flow and local load to the current spec. The front corner was updated to help with reliability by reducing the periphery of the elastomeric gaiter, a flexible rubber-like material that covers moving parts on the car. This especially reduces the likelihood of the gaiter tearing mid-race.

## Scuderia Ferrari HP

![Ferrari upgrades](img-2026-austin-image2.png)

![Ferrari upgrades](img-2026-austin-image3.png)

Scuderia Ferrari HP have brought a handful of upgrades to various parts of the car, including the sidepod inlet, floor and diffuser. Most were made with the aim of increasing floor downforce across the whole car while bringing more stability to the rear. They have also reduced the volume of the sidepod inlet for better airflow. The new diffuser is meant to optimise the aerodynamic flow more efficiently.

## Visa Cash App Racing Bulls

![Racing Bulls upgrades](img-2026-austin-image9.png)

Visa Cash App Racing Bulls have brought many changes to their car in their quest to keep 5th in the Constructors' Championship. They have a new front wing endplate for better aerodynamic flow, as well as new flap elements on their rear wing for increased local load distribution. They have also changed the floor board and leading edge to generate more load and, in turn, more downforce. Finally, a new engine cover in the coke region aids airflow, working in tandem with the new floor upgrades.

## Audi Revolut Formula 1 Team

![Audi upgrades](img-2026-austin-image15.png)

![Audi upgrades](img-2026-austin-image14.png)

Audi Revolut Formula 1 Team have brought a new front brake duct and a new floor board to aid aerodynamic efficiency. The brake duct also brings increased cooling. They have also changed the configuration of their mirror stay to complement the updated corner geometry, which improves the overall aerodynamic flow of the car.

## BWT Alpine Formula 1 Team

![Alpine upgrades](img-2026-austin-image11.png)

BWT Alpine Formula 1 Team have redesigned their floor corner and rear wing, both to aid local airflow and local load distribution, which will ultimately improve the car's aerodynamic efficiency. The 2nd and 3rd flaps on the rear wing have been meticulously modified to improve stability as well as overall load delivery.

## Cadillac Formula 1 Team

![Cadillac upgrades](img-2026-austin-image13.png)

Cadillac Formula 1 Team have brought some minor changes to their cars this weekend in Austin. They have upgraded their floor fences, the small vertical fins underneath the car near the front of the floor. This is designed to improve flow conditioning and increase the aerodynamic efficiency of the MAC-26. One of Cadillac's major reliability issues this season has been cooling, and they have taken one more step towards improving their car's cooling characteristics: they have redesigned the cooling louvre to optimise power unit cooling while minimising its effect on the airflow.
`
  }
];
