/* COSMOSIS site settings. Fill these in before launch; nothing loads until they are set. */
window.COSMOSIS_CONFIG = {
  gaId: '',          // Google Analytics 4 measurement ID, e.g. 'G-ABC123XYZ9'
  turnstileKey: '',  // Cloudflare Turnstile site key (the "Verify you are human" box) for the community post form

  /* THE SIX REVIEW BOXES on the home page. Type each real review between the quotes.
     name = who wrote it, role = e.g. 'Class 9 student' (optional), rating = 1 to 5, text = the review (up to 400 characters).
     A box with an empty text stays as a soft "your review goes here" placeholder. */
  reviews: [
 {
  "name": "Annant Vijay Kushwaha",
  "role": "Senior Software Engineer 3, NetApp Inc, Bangalore",
  "rating": 4,
  "text": "Amazing work at Class 8! COSMOSIS is a truly innovative way to teach space science. Your realistic, interactive 3D models (like slicing open the Earth and tracking live planets), educational games, and smart thinking around real-world edge cases—like offline support and 15 Indian languages—show incredible dedication and talent at your age. One key improvement: Make progress tracking effortless by adding a single 'My Learning' section. Students should be able to see their completed topics, pending quizzes, and the exact steps needed to clear their current level all in one place. Also store the student progress locally so that if student is offline while giving the exam its progress should be stored correctly whenever network comes."
 },
 {
  "name": "Tannya Mauya",
  "role": "Senior Product Manager, LG-Ads, Bangalore",
  "rating": 4,
  "text": "Brilliant innovation for a Class 8 student! Turning complex space topics and ISRO missions into interactive 3D experiences and games makes learning genuinely fun. Thinking ahead about edge cases—like remote network connectivity shows impressive maturity as a developer at your age. One key improvement: Add role selection (Student vs. Teacher) during registration. Map students to their teachers so teachers can easily track their progress, and ensure exam papers remain hidden whenever a student is logged in."
 },
 {
  "name": "Raj Kushwaha",
  "role": "Software Developer",
  "rating": 4,
  "text": "As a developer, I really appreciate the engineering choices behind Cosmosis. Getting interactive 3D ISRO models and Space Lab simulations to run smoothly with full offline support—without lagging on standard devices—is no easy feat. The clean architecture and support for 15 Indian languages show that a lot of thought went into real-world accessibility rather than just flashy UI. For a future update, adding a lightweight Progressive Web App (PWA) install prompt and a quick bandwidth-saver toggle for low-end mobile GPUs would make the deployment even more seamless."
 },
 {
  "name": "Purnima Singh",
  "role": "Science Teacher",
  "rating": 5,
  "text": "Teaching complex astronomy and space science concepts in a way that keeps every student engaged can be challenging, especially when dealing with textbook diagrams. Cosmosis completely changes that dynamic—being able to rotate 3D satellites and explain terms in our students' preferred Indian languages makes concepts click instantly. The Teacher Hub is a huge help for structuring lessons. One great addition would be a built-in, one-click worksheet or short MCQ generator right inside each module so we can do quick 5-minute classroom assessments right after a 3D demo."
 },
 {
  "name": "Amita Kalra",
  "role": "Principal, N.L.K. Academy",
  "rating": 5,
  "text": "At N.L.K. Academy, we are always looking for meaningful ways to integrate technology that genuinely aligns with the NEP 2020 vision of experiential learning. Cosmosis stands out because it bridges the digital divide through its offline capability and multilingual inclusivity, ensuring no student is left behind. It turns passive screen time into active scientific curiosity. Moving forward, incorporating a school-wide analytics dashboard or student completion certificates would make it even easier for institutions like ours to formally adopt it into our curriculum."
 },
 {
  "name": "Shyam Lugani",
  "role": "Vice Principal, N.L.K. Academy & Software Developer",
  "rating": 5,
  "text": "Looking at Cosmosis from both a school administrator’s and a software developer’s perspective, I’m genuinely impressed by how well it balances technical performance with real classroom needs. Building interactive 3D space modules that run reliably offline across 15 Indian languages solves the exact infrastructure bottlenecks schools face every day, without sacrificing code efficiency. As a future enhancement, adding a lightweight local sync or API hook so schools can export student quiz scores directly into existing school ERP portals would make institutional integration effortless."
 }
]
};
