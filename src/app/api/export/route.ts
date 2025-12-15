import { NextRequest, NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { Questionnaire, Question } from "@/types";

// Mock data generator helper
function generateMockAnswers(question: Question, count: number): string[] {
  const answers: string[] = [];
  
  for (let i = 0; i < count; i++) {
    if (question.type === "text") {
      const mockTexts = [
        "Great experience overall.",
        "Needs some improvement.",
        "Will definitely recommend.",
        "Not sure about the details.",
        "Excellent service!",
        "Could be faster.",
        "Friendly staff.",
        "Had a minor issue.",
        "Pricing is reasonable.",
        "No comments."
      ];
      answers.push(mockTexts[i % mockTexts.length]);
    } else if (question.type === "choice" && question.options && question.options.length > 0) {
      // Randomly pick an option
      const randomIndex = Math.floor(Math.random() * question.options.length);
      answers.push(question.options[randomIndex]);
    } else {
      answers.push("");
    }
  }
  return answers;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const questionnaire: Questionnaire = body.questionnaire;

    if (!questionnaire || !questionnaire.questions) {
      return NextResponse.json({ error: "Invalid questionnaire data" }, { status: 400 });
    }

    // 1. Prepare Headers (Titles)
    // Row 1: ID, Submitted At, Question 1, Question 2, ...
    const headers = [
      "Response ID",
      "Submitted At",
      ...questionnaire.questions.map(q => q.title)
    ];

    // 2. Generate Mock Data Rows (e.g., 10 responses)
    const RESPONSE_COUNT = 10;
    const dataRows = [];

    for (let i = 0; i < RESPONSE_COUNT; i++) {
      const row: (string | number)[] = [
        `mock-resp-${i + 1}`,
        new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toLocaleString()
      ];

      questionnaire.questions.forEach(q => {
        const answers = generateMockAnswers(q, RESPONSE_COUNT); // Generate batch just to pick one, simpler logic
        row.push(answers[i]); 
      });

      dataRows.push(row);
    }

    // 3. Create Workbook
    const worksheetData = [headers, ...dataRows];
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Auto-width adjustment (simple estimation)
    const colWidths = headers.map(h => ({ wch: Math.max(h.length + 5, 20) }));
    worksheet["!cols"] = colWidths;

    XLSX.utils.book_append_sheet(workbook, worksheet, "Responses");

    // 4. Generate Buffer
    const buffer = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });

    // 5. Return Response
    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="survey_export_${questionnaire.id}.xlsx"`,
      },
    });
    
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
