import type { MetaculusData } from "../../src/lib/types";

// AGI / AI timeline questions on Metaculus
const QUESTION_IDS = [
  3479,  // "When will the first weakly general AI system be devised, tested, and publicly announced?"
  5121,  // "When will the first general AI system be devised, tested, and publicly announced?"
  384,   // "Will there be Human-machine intelligence parity before 2040?" (binary)
];

interface MetaculusQuestion {
  type: string;
  scaling?: {
    range_min: number;
    range_max: number;
  };
  aggregations?: {
    recency_weighted?: {
      latest?: {
        centers?: number[];
        forecaster_count?: number;
      };
    };
  };
}

interface MetaculusAPIResponse {
  id: number;
  title: string;
  nr_forecasters: number;
  question: MetaculusQuestion;
}

function extractMedian(question: MetaculusQuestion): string {
  const latest = question.aggregations?.recency_weighted?.latest;
  const center = latest?.centers?.[0];
  if (center === undefined) return "Unknown";

  if (question.type === "date" && question.scaling) {
    // For date questions: center is a 0-1 normalized value mapped to scaling range (Unix timestamps)
    const { range_min, range_max } = question.scaling;
    const timestamp = range_min + center * (range_max - range_min);
    return new Date(timestamp * 1000).toISOString().split("T")[0];
  }

  if (question.type === "binary") {
    // For binary questions: center is a probability 0-1
    return `${Math.round(center * 100)}% yes`;
  }

  return String(center);
}

export async function fetchMetaculus(): Promise<MetaculusData> {
  const questions: MetaculusData["questions"] = [];

  const results = await Promise.allSettled(
    QUESTION_IDS.map(async (id) => {
      const res = await fetch(`https://www.metaculus.com/api2/questions/${id}/`, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
      });

      if (!res.ok) {
        throw new Error(`Metaculus API error for question ${id}: ${res.status}`);
      }

      const data: MetaculusAPIResponse = await res.json();
      const communityMedian = extractMedian(data.question);

      return {
        id: data.id,
        title: data.title,
        communityMedian,
        forecasterCount: data.nr_forecasters || 0,
        recentMovement: "N/A",
        url: `https://www.metaculus.com/questions/${id}/`,
      };
    })
  );

  for (const result of results) {
    if (result.status === "fulfilled") {
      questions.push(result.value);
    } else {
      console.warn(`  Warning: Metaculus fetch failed: ${result.reason}`);
    }
  }

  return {
    questions,
    fetchedAt: new Date().toISOString(),
  };
}

// Allow direct execution for testing
if (import.meta.url === `file://${process.argv[1]}`) {
  fetchMetaculus()
    .then((data) => {
      console.log(`Fetched ${data.questions.length} Metaculus questions`);
      data.questions.forEach((q) =>
        console.log(`  - ${q.title}: median=${q.communityMedian}, forecasters=${q.forecasterCount}`)
      );
    })
    .catch(console.error);
}
