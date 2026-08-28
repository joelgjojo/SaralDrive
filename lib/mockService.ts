export type MockApplication = {
  id: string;
  applicant: string;
  status: 'submitted';
  progress: number;
  nextAction: string;
};

/** Deliberately local-only service boundary. No government or payment calls are made. */
export async function submitMockApplication(): Promise<MockApplication> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return {
    id: 'SD-2026-04821',
    applicant: 'Aarav Sharma',
    status: 'submitted',
    progress: 68,
    nextAction: 'Visit the selected centre for verification',
  };
}
