// ====== QUESTIONS BANK PDF LIST ======
const pdfs = [
  // ====== TEEG ======
  {
    title: "TEEG 302 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEEG-302-25.pdf",
    tag: "TEEG"
  },
  {
    title: "TEEG 306 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEEG-306-25.pdf",
    tag: "TEEG"
  },
  {
    title: "TEEG 318 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEEG-318-25.pdf",
    tag: "TEEG"
  },

  // ====== TEJS ======
  {
    title: "TEJS 308 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEJS-308-25.pdf",
    tag: "TEJS"
  },
  {
    title: "TEJS 312 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEJS-312-25.pdf",
    tag: "TEJS"
  },
  {
    title: "TEJS 322 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEJS-322-25.pdf",
    tag: "TEJS"
  },
  {
    title: "TEJS 324 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEJS-324-25.pdf",
    tag: "TEJS"
  },
  {
    title: "TEJS 332 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEJS-332-25.pdf",
    tag: "TEJS"
  },

  // ====== TEUP ======
  {
    title: "TEUP / TEEG / TEJS 302 (2025)",
    description: "Combined past questions PDF • Level 300",
    file: "pdfs/TEUP-302-TEEG-302-TEJS-302-25.pdf",
    tag: "TEUP"
  },
  {
    title: "TEUP 304 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEUP-304-25.pdf",
    tag: "TEUP"
  },
  {
    title: "TEUP 306 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEUP-306-25.pdf",
    tag: "TEUP"
  },
  {
    title: "TEUP 308 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEUP-308-25.pdf",
    tag: "TEUP"
  },
  {
    title: "TEUP 314 (2025)",
    description: "Past questions PDF • Level 300",
    file: "pdfs/TEUP-314-25.pdf",
    tag: "TEUP"
  },

  // ====== OTHER PDFs ======
  {
    title: "STS Year One Full Journal (2023)",
    description: "Full journal PDF",
    file: "pdfs/STS_YEAR_ONE_FULL_JOURNAL_23.pdf",
    tag: "STS"
  },
  {
    title: "Full Math L10 (Sem 1)",
    description: "Full mathematics notes PDF",
    file: "pdfs/Full_math_L10_ sem_1.pdf",
    tag: "Math"
  },
  {
    title: "Science (NDK)",
    description: "Science material PDF",
    file: "pdfs/SCIENCE_(NDK).pdf",
    tag: "Science"
  },
  {
    title: "Intro to Language and Literacy (Full)",
    description: "Full notes PDF",
    file: "pdfs/Intro_to_Lang_and_Literacy_full.pdf",
    tag: "Literacy"
  },
  {
    title: "Inclusive School",
    description: "Inclusive education PDF",
    file: "pdfs/INCLUSIVE_SCHOOL.pdf",
    tag: "Education"
  },
  {
    title: "Guidance",
    description: "Guidance material PDF",
    file: "pdfs/GUIDANCE.pdf",
    tag: "Education"
  },
  {
    title: "TVET Compilation for Tutors",
    description: "TVET compilation PDF",
    file: "pdfs/TVET_COMPILATION_FOR_TUTORS.pdf",
    tag: "TVET"
  },
  {
    title: "NTC_PEDAGOGY",
    description: "Pedagogy PDF",
    file: "pdfs/NTC_PEDAGOGY.pdf",
    tag: "NTC"
  },
  {
    title: "NTC-Numeracy",
    description: "Numeracy PDF",
    file: "pdfs/NTC-Numeracy.pdf",
    tag: "NTC"
  },
  {
    title: "NTS",
    description: "NTS PDF",
    file: "pdfs/NTS.pdf",
    tag: "NTS"
  },
  {
    title: "PMEDJ3",
    description: "PMEDJ3 PDF",
    file: "pdfs/PMEDJ3.pdf",
    tag: "PMEDJ3"
  },
  {
    title: "GTLE",
    description: "GTLE PDF",
    file: "pdfs/GTLE.pdf",
    tag: "GTLE"
  },
  {
    title: "FRENCH",
    description: "French PDF",
    file: "pdfs/FRENCH.pdf",
    tag: "French"
  },
  {
    title: "3RD_YEAR",
    description: "Third year PDF",
    file: "pdfs/3RD_YEAR.pdf",
    tag: "3RD_YEAR"
  },
  {
    title: "Communication",
    description: "Word document",
    file: "pdfs/Communication.doc",
    tag: "Word"
  },
  {
    title: "READING",
    description: "Word document",
    file: "pdfs/READING.docx",
    tag: "Word"
  },
  {
    title: "UNIVERSITY OF GHANA",
    description: "Word document",
    file: "pdfs/UNIVERSITY_OF_GHANA.docx",
    tag: "Word"
  },
  {
    title: "UNIVERSITY-OF-GHANA-tvet",
    description: "Word document",
    file: "pdfs/UNIVERSITY-OF-GHANA-tvet.docx",
    tag: "Word"
  }
];

// ====== APP CODE ======
const pdfGrid = document.getElementById("pdfGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

function renderPDFs(list) {
  pdfGrid.innerHTML = "";

  if (list.length === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }

  resultCount.textContent = `${list.length} PDF${list.length === 1 ? "" : "s"}`;

  list.forEach((pdf) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="badge">
        <span class="dot"></span>
        <span>${pdf.tag}</span>
      </div>

      <div class="title">${pdf.title}</div>
      <div class="desc">${pdf.description}</div>

      <div class="actions">
        <a class="btn" href="${pdf.file}" target="_blank" rel="noopener">View</a>
        <a class="btn primary" href="${pdf.file}" download>Download</a>
      </div>
    `;

    pdfGrid.appendChild(card);
  });
}

function filterPDFs(query) {
  const q = query.trim().toLowerCase();
  if (!q) return pdfs;

  return pdfs.filter((pdf) => {
    return (
      pdf.title.toLowerCase().includes(q) ||
      pdf.description.toLowerCase().includes(q) ||
      pdf.tag.toLowerCase().includes(q) ||
      pdf.file.toLowerCase().includes(q)
    );
  });
}

searchInput.addEventListener("input", (e) => {
  renderPDFs(filterPDFs(e.target.value));
});

// Initial render
renderPDFs(pdfs);
