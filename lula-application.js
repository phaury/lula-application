(function () {
  const root = document.querySelector(".lula-application-root");

  if (!root) {
    console.error("Lula application root not found.");
    return;
  }

  /* this URL should stay constant */
  const APPS_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzPhX0aToJCm2-CSd20oFti282uPMp3kEgBFwtvnGFBs4ymFCNtlvml10s6MCGFlydnQw/exec";

  const LULAOLOGY_URL =
    "https://drive.google.com/file/d/1vh_0WWNJ-XNRZycdiMT-T1LoEVucWzsr/view?usp=sharing";

  const ROLE_AGREEMENT_URL =
    "https://drive.google.com/file/d/1fD1D-4APFOTNJMXPHfvM0Lo33XUUoeMB/view?usp=sharing";

  const VIA_INSTRUCTIONS_URL =
    "https://drive.google.com/file/d/1lDOf-L2eWZn941FLXCOAmkTV6AqMJYAd/view?usp=sharing";

  root.innerHTML = `
    <style>
      .lula-app {
        max-width: 760px;
        margin: 0 auto;
        color: inherit;
        font-family: 'Poppins', sans-serif;
      }

      .lula-app * {
        font-family: inherit;
      }

      .lula-card {
        background: #ffffff;
        border-radius: 22px;
        padding: 28px;
        margin: 24px 0;
        box-shadow: 0 10px 28px rgba(0,0,0,0.08);
      }

      .lula-card h2 {
        margin-top: 0;
        margin-bottom: 10px;
        font-size: 1.65rem;
        line-height: 1.2;
      }

      .lula-card p {
        line-height: 1.5;
      }

      .lula-label {
        display: block;
        font-weight: 600;
        margin: 18px 0 7px;
      }

      .lula-section-heading {
        color: #919cd4;
        font-weight: 600;
        font-size: 1.15rem;
        margin-top: 28px;
        padding-bottom: 6px;
        border-bottom: 2px solid #919cd4;
      }

      .lula-question-help {
        margin: -2px 0 8px;
        font-size: 0.92rem;
        opacity: 0.72;
        font-style: italic;
        line-height: 1.35;
      }

      .lula-input,
      .lula-select,
      .lula-textarea {
        width: 100%;
        box-sizing: border-box;
        padding: 13px 14px;
        border: 1px solid #d8d8d8;
        border-radius: 12px;
        font-family: inherit;
        font-size: 1.15rem;
        background: #fff;
      }

      .lula-textarea {
        min-height: 125px;
        resize: vertical;
      }

      .lula-small {
        font-size: 0.92rem;
        opacity: 0.78;
      }

      .lula-checkbox-row {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        margin-top: 16px;
      }

      .lula-checkbox-row input {
        flex-shrink: 0;
        margin-top: 4px;
      }

      .lula-checkbox-row label {
        flex: 1;
        line-height: 1.4;
      }

      .lula-checkbox-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 10px 18px;
        margin-top: 8px;
        justify-items: start;
      }

      .lula-day-option {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .lula-day-option input {
        margin: 0;
      }

      .lula-button,
      .lula-doc-button {
        display: inline-block;
        padding: 16px 20px;
        border: 0;
        border-radius: 999px;
        background: #919cd4;
        color: #ffffff !important;
        font-family: inherit;
        font-size: 1.05rem;
        font-weight: 600;
        cursor: pointer;
        text-align: center;
        text-decoration: none;
      }

      .lula-button {
        width: 100%;
      }

      .lula-doc-buttons {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        margin-top: 20px;
        margin-bottom: 18px;
      }

      .lula-status {
        margin-top: 18px;
        padding: 14px;
        border-radius: 12px;
        font-weight: 600;
        display: none;
      }

      .lula-status.success {
        display: block;
        background: #e9fff1;
        color: #116b32;
      }

      .lula-status.error {
        display: block;
        background: #fff0f0;
        color: #9b1c1c;
      }

      .lula-two-col {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
      }

      @media (max-width: 640px) {
        .lula-two-col,
        .lula-checkbox-grid {
          grid-template-columns: 1fr;
        }

        .lula-card {
          padding: 22px;
        }

        .lula-doc-button {
          width: 100%;
          box-sizing: border-box;
        }
      }
      #lulaApplicationForm[hidden], #lulaHiringNotice[hidden],
      #lulaCheckReceipt[hidden], #lulaRetryAvailability[hidden] { display: none !important; }

      #lulaHiringNotice p { margin-bottom: 14px; }
      #lulaCheckReceipt { margin-top: 12px; }
    </style>

    <section class="lula-app" id="lulaHiringNotice" aria-live="polite">
      <div class="lula-card">
        <h2 id="lulaHiringTitle">Checking hiring availability…</h2>
        <p id="lulaHiringMessage">We're checking which Lula locations are accepting applications.</p>
        <button id="lulaRetryAvailability" class="lula-button" type="button" hidden>Check Hiring Availability</button>
      </div>
    </section>

    <form class="lula-app" id="lulaApplicationForm" hidden>
      <div class="lula-card">
        <h2><strong>Before You Apply</strong></h2>
        <p>
          To help you with your application for this role, please review the Lulaology Manual and the Barista Role Agreement before completing this application.
        </p>
        <br>
        <p>
          Additionally, you will need to complete the VIA Character Strengths Survey, download your results as a PDF, and upload those results along with your resume as part of your application.<br>
        </p>
        <br>
        <p>
          To make this easy, we’ve provided a step-by-step guide that walks you through creating your VIA account, taking the assessment, downloading your results PDF, and avoiding common mistakes during the process.
        </p>

        <div class="lula-doc-buttons">
          <a href="${LULAOLOGY_URL}" target="_blank" rel="noopener noreferrer" class="lula-doc-button">
            Review Lulaology
          </a>

          <a href="${ROLE_AGREEMENT_URL}" target="_blank" rel="noopener noreferrer" class="lula-doc-button">
            Review Barista Role Agreement
          </a>

          <a href="${VIA_INSTRUCTIONS_URL}" target="_blank" rel="noopener noreferrer" class="lula-doc-button">
            Complete the VIA Character Strengths Assessment
          </a>
        </div>

        <div class="lula-checkbox-row">
          <input type="checkbox" id="reviewedDocs" name="reviewedDocs" required>
          <label for="reviewedDocs">
            I have reviewed Lulaology and the Barista Role Agreement before applying.
          </label>
        </div>
      </div>

      <div class="lula-card">
        <h2><strong>Let's find out if we belong together.</strong></h2>
        <p><strong>We're interested in more than your experience.</strong></p>
        <br>
        <p>
          Your application, resume, VIA Character Strengths, and written responses help us understand who you are, how you work with others, and whether Lula is the right team for you — and you for Lula.
        </p>
        <br>
        <p>
          Take your time, be yourself, and answer thoughtfully. There are no perfect answers — only honest ones.
        </p>
      </div>

      <div class="lula-card">
        <h2><strong>About You</strong></h2>

        <div>
          <label class="lula-label" for="firstName">First Name *</label>
          <input class="lula-input" id="firstName" name="firstName" required>
        </div>

        <div>
          <label class="lula-label" for="lastName">Last Name *</label>
          <input class="lula-input" id="lastName" name="lastName" required>
        </div>

        <label class="lula-label" for="preferredName">Preferred Name</label>
        <input class="lula-input" id="preferredName" name="preferredName">

        <label class="lula-label" for="personalPronouns">Personal Pronouns (optional)</label>
        <input
          class="lula-input"
          id="personalPronouns"
          name="personalPronouns"
          placeholder="Example: she/her, he/him, they/them"
        >

        <label class="lula-label" for="email">Email *</label>
        <input class="lula-input" id="email" name="email" type="email" required>

        <label class="lula-label" for="phone">Phone *</label>
        <input
          class="lula-input"
          id="phone"
          name="phone"
          type="tel"
          placeholder="(206) 555-1234"
          maxlength="14"
          required
        >
      </div>

      <div class="lula-card">
        <h2><strong>Store, Role & Availability</strong></h2>

        <label class="lula-label" for="primaryStore">Primary Store Applying To *</label>
        <select class="lula-select" id="primaryStore" name="primaryStore" required disabled>
          <option value="">Checking hiring availability…</option>
        </select>

        <label class="lula-label" for="role">Role Applying For *</label>
        <select class="lula-select" id="role" name="role" required>
          <option value="">Choose one</option>
          <option value="Barista">Barista</option>
        </select>

        <label class="lula-label" for="earliestStartDate">Earliest Start Date *</label>
        <input class="lula-input" id="earliestStartDate" name="earliestStartDate" type="date" required>

        <label class="lula-label" for="hoursPerWeek">Preferred Hours Per Week * (Typical shift = 5-7 hours)</label>
        <select class="lula-select" id="hoursPerWeek" name="hoursPerWeek" required>
          <option value="">Choose one</option>
          <option value="5">5 hours</option>
          <option value="5-10">5-10 hours</option>
          <option value="10-15">10-15 hours</option>
          <option value="15-20">15-20 hours</option>
          <option value="20-25">20-25 hours</option>
          <option value="25-30">25-30 hours</option>
          <option value="30-35">30-35 hours</option>
          <option value="35-40">35-40 hours</option>
        </select>

        <label class="lula-label">Days Available *</label>
        <div class="lula-checkbox-grid">
          <label class="lula-day-option"><input type="checkbox" name="daysAvailable" value="Monday"> Monday</label>
          <label class="lula-day-option"><input type="checkbox" name="daysAvailable" value="Tuesday"> Tuesday</label>
          <label class="lula-day-option"><input type="checkbox" name="daysAvailable" value="Wednesday"> Wednesday</label>
          <label class="lula-day-option"><input type="checkbox" name="daysAvailable" value="Thursday"> Thursday</label>
          <label class="lula-day-option"><input type="checkbox" name="daysAvailable" value="Friday"> Friday</label>
          <label class="lula-day-option"><input type="checkbox" name="daysAvailable" value="Saturday"> Saturday</label>
          <label class="lula-day-option"><input type="checkbox" name="daysAvailable" value="Sunday"> Sunday</label>
        </div>

        <label class="lula-label" for="lengthOfEmployment">Desired Length of Employment *</label>
        <select class="lula-select" id="lengthOfEmployment" name="lengthOfEmployment" required>
          <option value="">Choose one</option>
          <option value="0-3 months">0-3 months</option>
          <option value="3-6 months">3-6 months</option>
          <option value="6-12 months">6-12 months</option>
          <option value="Long Term">Long Term</option>
        </select>

        <label class="lula-label" for="yearsOfExperience">Years of Relevant Experience *</label>
        <select class="lula-select" id="yearsOfExperience" name="yearsOfExperience" required>
          <option value="">Choose one</option>
          <option value="0">0 years</option>
          <option value="1-2">1–2 years</option>
          <option value="3-5">3–5 years</option>
          <option value="6-10">6–10 years</option>
          <option value="10+">10+ years</option>
        </select>

        <label class="lula-label" for="availability">Additional Availability Notes *</label>
        <textarea
          class="lula-textarea"
          id="availability"
          name="availability"
          required
          placeholder="Example: I can work Monday, Wednesday, and Friday after 2pm, Saturday mornings, and I cannot work Sundays. I am flexible during school breaks. I leave for school on such date. I have a scheduled vacation between the days or weeks of..."
        ></textarea>
      </div>

      <div class="lula-card">
        <h2><strong>Uploads</strong></h2>

        <label class="lula-label" for="resumeFile">Upload Resume *</label>
        <input class="lula-input" id="resumeFile" name="resumeFile" type="file" accept=".pdf,.doc,.docx" required>
        <p class="lula-small">Maximum file size: 5 MB.</p>

        <label class="lula-label" for="viaFile">Upload VIA Character Strengths Results *</label>
        <input class="lula-input" id="viaFile" name="viaFile" type="file" accept=".pdf,.png,.jpg,.jpeg" required>
        <p class="lula-small">Maximum file size: 5 MB.</p>
      </div>

      <div class="lula-card">
        <h2><strong>Lula Application Questions</strong></h2>

        <div class="lula-section-heading">Self-Efficacy</div> Belief in oneself to do and be personally able to do what you choose

        <label class="lula-label" for="q1">1. Tell us about one of your favorite things you’ve learned how to do.</label>
        <div class="lula-question-help">What did it take to learn that skill? Were there moments you wanted to give up? If so, what helped you keep going?</div>
        <textarea class="lula-textarea" id="q1" name="q1" required></textarea>

        <label class="lula-label" for="q2">2. Tell us about a time you had to figure something out without being shown first.</label>
        <div class="lula-question-help">How did you approach it? What did you do when you weren’t sure?</div>
        <textarea class="lula-textarea" id="q2" name="q2" required></textarea>

        <div class="lula-section-heading">Kindness</div> Creating warmth, welcome, and consideration through everyday moments

        <label class="lula-label" for="q3">3. Tell us about a time you made someone feel welcome — even when you didn’t know them.</label>
        <div class="lula-question-help">What did you notice, and what did you do?</div>
        <textarea class="lula-textarea" id="q3" name="q3" required></textarea>

        <label class="lula-label" for="q4">4. A customer is short with you — not terrible, but clearly having a bad day. How would you respond?</label>
        <div class="lula-question-help">Describe how you would handle the moment.</div>
        <textarea class="lula-textarea" id="q4" name="q4" required></textarea>

        <div class="lula-section-heading">Optimistic Care</div> Bringing hope, uplift, and belief into every action I take so people leave feeling lighter and more capable

        <label class="lula-label" for="q5">5. Tell us about a time something went wrong — how did you handle it?</label>
        <div class="lula-question-help">What happened, and what did you do next?</div>
        <textarea class="lula-textarea" id="q5" name="q5" required></textarea>

        <label class="lula-label" for="q6">6. You notice a teammate falling behind during a busy rush. What would you do?</label>
        <div class="lula-question-help">Describe how you would respond.</div>
        <textarea class="lula-textarea" id="q6" name="q6" required></textarea>

        <div class="lula-section-heading">Bonus</div>

        <label class="lula-label" for="q7">★. Why Lula?</label>
        <div class="lula-question-help">What drew you to Lula, and why do you think it’s a good fit — both for you and for us?</div>
        <textarea class="lula-textarea" id="q7" name="q7" required></textarea>
      </div>

      <div class="lula-card">
        <h2><strong>Application Agreement</strong></h2>

        <div class="lula-checkbox-row">
          <input type="checkbox" id="accurateInfo" name="accurateInfo" required>
          <label for="accurateInfo">
            I certify that the information I provided is accurate.
          </label>
        </div>

        <div class="lula-checkbox-row">
          <input type="checkbox" id="valuesAgreement" name="valuesAgreement" required>
          <label for="valuesAgreement">
            I understand Lula hires for alignment with Self-Efficacy, Kindness, and Optimistic Care.
          </label>
        </div>

        <div class="lula-checkbox-row">
          <input type="checkbox" id="noGuarantee" name="noGuarantee" required>
          <label for="noGuarantee">
            I understand completing this application does not guarantee employment.
          </label>
        </div>

        <br>
        <button class="lula-button" type="submit" disabled>Submit Application</button>

        <div id="lulaStatus" class="lula-status" role="status" aria-live="polite"></div>
        <button id="lulaCheckReceipt" class="lula-button" type="button" hidden>Check Submission Status</button>
      </div>
    </form>
  `;

  const form = document.getElementById("lulaApplicationForm");
  const status = document.getElementById("lulaStatus");
  const phoneInput = document.getElementById("phone");

  // DUPLICATE-SUBMISSION PROTECTION:
  // Get the submit button so it can be disabled immediately
  // after a valid submission begins.
  const submitButton = form.querySelector('button[type="submit"]');
  const primaryStore = document.getElementById("primaryStore");
  const hiringNotice = document.getElementById("lulaHiringNotice");
  const hiringTitle = document.getElementById("lulaHiringTitle");
  const hiringMessage = document.getElementById("lulaHiringMessage");
  const retryAvailability = document.getElementById("lulaRetryAvailability");
  const checkReceiptButton = document.getElementById("lulaCheckReceipt");

  let stores = [];
  let availabilityKnown = false;
  let formWasOpened = false;
  let submitting = false;
  let unresolvedReceipt = null;
  let availabilityRequest = 0;

  function randomToken() {
    return Array.from(crypto.getRandomValues(new Uint8Array(16)),
      value => value.toString(16).padStart(2, "0")).join("");
  }

  // Apps Script redirects ContentService responses; JSONP lets the external Carrd
  // page read these two strictly read-only, non-sensitive endpoints.
  function requestHiringData(action, params = {}) {
    return new Promise((resolve, reject) => {
      const callback = "lulaHiringAvailability_" + randomToken();
      const url = new URL(APPS_SCRIPT_URL);
      url.searchParams.set("action", action);
      url.searchParams.set("callback", callback);
      url.searchParams.set("_", String(Date.now()));
      Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));

      const script = document.createElement("script");
      let timeout;
      function cleanup() {
        clearTimeout(timeout);
        script.remove();
        delete window[callback];
      }
      window[callback] = result => { cleanup(); resolve(result); };
      script.onerror = () => { cleanup(); reject(new Error("The hiring system could not be reached.")); };
      timeout = setTimeout(() => { cleanup(); reject(new Error("The hiring system did not respond.")); }, 12000);
      script.src = url.toString();
      document.head.appendChild(script);
    });
  }

  function updateSubmitButton() {
    const disabled = submitting || !!unresolvedReceipt || !availabilityKnown || !stores.length;
    submitButton.disabled = disabled;
    submitButton.textContent = submitting ? "Submitting..." : unresolvedReceipt ? "Submission pending" : "Submit Application";
    submitButton.style.cursor = disabled ? "not-allowed" : "pointer";
    submitButton.style.opacity = disabled ? "0.65" : "1";
  }

  function showHiringNotice(title, message, retry = true) {
    hiringTitle.textContent = title;
    hiringMessage.textContent = message;
    retryAvailability.hidden = !retry;
    hiringNotice.hidden = false;
  }

  async function readOpenStores() {
    const result = await requestHiringData("hiringAvailability");
    if (!result || result.success !== true || !Array.isArray(result.stores) ||
        !result.stores.every(item => item && typeof item.store === "string" && typeof item.label === "string")) {
      throw new Error(result && result.message || "We could not check hiring availability. Please try again shortly.");
    }
    return result.stores;
  }

  function applyHiringAvailability(openStores) {
    const selected = primaryStore.value;
    stores = openStores;
    availabilityKnown = true;
    primaryStore.replaceChildren(new Option("Choose one", ""));
    stores.forEach(item => primaryStore.add(new Option(item.label, item.store)));
    if (stores.some(item => item.store === selected)) primaryStore.value = selected;
    primaryStore.disabled = !stores.length;

    if (stores.length) {
      formWasOpened = true;
      hiringNotice.hidden = true;
      form.hidden = false;
    } else {
      showHiringNotice("We're not hiring right now", "Thank you for your interest in joining Lula Coffee Co. Please check back for future openings.");
      // Keep an already-started form and its answers if availability changes mid-session.
      form.hidden = !formWasOpened;
    }
    updateSubmitButton();
  }

  function handleAvailabilityError(error) {
    availabilityKnown = false;
    primaryStore.disabled = true;
    showHiringNotice("Hiring availability is temporarily unavailable",
      error.message || "Please try again shortly.");
    form.hidden = !formWasOpened;
    updateSubmitButton();
  }

  async function refreshHiringAvailability() {
    if (submitting || unresolvedReceipt) return;
    const request = ++availabilityRequest;
    availabilityKnown = false;
    primaryStore.disabled = true;
    retryAvailability.disabled = true;
    updateSubmitButton();
    try {
      const openStores = await readOpenStores();
      if (request === availabilityRequest) applyHiringAvailability(openStores);
    } catch (error) {
      if (request === availabilityRequest) handleAvailabilityError(error);
    } finally {
      if (request === availabilityRequest) retryAvailability.disabled = false;
    }
  }

  retryAvailability.addEventListener("click", refreshHiringAvailability);
  refreshHiringAvailability();

  phoneInput.addEventListener("input", function (e) {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length > 10) {
      value = value.substring(0, 10);
    }

    if (value.length > 6) {
      value = `(${value.substring(0, 3)}) ${value.substring(3, 6)}-${value.substring(6)}`;
    } else if (value.length > 3) {
      value = `(${value.substring(0, 3)}) ${value.substring(3)}`;
    } else if (value.length > 0) {
      value = `(${value}`;
    }

    e.target.value = value;
  });

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      if (!file) {
        resolve(null);
        return;
      }

      const maxSize = 5 * 1024 * 1024;

      if (file.size > maxSize) {
        reject(new Error(`${file.name} is too large. Max file size is 5 MB.`));
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        resolve({
          name: file.name,
          type: file.type,
          data: reader.result.split(",")[1]
        });
      };

      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function showSubmissionConfirmation() {
    submitting = false;
    unresolvedReceipt = null;
    // Only called after Intake confirms that the application row was actually recorded.
    hiringNotice.hidden = true;
    form.innerHTML = `
      <div class="lula-card">
        <h2><strong>Thank you for applying to join Lula Coffee Co.</strong></h2>

        <p>Your application has been successfully received.</p>

        <p><strong>Now let's find out if Lula and you belong.</strong></p>

        <p>
          We'll thoughtfully review your application, resume, VIA Character Strengths,
          and written responses to learn more about who you are and how you show up for others.
        </p>

        <p>
          If it looks like there may be a strong mutual fit, we'll reach out with the
          next step in our hiring process.
        </p>

        <p>
          Thank you for the time, care, and effort you've invested in your application.
          We look forward to getting to know you.
        </p>
      </div>
    `;

    // Bring the applicant back to the confirmation
    // instead of leaving them at the bottom of the old application.
    form.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }

  async function resolveSubmissionReceipt() {
    if (!unresolvedReceipt) return;
    checkReceiptButton.hidden = true;
    // A short polling window also handles processing delays or a lost POST response.
    let state = "unknown";
    for (let attempt = 0; attempt < 4; attempt++) {
      if (attempt) await new Promise(resolve => setTimeout(resolve, 2500));
      try {
        const result = await requestHiringData("submissionReceipt", { receipt: unresolvedReceipt });
        state = result && result.state || "unknown";
      } catch (_) {
        state = "unknown";
      }
      if (["accepted", "store_closed", "availability_unavailable", "unconfirmed"].includes(state)) break;
    }

    submitting = false;
    if (state === "accepted") {
      showSubmissionConfirmation();
      return;
    }

    status.className = "lula-status error";
    if (state === "store_closed" || state === "availability_unavailable") {
      // These are explicit server rejections before any applicant data is written.
      unresolvedReceipt = null;
      status.textContent = state === "store_closed"
        ? "That store is no longer accepting applications. Your answers are still here. Please select an available location."
        : "We could not check which stores are hiring. Your answers are still here. Please try again shortly.";
      await refreshHiringAvailability();
    } else {
      // A missing receipt does not prove that the POST failed. Do not encourage a duplicate.
      status.textContent = "We couldn't confirm your application was received. Please check for a confirmation email or use Check Submission Status before submitting again.";
      checkReceiptButton.hidden = false;
    }
    updateSubmitButton();
  }

  checkReceiptButton.addEventListener("click", async () => {
    if (submitting || !unresolvedReceipt) return;
    submitting = true;
    updateSubmitButton();
    status.className = "lula-status success";
    status.textContent = "Checking whether your application was received…";
    await resolveSubmissionReceipt();
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (submitting || unresolvedReceipt || !availabilityKnown || !stores.length) return;

    const selectedDays = Array.from(
      form.querySelectorAll('input[name="daysAvailable"]:checked')
    ).map(input => input.value);

    if (selectedDays.length === 0) {
      status.className = "lula-status error";
      status.textContent = "Please select at least one day you are available.";
      return;
    }

    // DUPLICATE-SUBMISSION PROTECTION:
    // Disable the button before any file processing or network request begins.
    submitting = true;
    updateSubmitButton();

    status.className = "lula-status success";
    status.innerHTML = "<strong>Thank you for applying to join Lula Coffee Co.</strong><br><br>Please wait while we securely upload your application, resume, and VIA Character Strengths results to the Lula Hiring System.<br><br><strong>This may take a minute or two. Please don't close this page until the upload is complete.</strong>";

    const formData = new FormData(form);

    try {
      const resumeUpload = await fileToBase64(formData.get("resumeFile"));
      const viaUpload = await fileToBase64(formData.get("viaFile"));

      // Recheck after file preparation and immediately before sending the application.
      const openStores = await readOpenStores();
      applyHiringAvailability(openStores);
      if (!stores.some(item => item.store === formData.get("primaryStore"))) {
        submitting = false;
        status.className = "lula-status error";
        status.textContent = "That store is no longer accepting applications. Your answers are still here. Please select an available location.";
        updateSubmitButton();
        return;
      }

      const receipt = randomToken();
      const payload = {
        submissionReceipt: receipt,
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        preferredName: formData.get("preferredName"),
        personalPronouns: formData.get("personalPronouns"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        primaryStore: formData.get("primaryStore"),
        role: formData.get("role"),
        earliestStartDate: formData.get("earliestStartDate"),
        hoursPerWeek: formData.get("hoursPerWeek"),
        daysAvailable: selectedDays.join(", "),
        lengthOfEmployment: formData.get("lengthOfEmployment"),
        yearsOfExperience: formData.get("yearsOfExperience"),
        availability: formData.get("availability"),
        q1: formData.get("q1"),
        q2: formData.get("q2"),
        q3: formData.get("q3"),
        q4: formData.get("q4"),
        q5: formData.get("q5"),
        q6: formData.get("q6"),
        q7: formData.get("q7"),
        resumeFile: resumeUpload,
        viaFile: viaUpload
      };

      unresolvedReceipt = receipt;
      // Even a network error may mean the server received the application.
      // Check its receipt; never automatically retry the POST.
      try {
        await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8"
          },
          body: JSON.stringify(payload)
        });
      } catch (networkError) {
        console.error(networkError);
      }

      // No-cors responses are opaque. Read the receipt instead of assuming success.
      await resolveSubmissionReceipt();
    } catch (error) {
      console.error(error);

      status.className = "lula-status error";
      status.textContent =
        error.message || "Something went wrong. Please try again.";

      submitting = false;
      if (unresolvedReceipt) {
        status.textContent = "We couldn't confirm your application was received. Please check your confirmation email or use Check Submission Status before submitting again.";
        checkReceiptButton.hidden = false;
      } else {
        // The POST has not begun, so preserve all answers and allow another attempt.
        await refreshHiringAvailability();
      }
      updateSubmitButton();
    }
  });
})();
