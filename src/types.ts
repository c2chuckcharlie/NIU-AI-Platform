export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface StudentRecord {
  id: string;
  attendance: number;
  lmsEngagement: number;
  midtermScore: number;
  creditLoad: number;
  financialAid: boolean;
  firstGen: boolean;
  riskScore: number;
  riskCategory: RiskLevel;
  dropoutProbability: number;
  department: string;
}

export interface RecruitmentRecord {
  region: string;
  gpa: number;
  incomeLevel: 'Low' | 'Medium' | 'High';
  major: string;
  channel: 'Social' | 'Referral' | 'Direct' | 'Ads';
  firstChoiceLikelihood: number;
  yieldRate: number;
  enrollmentProbability: number;
  recommendedScholarship: number;
}

export interface GovernanceKPIs {
  totalEnrollment: number;
  enrollmentTrend: number;
  retentionRate: number;
  retentionForecast: number;
  budgetEfficiency: number;
  deptPerformance: Record<string, number>;
  facultyWorkload: Record<string, number>;
}
